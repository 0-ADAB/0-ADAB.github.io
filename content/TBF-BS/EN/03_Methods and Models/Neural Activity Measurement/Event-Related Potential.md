---
publish: true
type: method
title: "Event-Related Potential"
axis: Methods and Models
category: "Neural Activity Measurement"
core: false
description: "Event-related potentials (ERPs) are time-locked potential changes extracted from electrophysiological signals such as EEG around events such as stimuli, responses, or feedback; they are suitable for studying rapid neural information processing, but there is no one-to-one correspondence between waveform components and brain sources or psychological processes."
aliases:
  - ERP
  - Event-related potential
  - Event-related potentials
  - Event-related brain potential
  - Event-related electric potential
tags:
  - Type/Method
  - Layer/Observation
review_status: needs_review
agent: "GPT-6"
---

# Event-Related Potential

> **In a nutshell:** An event-related potential (ERP) is analyzed from continuously recorded electroencephalography (most typically scalp EEG) by taking **stimuli, actions, feedback, errors, or other markable events** as the time zero point and examining potential changes that have a consistent temporal relationship to these events, in order to examine the time course of neural processing; an ERP is not an independent physical measurement beyond EEG, nor can a single peak be equated with an independent brain region or psychological process. (Picton et al., 2000, Psychophysiology; Buzsáki et al., 2012, Nat Rev Neurosci)

## Quick Understanding

Imagine an experiment that presents a series of sounds and asks participants to press a key when they hear a rare tone. The raw EEG recording is a voltage trace that continuously fluctuates and is intermixed with eye movements and muscle activity. Researchers align the moment at which each target sound appears, extract a segment of signal before and after it, and compare the average waveform or single-trial model following target sounds versus ordinary sounds; they may then see event-related changes that are difficult to discern in the raw continuous EEG. This analytical perspective of organizing the EEG around events is the core of ERP. (Picton et al., 2000, Psychophysiology; Pütz et al., 2025, STAR Protoc)

**The four most commonly confused pairs of concepts:**

- **EEG vs. ERP:** EEG is a continuous recording method; ERP is the result of event-locked analysis of electrophysiological data. EEG can also be used to study non-event-locked spectra, sleep oscillations, and sustained states; ERP is not limited to stimulus-locking and can also be response/error/feedback-locked. (Keil et al., 2014, Psychophysiology; Kappenman et al., 2021, Neuroimage)
- **ERP waveform vs. ERP component:** The average curve at a given electrode may have several active sources superimposed at once. P300, N400, N170, and others are research component names defined by _polarity, latency, scalp distribution, and paradigm_, not physiological entities whose location is uniquely determined by the name. (Picton et al., 2000, Psychophysiology; Cohen, 2017, Trends Neurosci)
- **"Evoked response" vs. "phase resetting":** A waveform appearing in the event-locked average can arise jointly from new event-locked activity, phase adjustments of ongoing rhythms, and other superimposed changes. The two types of explanation need to be distinguished using single-trial time-frequency analysis, source estimation, and modeling; a decision cannot be made by observing the average waveform alone. (Makeig et al., 2002, Science; Depuydt et al., 2026, Clin Neurophysiol Pract)
- **ERP vs. a "direct readout of brain processes":** Observing a difference in N400 or P3 amplitude usually indicates that some task manipulation changed recordable electrical activity; it does not automatically indicate "how much semantic processing was measured" or "how many points attention equals," still less a particular neurotransmitter concentration or the number of single-neuron spikes. (Kutas & Hillyard, 1980, Science; Polich, 2007, Clin Neurophysiol)

### Quick Overview of Common ERP Components (All Are Typical, Not Universal, Time Windows)

| Common Name | Typical Paradigm and Intuitive Use | Important Caveats |
| --- | --- | --- |
| P1 / N1 (N100) | Early visual or auditory sensory responses, attention manipulation; can be seen around the hundreds-of-milliseconds range after the event | Latency/scalp distribution depends on sensory modality, stimulus, and reference; not "purely sensory" or "purely attentional" |
| N170 | Face or certain visual object processing; often focuses on the negative change around a hundred-plus milliseconds over lateral occipitotemporal sites | Face sensitivity does not mean it appears only when viewing faces; brain sources and selectivity need experimental verification |
| MMN (mismatch negativity) | Deviant stimuli embedded in a continuous auditory standard stream, comparing responses to deviants | Need to test competing explanations such as stimulus-specific adaptation, probability, and prediction violation |
| N2pc | Difference between electrodes contralateral and ipsilateral to the target in visual search, studying spatial attentional selection | The lateralized difference wave is not the number of target cells, nor the whole mechanism of attention |
| P3 / P300 (P3a, P3b) | Evaluation of rare stimuli/task targets, attention allocation, and context updating | Task probability, difficulty, salience, and response strategy can all affect the waveform |
| N400 | Language experiments on word–context relations, lexical expectancy, and semantic access | Not only appears for "semantic errors," nor does it directly prove that a specific word was pre-activated |
| ERN / Ne (error-related negativity) | Response-locked analysis of keypress errors or response monitoring | Often influenced by the number of errors, the speed–accuracy trade-off, and trial selection |
| LRP (lateralized readiness potential) | Time course of preparation and execution of left/right-hand responses | Not the only neural source of the response system; need to balance left and right hands and task conditions |
| CDA (contralateral delay activity) | Lateralized sustained activity during the maintenance phase of visual working memory | Sensitive to specific task structures; amplitude should not be treated as a universal memory capacity |

Typical paradigms and bases for cautious interpretation: (Hillyard et al., 1973, Science; Bentin et al., 1996, J Cogn Neurosci; Näätänen et al., 2007, Clin Neurophysiol; Luck & Hillyard, 1994, J Exp Psychol Hum Percept Perform; Polich, 2007, Clin Neurophysiol; Kutas & Hillyard, 1980, Science; Gehring et al., 1993, Psychol Sci; Vogel & Machizawa, 2004, Nature; Kappenman et al., 2021, Neuroimage)

## Principles and Operational Procedures

### 1. Biophysical Basis: What Electrodes Actually Record

- ERP inherits the basic recording mechanism of EEG: electrodes obtain an **extracellular potential difference** relative to a reference point, which depends on the transmembrane currents, geometry, and volume conduction of many neural sources. The positive/negative polarity of the averaged ERP can also change with the reference, so excitation or inhibition cannot be read directly from a "negative wave." (Buzsáki et al., 2012, Nat Rev Neurosci; Cohen, 2017, Trends Neurosci)
- The "zero time point" of an event is an experimental marker: for example, the actual refresh of the screen, the arrival of an auditory stimulus at the ear, the closure of a keypress, or the display of feedback. **The moment the experiment software issues a command is not necessarily the moment the physical stimulus truly appears**; errors in trigger codes, display refresh, audio buffering, and hardware synchronization translate into ERP latency biases. (Pütz et al., 2025, STAR Protoc)
- A conventional ERP waveform can be viewed as a time-related mixed-field signal; the same average peak may arise from multiple neural processes occurring at similar times but at different locations, and a single process may produce correlated projections at multiple electrodes. (Michel & Brunet, 2019, Front Neurol; Depuydt et al., 2026, Clin Neurophysiol Pract)

### 2. Classical Averaging and Its Implicit Conditions

In a common simplified formulation, the ERP for one channel under one condition is:

`ERP_condition(t) = (1 / N) × Σ EEG_trial_i(t)`

Here `N` is the number of retained trials and `t` is the time relative to the event; this means **averaging across trials at the same time point**. If event-related components are sufficiently consistent in time and other random fluctuations are approximately uncorrelated, averaging can improve the visibility of the target signal. But the following conditions are frequently violated: (Picton et al., 2000, Psychophysiology; Woldorff, 1993, Psychophysiology; Smith & Kutas, 2015a, Psychophysiology)

1. **Inconsistent timing and latency.** Trial-by-trial variation in the delay of a component broadens the average waveform and reduces its peak amplitude; the "peak time" on the average curve is not necessarily the true peak time of any typical trial. (Kiesel et al., 2008, Psychophysiology)
2. **Event times too dense.** The previous stimulus/response-related potential overlaps with the subsequent target event, and simple segmentation and baseline correction are insufficient to separate them. (Woldorff, 1993, Psychophysiology)
3. **Non-locked ongoing activity can adjust its phase or amplitude in response to events.** Thus the strict interpretation that "ERP is an additional new current" does not necessarily hold. (Makeig et al., 2002, Science)
4. **Contamination is not random.** Eye movements, blinks, response EMG, and task conditions can be highly correlated, so artifacts do not cancel out naturally through averaging. (Jung et al., 2000, Psychophysiology; Kappenman & Luck, 2010, Psychophysiology)
5. **Statistical independence is often misjudged.** Multiple electrodes and multiple trials are not equivalent to multiple independent subjects; when the number of error responses differs between individuals, reliability estimates need particular care with unequal trial counts. (Ellis et al., 2024, Psychometrika)

### 3. Recommended Experimental Design and Analysis Workflow

1. **Define the scientific question and primary components first.** Before the experiment, state whether the goal is to compare stimulus processing, error monitoring, semantic integration, working memory, or feedback learning. Pre-select the event types, condition contrasts, scalp ROI/electrodes, time windows, measures, and primary statistical model for the main outcomes. (Picton et al., 2000, Psychophysiology; Luck & Gaspelin, 2017, Psychophysiology)
2. **Design conditions that distinguish competing explanations.** Control stimulus physical properties, rarity, serial position, response requirements, gaze/auditory input, and fatigue; MMN studies need particular attention to adaptation controls for deviant stimuli, and language ERPs need matching of factors such as word frequency and predictability. (Näätänen et al., 2007, Clin Neurophysiol; Kutas & Hillyard, 1980, Science)
3. **Calibrate actual event timing.** Use hardware triggers; where necessary, verify screen and acoustic delays with a photodiode/sound sensor, and record keypress times and the task script. Avoid treating software timestamps as already-verified physical stimulus onsets. (Pütz et al., 2025, STAR Protoc)
4. **Acquire the complete raw EEG and auxiliary signals.** Choose an EEG electrode layout, reference, sampling rate, and front-end filtering that match the scientific question; record EOG, possible EMG, bad channels, environmental noise, and any deviations from the protocol. (Keil et al., 2014, Psychophysiology; Kappenman & Luck, 2010, Psychophysiology)
5. **Quality review and preprocessing.** Preserve the raw files, flag noisy/saturated channels and interpolate where necessary; document re-referencing, filters, bad trials, and the strategy for rejecting ICA components. A uniform "hard impedance value" should not replace system-specific noise checks. (Delorme & Makeig, 2004, J Neurosci Methods; Jung et al., 2000, Psychophysiology; Kappenman & Luck, 2010, Psychophysiology)
6. **Choose segmentation, baseline, and models.** Form epochs from the signal around events; average waveforms suit designs with well-isolated events and well-balanced trials. Baseline should not mechanically replace drift control; under reasonable assumptions the baseline can also be included as a model covariate. Dense natural tasks or eye-movement events can use rERP / deconvolution / unfold to correct overlap. (Alday, 2019, Psychophysiology; Smith & Kutas, 2015b, Psychophysiology; Ehinger & Dimigen, 2019, PeerJ)
7. **Quantify amplitude and latency.** One can report pre-defined window mean voltage, condition differences, area/peak amplitude, and peak latency; at lower signal-to-noise ratios **window means are often more stable than arbitrarily selected maximum peaks**, and for latency comparisons methods such as fractional area or jackknife can be considered with corresponding statistical inference corrected. (Kiesel et al., 2008, Psychophysiology; Luck & Gaspelin, 2017, Psychophysiology)
8. **Statistics and robustness checks.** Use appropriate multiple-comparison methods for exploratory comparisons across many time points/electrodes; if cluster permutation is used, interpret results at the cluster/overall level. Recheck results with reasonable alternative parameters, independent samples, and public data. (Maris & Oostenveld, 2007, J Neurosci Methods; Groppe et al., 2011a, Psychophysiology; Sassenhagen & Draschkow, 2019, Psychophysiology)
9. **Report completely.** Preserve task scripts, event tables, raw and derived EEG data, filter parameters, rejection rules, number of trials retained per condition, software versions, and the distinction between primary and exploratory analyses; EEG-BIDS, ERP CORE, and ARTEM-IS for ERP can serve as practical references rather than mandatory software checklists. (Pernet et al., 2019, Sci Data; Kappenman et al., 2021, Neuroimage; Šoškić et al., 2025, Psychophysiology)

### 4. Results-Reporting Template: From Observed Measures to Moderate Inference

| Observation | Claim That Can Be Supported | Claim That Should Not Be Overstated |
| --- | --- | --- |
| Larger positive amplitude after a stimulus | Greater voltage difference within a specified reference, channel, and time window | Increased "neuronal excitation strength" in the corresponding brain region |
| N400 condition difference | In a language task, variables such as context and lexical expectancy are associated with ERP changes | Proves that language comprehension is entirely composed of prediction |
| Delayed ERP peak | A difference in waveform latency under that measurement rule | Any single cognitive stage necessarily lasted longer by the same amount |
| Significant ERP time–electrode cluster | A condition effect detected under global/cluster statistical testing | The first significant point of the cluster is the precise onset of the brain process |
| N2pc, LRP, or CDA lateralized change | A task-related scalp hemispheric difference has changed | A particular cell group or exact anatomical source has been measured |
| Successful single-trial ERP classification | Certain event labels can be predicted under the data split and protocol used | Direct readout of mental content or establishment of a causal mechanism |

(Methodological inferences from Picton et al., 2000, Psychophysiology; Luck & Gaspelin, 2017, Psychophysiology; Sassenhagen & Draschkow, 2019, Psychophysiology; Kessler et al., 2025, Commun Biol.)

## What Can It Answer, and What Can It Not?

### Questions It Can Answer Fairly Directly

- **"How does the time course of the potential difference change after a precisely markable event?"** One can compare the mean potential, amplitude, scalp distribution, and latency of ERPs across conditions, but all chosen electrodes and windows should be indicated. (Picton et al., 2000, Psychophysiology; Keil et al., 2014, Psychophysiology)
- **"Does a task variable change event-related processing?"** For example, ERP differences can be measured under experimental manipulations such as stimulus rarity, contextual violation, error occurrence, and attentional location; whether they correspond to specific psychological mechanisms requires testing with competing paradigms. (Sutton et al., 1965, Science; Hillyard et al., 1973, Science; Kutas & Hillyard, 1980, Science; Gehring et al., 1993, Psychol Sci)
- **"Are there reproducible differences in the relative timing of certain cognitive processes?"** Pre-defined latency measures can show condition changes; the premise is correction for event-trigger bias, filtering, waveform shape, and signal-to-noise ratio. (Kiesel et al., 2008, Psychophysiology; Tanner et al., 2015, Psychophysiology)
- **"Can characteristic components in classical paradigms be measured again with the same protocol?"** Standardized tasks and open data make independent recomputation/replication more feasible, but generalization across ages, devices, and laboratories must be verified separately. (Kappenman et al., 2021, Neuroimage; Šoškić et al., 2025, Psychophysiology)

### Questions ERP Alone Cannot Answer

1. **Unique brain-source location and single-cell type.** A single peak is formed by projections from widespread and overlapping current sources; source reconstruction depends on electrode positions, head models, and inverse-solution priors; a negative ERP is not equivalent to "inhibitory neuronal activity." (Buzsáki et al., 2012, Nat Rev Neurosci; Michel & Brunet, 2019, Front Neurol)
2. **A unique psychological process or computational mechanism.** N400, P300, and ERN can respond to multiple types of variables in different tasks; similar waveform shapes do not imply identical underlying circuits. (Polich, 2007, Clin Neurophysiol; Cohen, 2017, Trends Neurosci)
3. **Strict causal necessity/sufficiency.** Condition contrasts can show statistical effects between randomized manipulations and outcomes, but "the circuit that generates an ERP is a necessary condition for behavior" usually also requires localization and targeted manipulation; ERP–behavior correlation alone cannot determine the direction of causality between brain regions. (Michel & Brunet, 2019, Front Neurol)
4. **The exact direction of transmission between brain regions, the pathway, or the information content.** Scalp potentials are subject to volume conduction and common-source projection; similar timing does not necessarily constitute information transfer. (Buzsáki et al., 2012, Nat Rev Neurosci)
5. **An individual clinical diagnosis based solely on P300, N400, or ERN.** Group-average results, task specificity, and individual measurement reliability are not equivalent; use as an individual biomarker requires independent normative samples, test–retest across days, and prospective validation. (Ellis et al., 2024, Psychometrika; Boudewyn et al., 2018, Psychophysiology)

### Parallel Evidence on Key Interpretive Controversies

**Is the average ERP phase resetting or additional evoked activity?** Makeig and colleagues provided evidence for a phase-adjustment contribution using visual ERP analysis; 2026 time-/frequency-domain source-imaging studies observed different forms of shared or non-shared sources across components and frequency bands. Both support the view that **mechanisms may coexist and depend on the specific component and modeling approach**, and it is inappropriate to replace all ERPs with a single explanation. (Makeig et al., 2002, Science; Depuydt et al., 2026, Clin Neurophysiol Pract)

**Can N400 prove that readers pre-activated the specific phonological form of the next word?** DeLong and colleagues reported graded probabilistic pre-activation from ERP responses to English a/an articles and nouns; Nieuwland and colleagues then conducted preregistered direct replications across multiple laboratories, reproducing the noun-related effect but not robustly reproducing the article effect. Thus "readers often pre-activate complete phonological forms" cannot be treated as solid consensus on the basis of the original study alone, nor should it be used to deny all forms of language prediction. (DeLong et al., 2005, Nat Neurosci; Nieuwland et al., 2018, eLife)

**Must early attentional differences be sensory-processing gain?** Hillyard and colleagues reported attentional enhancement of auditory N1, while Näätänen and colleagues proposed different component-overlap interpretations under different paradigm conditions, indicating that validation at the design level is still required between "amplitude change" and a "specific sensory gating mechanism." (Hillyard et al., 1973, Science; Näätänen et al., 1978, Acta Psychol)

**Does a statistically significant cluster equal the precise moment the effect occurs?** No. Cluster permutation provides multiple-comparison control and overall evidence, but does not assign a separate onset-time confidence interval to the boundary sample points of the cluster. (Maris & Oostenveld, 2007, J Neurosci Methods; Sassenhagen & Draschkow, 2019, Psychophysiology)

## Spatial and Temporal Scales and Applicable Subjects

### Time and Frequency

- **Sampling and time marking:** High-frequency sampling preserves millisecond-scale temporal information, but display timing, filtering, trial latency jitter, and statistical smoothing limit inferential precision. The typical component names of tens to hundreds of milliseconds are conventional paradigm labels and cannot be treated as fixed absolute clocks for every individual. (Picton et al., 2000, Psychophysiology; Pütz et al., 2025, STAR Protoc; Kiesel et al., 2008, Psychophysiology)
- **Peak measurement and information processing:** ERP peak times are affected by the overlap of multiple underlying components; observing a peak-time difference does not equal a change in processing duration. Appropriate averaging windows, area, and latency estimation methods depend on the research purpose and signal-to-noise ratio. (Kiesel et al., 2008, Psychophysiology)
- **Time–frequency complementarity:** Classical ERP focuses on event-locked voltage, whereas event-related synchronization/desynchronization, time–frequency power, and phase can reveal different dynamics; narrowband peaks, aperiodic background, and waveform shape should not be conflated. (Donoghue et al., 2020, Nat Neurosci; Depuydt et al., 2026, Clin Neurophysiol Pract)

### Space

- **Electrode spacing in scalp ERP is not the same as intracerebral spatial resolution.** One brain source can produce projections at multiple locations, and multiple sources may cancel each other; more electrodes can provide more constraints but do not guarantee a unique inverse solution. (Buzsáki et al., 2012, Nat Rev Neurosci; Michel & Brunet, 2019, Front Neurol)
- Individualized head models, anatomical MRI, source estimation, or intracranial electrophysiology can add constraints on candidate sources, but "source estimation" remains a **model-dependent interpretation**, different from directly observing single-cell activity in tissue. (Michel & Brunet, 2019, Front Neurol; Depuydt et al., 2026, Clin Neurophysiol Pract)

### Applicable Subjects and Experimental Contexts

| Scenario | Main Use | Limitations and Necessary Conditions |
| --- | --- | --- |
| Sensory/attention experiments in healthy adults | Timing comparisons of P1/N1, N2pc, P3, etc. | Precise stimulus timing, balanced trials, and eye-movement control |
| Reading, speech, and language comprehension | N400 and other responses to context and lexical factors | Stimulus length, word frequency, probability, reading pace, eye movements, and overlap |
| Face and social perception | N170 and related late components | Low-level visual differences, experience, and attentional strategies may be confounded |
| Visual working memory and motor responses | CDA, LRP, ERN, etc. | Need lateralization controls, response balancing, and enough valid trials |
| Children, older adults, and clinical samples | Non-invasive observation and longitudinal studies | Age differences, available trial count, noise, and normative samples |
| Natural reading, interaction, and eye-tracking EEG | Using regression-based ERP to examine complex overlapping events | Accurate event coding, identifiable design matrix, and eye-movement modeling |
| ERP decoding and research-tool development | Training predictive models on single-trial data | Train/test separation and assessment of artifact leakage |

(Applicable scenarios based on Kappenman et al., 2021, Neuroimage; Ehinger & Dimigen, 2019, PeerJ; Ellis et al., 2024, Psychometrika; Kessler et al., 2025, Commun Biol, among other sources.)

## Quality Control and Typical Artifacts

### Questions Most Worth Putting on a Pre-Review Checklist

| Artifact / Analytical Degree of Freedom | Typical Misjudgment | Control and Reporting Requirements |
| --- | --- | --- |
| **Stimulus timestamp inconsistent with real display/sound onset** | False latency differences and incorrect claims of "earlier processing" | Hardware-verify physical output; measure and report fixed and variable delays |
| **Blinks, eye movements, facial/temporal muscle activity** | Frontal slow waves, lateralized N2pc, or high-frequency false effects | Synchronized EOG/EMG or eye tracking, component inspection, and condition rejection rates |
| **Reference electrode and re-referencing changes** | Altered polarity and topology, inconsistent amplitudes | Document the original reference and all transformations; check sensitivity to reference |
| **Filter cutoff, order, and phase characteristics** | Spurious ERP peaks, pre-event negativity, and time shifts | Inspect unfiltered waveforms and perform reasonable parameter-sensitivity analyses |
| **Overlap of previous stimulus/response with target event** | Mistaking the tail wave of a previous event for the current ERP | Optimize ISI / trial design and use regression deconvolution where necessary |
| **Traditional baseline window contaminated by condition differences** | Artificially altered ERP amplitude between trials/groups | Check baseline voltage; consider switching to GLM covariates |
| **Single-trial latency jitter and unequal trial counts across conditions** | Peaks depressed by averaging and false group differences | Compare retained trial counts, delays, and single-trial quality across conditions |
| **ICA or automatic artifact rejection deleting real components** | Loss of genuine neural components and condition imbalance | Keep components and rejection lists; inspect spatiotemporal/frequency features |
| **Post hoc selection of electrodes and time windows based on significance** | Greatly inflated effects and false positives | Preregister ROI/windows; exploratory analyses must state multiple-testing correction |
| **Cluster-permutation inference overreach** | Treating the cluster onset point as the precise processing onset | Report cluster-level results and their spatiotemporal extent; avoid point-level conclusions |
| **Software and preprocessing pipeline differences** | Absolute potential differences and decoding accuracy change with pipeline | Record software version and every parameter; recompute and check alternative pipelines |
| **Treating decoding accuracy as evidence of brain source** | Classifier distinguishes labels via eye movements or other artifacts | Artifact-independent tests, cross-session validation, and interpretability checks |

Original evidence and methodological recommendations for artifact control: (Kappenman & Luck, 2010, Psychophysiology; Jung et al., 2000, Psychophysiology; Widmann et al., 2015, J Neurosci Methods; Tanner et al., 2015, Psychophysiology; Woldorff, 1993, Psychophysiology; Alday, 2019, Psychophysiology; Luck & Gaspelin, 2017, Psychophysiology; Kessler et al., 2025, Commun Biol)

### Test–Retest Reliability, Statistical Power, and Cross-Software Results Must Be Discussed Separately

1. **"A stable ERP waveform" does not equal "a detectable group difference."** Boudewyn and colleagues showed through simulations that power depends on the number of participants, trials per condition, effect size, noise, and whether the study uses within- or between-group comparisons; there is no fixed minimum trial count valid across all ERP components. (Boudewyn et al., 2018, Psychophysiology)
2. **Error-related components have a distinctive trial-count problem.** When error rates vary across individuals, the number of usable ERN/Pe trials differs, and reliability estimation cannot mechanically apply a model with a fixed trial count. (Ellis et al., 2024, Psychometrika)
3. **Statistical methods themselves have a scope of evidence.** Tests over many time points and electrodes can use cluster statistics or other corrected approaches; Groppe and colleagues' tutorial and simulations discuss such schemes separately, and one cannot claim "every millisecond and every electrode in the cluster is significant." (Groppe et al., 2011a, Psychophysiology; Groppe et al., 2011b, Psychophysiology; Sassenhagen & Draschkow, 2019, Psychophysiology)
4. **Open data does not mean an independent replication has been completed.** ERP CORE provides recomputable paradigms and samples; Kabbara and colleagues reanalyzed the same shared data in multiple software packages and found broadly consistent macroscopic waveforms but sometimes markedly inconsistent absolute voltages. The latter is **analytical reproducibility**, not an independent replication with a new participant cohort. (Kappenman et al., 2021, Neuroimage; Kabbara et al., 2023, Neuroimage Rep)
5. **Classification performance can run counter to physiological validity.** Kessler and colleagues found across multiple preprocessing pipelines in ERP CORE that less artifact correction sometimes improved decoding performance but might reduce interpretability; "higher accuracy" cannot be used as evidence for leaving artifacts uncorrected. (Kessler et al., 2025, Commun Biol)
6. **Methods reporting is a necessary condition for replicability, not an empirical substitute for research findings.** EEG-BIDS improves data structure and ARTEM-IS for ERP standardizes acquisition and analysis metadata; they help later researchers check the work but cannot guarantee that every effect holds. (Pernet et al., 2019, Sci Data; Šoškić et al., 2025, Psychophysiology)
7. **Distinguish conceptual replication, result recomputation, and independent-sample replication.** Reanalyzing the same data with different software is computational recomputation; a different laboratory resampling and testing pre-specified effects is closer to independent replication; interpretation of psychological processes still requires new competing controls. (Nieuwland et al., 2018, eLife; Kabbara et al., 2023, Neuroimage Rep)

**Minimal reporting checklist:** actual stimulus timing, trigger calibration, task and randomization, sample and trial counts, referencing, filters, segmentation/baseline, artifact handling, raw and retained proportions, primary ERP/ROI/time windows, effect sizes and uncertainty, statistics and multiple-comparison scheme, software versions, and study/data-sharing status. Guidelines are used as reporting recommendations and should not be written as if "a certain reporting standard has been experimentally proven optimal for all paradigms." (Picton et al., 2000, Psychophysiology; Keil et al., 2014, Psychophysiology; Šoškić et al., 2025, Psychophysiology)

## Representative Experiments or Applications

### A. From Early Discoveries to Attention, Event Evaluation, and Language Components

**1965: Stimulus uncertainty and late potentials.** Sutton and colleagues compared conditions differing in sensory-modality uncertainty and expectancy correctness, showing that stimulus-related late potentials change with experimental structure; this is an important historical lineage for later P300 research, but it cannot be used to assert that P300 is a single "surprise" calculator. (Sutton et al., 1965, Science; Polich, 2007, Clin Neurophysiol)

**1973 and 1978: Mutual correction in auditory selective attention.** Hillyard and colleagues found enhancement of an early auditory negativity under a specific dichotic selective-attention paradigm; Näätänen and colleagues subsequently reinterpreted the sources of early components under different conditions. Taken together, this shows that ERP can describe task effects in detail while also requiring distinction of overlapping components from competing models such as sensory gain. (Hillyard et al., 1973, Science; Näätänen et al., 1978, Acta Psychol)

**1980: The N400 language-context effect.** Kutas and Hillyard reported a specific late negative waveform elicited by semantically incongruous sentence-final words, laying the foundation for studying word and sentence processing with ERP. This original phenomenon does not mean N400 only detects "semantic errors"; under different stimulus predictability, interpretations such as lexical expectancy and contextual integration must also be considered. (Kutas & Hillyard, 1980, Science)

**P3 and attention/event evaluation.** Polich synthesized responses of P3a/P3b to rarity, task salience, and processing difficulty into cognitive models; as a review it organizes competing mechanisms and is not a causal verification of each mechanism by a single experiment. (Polich, 2007, Clin Neurophysiol)

### B. Faces, Spatial Selection, Motor Preparation, Errors, and Memory

**N170 and faces.** Bentin and colleagues compared normal faces, inverted faces, face parts, and other visual stimuli, demonstrating ERP changes related to human face processing; one must avoid overstating "face-related" as a single specific neuronal population. (Bentin et al., 1996, J Cogn Neurosci)

**N2pc and spatial attention.** Luck and Hillyard used a visual-search task and lateralized potentials to study spatial attentional filtering. This method is suitable for comparing the timing of selection processes, but the lateralized difference wave is still an electrode projection rather than precise source localization. (Luck & Hillyard, 1994, J Exp Psychol Hum Percept Perform)

**ERN and response-error monitoring.** Gehring and colleagues studied response-error-related potentials and their relation to speed–accuracy strategies, supporting an electrophysiological index of error monitoring; but this does not prove that any one source region is necessary for perceiving all types of errors. (Gehring et al., 1993, Psychol Sci)

**CDA and visual working memory.** Vogel and Machizawa observed a relation between lateralized sustained activity and visual short-term memory capacity, providing joint evidence across behavior and EEG; "predicting individual differences" does not mean it explains the mechanism of all memory differences. (Vogel & Machizawa, 2004, Nature)

**MMN and auditory change detection.** Näätänen and colleagues' review brings together different auditory deviance paradigms, cross-method sources, and theories of change detection; it is necessary to clearly distinguish lower-level explanations based on stimulus adaptation from higher-level explanations of rules/prediction. (Näätänen et al., 2007, Clin Neurophysiol)

### C. Independent Replication of Controversial Results

DeLong and colleagues found that noun and article predictability in English sentence reading was related to N400 and proposed an interpretation of pre-activation of specific word forms; Nieuwland and colleagues conducted a preregistered direct replication across laboratories: **the noun effect was replicated, but the article effect was not as robust as in the original study**. This case should serve as an important teaching example for the methods node: what determines the meaning of "replication" is the research object, operationalized measures, preregistration, and independent sampling, not the number of papers. (DeLong et al., 2005, Nat Neurosci; Nieuwland et al., 2018, eLife)

### D. ERP Source Mechanisms and New Measurement Frameworks

**Mechanisms generating the average waveform.** Makeig and colleagues analyzed the contribution of phase adjustment to evoked responses in a visual selective-attention task; in 2026 Depuydt and colleagues analyzed different components using time-/frequency-domain source estimation in simulations and real EEG. New research provides additional constraints for comparing sources, but its model estimates still cannot eliminate the EEG inverse problem or prove that a single mechanism accounts for all ERPs. (Makeig et al., 2002, Science; Depuydt et al., 2026, Clin Neurophysiol Pract)

**Open paradigms and parameter choice.** ERP CORE compiles paradigms and processing pipelines for commonly used components, while the 2025 ARTEM-IS for ERP focuses more on researchers reporting complete acquisition, preprocessing, and analysis choices; the two are complementary reproducible infrastructure. (Kappenman et al., 2021, Neuroimage; Šoškić et al., 2025, Psychophysiology)

**Preprocessing and modern decoding.** Kessler and colleagues used open ERP data to study how filtering, baseline, re-referencing, and artifact handling change machine-learning accuracy, directly indicating that decoding performance should not be the sole optimization criterion for physiological analysis pipelines; if the goal is to identify ERP components, waveform fidelity and the boundaries of neural interpretation still need to be documented. (Kessler et al., 2025, Commun Biol)

## Relationships with Other Methods

| Method / Analysis | Relationship and Complementarity with ERP | What Cannot Be Simply Substituted |
| --- | --- | --- |
| **[[TBF-BS/EN/03_Methods and Models/Neural Activity Measurement/Electroencephalography\|Electroencephalography]] (EEG)** | ERP is usually derived directly from continuous EEG data; EEG can also analyze state/non-locked activity | ERP is an event-aligned analysis paradigm, not a new physical sensor |
| **Local field potential (LFP)** | Intracranial local potentials can be used to compare event-locked population activity and oscillations | Scalp ERP lacks the local-contact geometry of LFP, and amplitudes cannot be directly interchanged |
| **Neuropixels / spike sorting** | Can jointly examine cell firing and population field dynamics at specific events | ERP cannot individually identify the real neurons that generate the waveform |
| **MEG event-related fields (ERF)** | Also suitable for studying fast event-related activity and can add constraints on source orientation | Electromagnetic-field measurements and head-model sensitivities differ |
| **ECoG / sEEG event-related potentials** | Clinical intracranial electrodes can provide waveforms closer to certain cortical/deep sources | Implantation sites are determined by clinical needs; this population cannot be generalized to normal individuals |
| **fMRI / structural MRI** | BOLD and structural maps add constraints for candidate networks or ERP source modeling | BOLD time courses are not equivalent to neural potential time courses |
| **Time-frequency/phase analysis** | Helps distinguish the relation between ongoing activity phase/power changes and the average ERP | Spectral power/phase is not an ERP component itself |
| **Regression-based ERP / deconvolution** | Can handle overlap and covariates in dense events, continuous stimulation, and natural reading | Depends on model design and temporal variation; cannot eliminate all confounds |
| **Eye tracking, EOG, EMG, and behavioral measures** | Exclude eye/muscle artifacts and understand actual response times and state | Do not independently prove the brain source of a given ERP |
| **Targeted interventions and lesion/pharmacological experiments** | Add causal constraints on whether an observable ERP participates in a function | Observing an ERP difference alone does not constitute proof of necessity/sufficiency |

(Cross-method comparisons based on Buzsáki et al., 2012, Nat Rev Neurosci; Michel & Brunet, 2019, Front Neurol; Smith & Kutas, 2015b, Psychophysiology; Ehinger & Dimigen, 2019, PeerJ; Depuydt et al., 2026, Clin Neurophysiol Pract)

**Node-splitting principle for The Brain Forest:** EEG is an observation method, ERP is an event-related analysis method; N400/P300/MMN/N2pc/ERN are observation components defined by experiments; constraints reusable across topics such as "statistical clusters do not represent exact time points" can be placed under the Evidence and Reasoning Axis. Adjacent concepts should not be merged into one type just because they co-occur in the EEG literature. (Picton et al., 2000, Psychophysiology; Šoškić et al., 2025, Psychophysiology)

## Related Nodes

| Candidate Related Node | Relationship | Verification / Splitting Suggestion |
| --- | --- | --- |
| [[TBF-BS/EN/03_Methods and Models/Neural Activity Measurement/Electroencephalography\|Electroencephalography]] | ERP is derived mainly from continuous EEG recordings | Check existing file paths and canonical titles |
| Local field potential | Shares the physical basis of neural electric fields; can be compared with event-locked population responses | Note the geometric difference between intracranial and scalp measurements |
| Neuropixels electrode | Combines spike/LFP with event-related population signals | Verify whether the original node has been published |
| Functional magnetic resonance imaging | ERP processing timing complements BOLD network-scale measures | Must distinguish direct potentials from blood-oxygenation proxy measures |
| N400 / P300 / mismatch negativity (MMN) | Cognitive/perceptual components and their operational definitions | Consider separate concept nodes |
| N170 / N2pc / ERN / CDA / LRP | Indices of faces, attention, errors, memory, and response preparation | First check for existing synonym nodes |
| EEG source localization | Spatial inverse solution and head models for ERP | Suitable as an independent data-analysis-method node |
| Time–frequency analysis / phase resetting | Competing analyses of ERP generation mechanisms | Method and mechanistic interpretation should be distinguished |
| ERP deconvolution / regression-based ERP | Handling rapid consecutive events, covariates, and overlap | Suggest placing under data-analysis methods |
| Independent component analysis (ICA) | Signal decomposition and eye/muscle artifact control | Do not equate statistical components with single neurons |
| [[TBF-BS/EN/04_Evidence and Reasoning/Evidence Quality/Reproducibility\|Reproducibility]] / statistical power / multiple comparisons | Cross-study evidence quality and inference rules | Do not copy each criterion into contradictory versions |
| Brain–computer interface / clinical neuroelectrophysiology | Application and translation of event-related features | Assess whether it belongs under the Applications and Translation Axis |

## References

The main text uses `(Author et al., Year, Journal abbreviation)`; for two-author papers both surnames are retained. For **two papers published by the same author group in the same year**, `2015a/2015b` and `2011a/2011b` are used to distinguish them. References are grouped in the order "biophysics, measurement, and standards → processing, statistics, and replication → original cognitive/mechanistic studies." The DOIs in the table are all permanent entries; the source-type label indicates what evidence a source can provide, and reviews or recommendations cannot replace original experimental findings.

### A. Biophysics, ERP Definitions, Research Standards, and Recent Methods

| In-text citation | Authors, year, full paper title | Journal, volume/pages | DOI / permanent link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Buzsáki et al., 2012, Nat Rev Neurosci) | Buzsáki G, Anastassiou CA, Koch C (2012). The origin of extracellular fields and currents — EEG, ECoG, LFP and spikes. | Nat Rev Neurosci 13:407–420 | [DOI](https://doi.org/10.1038/nrn3241) | Biophysical review | Explains field potentials, transmembrane currents, and geometry/synchrony; does not allow unique inference of cell type from a single scalp peak. |
| (Cohen, 2017, Trends Neurosci) | Cohen MX (2017). Where Does EEG Come From and What Does It Mean? | Trends Neurosci 40:208–218 | [DOI](https://doi.org/10.1016/j.tins.2017.02.004) | Explanatory/perspective review | Emphasizes the inferential gap between EEG waveforms and specific microcircuit mechanisms; not a unified generation theory for all components. |
| (Picton et al., 2000, Psychophysiology) | Picton TW, Bentin S, Berg P, et al. (2000). Guidelines for using human event-related potentials to study cognition: recording standards and publication criteria. | Psychophysiology 37:127–152 | [DOI](https://doi.org/10.1111/1469-8986.3720127) | ERP recording and reporting guidelines | Defines experimental reporting items and comparability; methodological recommendations are not empirical results of any single experiment. |
| (Keil et al., 2014, Psychophysiology) | Keil A, Debener S, Gratton G, et al. (2014). Committee report: Publication guidelines and recommendations for studies using electroencephalography and magnetoencephalography. | Psychophysiology 51:1–21 | [DOI](https://doi.org/10.1111/psyp.12147) | Committee report | Emphasizes transparency in measurement, preprocessing, and interpretation; must be combined with task and instrument specifics. |
| (Kappenman et al., 2021, Neuroimage) | Kappenman ES, Farrens JL, Zhang W, Stewart AX, Luck SJ (2021). ERP CORE: An open resource for human event-related potential research. | Neuroimage 225:117465 | [DOI](https://doi.org/10.1016/j.neuroimage.2020.117465) | Open data and standard paradigms | Open paradigms, data, and pipelines for seven ERP components; the original sample is not sufficient validation across populations. |
| (Šoškić et al., 2025, Psychophysiology) | Šoškić A, Ković V, Algermissen J, et al. (2025). ARTEM-IS for ERP: Agreed Reporting Template for EEG Methodology—International Standard for Event-Related Potential Experiments. | Psychophysiology 62:e70187 | [DOI](https://doi.org/10.1111/psyp.70187) | [[TBF-BS/EN/04_Evidence and Reasoning/Evidence Quality/Reproducibility\|Reproducibility]] reporting framework | Encourages reporting of acquisition and analysis choices; standardized metadata does not directly improve the validity of a given experiment. |
| (Pütz et al., 2025, STAR Protoc) | Pütz C, Span M, Lorist M (2025). Protocol for designing, conducting, and analyzing event-related potentials in human participants. | STAR Protoc 6:103835 | [DOI](https://doi.org/10.1016/j.xpro.2025.103835) | Reproducible experimental protocol | Presents task, acquisition, and preprocessing procedures in detail; example settings should not be applied as fixed thresholds for all ERPs. |
| (Michel & Brunet, 2019, Front Neurol) | Michel CM, Brunet D (2019). EEG Source Imaging: A Practical Review of the Analysis Steps. | Front Neurol 10:325 | [DOI](https://doi.org/10.3389/fneur.2019.00325) | Source localization methods review | Reviews forward head models and inverse-solution steps; ERP scalp topology cannot be taken directly as an exact source location. |
| (Depuydt et al., 2026, Clin Neurophysiol Pract) | Depuydt E, De Letter M, van Mierlo P (2026). Disentangling Event-Related Potential and Oscillatory Sources using Time- and Frequency-Domain Source Imaging. | Clin Neurophysiol Pract 11:103–114 | [DOI](https://doi.org/10.1016/j.cnp.2026.01.007) | Simulation and method comparison experiment | Compares time-/frequency-domain source estimates across several ERPs; does not prove that all ERPs arise only from phase resetting or a single oscillator. |

### B. Original Processing Methods, Statistical Inference, Open Data, and Reproducibility

| In-text citation | Authors, year, full paper title | Journal, volume/pages | DOI / permanent link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Kappenman & Luck, 2010, Psychophysiology) | Kappenman ES, Luck SJ (2010). The effects of electrode impedance on data quality and statistical significance in ERP recordings. | Psychophysiology 47:888–904 | [DOI](https://doi.org/10.1111/j.1469-8986.2010.01009.x) | Original quality-control experiment | Impedance interacts with temperature/humidity, amplifiers, and noise to affect ERP signal-to-noise ratio; no universal impedance threshold independent of equipment exists. |
| (Delorme & Makeig, 2004, J Neurosci Methods) | Delorme A, Makeig S (2004). EEGLAB: an open source toolbox for analysis of single-trial EEG dynamics including independent component analysis. | J Neurosci Methods 134:9–21 | [DOI](https://doi.org/10.1016/j.jneumeth.2003.10.009) | Software and analysis methods | Supports trial analysis, ICA, etc.; software default parameters do not guarantee robust conclusions. |
| (Jung et al., 2000, Psychophysiology) | Jung TP, Makeig S, Humphries C, et al. (2000). Removing electroencephalographic artifacts by blind source separation. | Psychophysiology 37:163–178 | [DOI](https://doi.org/10.1111/1469-8986.3720163) | Original artifact-removal method | ICA can help separate artifacts such as eye movements; deleting components may also lose brain-source signals. |
| (Widmann et al., 2015, J Neurosci Methods) | Widmann A, Schröger E, Maess B (2015). Digital filter design for electrophysiological data – a practical approach. | J Neurosci Methods 250:34–46 | [DOI](https://doi.org/10.1016/j.jneumeth.2014.08.002) | Filtering methods and practical recommendations | Clarifies transition bands, phase, and edge distortion; a filtered peak is not a new event from a neural source. |
| (Tanner et al., 2015, Psychophysiology) | Tanner D, Morgan-Short K, Luck SJ (2015). How inappropriate high-pass filters can produce artifactual effects and incorrect conclusions in ERP studies of language and cognition. | Psychophysiology 52:997–1009 | [DOI](https://doi.org/10.1111/psyp.12437) | Original experiment and filter sensitivity analysis | Excessively strong high-pass filtering induced spurious peaks in particular language paradigms; thresholds should not be copied without regard to experimental signals. |
| (Woldorff, 1993, Psychophysiology) | Woldorff MG (1993). Distortion of ERP averages due to overlap from temporally adjacent ERPs: analysis and correction. | Psychophysiology 30:98–119 | [DOI](https://doi.org/10.1111/j.1469-8986.1993.tb03209.x) | ERP overlap methodology study | Waveforms from closely spaced stimuli can superimpose; averaging cannot automatically isolate the target event. |
| (Smith & Kutas, 2015a, Psychophysiology) | Smith NJ, Kutas M (2015). Regression-based estimation of ERP waveforms: I. The rERP framework. | Psychophysiology 52:157–168 | [DOI](https://doi.org/10.1111/psyp.12317) | Regression ERP method I | Extends traditional averaging into a regression model; still limited by event timing and modeling assumptions. |
| (Smith & Kutas, 2015b, Psychophysiology) | Smith NJ, Kutas M (2015). Regression-based estimation of ERP waveforms: II. Nonlinear effects, overlap correction, and practical considerations. | Psychophysiology 52:169–181 | [DOI](https://doi.org/10.1111/psyp.12320) | Regression ERP method II | Analyzes nonlinear covariates and event overlap; regression cannot eliminate unmeasured confounds. |
| (Ehinger & Dimigen, 2019, PeerJ) | Ehinger BV, Dimigen O (2019). Unfold: an integrated toolbox for overlap correction, non-linear modeling, and regression-based EEG analysis. | PeerJ 7:e7838 | [DOI](https://doi.org/10.7717/peerj.7838) | Reusable analysis tool | Corrects temporal overlap and nonlinear changes in natural settings; results depend on the regression design matrix. |
| (Alday, 2019, Psychophysiology) | Alday PM (2019). How much baseline correction do we need in ERP research? Extended GLM model can replace baseline correction while lifting its limits. | Psychophysiology 56:e13451 | [DOI](https://doi.org/10.1111/psyp.13451) | Methodological comparison | Baseline can be a model covariate; this does not mean traditional baseline correction should be prohibited in every design. |
| (Kiesel et al., 2008, Psychophysiology) | Kiesel A, Miller J, Jolicœur P, Brisson B (2008). Measurement of ERP latency differences: a comparison of single-participant and jackknife-based scoring methods. | Psychophysiology 45:250–274 | [DOI](https://doi.org/10.1111/j.1469-8986.2007.00618.x) | Simulation and measurement comparison | Compares peak/onset latency estimates; a peak shift need not mean the neural processing itself slowed. |
| (Luck & Gaspelin, 2017, Psychophysiology) | Luck SJ, Gaspelin N (2017). How to get statistically significant effects in any ERP experiment (and why you shouldn't). | Psychophysiology 54:146–157 | [DOI](https://doi.org/10.1111/psyp.12639) | Statistical flexibility and methodological demonstration | Shows that post hoc ROI/window selection increases false positives; "significance achieved" is not the sole quality criterion. |
| (Boudewyn et al., 2018, Psychophysiology) | Boudewyn MA, Luck SJ, Farrens JL, Kappenman ES (2018). How many trials does it take to get a significant ERP effect? It depends. | Psychophysiology 55:e13049 | [DOI](https://doi.org/10.1111/psyp.13049) | Simulation statistical power study | Trial count, participant count, effect size, and noise jointly determine power; there is no universal minimum trial count. |
| (Groppe et al., 2011a, Psychophysiology) | Groppe DM, Urbach TP, Kutas M (2011). Mass univariate analysis of event-related brain potentials/fields I: A critical tutorial review. | Psychophysiology 48:1711–1725 | [DOI](https://doi.org/10.1111/j.1469-8986.2011.01273.x) | Multivariate statistics tutorial review | Helps choose multiple-comparison strategies; every sample point in a significant cluster cannot be called independently significant. |
| (Groppe et al., 2011b, Psychophysiology) | Groppe DM, Urbach TP, Kutas M (2011). Mass univariate analysis of event-related brain potentials/fields II: Simulation studies. | Psychophysiology 48:1726–1737 | [DOI](https://doi.org/10.1111/j.1469-8986.2011.01272.x) | Statistical simulation study | Compares testing strategies under specific simulations; real data still require checking assumptions such as exchangeability. |
| (Maris & Oostenveld, 2007, J Neurosci Methods) | Maris E, Oostenveld R (2007). Nonparametric statistical testing of EEG- and MEG-data. | J Neurosci Methods 164:177–190 | [DOI](https://doi.org/10.1016/j.jneumeth.2007.03.024) | Original cluster-permutation statistics method | Provides multiple-comparison control for high-dimensional data; cluster-level significance is not exact source/onset-point significance. |
| (Sassenhagen & Draschkow, 2019, Psychophysiology) | Sassenhagen J, Draschkow D (2019). Cluster-based permutation tests of MEG/EEG data do not establish significance of effect latency or location. | Psychophysiology 56:e13335 | [DOI](https://doi.org/10.1111/psyp.13335) | Statistical inference boundaries | Clarifies that cluster permutation cannot precisely declare the onset millisecond or spatial coordinates of an effect. |
| (Pernet et al., 2019, Sci Data) | Pernet CR, Appelhoff S, Gorgolewski KJ, et al. (2019). EEG-BIDS, an extension to the brain imaging data structure for electroencephalography. | Sci Data 6:103 | [DOI](https://doi.org/10.1038/s41597-019-0104-8) | Data organization standard | Improves metadata interoperability for cross-study recomputation; format compliance does not mean results have been independently replicated. |
| (Kabbara et al., 2023, Neuroimage Rep) | Kabbara A, Forde N, Maumet C, Hassan M (2023). Successful reproduction of a large EEG study across software packages. | Neuroimage Rep 3:100169 | [DOI](https://doi.org/10.1016/j.ynirp.2023.100169) | Cross-software-pipeline reproduction study | Overall results of shared EEG converge across software but absolute voltages can differ; not a new independent-sampling replication. |
| (Ellis et al., 2024, Psychometrika) | Ellis JL, Sijtsma K, de Groot K, Groenen PJF (2024). [[TBF-BS/EN/04_Evidence and Reasoning/Evidence Quality/Reliability\|Reliability]] Theory for Measurements with Variable Test Length, Illustrated with ERN and Pe Collected in the Flanker Task. | Psychometrika 89:1280–1303 | [DOI](https://doi.org/10.1007/s11336-024-09982-5) | Statistical measurement reliability study | Addresses reliability calculations when error-trial counts are unequal; not external validation of an indicator for a disease. |
| (Kessler et al., 2025, Commun Biol) | Kessler R, Enge A, Skeide MA (2025). How EEG preprocessing shapes decoding performance. | Commun Biol 8:1039 | [DOI](https://doi.org/10.1038/s42003-025-08464-3) | Multi-preprocessing-path analysis of open data | Studies decoding sensitivity to preprocessing based on ERP CORE; high accuracy may arise from artifacts. |
| (Donoghue et al., 2020, Nat Neurosci) | Donoghue T, Haller M, Peterson EJ, et al. (2020). Parameterizing neural power spectra into periodic and aperiodic components. | Nat Neurosci 23:1655–1665 | [DOI](https://doi.org/10.1038/s41593-020-00744-x) | Time-frequency analysis method | Emphasizes that periodic peaks and aperiodic spectral background cannot be conflated; mainly accompanies EEG analysis rather than defining ERP. |

### C. Classic Components, Competing Mechanisms, and Cross-Laboratory Replication

| In-text citation | Authors, year, full paper title | Journal, volume/pages | DOI / permanent link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Sutton et al., 1965, Science) | Sutton S, Braren M, Zubin J, John ER (1965). Evoked-potential correlates of stimulus uncertainty. | Science 150:1187–1188 | [DOI](https://doi.org/10.1126/science.150.3700.1187) | Classic original study | Shows the relation between stimulus uncertainty and late potential changes; P300 is not an exclusive index of a single psychological function. |
| (Hillyard et al., 1973, Science) | Hillyard SA, Hink RF, Schwent VL, Picton TW (1973). Electrical signs of selective attention in the human brain. | Science 182:177–180 | [DOI](https://doi.org/10.1126/science.182.4108.177) | Classic original attention experiment | Under a specific auditory selection task, early negativity is affected by attention; interpretation of the effect depends on the paradigm. |
| (Näätänen et al., 1978, Acta Psychol) | Näätänen R, Gaillard AWK, Mäntysalo S (1978). Early selective-attention effect on evoked potential reinterpreted. | Acta Psychol 42:313–329 | [DOI](https://doi.org/10.1016/0001-6918\(78\)90006-9) | Original replication and competing explanation | Gives different interpretations of early attention effects in different designs; shows that waveforms do not directly specify mechanisms. |
| (Kutas & Hillyard, 1980, Science) | Kutas M, Hillyard SA (1980). Reading senseless sentences: brain potentials reflect semantic incongruity. | Science 207:203–205 | [DOI](https://doi.org/10.1126/science.7350657) | Classic original N400 experiment | Discovered ERP differences for contextually inappropriate words; N400 should not be treated simply as a semantic-error detector. |
| (Polich, 2007, Clin Neurophysiol) | Polich J (2007). Updating P300: an integrative theory of P3a and P3b. | Clin Neurophysiol 118:2128–2148 | [DOI](https://doi.org/10.1016/j.clinph.2007.04.019) | Integrative theoretical review | Distinguishes P3a/P3b and candidate cognitive mechanisms; the theory is not the sole explanation for every P300. |
| (Näätänen et al., 2007, Clin Neurophysiol) | Näätänen R, Paavilainen P, Rinne T, Alho K (2007). The mismatch negativity (MMN) in basic research of central auditory processing: a review. | Clin Neurophysiol 118:2544–2590 | [DOI](https://doi.org/10.1016/j.clinph.2007.04.026) | Auditory MMN review | Summarizes EEG phenomena related to deviance detection; stimulus adaptation must be distinguished from higher-level change-detection explanations. |
| (Bentin et al., 1996, J Cogn Neurosci) | Bentin S, Allison T, Puce A, Perez E, McCarthy G (1996). Electrophysiological Studies of Face Perception in Humans. | J Cogn Neurosci 8:551–565 | [DOI](https://doi.org/10.1162/jocn.1996.8.6.551) | Original face ERP experiment | Established experimental indices of face-related N170; does not prove that all N170 comes only from face-selective neurons. |
| (Luck & Hillyard, 1994, J Exp Psychol Hum Percept Perform) | Luck SJ, Hillyard SA (1994). Spatial filtering during visual search: evidence from human electrophysiology. | J Exp Psychol Hum Percept Perform 20:1000–1014 | [DOI](https://doi.org/10.1037/0096-1523.20.5.1000) | Original N2pc attention study | Provides a basis for lateralized attention indices in visual search; cannot directly determine the precise neural-source location. |
| (Gehring et al., 1993, Psychol Sci) | Gehring WJ, Goss B, Coles MGH, Meyer DE, Donchin E (1993). A neural system for error detection and compensation. | Psychol Sci 4:385–390 | [DOI](https://doi.org/10.1111/j.1467-9280.1993.tb00586.x) | Original error-monitoring ERP experiment | ERN near response errors is related to task demands; error-monitoring mechanisms need additional causal constraints. |
| (Vogel & Machizawa, 2004, Nature) | Vogel EK, Machizawa MG (2004). Neural activity predicts individual differences in visual working memory capacity. | Nature 428:748–751 | [DOI](https://doi.org/10.1038/nature02447) | Original CDA and working memory study | Lateralized sustained activity in visual tasks correlates with memory capacity; cannot be generalized as a capacity measure for all memory systems. |
| (DeLong et al., 2005, Nat Neurosci) | DeLong KA, Urbach TP, Kutas M (2005). Probabilistic word pre-activation during language comprehension inferred from electrical brain activity. | Nat Neurosci 8:1117–1121 | [DOI](https://doi.org/10.1038/nn1504) | Original language-prediction ERP study | Reports predictability effects for articles and nouns; the article effect was not robustly replicated in a large direct replication. |
| (Nieuwland et al., 2018, eLife) | Nieuwland MS, Politzer-Ahles S, Heyselaar E, et al. (2018). Large-scale replication study reveals a limit on probabilistic prediction in language comprehension. | eLife 7:e33468 | [DOI](https://doi.org/10.7554/eLife.33468) | Multi-lab preregistered direct replication | Reproduced the noun effect but not robustly the article effect; this should not be written as a complete denial of all language prediction. |
| (Makeig et al., 2002, Science) | Makeig S, Westerfield M, Jung TP, et al. (2002). Dynamic brain sources of visual evoked responses. | Science 295:690–694 | [DOI](https://doi.org/10.1126/science.1066168) | Original analysis of ERP generation mechanisms | Shows that some visual ERPs can contain contributions from phase adjustments of ongoing rhythms; does not support all components being generated only by phase resetting. |

- **Stratifying original and replication studies:** Label the 1965–2004 classic component observations separately from the 2018 cross-laboratory direct replication and the 2023 cross-software recomputation of shared data; "recomputing the same dataset with different software" is not the same as "multiple laboratories collecting independent samples."
- **The role of recent literature:** The 2025 ARTEM-IS is a reporting framework, the 2025 ERP protocol is a practical tutorial, the 2025 multi-path preprocessing study examines decoding robustness, and the 2026 source-component comparison is a methodological and mechanistic validation. They answer different questions and cannot all be classified as "independent replications."
- **Not a systematic review:** This is a verifiable list of representative references; no systematic literature search, quantitative risk-of-bias assessment, or meta-analysis was performed. Therefore no single "consensus level" is assigned to any cognitive theory.
