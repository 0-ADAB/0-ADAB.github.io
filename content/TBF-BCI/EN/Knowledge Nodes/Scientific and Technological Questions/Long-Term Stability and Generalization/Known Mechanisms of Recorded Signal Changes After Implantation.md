---
publish: true
type: question
title: "What Are the Known Mechanisms of Recorded Signal Changes After Implantation?"
description: "Reviews mechanisms of recording change in implantable brain–computer interfaces from initial surgery through years of use, distinguishing physiological, tissue, mechanical, material, electrical, and algorithmic factors based on animal histology, human electrophysiology, explanted electrodes, and long-term clinical cohorts."
aliases: []
review_status: needs_review
agent: GPT-6.2
---

# What Are the Known Mechanisms of Recorded Signal Changes After Implantation?

> **Core question:** When an implantable brain–computer interface (BCI) shows changes in neural-recording amplitude, impedance, noise, usable channels, or task information days, months, or years after implantation, which mechanisms have experimental evidence? Which are reasonable explanations based on observation? How can one determine whether a recording change truly causes functional decline and whether further investigation of device or clinical status is needed?

## Why It Matters?

The recording quality of a long-term BCI is not fixed. Neural sources, the implanted tissue interface, device integrity, and the signal-processing chain can all change, and the same measurement indicator can arise from multiple causes.

Early non-human primate studies identified failure modes such as connector failure, meningeal encapsulation, and insulation degradation. Human long-term studies have found that declining recording-quality indicators are not necessarily accompanied by a synchronous decline in task-control ability (Barrese et al., 2013, J Neural Eng; Colachis et al., 2021, J Neural Eng).

A formally published 2026 BrainGate multi-year retrospective study provides broader human data: the average decline in the proportion of spike-recording channels was relatively limited, while individual arrays showed marked deterioration or persistently low performance (Hahn et al., 2026, Nat Med). Overall trends, individual anomalies, and genuine clinical functional loss therefore need to be distinguished; no single mechanism or average lifespan can summarize all implanted systems.

## Scope of the Question and Operational Definitions

This node focuses on implantable electrophysiological recording BCI, with emphasis on penetrating intracortical microelectrode arrays (Microelectrode Array, MEA). Long-term electrocorticography (ECoG) cases are discussed separately. Endovascular electrodes, deep-brain recording, and other emerging implant architectures differ in materials, fixation, and target signals; this round does not establish cross-architecture failure-rate or lifespan rankings.

This node concerns the mechanisms, time courses, and attribution evidence of actual post-implantation recording changes. The detailed biomechanics of electrode micromotion and tissue response, cross-day neural representations, and long-term calibration strategies are adjacent questions. This node does not provide methods for patients to handle implants themselves, nor does it establish universal safety thresholds.

| Term | Operational definition used in this node |
| --- | --- |
| Recording change | A change in electrical recording or extractable neural features relative to a specified baseline and acquisition conditions |
| Spike | A fast electrical signal associated with a neuronal action potential; actual detection results depend on threshold and noise |
| Threshold crossing (TC) | A detection event whose waveform meets a specified threshold; not necessarily equivalent to accurately sorted single-neuron firing |
| Spike-band power (SBP) | Power within a specified high-frequency signal band; may include neural activity that does not form clear spikes |
| [[TBF-BS/EN/03_Methods and Models/Neural Activity Measurement/Local Field Potential\|Local Field Potential]] (LFP) | Relatively low-frequency potential recording associated with population cellular activity |
| Array yield | Number or proportion of electrodes that can record a specified neural signal according to an explicit detection rule |
| Electrode impedance | Impedance of the electrode interface and associated pathway measured at a specified frequency, excitation, and reference condition |
| [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Signal and Statistical Foundations/Signal-to-Noise Ratio (SNR)\|Signal-to-Noise Ratio (SNR)]] | Relative amplitude or power index under specified signal and noise definitions |
| Decoding information performance | The degree to which neural recordings can be used to estimate task variables under a specified model and evaluation condition |
| Acute disruption | A sudden change in recording or function over a short time, not necessarily occurring early after implantation |
| Chronic change | A change that develops gradually or persists over a longer time scale |

Based on Barrese et al., 2013, J Neural Eng; Perge et al., 2013, J Neural Eng; Colachis et al., 2021, J Neural Eng; Hahn et al., 2026, Nat Med.

Here "spike yield," "SNR," and "decoding SNR" have study-specific computational definitions and are not treated as the same metric. Acute failure can also occur years after implantation, while chronic changes may begin early after surgery. These terms are evidence-review conventions for this node.

## Established Understanding and Main Explanations

### 1. Post-Implantation Changes Need to Be Evaluated Separately by Time Scale and Mechanism

| Temporal characteristic | Potentially related mechanisms | Typical observations and inference limits |
| --- | --- | --- |
| Surgery and early implantation | Insertion injury, vascular and tissue changes, initial position and interface state | Impedance, amplitude, and noise can change rapidly; the trend alone cannot determine pathology |
| Days to weeks | Tissue repair, inflammation, interface electrochemical changes, and recording stabilization | Some indicators stabilize, while others may continue to change |
| Seconds-to-intraday fluctuations | Micromotion, task state, attention and neural-activity changes, external noise | Waveform or firing-statistic changes may be reversible |
| Months to years | Chronic tissue response, meningeal encapsulation, material degradation, disease progression, and user learning | Signal may slowly decline, or task information may be maintained or improved |
| Sudden changes at any stage | Mechanical damage, connection interruption, channel or electronics abnormality | Requires examination of the specific event, spatial pattern, and device status |

Based on Perge et al., 2013, J Neural Eng; Barrese et al., 2013, J Neural Eng; Colachis et al., 2021, J Neural Eng; Vansteensel et al., 2024, N Engl J Med; Hahn et al., 2026, Nat Med.

The table summarizes mechanisms and temporal characteristics, not a fixed post-implantation staging system. Some mechanisms have multiple temporal manifestations: for example, mechanical traction can produce slow long-term changes as well as immediate channel abnormalities after an acute event. There is no evidence supporting an identical postoperative stabilization date for all devices.

### 2. Distinguish Neural Sources, Measurement Transfer, and the Processing Chain

Under a local linear approximation and absent acquisition saturation, the $j$-th recording channel can be simplified as:

$$
v_j(t)=\sum_i h_{ji}(t)*s_i(t)+n_j(t)
$$

where $s_i(t)$ is the true activity of different neural sources, $h_{ji}$ represents the effective transfer relationship associated with tissue, electrode, and circuitry, $*$ denotes simplified convolution notation, and $n_j(t)$ is other noise. A truly time-varying transfer system requires a more complete time-varying model; here the approximation within local time segments is used to explain mechanisms, not a quantitatively fitted model of human recordings.

The signal then passes through referencing, filtering, threshold detection, feature computation, and decoding. Consequently, the following three cases can produce different outcomes:

- Neural source change: real neural-activity amplitude, task response, tuning, or firing changes.
- Transfer-relationship change: original neural activity still exists, but electrode position, material, or tissue interface changes the recording.
- Processing-chain change: the same raw potential yields different results because of changes in referencing, gain, threshold, features, or model.

The above is a conceptual model for this node, drawing on different observational levels in Perge et al., 2013, J Neural Eng; Bjånes et al., 2025, Acta Biomater; Hahn et al., 2026, Nat Med. All three can coexist, and all causes cannot be inverted from a single channel or decoding error.

### 3. Tissue and Vascular Responses: Biological Mechanisms That May Affect Recording

Implantation surgery can alter local tissue structure and vascular barriers. Cellular immune responses, tissue remodeling, and changes in neuronal health may affect recordable neural sources and the local electrical environment. Animal studies found that skull-tethering conditions relate to the magnitude of glial and immune marker responses; persistent blood–brain barrier (BBB) abnormality is also associated with poorer recording performance (Biran et al., 2007, J Biomed Mater Res A; Saxena et al., 2013, Biomaterials).

The following objects should be distinguished:

| Object | Possible influence | Evidence-interpretation limit |
| --- | --- | --- |
| Insertion and vascular injury | Local tissue environment, cell health, and recordable neural sources | Acute injury does not necessarily cause permanent signal loss |
| Persistent BBB disruption | Changes in the neural environment associated with inflammation and blood-borne components | Correlation is insufficient to prove a sole cause |
| Glial and immune responses | Cell distribution around electrodes, interface state, and neuronal function | Immune markers are not equivalent to decoding performance |
| Meningeal tissue response | Encapsulation of specific arrays, positional change, or separation from brain parenchyma | Distinct from glial reaction around electrode tips |

The table is a synthesis of mechanisms from Biran et al., 2007, J Biomed Mater Res A; Saxena et al., 2013, Biomaterials; Barrese et al., 2013, J Neural Eng.

Microscopic histological data around the implant are often unavailable continuously in humans. An early impedance increase is compatible with a local tissue response but is not a direct histological measurement; even if impedance later decreases, this does not prove that tissue has returned to normal.

### 4. Mechanical Changes: Sampling Position and Hardware Connections Need to Be Distinguished

Movement of tissue relative to electrodes can alter the sampled neural population and waveforms. Animal studies directly examined brain-surface micromotion relative to a fixed implant; synchronous changes in multi-channel spike amplitudes in humans provide indirect evidence of possible array micromotion (Gilletti & Muthuswamy, 2006, J Neural Eng; Perge et al., 2013, J Neural Eng).

In addition, stress on leads, connectors, or fixation structures can cause abnormalities in the recording pathway. The two are not identical: the former can occur in a system with intact connections, while the latter can cause multi-channel signal interruption even when neural sources have not visibly changed. Timing of mechanical events, distribution of affected channels, and examination results are important evidence for distinguishing explanations (Barrese et al., 2013, J Neural Eng; Hahn et al., 2026, Nat Med).

Synchronous waveform changes across multiple electrodes alone do not establish array displacement, nor does an external mechanical event alone establish that a particular neural tissue has been damaged. Direct observation, event association, and inferred mechanism must be kept distinct.

### 5. Material Degradation and Electrode-Interface Changes

Exposed electrodes and insulation layers of long-term implants sit in a complex biological environment; material degradation may alter the electrochemical interface, exposed area, and recording pathway. Human explant studies have observed actual microelectrode damage and correlated it with in-vivo impedance, noise, and recording capability (Bjånes et al., 2025, Acta Biomater).

A simplified circuit relation illustrating insulation degradation is:

$$
Z_{\mathrm{eff}}=\left(Z_e^{-1}+Z_{\mathrm{leak}}^{-1}\right)^{-1}
$$

where $Z_e$ is the original electrode-related pathway and $Z_{\mathrm{leak}}$ is the impedance of an additional parallel shunt pathway. Approximating with resistive elements and other conditions unchanged, a decrease in shunt-path impedance may lower effective impedance while changing the effective sampling location or signal amplitude.

This equation is a simplified model to illustrate a possible mechanism, not a complete equivalent circuit for a human implanted system, and does not mean all impedance decreases are caused by leakage. Real measurements include frequency-dependent complex impedance, reference electrodes, leads, and electrode-interface factors, requiring independent verification against device status.

The following inferences should be avoided:

- Lower impedance means the electrode interface has improved.
- Higher impedance proves glial scarring or neuronal death.
- More severe physical damage necessarily produces worse neural recordings.
- Every type of damage seen at explant can be assigned an exact occurrence date or unique cause.

Human material results and long-term array data both indicate a complex relationship among impedance, amplitude, noise, and recording function (Bjånes et al., 2025, Acta Biomater; Hahn et al., 2026, Nat Med).

### 6. Neural Activity and Disease-Course Changes Can Be Independent of Device Failure

Even when electrodes and acquisition systems show no obvious abnormality, a patient's task strategy, attention, learning, and disease state can still change neural responses. Progressive disease may also affect both the neural sources themselves and the position of brain tissue relative to the electrodes.

Vansteensel et al. documented task-related activity reductions over years of implantable communication BCI use in a participant with ALS, discussing possible causes using results from different tasks on the same electrodes and imaging. That study supports independent evaluation of neurodegenerative change and measurement geometry, but did not exclude all device and other clinical mechanisms (Vansteensel et al., 2024, N Engl J Med).

Therefore, no fault detected in device testing does not mean neural information is necessarily sufficient; a clinical disease-course change also does not mean all observed recording declines are caused by the disease.

### 7. Changes in Measurement Indicators Are Not Equivalent to Functional Decline

For recordings using spike thresholds, detection results depend jointly on waveform amplitude, noise, and threshold setting. If both signal and noise weaken, SNR may remain unchanged even as amplitude falls. For example, in a purely mathematical illustration, if signal and noise amplitudes are both reduced to half, the amplitude ratio does not change:

$$
\frac{0.5 A_s}{0.5 A_n}=\frac{A_s}{A_n}
$$

This is not actual neural-recording data and cannot be used to argue that absolute amplitude is unimportant; front-end noise, dynamic range, detection limits, and non-neural interference can still constrain use. Studies must also state whether SNR is defined by amplitude, power, or another statistic.

Even without sufficiently clear single-unit spikes, lower-amplitude population activity may still contain task information; conversely, many detectable spikes may be weakly related to a specific control task. The 2026 human cohort comparison of spike-band power and threshold-crossing features supports this distinction (Hahn et al., 2026, Nat Med).

## Key Studies and Evidence

### 1. Animal Histology: Skull Tethering and BBB Changes

Biran et al. (2007) compared skull-tethered and untethered silicon microelectrodes over a 1–4 week observation period and found stronger ED1 and Glial Fibrillary Acidic Protein (GFAP) immune responses in the tethered group, with reduced neuronal markers at some strongly reactive interfaces.

(Biran et al., 2007, J Biomed Mater Res A)

Saxena et al. (2013) performed 16 weeks of multimodal observation after implanting commercial intracortical electrodes in rats and found persistent BBB disruption associated with poorer electrode performance; poorer interfaces showed inflammation-related cells and changes unfavorable to neuronal health.

(Saxena et al., 2013, Biomaterials)

These two studies provide mechanistic evidence on mechanical fixation and tissue response, and on vascular barrier and electrode function, respectively. They do not independently determine the contribution of each mechanism to long-term human signal decline, nor support using animal immune-marker levels directly as patient device-failure thresholds. This round verified publisher and PubMed abstracts, without re-checking all tissue sections and individual statistics.

Gilletti and Muthuswamy (2006) directly studied brain-surface micromotion relative to a fixed implanted device in rodent somatosensory cortex (Gilletti & Muthuswamy, 2006, J Neural Eng). This round obtained the bibliographic record and the study purpose from the abstract; detailed displacement values from earlier nodes that were not re-verified in this round are not repeated. Brain-surface motion is also not a direct measurement of local relative displacement for human penetrating electrodes.

### 2. Human Intra-Day Recordings: Both Physiological and Technical Factors Can Affect Firing Statistics

Perge et al. (2013) analyzed intracortical recordings from three people with tetraplegia and found:

| Observation in the original study | Result |
| --- | --- |
| Recorded units with significant apparent firing-rate changes | 84% |
| Recorded units with significant spike-amplitude changes | 74% |
| Sessions with significant synchronization of amplitude changes across multiple electrodes | ~40% |
| Firing-rate changes the authors considered explainable by recording artifacts | 15% |
| Directional bias in control evaluation for two participants | 56% |

(Perge et al., 2013, J Neural Eng)

The remaining firing-rate changes were interpreted by the authors as more likely arising from genuine physiological activity changes, such as task modulation, attention, or plasticity. This classification is an inference from the original data, not a direct measurement of causal mechanisms in each neuron. Synchronized multi-channel amplitude changes only suggest possible micromotion.

This study provides human evidence on a short time scale; these proportions cannot be generalized as incidence rates of each mechanism years after implantation. Verified PubMed abstract and PMC Discussion.

### 3. Non-Human Primate Failure Study: Connections, Tissue, and Materials Are Competing Explanations

Barrese et al. (2013) reviewed 78 silicon-based microelectrode arrays in 27 rhesus monkeys:

| Indicator | Reported in the original abstract |
| --- | --- |
| Recording-duration range | 0–2104 days |
| Median recording duration | 182 days |
| Completely failed arrays | 62 |
| Actively terminated by study schedule | 9 |
| Still in use at study end | 7 |
| Acute mechanical category among failure modes | 48% |

(Barrese et al., 2013, J Neural Eng)

The authors found mechanical failures often involved connectors; some visibly biological failures were meningeal tissue responses separating the array from brain parenchyma. In the absence of sudden interruption, spike amplitude, noise amplitude, and usable channels declined gradually, while impedance first increased and later declined over the long term. The authors considered insulation-material failure an important explanation.

The study did not perform direct material and tissue measurements at every time point for every array, so chronic decline cannot be attributed entirely to insulation failure. The 62 failed, 9 actively terminated, and 7 still-in-use arrays must be counted separately; median recording duration is not the expected lifespan of modern human devices. Verified the original PubMed abstract, without adopting its extrapolated lifespan as a human prediction.

### 4. Human Single-Case Five-Year Observation: Recording Indicators and Functional Trajectories Do Not Match

Colachis et al. (2021) retrospectively reviewed 448 clinical recording sessions from 2014–2019 in Utah array data from one human implanter. The authors reported that recording-quality indicators declined relatively rapidly in the first year and more slowly afterward; BCI task performance remained high five years after implantation. The paper also compiled sudden signal interruptions during the study period.

(Colachis et al., 2021, J Neural Eng)

This observation shows that early and chronic signal changes do not necessarily determine functional failure directly, and that sudden anomalies need to be identified. However, a single case cannot estimate population risk; the abstract does not sufficiently support detailed mechanisms and indicator magnitudes for each failure event, so specific acute events not verified in full text are not listed. Verified official PubMed abstract and bibliographic record.

### 5. Human Explanted Electrodes: No Simple Monotonic Relationship Between Physical Damage and Recording Capability

Bjånes et al. (2025) analyzed 10 long-term implanted arrays (956–2130 days) from three participants with tetraplegia plus one unimplanted control array, evaluating 980 microelectrodes with Scanning [[TBF-BS/EN/03_Methods and Models/Anatomical and Molecular Measurement/Electron Microscopy|Electron Microscopy]] (SEM) and relating findings to in-vivo functional indicators.

| Observation | Significance for mechanistic interpretation |
| --- | --- |
| Sputtered Iridium Oxide Film (SIROF) electrodes had more physical degradation | Degree of damage varies by material and structure |
| SIROF electrodes were about twice as likely as platinum electrodes to record neural activity (by the original study's SNR criterion) | More visible physical degradation does not necessarily mean poorer recording |
| SIROF 1 kHz impedance correlated with physical damage and functional indicators | Impedance for specific materials may provide monitoring information |
| In-vivo impedance and noise generally decreased over time | Compatible with explanations such as interface or insulation change, but cannot independently confirm the cause |

(Bjånes et al., 2025, Acta Biomater, Abstract, §3.9 and Statement of Significance)

The authors proposed that biologically related processes may erode silicon structure beneath electrode tips and further promote damage. This is a mechanistic hypothesis built on observations, not an established universal degradation sequence for all electrodes. Material state at explant cannot determine the exact date of each functional change.

980 is the number of electrodes, not patients; material, implantation site, and usage conditions may jointly influence results. Verified official PubMed abstract, publisher main text, and PMC Significance; material associations were not recalculated and raw SEM images were not re-analyzed. The official 956–2130 days is used, without mixing in different time ranges from an older preprint title.

### 6. 2026 BrainGate Multi-Year Human Cohort: New Evidence on Long-Term Change

Hahn et al. formally published online on 2026-11-26 a retrospective study of early BrainGate and BrainGate2 participants. It summarizes the first 14 participants enrolled during 2004–2019, not all BrainGate users as of 2026.

| Statistical object | Official version report |
| --- | --- |
| Recorded data | 14 people, 20 arrays, 2289 sessions |
| Motor-decoding analysis subset | 9 people, 14 arrays, 729 sessions |
| Average spike-recording yield | 35.6% |
| Average yield in first 3 vs last 3 months | 41% down to 34%, a 7-percentage-point difference |
| Analyzable recording span | Up to about 7.3 years (related decoding results) |
| Marked first-year yield decline among 20 arrays | 3 |
| Long-term meaningful motor decoding among 14 decoding arrays | 11, using the original study's median dSNR greater than 1 criterion |

(Hahn et al., 2026, Nat Med, Fig. 1–3 and Discussion)

The original study's spike-recording yield is based on a specific threshold-crossing rule, not the proportion of stably sorted single neurons; 35.6% cannot be interpreted as the number of remaining neurons or patient use success rate. Early participants lacked sufficient high-bandwidth data, so the denominators for recording and decoding analyses differ. "20 years" refers to the period covered by research materials, not 20 years of continuous use of a single array.

#### Signal Changes and Mechanistic Attribution

The study reported rapid early impedance increase followed by slow decline, along with overall decreases in spike waveform and background-noise amplitudes. Because the two declined at similar rates, waveform SNR remained relatively stable overall. The authors discussed a possible insulation-degradation explanation but did not confirm that mechanism as a direct pathological diagnosis for all arrays.

The study also gave anomalous cases with documented events:

- After repair of one percutaneous connector, array yield rose and later declined again; whether the later decline was related to the earlier repair remains unclear.
- After an accidental mechanical impact to a participant's connector, yield declined and then partially recovered.
- Some arrays with marked first-year decline had no identified cause.

These cases show that mechanical and connection pathways can affect recording performance, but cannot place all sudden or chronic changes into one failure category.

#### Task Information Is Not Fully Determined by Spike Yield

Using a uniform offline motor-intent decoding method per session, the study found a positive correlation between average array spike yield and average dSNR, but this did not explain all between-array differences. Average decoding performance using spike-band power was better than the compared threshold-crossing features, and one low-yield array still achieved relatively high dSNR.

This dSNR is a specific motor-direction information metric, not online free-control success rate, life independence, or the result of long-term operation of a completely fixed decoder. Compared with non-human primate studies, this human study shows better recording persistence, but cross-study differences cannot directly establish biological causes or prove that human implants are inherently safer. The researchers disclosed relationships with the neurotechnology industry; evaluation should combine the actual data and study design.

Verified official PubMed abstract and publisher-indexed Results, Fig. 1–5 captions, and Discussion; direct publisher page access was restricted, so complete supplementary methods and data code were not independently re-checked. No statistical recalculation was performed.

### 7. Long-Term Human ECoG Use: Possible Contributions of Disease Progression and Electrode Geometry

Vansteensel et al. (2024) followed an implantable communication BCI in a participant with advanced amyotrophic lateral sclerosis (ALS). The device was used at home for more than seven years; actual use declined about six years after implantation and then stopped at home because control became unreliable.

The authors observed:

- Baseline band power in some electrode pairs declined relatively rapidly during the first 12 months after implantation, then more slowly.
- Neural signals related to attempted hand movement gradually weakened; task association remained strong for the first five years and then declined.
- Activity association on the same electrodes during a skin-brush tactile task was relatively preserved.
- Computed tomography scans years apart indicated progressive cerebral atrophy, with no clear technical failure found.

(Vansteensel et al., 2024, N Engl J Med, Neural Signals and Discussion)

Different tasks behaving differently on the same recording channels suggests that a blanket hardware failure alone cannot fully explain all changes. The authors proposed possible explanations including disease-related neural degeneration, attention or cognitive state, and altered electrode-to-cortex distance from brain atrophy, while retaining other mechanisms. Early tissue responses and later disease effects also cannot be completely separated by temporal trends alone.

This case involved cortical electrode strips fixed to the skull, differing from the spatial sampling of penetrating microelectrodes. Its discontinuation time cannot be generalized as the lifespan of all ALS or ECoG devices, nor should finding no technical abnormality be interpreted as exhausting all material or system factors. Verified official journal and PMC relevant main text.

### 8. How Should Mechanism Review Be Conducted Based on Observations?

The table below is a troubleshooting framework organized from the above evidence, not a validated fault-diagnosis algorithm. Different mechanisms can produce similar observations.

| Observed phenomenon | Candidate explanations to retain | Evidence helpful for distinguishing |
| --- | --- | --- |
| Early postoperative impedance increase | Local tissue and interface changes; reference and measurement conditions | Baseline, time course, frequency, device status, and other signal indicators |
| Long-term concurrent decline in impedance and amplitude | Insulation or interface changes; altered effective sampling space | Material analysis, channel distribution, noise, and usable task information |
| Synchronous amplitude changes across multiple electrodes | Micromotion, common reference, mechanical events, or other shared interference | Event timing, spatial pattern, device diagnostics, and physiological state |
| Sudden multi-channel loss | Connection, electronic-link, or mechanical abnormality | System logs, connection status, and professional device inspection |
| Waveform change with preserved task information | Change in sampled objects while population information remains | Different features and independent same-day model evaluation |
| Weakened response for a specific task but preserved for others | Neural function or task-state change; selective measurement change | Cross-task neurophysiology, clinical evaluation, imaging, and device inspection |
| Small raw-signal change but degraded online performance | Outdated decoding mapping; software configuration, label, or actuator change | Fixed vs same-day model, software versions, and task-control records |
| Sensory or stimulation abnormality appearing alongside recording change | Shared electrode interface, circuitry, genuine evoked response, or other mechanism | Separate verification of stimulation and recording conditions; evaluation under professional safety procedures |

Based on Perge et al., 2013, J Neural Eng; Barrese et al., 2013, J Neural Eng; Bjånes et al., 2025, Acta Biomater; Vansteensel et al., 2024, N Engl J Med; Hahn et al., 2026, Nat Med.

A single quality check should not be used as the basis for long-term pathological attribution. Where necessary, comparable re-testing of acquisition configuration, device, and task state can be performed in a professional setting, preserving data before and after the anomaly. For systems directly concerning patient safety or necessary communication, clinical and technical teams must judge whether to pursue further evaluation, downgrade, suspend use, or provide alternative support; this node does not recommend that users change implanted-device status themselves.

### 9. How Should Recording Indicators Be Reported Long Term?

| Evaluation layer | Recommended indicators to record | Interpretation conditions |
| --- | --- | --- |
| Electrodes and pathways | Impedance spectrum or impedance at specified frequency, channel continuity and abnormalities | Actual measurement method, material, and reference |
| Raw signal | Amplitude, noise, interference, missing intervals | Sampling, gain, filtering, and device version |
| Events and features | Threshold crossings, sorted units, band power, etc. | Explicit threshold, units, and quality rules |
| Neural information | Tuning, task discriminability, repeatability, and decoding information | Task, model, and test-set conditions |
| Actual function | Success rate, misoperations, time, use burden, and assistance level | Frozen or adaptive state and scenario |
| Clinical and device | Disease course, related events, repairs, imaging, and necessary tissue information | Attribution level and temporal relationship preserved |

Array yield can be expressed under a pre-declared channel denominator as:

$$
Y(t)=\frac{N_{\mathrm{usable}}(t)}{N_{\mathrm{eligible}}(t)}
$$

Here $N_{\mathrm{usable}}$ is the number of channels meeting specified signal-quality rules, and $N_{\mathrm{eligible}}$ is the explicitly specified channel denominator. If failed or missing channels are retrospectively removed from the denominator, an overly optimistic long-term trend may result. The original designed or implanted channel total, actually measurable channels, and exclusion reasons should be reported together; yield computed after changing quality rules cannot be unconditionally compared with the original rule.

For long-term functional studies, actual use versus implantation duration, recording interruptions, and missing data should also be stated. Subjects, arrays, and sessions are different levels of analysis unit; large numbers of electrodes or trials must not be treated as large numbers of independent patients. The formula and reporting recommendations here are analytical syntheses of the above studies, not a complete reproduction of the Hahn study's specific yield algorithm.

## Current Best-Supported Answer

1. **Post-implantation recording changes involve multiple layers of mechanisms.** Initial injury, tissue and vascular responses, relative micromotion, mechanical connections, material degradation, neural activity, and acquisition/decoding conditions may all participate.
2. **Temporal characteristics aid investigation but are insufficient for attribution on their own.** Rapid early changes, slow later trends, and sudden anomalies years later should be evaluated separately.
3. **Tissue responses and impedance changes cannot be equated directly with functional failure.** Both human and animal studies indicate that materials, connections, and task-related neural information must be examined independently.
4. **Recording-quality changes and actual decoding ability can diverge.** The five-year human single case and the 2026 multi-year cohort support preservation of meaningful task information even as some recording indicators decline, but not all arrays maintain it.
5. **Long-term management requires multi-layer, traceable evidence.** Device checks, neural signals, task performance, and clinical status should be combined, specifying which mechanisms are directly observed and which are only associations or hypotheses.

Based on Biran et al., 2007, J Biomed Mater Res A; Saxena et al., 2013, Biomaterials; Perge et al., 2013, J Neural Eng; Barrese et al., 2013, J Neural Eng; Colachis et al., 2021, J Neural Eng; Bjånes et al., 2025, Acta Biomater; Hahn et al., 2026, Nat Med; Vansteensel et al., 2024, N Engl J Med.

There is currently insufficient evidence to give a uniform signal-decline rate across implant architectures, a single impedance diagnostic threshold, or a fixed replacement interval.

## Evidence Quality and Inference Boundaries

- Gilletti, Biran, and Saxena provide animal mechanistic evidence, verified mainly via abstracts in this round; they cannot quantitatively determine long-term human pathology and signal loss.
- Perge is a human intra-day observation; some physiological and micromotion attributions are inferences and do not represent mechanism proportions across the full implant life cycle.
- Barrese reviews earlier non-human primate studies, including actively terminated, still-in-use, and completely failed states; it cannot directly estimate the lifespan of current human devices.
- Colachis is a five-year human single case; this round verified only the abstract and did not check details of acute interruption events.
- Bjånes is direct human material evidence from explants, but only 3 independent patients; the link between material state and in-vivo performance is insufficient to reconstruct the timing of all damage events.
- Hahn's official version is a larger retrospective analysis of early BrainGate human data with different denominators for recording and decoding; direct page access was restricted, so verification covered the abstract and publisher-indexed main text, without independently re-checking complete supplementary methods. Uniform offline refitting cannot replace long-term online evaluation of a fixed model.
- Vansteensel is a long-term single case of progressive disease that cannot exclude all other causes. Evidence from cortical electrode strips cannot be transferred unconditionally to penetrating arrays.
- This round used targeted searching, verified 2026-12-08; it did not systematically verify other implant architectures, all new materials, all clinical disease types, or unpublished device-failure data. Raw recordings, tissue sections, and material images were not re-analyzed. The equations and review tables are conceptual derivations and applied syntheses, not clinically validated diagnostic rules.

## Unresolved Questions

- Under existing human implant conditions, how can genuine neural-source changes, measurement-transfer changes, and device damage be independently identified?
- Which electrical indicators, combined with imaging, clinical, and neural-function data, can identify irreversible signal loss in advance?
- Can the relative contributions of initial tissue response, chronic material degradation, and mechanical events be quantified for similar devices under comparable conditions?
- Can a long-term standardized evaluation be established that reflects population neural information, actual control function, and device reliability?
- How can adaptive decoding be ensured to compensate for recording changes without delaying evaluation of genuine device abnormalities, tissue risks, and disease progression?

## References

| In-text citation | Author/organization, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Gilletti & Muthuswamy, 2006, J Neural Eng) | Gilletti A, Muthuswamy J. Brain micromotion around implants in the rodent somatosensory cortex | Journal of Neural Engineering 3(3), 189–195 | https://doi.org/10.1088/1741-2560/3/3/001 | Animal mechanistic study | PubMed record and abstract study purpose; relative micromotion, without using unverified quantitative results |
| (Biran et al., 2007, J Biomed Mater Res A) | Biran R, Martin DC, Tresco PA. The brain tissue response to implanted silicon microelectrode arrays is increased when the device is tethered to the skull | Journal of Biomedical Materials Research Part A 82A(1), 169–178 | https://doi.org/10.1002/jbm.a.31138 | Animal histological comparison | Wiley and PubMed abstracts; skull tethering, 1–4 week tissue response |
| (Saxena et al., 2013, Biomaterials) | Saxena T, Karumbaiah L, Gaupp EA, et al. The impact of chronic blood-brain barrier breach on intracortical electrode function | Biomaterials 34(20), 4703–4713 | https://doi.org/10.1016/j.biomaterials.2013.03.007 | Animal multimodal longitudinal study | PubMed abstract; 16-week BBB abnormality and recording-performance association |
| (Perge et al., 2013, J Neural Eng) | Perge JA, Homer ML, Malik WQ, et al. Intra-day signal instabilities affect decoding performance in an intracortical neural interface system | Journal of Neural Engineering 10(3), 036004 | https://doi.org/10.1088/1741-2560/10/3/036004 | Human recording and functional observation | PubMed abstract and PMC Discussion; intra-day variation and technical/physiological attribution limits |
| (Barrese et al., 2013, J Neural Eng) | Barrese JC, Rao N, Paroo K, et al. Failure mode analysis of silicon-based intracortical microelectrode arrays in non-human primates | Journal of Neural Engineering 10(6), 066014 | https://pubmed.ncbi.nlm.nih.gov/24216311/ | Non-human primate retrospective analysis | PubMed abstract; 78 arrays, mechanical and biological failure categories, longitudinal trends |
| (Colachis et al., 2021, J Neural Eng) | Colachis SC IV, Dunlap CF, Annetta NV, et al. Long-term intracortical microelectrode array performance in a human: a 5 year retrospective analysis | Journal of Neural Engineering 18(4); 2021-08-23 | https://doi.org/10.1088/1741-2552/ac1add | Human single-case retrospective study | Official PubMed abstract; 448 recording sessions and five-year performance, acute-anomaly details not re-checked |
| (Bjånes et al., 2025, Acta Biomater) | Bjånes DA, Kellis S, Nickl R, et al. Quantifying physical degradation alongside recording and stimulation performance of 980 intracortical microelectrodes chronically implanted in three humans for 956-2130 days | Acta Biomaterialia 198, 188–206 | https://doi.org/10.1016/j.actbio.2025.02.030 | Human explanted-electrode study | Official PubMed abstract, publisher §3.9 and PMC Significance; material and functional associations |
| (Hahn et al., 2026, Nat Med) | Hahn NV, Stein E, BrainGate Consortium, et al. Performance of intracortical microelectrode arrays in people with implanted brain–computer interfaces over a 20-year period | Nature Medicine; officially online 2026-11-26, PMID 43099185 | https://doi.org/10.1038/s41591-026-04530-3 | Human multi-year retrospective analysis | PubMed abstract and publisher-indexed Results, Fig. 1–5 and Discussion; direct publisher page access restricted, supplementary methods not re-checked |
| (Vansteensel et al., 2024, N Engl J Med) | Vansteensel MJ, Leinders S, Branco MP, et al. Longevity of a Brain–Computer Interface for Amyotrophic Lateral Sclerosis | New England Journal of Medicine 391, 619–626 | https://doi.org/10.1056/NEJMoa2314598 | Human long-term single-case study | Journal and PMC Summary, Neural Signals and Discussion; disease-related interpretations and alternative causes |
