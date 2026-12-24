---
publish: true
type: method
title: "Predictive Coding"
axis: Methods and Models
category: "Theoretical and Computational Models"
core: false
description: "Predictive coding is a class of computational frameworks that explain sensory processing through hierarchical generative models and prediction-error updates; its neural implementation and cross-task generality remain controversial."
aliases:
  - Predictive Coding
  - Predictive coding
tags:
  - Type/Method
  - Layer/Observation
review_status: needs_review
agent: "GPT-6"
---

# Predictive Coding

> **Note:** This topic remains controversial. The text below separately labels **inferences from mathematical models, observed neural phenomena, results of causal interventions, and competing explanations**; one must not present a particular predictive coding algorithm as the already-confirmed operating principle of the entire cortex.
>
> **In one sentence:** Predictive coding (PC) describes sensory processing as "higher-level generation of a prediction about lower-level input — comparison with the actual input — updating the internal representation according to the error". It can generate quantitative, testable behavioral and neural predictions, but the mechanism cannot be confirmed merely from increased responses to surprising stimuli. (Rao & Ballard, 1999, Nat Neurosci; Friston, 2005, Philos Trans R Soc B; Spratling, 2017, Brain Cogn; Hodson et al., 2024, Neurosci Biobehav Rev; Furutachi & Hofer, 2026, Annu Rev Neurosci)

## Quick Understanding

### 1. Intuitive Picture

Imagine walking into a familiar room: your visual system already expects the walls, tables, chairs, and patterns of motion based on past experience. If the actual retinal input is close to the expectation, the system need not update every input to the same degree; if an object appears in an unexpected location, the internal explanation may need adjustment. Classical hierarchical predictive coding models organize **top-down predictions** and **bottom-up error information** into a loop, rather than treating perception as entirely passive feedforward feature extraction. (Rao & Ballard, 1999, Nat Neurosci; Friston, 2005, Philos Trans R Soc B; Keller & Mrsic-Flogel, 2018, Neuron)

Here "prediction" is not necessarily a conscious hunch, nor a verbalized guess about events in the next few seconds; it is often a model prediction, given the context, of the **current sensory activity or imminent sensory input** at the next level. Likewise, "error" need not be a simple subtraction of neuronal firing rates: different algorithms can use different residuals, nonlinear transformations, and learning rules. (Spratling, 2017, Brain Cogn; Furutachi & Hofer, 2026, Annu Rev Neurosci)

### 2. Four Core Terms

| Term | Meaning in the model | Cannot be directly equated with |
| --- | --- | --- |
| Generative model | Probabilistic relationships deriving sensory input from latent states, environmental structure, and context | A specifically localized "world model" brain region |
| Prediction error | The discrepancy between observation and model prediction; may be signed, multidimensional, nonlinear, or precision-weighted | All deviant-stimulus activations, attentional responses, or dopaminergic reward prediction errors |
| Precision | In Gaussian models usually the inverse of the noise covariance, determining the weight of the error's influence | Strict synonyms for subjective confidence, attention, and neural gain |
| Feedback/feedforward | Pathways by which higher-level information influences lower levels and lower-level information is conveyed upward | All feedback carrying predictions and all feedforward carrying errors |

**Terminological boundaries:** "predictive processing" is usually a broader family name; "hierarchical predictive coding" refers to several specific algorithms within it; the "Bayesian brain" is a computational perspective on probabilistic inference; "active inference" incorporates action and policy selection into a particular variational modeling framework. The four overlap but are not strict synonyms; the free-energy principle has an even broader theoretical scope. (Friston, 2005, Philos Trans R Soc B; Friston, 2010, Nat Rev Neurosci; Spratling, 2017, Brain Cogn; Hodson et al., 2024, Neurosci Biobehav Rev)

### 3. Core Research Questions

1. Can expectation systematically change sensory responses and the quality of their representations while the physical stimulus is held constant?
2. Are there prediction signals, error signals, and precision-control signals in the brain that can be **independently identified**?
3. Are there operable circuits that determine the direction in which expectation and residual information propagate?
4. Compared with competing models such as neural adaptation, attentional gain, and feedforward feature detection, can predictive coding give more accurate and more distinctive **out-of-sample** predictions? (Spratling, 2017, Brain Cogn; Heilbron & Chait, 2018, Neuroscience; Walsh et al., 2020, Ann N Y Acad Sci; Furutachi & Hofer, 2026, Annu Rev Neurosci)

## Principles and Operational Workflow

### 1. From Generative Model to Prediction Error

A minimal perceptual model is written as:

\[
y=g(z)+\eta,\qquad \eta\sim\mathcal{N}(0,\Sigma)
]

where (y) is the observed sensory vector, (z) the unobservable latent state, (g) the mapping that generates a predicted input from the latent state, and (\Sigma) the sensory noise covariance. If the current estimate of the latent state is (\mu), then:

\[
\hat y=g(\mu),\qquad
\varepsilon=y-\hat y,\qquad
\Pi=\Sigma^{-1}.
]

Under simplified conditions of fixed Gaussian noise and a specified prior, the optimization objective can be illustrated as:

\[
\mathcal L(\mu)
\=\tfrac12\varepsilon^\mathsf{T}\Pi\varepsilon-\log p(\mu)+C.
]

Here (C) includes terms invariant under this optimization of the latent state; the full variational free energy also involves an approximate posterior distribution and an entropy term, so **the equation above cannot be unconditionally called the strict master formula of all predictive coding theories**. Iteratively changing (\mu) and the model parameters can reduce the loss, but the noise distribution, generative model, inference approximation, and optimization method implicit in the derivation should be stated explicitly. (Friston, 2005, Philos Trans R Soc B; Bastos et al., 2012, Neuron; Spratling, 2017, Brain Cogn; Feldman & Friston, 2010, Front Hum Neurosci)

- **Precision weighting:** (\Pi\varepsilon) determines the relative influence of the residual on the update under a given model; in multilayer models, the precision at different levels and for different signals must be specified separately.
- **Hierarchical processing:** the level above predicts the representation at the level below, and the lower level feeds back information about model mismatch; this is a class of algorithmic architecture, not an established fixed cell wiring diagram. (Rao & Ballard, 1999, Nat Neurosci; Bastos et al., 2012, Neuron)
- **Learning and inference:** changing the latent-state estimate within a trial is inference; updating parameters across trials is learning. Some predictive coding networks can approximate error backpropagation in machine learning with local rules under specified conditions, but this is not experimental evidence that the cortex actually performs backpropagation. (Whittington & Bogacz, 2017, Neural Comput)

### 2. A Minimal Reproducible Numerical Example

Suppose the model prediction for a sensory quantity is **8**, the actual observation is **10**, and the noise standard deviation is **2** (variance **4**):

\[
\varepsilon=10-8=2,\qquad
\Pi=1/4,\qquad
\Pi\varepsilon=0.5,\qquad
\tfrac12\varepsilon^2\Pi=0.5.
]

If the same observation and prediction are kept but the assumed standard deviation is changed to **1**, the precision-weighted error becomes **2**, and the corresponding quadratic loss becomes **2**. This shows that the same raw discrepancy can have different update weights when the model assigns different reliability to the observation. **It is a mathematical example, not a prediction about real neuronal firing or conscious experience.** The link between attention and precision is a specific model hypothesis to be tested experimentally. (Feldman & Friston, 2010, Front Hum Neurosci; Hertäg et al., 2025, Nat Commun)

### 3. An Implementable Research Workflow

**Step A | Define the model version and question.** Specify whether what is being tested is residual coding, precision weighting, hierarchical feedback, segregation of neurons into positive/negative error groups, or the broad claim that "expectation affects perception". Write down specific equations and discriminative predictions before collecting data, to avoid continually changing the model definition after seeing the results. (Spratling, 2017, Brain Cogn; Walsh et al., 2020, Ann N Y Acad Sci; Furutachi & Hofer, 2026, Annu Rev Neurosci)

**Step B | Manipulate the prior while keeping sensory input as comparable as possible.** Options include probabilistic cues, learned visual sequences, regular omissions, sensorimotor closed-loop mismatch, cross-modal prediction, etc.; at the same time **orthogonally manipulate** stimulus repetition and occurrence probability, and record attention, task demands, and motor behavior. (Summerfield et al., 2008, Nat Neurosci; Alink et al., 2010, J Neurosci; Todorovic et al., 2011, J Neurosci; Keller et al., 2012, Neuron; Han & Helmchen, 2024, Nat Neurosci; Wacongne et al., 2011, PNAS)

**Step C | Record behavioral and neural proxies simultaneously.** Behavioral measures include detection rate, reaction time, and confidence; physiological measures include unit firing, local field potentials (LFP), EEG/MEG, laminar recordings, or fMRI BOLD. The design document must state what each measure can and cannot measure. (Kok et al., 2012, Neuron; van Kerkoerle et al., 2014, PNAS; Bastos et al., 2015, Neuron)

**Step D | Establish at least one genuinely competing model.** A minimal recommended set is: a predictive coding model, a stimulus-specific adaptation model, and a model including salience/attention or feedforward feature selection. Their quantitative predictions should be compared on the **same stimuli** — for example, whether changes in expected probability, omissions, and uncertainty produce effects in different directions across neural layers and time windows. (Ulanovsky et al., 2003, Nat Neurosci; Solomon et al., 2021, Cereb Cortex; Feuerriegel et al., 2021, Neurosci Biobehav Rev; May, 2021, Front Hum Neurosci)

**Step E | Estimation and validation.** First set candidate parameters and constraints, fit on training data, then evaluate on held-out data, independent sequences, and new stimulus conditions. Perform **parameter recovery, model recovery, simulation-based generation checks**, and model confusion-matrix analysis on the models; a higher goodness of fit or a significant correlation alone does not constitute a win. (Spratling, 2017, Brain Cogn; Whittington & Bogacz, 2017, Neural Comput; Walsh et al., 2020, Ann N Y Acad Sci)

**Step F | Causal and generalization tests.** Where feasible, make time- and cell-type-specific interventions on candidate feedback projections, thalamocortical circuits, or local inhibitory circuits, and check whether the predicted neural activity and behavior change in the preregistered direction; at the same time confirm that the manipulation did not significantly alter basic sensory responses, animal movement, or arousal. (Leinweber et al., 2017, Neuron; Furutachi et al., 2024, Nature; Raltschev et al., 2025, Nat Commun; Hockley et al., 2025, Cell Rep)

### 4. Different Neural Implementation Hypotheses

| Implementation hypothesis | Distinctive observable prediction | Main current limitation |
| --- | --- | --- |
| Dedicated prediction units and error units | Some cells retain selectivity for "prediction" or residual across contexts and show a specific transmission direction | Population coding may mix stimulus identity, movement, expectation, and surprise |
| Bidirectional message passing between cortical layers | Intervening in specified layers and feedback pathways should selectively affect particular computational components | Anatomical reciprocal projections and frequency-band differences do not uniquely point to predictive coding |
| Precision- or attention-related gain modulation | With deviant magnitude held constant, changing reliability should systematically change error updating | Attention, noise, salience, and task load are highly confounded |
| Positive/negative error neuronal populations | More-than-expected and less-than-expected input can evoke distinguishable signals | Omission responses can arise from timing, expectations, or other circuits |
| Higher-level generative models / active inference | Perception and the selection of certain actions vary with latent-variable inference and uncertainty | Need to distinguish active inference from general Bayesian models and reinforcement learning models |

This table **organizes predictions to be tested**, not a list of five fully verified biological mechanisms. (Bastos et al., 2012, Neuron; Keller & Mrsic-Flogel, 2018, Neuron; Yaron et al., 2025, PLoS Biol; Hertäg et al., 2025, Nat Commun; Furutachi & Hofer, 2026, Annu Rev Neurosci)

## What Can It Answer, and What Can It Not Answer?

### Research Questions It Is Better Suited to Answer

- **Computational level:** whether a particular expectation, surprise, or precision-weighting model can explain the data; under preregistered parameters, noise model, and prior, whether it gives correct predictions for new experimental conditions. (Friston, 2005, Philos Trans R Soc B; Spratling, 2017, Brain Cogn; Whittington & Bogacz, 2017, Neural Comput)
- **Systems neuroscience level:** after controlling for repetition effects, whether changing expectation alters responses in specific cortical areas or neuronal populations; whether different layers, circuits, and frequency bands are associated with upward/downward propagation of information. (Alink et al., 2010, J Neurosci; Todorovic et al., 2011, J Neurosci; Bastos et al., 2015, Neuron; Bastos et al., 2020, PNAS)
- **Circuit causal level:** whether a specified feedback pathway or local disinhibitory circuit makes a necessary contribution to mismatch responses in a certain type of task. (Furutachi et al., 2024, Nature; Raltschev et al., 2025, Nat Commun; Hockley et al., 2025, Cell Rep)

### Conclusions That Cannot Be Drawn Directly from Common Data

1. **"Deviant stimuli evoke stronger activity" ≠ "dedicated prediction-error neurons exist"**. Rare stimuli often also imply less repetition, reduced adaptation, increased salience, or more movement/attention. (Garrido et al., 2009, Clin Neurophysiol; Ulanovsky et al., 2003, Nat Neurosci; May, 2021, Front Hum Neurosci)
2. **"Reduced BOLD" ≠ "the prediction was subtracted"**. Sharpened tuning of neural populations, increased inhibition, sparser input, etc. can also produce a lower macroscopic signal. (Kok et al., 2012, Neuron; Solomon et al., 2021, Cereb Cortex; Feuerriegel et al., 2021, Neurosci Biobehav Rev)
3. **"Feedforward gamma, feedback beta" ≠ "gamma encodes only error, beta encodes only prediction"**. Directional connectivity and the semantics of the information carried are questions at two different levels. (van Kerkoerle et al., 2014, PNAS; Bastos et al., 2015, Neuron; Bastos et al., 2020, PNAS)
4. **"Consistent with Bayesian optimality" ≠ "predictive coding is the only algorithm"**. Different internal models and learning mechanisms can achieve similar behavioral fits. (Spratling, 2017, Brain Cogn; Walsh et al., 2020, Ann N Y Acad Sci; Hodson et al., 2024, Neurosci Biobehav Rev)
5. **"A causal effect in a single task" ≠ "all brain regions and species follow the same circuit template"**. In particular, the applicable conditions of mouse sensorimotor tasks, macaque passive viewing, and patient intracranial recordings must be distinguished. (Keller et al., 2012, Neuron; Furutachi et al., 2024, Nature; Solomon et al., 2021, Cereb Cortex; Frank et al., 2026, Nat Neurosci)

### Distinction from "Surprise"

Statistical event surprise is often defined as (-\log P(y)); the residual in the simplified model here is (y-\hat y); the precision-weighted residual is (\Pi(y-\hat y)). These quantities are usually **not the same**, and the regression coefficient of "surprise" computed from stimulus probability cannot be directly named single-neuron residual coding. Human intracranial recordings in 2026 provided a link between probabilistic uncertainty and neural activity, but the neural signals must still be interpreted according to the metrics operationalized in the study. (Friston, 2005, Philos Trans R Soc B; Frank et al., 2026, Nat Neurosci; Furutachi & Hofer, 2026, Annu Rev Neurosci)

## Spatial and Temporal Scales and Applicable Objects

| Level of analysis | Common objects and methods | Advantages | Limitations and conditions for extrapolation |
| --- | --- | --- | --- |
| Computational models | Synthetic data, hierarchical generative models, neural networks | Variables, noise, and optimization rules can be fully controlled | Algorithmic feasibility is not proof of neural implementation |
| Perceptual behavior | Statistical learning, visual and auditory judgments in humans/animals | Can directly test the effect of expectation or belief on decisions | Behavior can likewise be explained by different models |
| Neurons and local circuits | Unit recording, calcium imaging, optogenetics in mouse/rat/macaque | Can analyze cell populations and local causal mechanisms | Recording selection bias; confounds from movement, arousal, and feedback |
| Cross-regional and interlaminar propagation | Laminar electrodes, LFP, EEG/MEG, intracranial electrophysiology | Suitable for comparing temporal order, frequency bands, and pathways | Frequency bands and field sources are not equivalent to specific computational variables |
| Whole-brain and clinical | fMRI, EEG, comparisons of disease groups | Can study larger populations and networks | BOLD/ERP are indirect measures; between-group differences are heterogeneous |

**Timescale is not a theoretical constant.** Experiments can study transient stimulus responses, across-trial learning, motor feedback, or long-term expectation; the time window in which a given cortical mismatch effect appears depends on stimulus statistics, task, and measurement method, and predictions across different timescales cannot be unified. (de Lange et al., 2018, Trends Cogn Sci; Keller et al., 2012, Neuron; Wacongne et al., 2011, PNAS; Walsh et al., 2020, Ann N Y Acad Sci)

**Species limitations:** closed-loop visual-flow mismatch in mice and violation of static visual sequences in macaques are not the same experimental question. The former has replication studies and circuit evidence; the latter also has important negative results, and the two should be presented side by side rather than canceling each other out. (Keller et al., 2012, Neuron; Zmarz & Keller, 2016, Neuron; Leinweber et al., 2017, Neuron; Solomon et al., 2021, Cereb Cortex; Furutachi & Hofer, 2026, Annu Rev Neurosci)

**Clinical boundaries:** predictive coding has been used to explain sensory differences or belief updating in certain psychiatric disorders, but there is heterogeneity in task types, computational definitions, and between-group results. "Overly strong prior / abnormal precision" cannot be directly diagnosed as a biomarker of a particular disease, still less can the efficacy of a specific treatment be derived from a general theory. (Qela et al., 2025, Neurosci Biobehav Rev)

## Quality Control and Common Artifacts

### 1. Confounds and Design Controls

| Common problem | Why it causes misjudgment | Controls that should be prioritized |
| --- | --- | --- |
| Probability coupled with repetition | "Expected" stimuli are usually also more frequent, and neural adaptation itself can lower responses | Orthogonal repetition × probability design; multiple standards, equal probabilities, or cascade controls |
| Novelty and salience | Deviant stimuli may be more eye-catching, increasing attention or orienting responses | Match physical features, intensity, and task relevance, and record eye movements/pupil |
| Voluntary movement and sensory feedback | Running, whisker movements, etc. can change sensory responses | Record behavioral state; control movement speed and self-motion coupling |
| Baseline/timing of omitted stimuli | Stimulus absence can still trigger temporal expectation, prestimulus activity, and baseline drift | Temporal jitter and equal-time controls; prespecify baseline and filtering scheme |
| Reverse inference from BOLD and EEG/MEG | Large-scale proxies cannot resolve the transmitted content of each neuronal type | Joint recording/stimulus-encoding analysis with an explicit forward measurement model |
| Single explanation of neural rhythms | Frequency bands relate to multiple factors: cortical layer, arousal, sensory input, etc. | Joint tests across layers, directionality, interventions, and functional conditions |
| Overfitting and model equivalence | Flexible models can mimic mutually contradictory theories on training samples | Out-of-sample prediction, parameter and model recovery, discriminative stimuli |
| Interpretation of nonsignificant results | Insufficient statistical power cannot prove "there are no error neurons" | Effect intervals, sensitivity, positive controls, and equivalence tests |

Three issues — adaptation, omission, and visual expectation suppression — have been explicitly identified in multiple critical works. Negative results across humans and macaques in 2021 further showed that violating a visual sequence does not necessarily produce the robust neural response expected by classical dedicated-error-unit models. (Solomon et al., 2021, Cereb Cortex; Feuerriegel et al., 2021, Neurosci Biobehav Rev; Grotheer & Kovács, 2016, Cortex; May, 2021, Front Hum Neurosci; Heilbron & Chait, 2018, Neuroscience)

### 2. Recommended Hierarchical Validation

1. **Internal validity:** preregister the definition of the error measure (signed/unsigned, standardized/unstandardized), neural window, sensory features, and behavioral covariates.
2. **Model identifiability:** use simulated data to test whether different generative mechanisms can actually be distinguished in the current design; if recovery fails, strong model selection cannot be made from real data. (Spratling, 2017, Brain Cogn; Walsh et al., 2020, Ann N Y Acad Sci)
3. **Independent data and cross-method replication:** compare different laboratories, species, tasks, and sampling methods, but do not automatically label different tasks within one research group as fully independent replications.
4. **Decomposing the causal chain:** confirm the relationships among intervention specificity, preservation of stimulus responses, behavioral effects, and downstream information propagation. Circuit perturbation results must correspond to specific task conditions. (Furutachi et al., 2024, Nature; Raltschev et al., 2025, Nat Commun; Hockley et al., 2025, Cell Rep)
5. **Openness and reproducibility:** archive stimulus sequences, trial-level data, preprocessing parameters, code versions, model priors, random seeds, and exclusion criteria; counterexamples and negative results must be retained.

### 3. State of the Controversy as of 2026

- **Reliable observed phenomena:** modulation of neural responses depending on expectation, stimulus statistics, and sensorimotor coupling does exist in different experimental systems. (Summerfield et al., 2008, Nat Neurosci; Kok et al., 2012, Neuron; Todorovic et al., 2011, J Neurosci; Keller et al., 2012, Neuron; Han & Helmchen, 2024, Nat Neurosci; Hockley et al., 2025, Cell Rep)
- **Specific mechanisms with partial causal support:** circuits such as mouse thalamocortical, prefrontal inputs to auditory cortex, and mouse parietal feedback can influence specific unexpected or mismatch responses. They support the claim that "prediction/context-related pathways participate in the computation", but have not demonstrated a unified error-subtraction algorithm. (Furutachi et al., 2024, Nature; Raltschev et al., 2025, Nat Commun; Hockley et al., 2025, Cell Rep)
- **Generality still debated:** whether there is universal error-cell specialization, fixed upward/downward coding directions, identical precision rules, and strong predictions valid across species and stimulus statistics. A 2024 evidence-status review and a 2026 critical review both call for stricter model discrimination. (Solomon et al., 2021, Cereb Cortex; Hodson et al., 2024, Neurosci Biobehav Rev; Furutachi & Hofer, 2026, Annu Rev Neurosci)

## Representative Experiments or Applications

### 1. Visual Expectation and Representation

- **Expectation–repetition interaction:** human fMRI studies show that visual repetition suppression can be influenced by expected probability rather than being determined purely by the number of repetitions; however, this phenomenon is compatible with other feedforward or gain models. (Summerfield et al., 2008, Nat Neurosci; Grotheer & Kovács, 2016, Cortex)
- **Early visual areas:** predictable motion/stimulus presentation is associated with weaker V1 BOLD responses; another study found lower mean responses accompanied by more decodable representations. These results support "expectation alters early processing" but are insufficient to identify dedicated error neurons on their own. (Alink et al., 2010, J Neurosci; Kok et al., 2012, Neuron)
- **Ventral visual pathway:** experiments found that expectation and surprise change population responses, indicating that statistical context is an important variable in visual processing. (Egner et al., 2010, J Neurosci)
- **Counterexample:** in macaque V1/V4 neural firing and LFP, as well as accompanying human EEG, violation of temporal regularities did not evoke the robust residual signals predicted. The conclusion applies only to the relevant paradigm, but it directly challenges the claim that "the sensory cortex must have universal strong error firing". (Solomon et al., 2021, Cereb Cortex; Feuerriegel et al., 2021, Neurosci Biobehav Rev)

### 2. Sensorimotor Prediction and Specific Circuits

- **Mouse V1:** mismatch responses can appear when closed-loop visual flow violates running expectations; local mismatch receptive fields were subsequently identified, and circuits conveying self-motion-related predictions were studied. (Keller et al., 2012, Neuron; Zmarz & Keller, 2016, Neuron; Leinweber et al., 2017, Neuron)
- **Mouse thalamocortical disinhibition:** a 2024 experiment demonstrated that a specific thalamocortical circuit is necessary for the enhancement of visually unexpected stimuli; notably, the signal is closer to a **specific amplification of unexpected visual input** than to an item-by-item subtraction of abstract prediction from observation. (Furutachi et al., 2024, Nature)
- **Cross-modal and parietal:** auditory-cue–tactile pairing can alter the upward/downward information relationship between mouse sensory cortex and parietal cortex; another study showed that motor cortex feedback modulates parietal expectation and mismatch population responses. Effects depend on learned statistical structure and the specific task. (Han & Helmchen, 2024, Nat Neurosci; Raltschev et al., 2025, Nat Commun)

### 3. Auditory Omission, MMN, and Hierarchical Inference

- **MMN is not a mechanism label:** the difference between deviant and standard tones can reflect statistical regularity learning and can also be affected by stimulus-specific adaptation. Unit studies in cat auditory cortex provided early experimental evidence for adaptation mechanisms, and later modeling reviews compared it side by side with generative-model updating. (Garrido et al., 2009, Clin Neurophysiol; Ulanovsky et al., 2003, Nat Neurosci)
- **Hierarchical violations:** human EEG/MEG experiments combined local/global regularities and omissions to study hierarchical prediction; subsequent neuronal network models could reproduce several mismatch responses, but this does not exclude other models. (Wacongne et al., 2011, PNAS; Wacongne et al., 2012, J Neurosci)
- **Newer circuit and unit evidence:** in 2025, suppressing prefrontal-related inputs was found to weaken deviant signals in auditory cortex; separately, rat auditory cortex units responded to omissions of predictable sounds and changed with expectation statistics, supporting candidates for certain "negative prediction error" cells. (Hockley et al., 2025, Cell Rep; Yaron et al., 2025, PLoS Biol)
- **Competing explanations must be retained:** reviews in audition and simulations of adaptation models suggest that mismatch effects, including some multi-standard and omission paradigms, may still be explained by non-predictive-coding mechanisms; no single control paradigm can be regarded as completely ruling out all adaptation mechanisms. (May, 2021, Front Hum Neurosci; Heilbron & Chait, 2018, Neuroscience)

### 4. Cross-Regional Rhythms, Reliability, and Uncertainty

- Studies of the macaque visual hierarchy show that feedforward and feedback influences can be associated with different frequency bands and cortical layers; this is compatible with hierarchical message passing, but frequency-band labels cannot directly confirm whether a message is a "prediction" or an "error". (van Kerkoerle et al., 2014, PNAS; Bastos et al., 2015, Neuron; Bastos et al., 2020, PNAS)
- A 2025 computational circuit study proposed using positive and negative prediction-error signals to estimate the uncertainty of input and expectation; it is a theoretical feasibility and algorithmic prediction, not a verified biological circuit. (Hertäg et al., 2025, Nat Commun)
- A 2026 intracranial electrophysiology study in patients with epilepsy found a systematic link between hippocampal ripples, prior uncertainty, and subsequent cortical responses; due to limitations of the study population, signal proxies, and experimental task, this cannot be extrapolated into a universal causal rule of precision control. (Frank et al., 2026, Nat Neurosci)

### 5. Modeling Applications in Neuropsychiatric Disorders

A transdiagnostic systematic review found that prediction-related behavioral or neural differences can be observed across diagnostic categories and tasks, but the comparability and diagnostic specificity of existing paradigms are insufficient. Redescribing abnormal perception in the language of predictive coding **does not mean** that the cause of the disease, reproducible individual precision parameters, or approved treatment targets have been found. (Qela et al., 2025, Neurosci Biobehav Rev; Hodson et al., 2024, Neurosci Biobehav Rev)

## Relationship to Other Methods

| Adjacent model/method | Way of relating | Distinction that must be preserved |
| --- | --- | --- |
| Bayesian perceptual models | Can provide a normative account of priors, likelihoods, posteriors, and reliability weights | The result of statistical inference does not uniquely determine the neural algorithm |
| Divisive normalization model | Can describe contextual modulation and some attentional effects via gain and a denominator pool | The same response suppression need not arise from prediction error |
| Hebbian learning | Can serve as a class of candidate local rules for updating internal weights in a model | Hebbian correlation updating is not the complete predictive coding learning objective |
| Reinforcement learning models | Both use "prediction" and "error" for updating | Reward/value prediction error and sensory generative-model residual differ in definition, information source, and task |
| Drift-diffusion models | Sensory evidence and prior bias can be fed into a sequential decision model | DDM mainly describes accumulation of decision evidence and does not automatically explain how sensory representations arise |
| Adaptation and feedforward feature models | Indispensable competing baselines when evaluating expectation effects | When they fit the same data, one cannot directly claim exclusive support for predictive coding |
| EEG/MEG, fMRI, unit and laminar recordings | Provide macroscopic and microscopic proxies that can mutually constrain models | What is measured is a signal, not the variables "prediction" or "precision" themselves |

**Modeling strategy:** rather than making a broad binary choice of "predictive coding / not predictive coding", it is better to select a specific version, make candidate models' predictions diverge as much as possible on the same stimulus set, and then collect data that can genuinely distinguish them. The 2026 critical review particularly emphasizes that one must first determine exactly which **sensory content** and transformations neural mismatch signals encode, rather than naming them merely on the basis of "stronger response to deviants". (Spratling, 2017, Brain Cogn; Solomon et al., 2021, Cereb Cortex; Furutachi & Hofer, 2026, Annu Rev Neurosci)

## Related Nodes

- **Theoretical and computational models:** Bayesian perceptual models, divisive normalization model, reinforcement learning models, Hebbian learning, drift-diffusion models, active inference, variational free energy, probabilistic population coding.
- **Neuroscience concepts:** prediction error, precision weighting, attentional mechanisms, sensory adaptation, MMN (mismatch negativity), cortical feedback, thalamocortical circuits, prefrontal–sensory cortex connections.
- **Candidates for the Questions and Evidence axes:** the relationship between perception and priors, perceptual learning, identifiability of neural mechanisms, competing-model comparison, reproducibility, causal inference.

## References

The table below uses the same **in-text author–year–journal-abbreviation** string as the citation key; article titles and DOIs are registered according to verifiable journal/PubMed and other publication records. The "support and limitations" column describes the applicable scope of each individual piece of evidence and cannot be regarded as consensus reached in the field. **Arranged by developmental thread and evidence type, not the inclusion/exclusion result of a systematic review.**

| In-text citation | Authors (year) and full paper title | Journal information | DOI/permanent link | Material type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Rao & Ballard, 1999, Nat Neurosci) | Rao, R. P. N.; Ballard, D. H. (1999). _Predictive coding in the visual cortex: a functional interpretation of some extra-classical receptive-field effects_ | Nat Neurosci **2:79–87** | [10.1038/4580](https://doi.org/10.1038/4580) | Theory and simulation | Established a hierarchical feedback prediction/feedforward residual model; agreement of simulations does not mean the cortex has adopted the algorithm |
| (Friston, 2005, Philos Trans R Soc B) | Friston, K. (2005). _A theory of cortical responses_ | Philos Trans R Soc B **360:815–836** | [10.1098/rstb.2005.1622](https://doi.org/10.1098/rstb.2005.1622) | Theoretical derivation | Provided a hierarchical generative model and precision-weighting framework; depends on model assumptions |
| (Friston, 2010, Nat Rev Neurosci) | Friston, K. (2010). _The free-energy principle: a unified brain theory?_ | Nat Rev Neurosci **11:127–138** | [10.1038/nrn2787](https://doi.org/10.1038/nrn2787) | Theoretical review | Links perception, action, and variational free energy; does not amount to experimental confirmation of a universal brain principle |
| (Bastos et al., 2012, Neuron) | Bastos, A. M.; Usrey, W. M.; Adams, R. A.; et al. (2012). _Canonical microcircuits for predictive coding_ | Neuron **76:695–711** | [10.1016/j.neuron.2012.10.038](https://doi.org/10.1016/j.neuron.2012.10.038) | Circuit hypothesis | Proposed a candidate mapping of error and prediction pathways onto cortical layers; not direct proof |
| (Spratling, 2017, Brain Cogn) | Spratling, M. W. (2017). _A review of predictive coding algorithms_ | Brain Cogn **112:92–97** | [10.1016/j.bandc.2015.11.003](https://doi.org/10.1016/j.bandc.2015.11.003) | Algorithmic review | Compares different predictive coding algorithms; warns that theories sharing a name are not the same algorithm |
| (Keller & Mrsic-Flogel, 2018, Neuron) | Keller, G. B.; Mrsic-Flogel, T. D. (2018). _Predictive Processing: A Canonical Cortical Computation_ | Neuron **100:424–435** | [10.1016/j.neuron.2018.10.003](https://doi.org/10.1016/j.neuron.2018.10.003) | Theory and circuit review | Proposed falsifiable candidate mechanisms for cortical predictive processing; a hypothesis must not be treated as consensus |
| (Feldman & Friston, 2010, Front Hum Neurosci) | Feldman, H.; Friston, K. J. (2010). _Attention, Uncertainty, and Free-Energy_ | Front Hum Neurosci **4:215** | [10.3389/fnhum.2010.00215](https://doi.org/10.3389/fnhum.2010.00215) | Computational model | Interprets attention as precision control; this is not the only mechanism of attention |
| (Whittington & Bogacz, 2017, Neural Comput) | Whittington, J. C. R.; Bogacz, R. (2017). _An Approximation of the Error Backpropagation Algorithm in a Predictive Coding Network with Local Hebbian Synaptic Plasticity_ | Neural Comput **29:1229–1262** | [10.1162/NECO\_a\_00949](https://doi.org/10.1162/NECO_a_00949) | Theory and algorithm | Showed that local learning can approximate error backpropagation under specific conditions; not empirical evidence of a biological circuit |
| (de Lange et al., 2018, Trends Cogn Sci) | de Lange, F. P.; Heilbron, M.; Kok, P. (2018). _How Do Expectations Shape Perception?_ | Trends Cogn Sci **22:764–779** | [10.1016/j.tics.2018.06.002](https://doi.org/10.1016/j.tics.2018.06.002) | Integrative review | Summarizes multiple pathways by which priors influence perception; does not lock in a unique neural algorithm |
| (Summerfield et al., 2008, Nat Neurosci) | Summerfield, C.; Trittschuh, E. H.; Monti, J. M.; et al. (2008). _Neural repetition suppression reflects fulfilled perceptual expectations_ | Nat Neurosci **11:1004–1006** | [10.1038/nn.2163](https://doi.org/10.1038/nn.2163) | Human fMRI experiment | Repetition probability affects repetition suppression; error neurons cannot be confirmed from BOLD alone |
| (Alink et al., 2010, J Neurosci) | Alink, A.; Schwiedrzik, C. M.; Kohler, A.; et al. (2010). _Stimulus Predictability Reduces Responses in [[TBF-BS/EN/02_Research Objects and Scales/Brain Regions and Nuclei/Primary Visual Cortex\|Primary Visual Cortex]]_ | J Neurosci **30:2960–2966** | [10.1523/JNEUROSCI.3730-10.2010](https://doi.org/10.1523/JNEUROSCI.3730-10.2010) | Human fMRI experiment | Predictable visual events evoke lower V1 responses; attention and adaptation still need to be controlled |
| (Egner et al., 2010, J Neurosci) | Egner, T.; Monti, J. M.; Summerfield, C. (2010). _Expectation and Surprise Determine Neural Population Responses in the [[TBF-BS/EN/02_Research Objects and Scales/Neural Pathways and Networks/Ventral Visual Stream\|Ventral Visual Stream]]_ | J Neurosci **30:16601–16608** | [10.1523/JNEUROSCI.2770-10.2010](https://doi.org/10.1523/JNEUROSCI.2770-10.2010) | Human fMRI experiment | Probability is related to visual neural population responses; population-level BOLD is not an exclusive explanation |
| (Kok et al., 2012, Neuron) | Kok, P.; Jehee, J. F. M.; de Lange, F. P. (2012). _Less Is More: Expectation Sharpens Representations in the [[TBF-BS/EN/02_Research Objects and Scales/Brain Regions and Nuclei/Primary Visual Cortex\|Primary Visual Cortex]]_ | Neuron **75:265–270** | [10.1016/j.neuron.2012.04.034](https://doi.org/10.1016/j.neuron.2012.04.034) | Human fMRI and decoding | Expectation can lower mean responses and improve decodable representations; does not mean error neurons have been identified |
| (Todorovic et al., 2011, J Neurosci) | Todorovic, A.; van Ede, F.; Maris, E.; de Lange, F. P. (2011). _Prior Expectation Mediates Neural Adaptation to Repeated Sounds in the [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Brain Regions and Functional Organization/Auditory Cortex\|Auditory Cortex]]: An MEG Study_ | J Neurosci **31:9118–9123** | [10.1523/JNEUROSCI.1425-11.2011](https://doi.org/10.1523/JNEUROSCI.1425-11.2011) | Human MEG experiment | Repetition effects are modulated by expectation; parallel adaptation mechanisms cannot be excluded |
| (van Kerkoerle et al., 2014, PNAS) | van Kerkoerle, T.; Self, M. W.; Dagnino, B.; et al. (2014). _Alpha and gamma oscillations characterize feedback and feedforward processing in monkey visual cortex_ | PNAS **111:14332–14341** | [10.1073/pnas.1402773111](https://doi.org/10.1073/pnas.1402773111) | Macaque laminar recordings | Found frequency-band differences between feedback and feedforward oscillations; frequency bands are not exclusive labels of prediction error |
| (Bastos et al., 2015, Neuron) | Bastos, A. M.; Vezoli, J.; Bosman, C. A.; et al. (2015). _Visual Areas Exert Feedforward and Feedback Influences through Distinct Frequency Channels_ | Neuron **85:390–401** | [10.1016/j.neuron.2014.12.018](https://doi.org/10.1016/j.neuron.2014.12.018) | Macaque cross-area recordings | Frequency-specific directional coupling supports bidirectional information routing; not algorithm identification |
| (Bastos et al., 2020, PNAS) | Bastos, A. M.; Lundqvist, M.; Waite, A. S.; et al. (2020). _Layer and rhythm specificity for predictive routing_ | PNAS **117:31459–31469** | [10.1073/pnas.2014868117](https://doi.org/10.1073/pnas.2014868117) | Macaque laminar recordings | Layer- and rhythm-dependent routing phenomena; the roles of precision and residual still require independent verification |
| (Keller et al., 2012, Neuron) | Keller, G. B.; Bonhoeffer, T.; Hübener, M. (2012). _Sensorimotor Mismatch Signals in [[TBF-BS/EN/02_Research Objects and Scales/Brain Regions and Nuclei/Primary Visual Cortex\|Primary Visual Cortex]] of the Behaving Mouse_ | Neuron **74:809–815** | [10.1016/j.neuron.2012.03.040](https://doi.org/10.1016/j.neuron.2012.03.040) | Mouse virtual-reality recordings | Violation of visual-motor feedback evokes V1 activity; factors such as movement state must be controlled |
| (Zmarz & Keller, 2016, Neuron) | Zmarz, P.; Keller, G. B. (2016). _Mismatch Receptive Fields in Mouse [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Brain Regions and Functional Organization/Visual Cortex\|Visual Cortex]]_ | Neuron **92:766–772** | [10.1016/j.neuron.2016.09.057](https://doi.org/10.1016/j.neuron.2016.09.057) | Mouse cell recordings | Mismatch responses have local retinotopy; only demonstrates coding for a specific task |
| (Leinweber et al., 2017, Neuron) | Leinweber, M.; Ward, D. R.; Sobczak, J. M.; et al. (2017). _A Sensorimotor Circuit in Mouse Cortex for Visual Flow Predictions_ | Neuron **95:1420–1432.e5** | [10.1016/j.neuron.2017.08.036](https://doi.org/10.1016/j.neuron.2017.08.036) | Mouse pathway study | Supports a sensorimotor circuit related to visual-flow prediction; not a universal cortical implementation |
| (Furutachi et al., 2024, Nature) | Furutachi, S.; Franklin, A. D.; Aldea, A. M.; et al. (2024). _Cooperative thalamocortical circuit mechanism for sensory prediction errors_ | Nature **633:398–406** | [10.1038/s41586-024-07851-w](https://doi.org/10.1038/s41586-024-07851-w) | Mouse causal circuit experiment | Thalamocortical disinhibition supports enhancement of unexpected stimuli; what is encoded may be stimulus-specific amplification rather than a simple subtractive residual |
| (Han & Helmchen, 2024, Nat Neurosci) | Han, S.; Helmchen, F. (2024). _Behavior-relevant top-down cross-modal predictions in mouse neocortex_ | Nat Neurosci **27:298–308** | [10.1038/s41593-023-01534-x](https://doi.org/10.1038/s41593-023-01534-x) | Mouse cross-modal behavior and imaging | Shows that competition between prediction and actual tactile evidence is associated with decisions; evidence limited by task and species |
| (Raltschev et al., 2025, Nat Commun) | Raltschev, C.; Kasavica, S.; Leonardon, B.; et al. (2025). _Top-down modulation of sensory processing and mismatch in the mouse posterior parietal cortex_ | Nat Commun **16:4240** | [10.1038/s41467-025-58002-2](https://doi.org/10.1038/s41467-025-58002-2) | Mouse recordings and circuit intervention | Top-level motor cortex inputs influence expectation and population mismatch; cannot prove a single error-cell pathway |
| (Garrido et al., 2009, Clin Neurophysiol) | Garrido, M. I.; Kilner, J. M.; Stephan, K. E.; Friston, K. J. (2009). _The mismatch negativity: a review of underlying mechanisms_ | Clin Neurophysiol **120:453–463** | [10.1016/j.clinph.2008.11.029](https://doi.org/10.1016/j.clinph.2008.11.029) | Mechanistic review | Systematically compares adaptation and model-updating explanations of MMN; the mechanism is not settled |
| (Ulanovsky et al., 2003, Nat Neurosci) | Ulanovsky, N.; Las, L.; Nelken, I. (2003). _Processing of low-probability sounds by cortical neurons_ | Nat Neurosci **6:391–398** | [10.1038/nn1032](https://doi.org/10.1038/nn1032) | Cat auditory cortex unit recordings | Stimulus-specific adaptation can produce rare-stimulus enhancement; provides a competing mechanism |
| (Wacongne et al., 2011, PNAS) | Wacongne, C.; Labyt, E.; van Wassenhove, V.; et al. (2011). _Evidence for a hierarchy of predictions and prediction errors in human cortex_ | PNAS **108:20754–20759** | [10.1073/pnas.1117807108](https://doi.org/10.1073/pnas.1117807108) | Human EEG/MEG experiment | Supports local and global hierarchical mismatch processing; gross field potentials cannot directly localize cell types |
| (Wacongne et al., 2012, J Neurosci) | Wacongne, C.; Changeux, J.-P.; Dehaene, S. (2012). _A Neuronal Model of Predictive Coding Accounting for the Mismatch Negativity_ | J Neurosci **32:3665–3678** | [10.1523/JNEUROSCI.5003-11.2012](https://doi.org/10.1523/JNEUROSCI.5003-11.2012) | Computational circuit model | Can reproduce MMN-related effects; model fitting does not exclude other models |
| (Hockley et al., 2025, Cell Rep) | Hockley, A.; Bohórquez, L. H.; Malmierca, M. S. (2025). _Top-down prediction signals from the medial prefrontal cortex govern auditory cortex prediction errors_ | Cell Rep **44:115538** | [10.1016/j.celrep.2025.115538](https://doi.org/10.1016/j.celrep.2025.115538) | Animal optogenetic intervention | Suppressing mPFC inputs reduced rare-tone responses in A1; cannot prove all cortical errors are generated by this pathway |
| (Yaron et al., 2025, PLoS Biol) | Yaron, A.; Shiramatsu-Isoguchi, T.; Kern, F. B.; et al. (2025). _Auditory cortex neurons that encode negative prediction errors respond to omissions of sounds in a predictable sequence_ | PLoS Biol **23:e3003242** | [10.1371/journal.pbio.3003242](https://doi.org/10.1371/journal.pbio.3003242) | Rat unit recordings | Omission responses vary with predictability; only identifies candidate negative-error cells in a specific neuronal subpopulation |
| (Solomon et al., 2021, Cereb Cortex) | Solomon, S. S.; Tang, H.; Sussman, E.; Kohn, A. (2021). _Limited Evidence for Sensory Prediction Error Responses in [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Brain Regions and Functional Organization/Visual Cortex\|Visual Cortex]] of Macaques and Humans_ | Cereb Cortex **31:3136–3152** | [10.1093/cercor/bhab014](https://doi.org/10.1093/cercor/bhab014) | Macaque neural recordings and human EEG | Violating visual temporal regularities did not produce the predicted strong error responses; counterexample limited to the tested paradigm |
| (Feuerriegel et al., 2021, Neurosci Biobehav Rev) | Feuerriegel, D.; Vogels, R.; Kovács, G. (2021). _Evaluating the evidence for expectation suppression in the visual system_ | Neurosci Biobehav Rev **126:368–381** | [10.1016/j.neubiorev.2021.04.002](https://doi.org/10.1016/j.neubiorev.2021.04.002) | Critical evidence review | Found inconsistent evidence for expectation suppression in short-term learning paradigms; review conclusions depend on included designs |
| (Grotheer & Kovács, 2016, Cortex) | Grotheer, M.; Kovács, G. (2016). _Can predictive coding explain repetition suppression?_ | Cortex **80:113–124** | [10.1016/j.cortex.2015.11.027](https://doi.org/10.1016/j.cortex.2015.11.027) | Competing review | Emphasizes confounds between repetition and expectation and multistage mechanisms; does not deny all predictive effects |
| (May, 2021, Front Hum Neurosci) | May, P. J. C. (2021). _The Adaptation Model Offers a Challenge for the Predictive Coding Account of Mismatch Negativity_ | Front Hum Neurosci **15:721574** | [10.3389/fnhum.2021.721574](https://doi.org/10.3389/fnhum.2021.721574) | Adaptation-model simulation/perspective | Short-term synaptic depression models can also reproduce various MMNs; simulation alone cannot prove a real circuit |
| (Heilbron & Chait, 2018, Neuroscience) | Heilbron, M.; Chait, M. (2018). _Great Expectations: Is there Evidence for Predictive Coding in [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Brain Regions and Functional Organization/Auditory Cortex\|Auditory Cortex]]?_ | Neuroscience **389:54–73** | [10.1016/j.neuroscience.2017.07.061](https://doi.org/10.1016/j.neuroscience.2017.07.061) | Critical review | Examines auditory predictive coding hypotheses item by item; highlights competing models and falsifiability |
| (Walsh et al., 2020, Ann N Y Acad Sci) | Walsh, K. S.; McGovern, D. P.; Clark, A.; O'Connell, R. G. (2020). _Evaluating the neurophysiological evidence for predictive processing as a model of perception_ | Ann N Y Acad Sci **1464:242–268** | [10.1111/nyas.14321](https://doi.org/10.1111/nyas.14321) | Critical review | Reviews neurophysiological evidence and difficulties of mechanistic discrimination; not a systematic replication-rate estimate |
| (Hodson et al., 2024, Neurosci Biobehav Rev) | Hodson, R.; Mehta, M.; Smith, R. (2024). _The empirical status of predictive coding and active inference_ | Neurosci Biobehav Rev **157:105473** | [10.1016/j.neubiorev.2023.105473](https://doi.org/10.1016/j.neubiorev.2023.105473) | Evidence-status review | Holds that support for predictive coding is limited and can be explained by alternative models; does not mean the theory has been falsified |
| (Hertäg et al., 2025, Nat Commun) | Hertäg, L.; Wilmes, K. A.; Clopath, C. (2025). _Uncertainty estimation with prediction-error circuits_ | Nat Commun **16:3036** | [10.1038/s41467-025-58311-6](https://doi.org/10.1038/s41467-025-58311-6) | Computational circuit study | The model can estimate uncertainty via positive and negative error populations; not in vivo causal proof |
| (Frank et al., 2026, Nat Neurosci) | Frank, D.; Moratti, S.; Hellerstedt, R.; et al. (2026). _Human hippocampal ripples tune cortical responses based on predicted uncertainty_ | Nat Neurosci **29:1987–1998** | [10.1038/s41593-026-02345-6](https://doi.org/10.1038/s41593-026-02345-6) | Human intracranial recordings | In patients with epilepsy, hippocampal ripples are related to visual uncertainty and subsequent responses; cannot directly explain all healthy human cortex |
| (Furutachi & Hofer, 2026, Annu Rev Neurosci) | Furutachi, S.; Hofer, S. B. (2026). _Rethinking Predictive Processing_ | Annu Rev Neurosci **49:471–494** | [10.1146/annurev-neuro-102124-031410](https://doi.org/10.1146/annurev-neuro-102124-031410) | Critical annual review | Points out problems in the meaning of prediction error and consistency of evidence; proposes alternative coding and routes for subsequent tests |
| (Qela et al., 2025, Neurosci Biobehav Rev) | Qela, B.; Damiani, S.; De Santis, S.; et al. (2025). _Predictive coding in neuropsychiatric disorders: A systematic transdiagnostic review_ | Neurosci Biobehav Rev **169:106020** | [10.1016/j.neubiorev.2025.106020](https://doi.org/10.1016/j.neubiorev.2025.106020) | Transdiagnostic systematic review | Found heterogeneity across clinical tasks and between-group differences; does not support diagnosing disease with a single parameter |

- **Source entry:** original DOI links are retained above; nonexistent Obsidian literature nodes are not treated as citations; publication information is determined by publication year, not the year embedded in the DOI.
- **Relatively stable basic understanding:** human and animal neural activity is modulated by environmental regularities, prior expectations, and sensorimotor predictions; multiple observable and modelable mismatch phenomena exist. Evidence comes from visual, auditory, and circuit studies, not a single paper. (de Lange et al., 2018, Trends Cogn Sci; Alink et al., 2010, J Neurosci; Todorovic et al., 2011, J Neurosci; Keller et al., 2012, Neuron; Furutachi et al., 2024, Nature; Hockley et al., 2025, Cell Rep)
- **Claims with local causal support:** several specific thalamocortical or cortical feedback circuits participate in prediction-related responses in the corresponding animal tasks; their necessity cannot be automatically extrapolated across all brain regions and tasks. (Furutachi et al., 2024, Nature; Raltschev et al., 2025, Nat Commun; Hockley et al., 2025, Cell Rep)
- **Still contested and uncertain:** the universality of dedicated prediction-error neurons, the direct neural correlate of precision signals, the universal applicability of the same interlaminar transmission map, the unique cause of MMN, and clinical disease mechanisms. (Solomon et al., 2021, Cereb Cortex; Feuerriegel et al., 2021, Neurosci Biobehav Rev; May, 2021, Front Hum Neurosci; Heilbron & Chait, 2018, Neuroscience; Hodson et al., 2024, Neurosci Biobehav Rev; Furutachi & Hofer, 2026, Annu Rev Neurosci; Qela et al., 2025, Neurosci Biobehav Rev)
