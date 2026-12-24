---
publish: true
type: question
title: "What Scales of Neural Information Can Be Observed with Non-invasive Recordings?"
description: "Explains the physiological information, spatial scales, and temporal scales observable in non-invasive human brain recordings via EEG, MEG, fMRI, and fNIRS; distinguishes sensor measurements, neural source estimation, and functional inference; and delimits their capabilities using cross-scale validation studies."
aliases: []
review_status: needs_review
agent: GPT-6.2
---

# What Scales of Neural Information Can Be Observed with Non-invasive Recordings?

> **Core question:** Without implanting recording devices inside the human cranium, what information about neural activity can be obtained from EEG, MEG, and hemodynamics-based functional imaging? What biological tissue, spatial extent, and temporal scale do these data correspond to, which quantities can be measured directly, and which require model- or experiment-dependent indirect inference?

## Why It Matters?

The information available to a brain–computer interface (BCI) is constrained by the recording modality. Scalp EEG and MEG capture potential differences or magnetic fields generated outside the skull by neural electrical activity; fMRI and fNIRS mainly rely on hemodynamic changes associated with neural activity. They are not measuring the same physiological variable at different levels of precision (He et al., 2018, Annu Rev Biomed Eng).

For example, EEG or MEG can reflect millisecond-scale changes in population electrical activity, but this does not mean that the firing of every individual neuron can be resolved within that millisecond window. High-field fMRI can reveal millimeter-scale cortical functional organization in specific visual experiments, yet its signal is still formed through hemodynamics (He et al., 2018, Annu Rev Biomed Eng; Yacoub et al., 2008, PNAS; Logothetis et al., 2001, Nature).

Therefore, judging whether a recording technique suits a particular BCI task requires separately determining its physical measurement target, the scale of neural activity it can distinguish, the required temporal response, and the assumptions needed to infer the target variable from the recorded signal. Sampling rate, channel count, or image voxel size alone cannot determine how much independent neural information a system acquires.

## Scope of the Question and Operational Definitions

### Technologies Discussed

This node focuses on four classes of human functional recording techniques that require no intracranial implantation or craniotomy:

- [[TBF-BS/EN/03_Methods and Models/Neural Activity Measurement/Electroencephalography|Electroencephalography]] (EEG): scalp EEG.
- [[TBF-BS/EN/03_Methods and Models/Neural Activity Measurement/Magnetoencephalography|Magnetoencephalography]] (MEG): extra-cranial magnetic sensor recordings.
- Functional magnetic resonance imaging (fMRI): primarily blood-oxygen-level-dependent (BOLD) imaging, with arterial spin labeling (ASL) perfusion imaging where relevant.
- Functional near-infrared spectroscopy (fNIRS): primarily conventional continuous-wave (CW) optical recording over the human head.

Electrocorticography (ECoG), stereoelectroencephalography (SEEG), local field potentials (LFP), and single-unit firing recordings serve only as references for explaining signal sources or validating non-invasive recordings; they are not among the non-invasive recording methods discussed in this node.

This node is not an exhaustive inventory of all non-invasive brain measurement methods. Positron emission tomography (PET), magnetic resonance spectroscopy (MRS), functional ultrasound (fUS), and experimental optical or MR-based neural current imaging have not undergone dedicated evidence verification here, and this node is not used to judge the capability limits of those techniques. Structural imaging, brain stimulation, specific device selection, and decoder implementation are also outside the scope.

### "Neural Information" Is Not Equivalent to Sensor Readings

This node distinguishes observation from inference using the following levels. This is an operational distinction adopted to answer the question, not a new knowledge-base type or a formal evidence grading scheme.

| Level | Meaning | Examples |
| --- | --- | --- |
| Physiological source | Activity actually occurring in the brain and its accompanying processes | Transmembrane currents, population firing, local blood flow and blood oxygenation changes |
| Physical observable | Quantity directly measured by the instrument | Scalp potential differences, extracranial magnetic fields, MR signal, light intensity |
| Analysis representation | Variable computed or reconstructed from measurements | Rhythmic power, neural source estimates, BOLD signal change maps, hemoglobin concentration changes |
| Functional inference | Result obtained with the aid of experimental or statistical models | Task-related activation, network functional connectivity, task-label prediction |

The directness of EEG and MEG refers to an electromagnetic physical link between the measured quantity and neural currents; it does not mean that the intracranial current distribution is obtained directly. BOLD-fMRI and fNIRS obtain functional information through vascular and blood oxygenation responses associated with neural activity. Interpreting their analysis results as neural activity must retain this condition of indirect measurement (He et al., 2018, Annu Rev Biomed Eng; Huppert et al., 2006, NeuroImage).

### How "Scale" Is Defined

"Scale" comprises at least the following independent dimensions and cannot be replaced by a single resolution number.

| Dimension | Operational meaning | Conditions to report |
| --- | --- | --- |
| Biological tissue scale | Whether the signal is formed mainly by activity of single cells, local cell populations, cortical regions, or distributed brain networks | Physiological source, recording location, activity synchronization and spatial organization |
| Spatial sensitivity range | Which locations' activity contributes to the recording | Sensor layout, head anatomy, depth, orientation, measurement model |
| Effective spatial resolution | Whether adjacent active sources can be distinguished, rather than merely localizing one source | Source separation, signal-to-noise ratio, reconstruction method, validation conditions |
| Temporal sampling scale | Interval between two consecutive samples or image volumes | Sampling rate, repetition time, sequence settings |
| Effective temporal resolution | Ability to distinguish physiological events occurring at similar times | Physiological response speed, instrument bandwidth, filtering, signal-to-noise ratio, and analysis window |
| Functional information scale | Task-, behavior-, or brain-state-related statistical information obtainable | Task definition, control conditions, features, and independent validation method |

In this node, "detect" means observing an identifiable contribution from the target activity under given conditions; "localize" means estimating its spatial position; "resolve" means distinguishing adjacent active sources; and "decode" means predicting a predefined variable. These four are not equivalent. Studies on brain source imaging and high-resolution fMRI respectively show that source-estimation grid spacing versus true spatial resolution, and image voxel size versus physiological spatial specificity, must be evaluated separately (He et al., 2018, Annu Rev Biomed Eng; Polimeni et al., 2010, NeuroImage).

## Established Understanding and Main Explanations

### 1. EEG and MEG Mainly Record Extracranial Fields Generated by Population Electrical Activity

The main sources of extracellular electric fields are synapse-related transmembrane currents; action potentials and other membrane currents can also contribute, and sensitivity to these contributions differs by location and recording modality (Buzsáki et al., 2012, Nat Rev Neurosci).

In conventional scalp EEG and MEG, reliably detectable brain signals are mainly associated with neural population activity possessing some spatial organization and temporal synchronization, rather than individually identifiable single-neuron action potentials. Current contributions from large numbers of neurons may reinforce one another or partially cancel due to orientation and timing (He et al., 2018, Annu Rev Biomed Eng).

- The direct measured quantity in EEG is the potential difference between electrodes, usually expressed in microvolts (µV). Volume conduction through head tissues shapes the spatial distribution of potentials on the scalp.
- The direct measured quantity in MEG is the extracranial magnetic field or the corresponding field gradient, with amplitudes expressed in femtotesla (fT). MEG and EEG are not equally sensitive to source location, orientation, and head tissue properties.

Both have millisecond-order temporal sensitivity to neural electrical activity, but the usable temporal information is still constrained by noise, instrumentation, and analysis pipelines (He et al., 2018, Annu Rev Biomed Eng; Baillet, 2017, Nat Neurosci).

### 2. Sensor Distribution Outside the Skull and Source Distribution Inside the Brain Are Not the Same Object

Electrophysiological source imaging (ESI) estimates intracranial current sources from EEG or MEG sensor recordings. Under a linear approximation for a given head model and fixed source space, the observation relation can be written as:

$$
\mathbf y(t)=\mathbf L\mathbf j(t)+\boldsymbol\varepsilon(t)
$$

where:

- $\mathbf y(t)$: sensor observation vector at time $t$; for EEG channels the quantity is potential difference, and for MEG channels it is magnetic field or field gradient.
- $\mathbf j(t)$: source parameter vector in the chosen source space and basis functions. For example, when parameterized by equivalent current dipole moment, A·m may be used as the unit; different source parameterizations have different units.
- $\mathbf L$: lead-field matrix, which maps source parameters into sensor measurement space; its units correspond to the chosen source parameters and measurement units.
- $\boldsymbol\varepsilon(t)$: representation in measurement space of noise, unmodeled activity, and approximation error.

This is a simplified formulation of an electrophysiological forward model, not a device-specific model. Computing extracranial fields from intracranial sources is the forward problem; recovering the source distribution from finite extracranial observations is the inverse problem. The inverse problem is generally non-unique, and practical solutions require anatomical, source-orientation, spatial-distribution, or statistical priors (He et al., 2018, Annu Rev Biomed Eng).

When interpreting source maps, the spacing of the brain source estimation grid must not be taken directly as resolution. Even when results show two estimated activations at different spatial coordinates, simulations, experiments, or other appropriate references are needed to assess whether two physiological sources have truly been distinguished.

Likewise, sensor spacing or channel count cannot be equated directly with the number of independent intracranial recording sites. This follows from the fact that multiple brain sources jointly contribute to multiple sensors in the forward model.

### 3. BOLD-fMRI Records Oxygenation-Related Magnetic Resonance Contrast

BOLD contrast arises from magnetic property changes associated with deoxyhemoglobin. Its signal relates to local blood flow, blood volume, and oxygen metabolism, rather than directly measuring action potential rate (Huppert et al., 2006, NeuroImage).

Neurovascular coupling allows neural activity to evoke a hemodynamic response. Simultaneous animal electrophysiology and fMRI studies found that, under their visual cortex experimental conditions, LFP predicted the BOLD response better than multi-unit firing activity. The authors therefore interpreted BOLD in that condition as reflecting local input and intracortical processing more than pure firing output (Logothetis et al., 2001, Nature).

Two further distinctions are needed for the temporal and spatial characteristics of fMRI:

- Image acquisition time is not the temporal resolution of neural activity. Faster scanning samples the hemodynamic process more densely, but does not turn it into direct electrophysiological recording.
- Image voxel size is not the actual spatial resolution of the neural source. Local vascular distribution and the spatial extent of blood flow regulation can spread BOLD changes beyond the site of the generating neural activity; this is especially important in high-resolution and cortical-depth analyses (Huppert et al., 2006, NeuroImage; Polimeni et al., 2010, NeuroImage).

### 4. fNIRS Mainly Reflects Hemoglobin Changes in Superficial Tissue

Conventional fNIRS emits near-infrared light from the head and measures light intensity after propagation through tissue. Using appropriate optical models, changes in the concentrations of oxygenated hemoglobin (HbO) and deoxygenated hemoglobin (HbR) can be estimated; their sum corresponds to the change in total hemoglobin (HbT) (Huppert et al., 2006, NeuroImage; Yücel et al., 2021, Neurophotonics).

Light propagating through the head passes through scalp, skull, and other tissues, so the measured signal is not a pure cortical signal. Brain tissue sensitivity of conventional continuous-wave fNIRS is concentrated mainly in superficial regions and decreases with depth; different source–detector separations and individual anatomy alter the sensitive range (Strangman et al., 2013, PLoS One).

Short-separation channels can provide measurements sensitive to blood flow changes in superficial extracranial tissue and are used to reduce part of the extracranial interference in long-separation channels. However, this processing cannot automatically guarantee that all remaining changes arise from intracranial neural activity (Yücel et al., 2021, Neurophotonics; Tachtsidis & Scholkmann, 2016, Neurophotonics).

### 5. Different Measurement Scales Do Not Imply Access to All Information at Those Scales

| Biological or functional scale | Evidence available from non-invasive recordings | Main limitations |
| --- | --- | --- |
| Single synapses, single neurons, and their action potential trains | The four conventional methods cannot directly record these variables one by one | Population signal superposition, spatial mixing, or indirect vascular response (He et al., 2018, Annu Rev Biomed Eng; Logothetis et al., 2001, Nature) |
| Local neural populations and cortical columns | Specific high-field fMRI experiments can show some columnar-scale functional organization | Reflects local hemodynamic contrast; cannot obtain the activity of every neuron within a column (Yacoub et al., 2008, PNAS) |
| Cortical regions and local functional organization | EEG/MEG source estimation, fMRI functional localization, superficial cortical fNIRS | Source mixing, depth sensitivity, and physiological specificity differ across techniques (He et al., 2018, Annu Rev Biomed Eng; Strangman et al., 2013, PLoS One) |
| Deep brain structures | fMRI functional imaging of the brain and MEG deep-source detection under specific experiments | Deep MEG contributions are weak and condition-dependent; conventional fNIRS is not suited to directly localizing deep nuclei (Pizzo et al., 2019, Nat Commun; Strangman et al., 2013, PLoS One; He et al., 2018, Annu Rev Biomed Eng) |
| Distributed brain networks | Coordinated changes in regional or sensor time series, source-space activity, and functional connectivity estimates | Statistical dependence does not automatically equal direct anatomical connection or causal influence (He et al., 2018, Annu Rev Biomed Eng) |

The above describes information availability at each level, not a ranking of overall technical performance.

## Key Studies and Evidence

### 1. Scalp EEG Detection of Local Activity Depends on Source Extent

**Study source:** Tao et al., 2005, Epilepsia.

- Subjects: 16 candidates for temporal lobe epilepsy surgery.
- Methods: Simultaneous recording of 26-channel scalp EEG (including additional inferior temporal electrodes) and 46–98-channel intracranial EEG; cortical extent of activity was estimated from intracranial electrode contacts showing concurrent discharges.
- Data: Approximately 600 interictal spikes recorded intracranially were analyzed.
- Results: Among cortical spikes with estimated source area greater than 10 cm², 90% corresponded to scalp EEG spikes; among spikes smaller than 10 cm², only 10% had a corresponding scalp potential; in this sample, no intracranial spike with an area smaller than 6 cm² had a corresponding scalp spike.
- Evidence significance: Local brain activity may not produce an identifiable event in conventional scalp recordings; the spatial extent of source activity is one factor affecting detectability.

**Applicability boundary:** The areas above are pathological activity extents estimated by that study from intracranial electrode coverage and concurrent discharges; they are not EEG spatial resolution and not the minimum detection area for all signals in the healthy brain. The study addressed interictal epileptiform spikes, so 6 cm² or 10 cm² cannot be used as fixed detection thresholds for general BCI tasks.

Verification scope: Official publisher abstract (Methods, Results, Conclusions) (Tao et al., 2005, Epilepsia).

### 2. Under Specific Conditions MEG Can Detect Activity of Deep Brain Structures

**Study source:** Pizzo et al., 2019, Nat Commun.

The researchers performed simultaneous intracranial recordings and MEG in patients with drug-resistant focal epilepsy and used independent component analysis (ICA) to separate activity from different sources.

The results showed that hippocampal and amygdala activity can make detectable contributions to extracranial MEG signals; using ICA, the researchers were able to separate weaker deep activity contributions from larger-scale neocortical network activity.

**Evidence significance:** This study provides simultaneous human recording evidence that activity of deep brain structures can be detected by extracranial magnetic recordings, constraining the absolute claim that "MEG can only observe superficial cortex."

**Applicability boundary:** The original study relied on special clinical subjects, simultaneous intracranial references, and signal separation methods. Detecting a deep contribution does not mean that adjacent deep nuclei or hippocampal subfields can be stably resolved in single-trial tasks in generally healthy individuals, nor does it imply that all deep activity has sufficient signal-to-noise ratio.

Verification scope: Official journal abstract and searchable publisher body excerpts; not all patients, event counts, and reconstruction performance parameters were fully verified (Pizzo et al., 2019, Nat Commun).

### 3. The Link Between BOLD and Electrophysiological Activity Is Condition-Specific

**Study source:** Logothetis et al., 2001, Nature.

- Subjects and conditions: Monkey visual cortex.
- Methods: Combined BOLD-fMRI with invasive electrophysiological recordings to compare LFP, single-unit and multi-unit firing activity, and BOLD responses.
- Results: Trial-by-trial linear systems analysis showed that neurovascular response characteristics varied across animals and recording sites. In this experiment, LFP predicted the BOLD response better than multi-unit activity.
- Authors' interpretation: BOLD contrast may reflect input received by the region and processing within the region more than pure firing output.

**Evidence significance:** The functional information recorded by fMRI is related to neural population activity, but its measured quantity does not correspond one-to-one with single-neuron firing.

**Applicability boundary:** This is a specific sensory cortex experiment in non-human primates; it cannot be extrapolated to claim the same BOLD–LFP–firing relationship in every brain region, task, and physiological state.

Verification scope: Official Nature abstract; full experimental parameters not included in the main text (Logothetis et al., 2001, Nature).

### 4. High-Field fMRI Can Reveal Columnar-Scale Functional Organization

**Study source:** Yacoub et al., 2008, PNAS.

The researchers used 7 T high-field fMRI to examine orientation-selective functional organization in human primary visual cortex (V1) and compared gradient-echo BOLD (GE-BOLD) with spin-echo BOLD (SE-BOLD) imaging performance.

The study reported orientation-selective columnar organization with a repeating spacing of approximately 1 mm in width. In this experiment, although GE-BOLD had a larger overall stimulus response amplitude, the SE-BOLD column-specific differential map had a higher contrast-to-noise ratio.

**Evidence significance:** Non-invasive functional imaging can obtain functional spatial information approaching the cortical column scale in specific brain regions, sequences, and stimulus conditions. Conventional multi-millimeter voxel configurations should not be treated as the physical upper limit of all fMRI.

**Applicability boundary:** Approximately 1 mm is the width of the columnar organization reported in that study, not a uniform device spatial resolution and not a recording of single-neuron activity within one voxel. Columnar functional maps depend on specific visual stimuli and differential analysis.

Verification scope: Searchable official abstract on PubMed/PMC; full scanning configurations and subject-level results not fully verified (Yacoub et al., 2008, PNAS).

### 5. Spatial Specificity of fMRI Is Limited by the Spatial Extent of the Vascular Response

**Study source:** Polimeni et al., 2010, NeuroImage.

The researchers applied visual stimulus patterns with known spatial structure in human V1, using 7 T gradient-echo functional imaging and cortical surface analysis with 1 mm isotropic voxels and single-shot echo-planar imaging (EPI), to compare BOLD spatial localization and response strength across cortical depths.

The study showed that sampling different depth regions affects the specificity of spatial localization; selecting the middle portion of the cortex helped improve BOLD spatial specificity in that experiment. The paper relates this to cortical vascular distribution and the biological point-spread of the hemodynamic signal.

**Evidence significance:** Even when nominal voxel size has reached the millimeter scale, the spatial spread of the hemodynamic response itself can still limit localization. Depth-resolved cortical BOLD should not be interpreted directly as independent neuronal activity of individual histological cortical layers without validation.

Verification scope: Official PubMed abstract, author affiliation, and searchable related body excerpts; not all depth groupings and quantitative localization results were fully verified (Polimeni et al., 2010, NeuroImage).

### 6. Depth Sensitivity of fNIRS Can Be Estimated with Light Propagation Models

**Study source:** Strangman et al., 2013, PLoS One.

- Model: Tissue structure model based on the adult male Colin27 standard head template.
- Methods: 3,555 Monte Carlo (MC) light propagation simulations analyzing the effects of source–detector separation, tissue depth, and instrument sensitivity on near-infrared measurements.
- Results: Within the simulated 20–65 mm source–detector separation range, the proportion of brain tissue sensitivity increased with separation; however, sensitivity declined rapidly with increasing depth inside the brain.

Reported in the original Discussion and Figures 4 and 6:

| Simulation condition | Estimated result |
| --- | --- |
| Source–detector separation 25–35 mm | Brain tissue accounts for approximately 8%–13% of total sensitivity |
| Source–detector separation 55 mm | Brain tissue accounts for approximately 20% of total sensitivity |
| Intracranial depth | Sensitivity is markedly biased toward the outermost approximately 10–15 mm of intracranial space |

**Evidence significance:** Scalp optical recordings contain a substantial non-brain tissue contribution; increasing optical channel separation does not turn them into direct recordings of deep structures.

**Applicability boundary:** The percentages in the table are relative tissue sensitivities in the model, not the percentage of brain components in actual task signals, nor decoding accuracy. The 10–15 mm refers to intracranial depth rather than a fixed penetration distance measured from the scalp surface. The model is based on a specific adult head template and cannot directly represent all ages, head positions, or instruments. Real blood flow change magnitudes in different tissues also alter actual measurement contributions.

Verification scope: Abstract, Results, Discussion, and text related to Figures 4 and 6 of the publisher's full text (Strangman et al., 2013, PLoS One).

### 7. High-Speed Optical Sampling Differs from Neural Activity Temporal Resolution

**Study source:** Huppert et al., 2006, NeuroImage.

The researchers conducted simultaneous near-infrared spectroscopy and fMRI experiments during short event-related motor tasks in adults, comparing the time courses of BOLD, ASL, and hemoglobin changes.

In Study I, Figures 4 and 5 show hemodynamic responses from the 5 included subjects. Correspondence between inverted HbR changes and BOLD responses yielded a group-average time-course correlation coefficient of 0.98 as reported by the authors. Study II found that the cerebral blood flow response peak measured by ASL occurred about 1–2 s earlier than the BOLD response, and observed correlations among HbO, HbT, and ASL time courses.

The paper also notes that hemoglobin measurements by near-infrared spectroscopy can be acquired at rates far faster than the hemodynamic response.

**Evidence significance:** Different hemodynamic measurement variables have different time courses; acquiring blood oxygenation signals at higher frequency does not mean that neural electrical activity at the same frequency can be recorded directly.

**Applicability boundary:** The correlation coefficients above are comparisons of response time courses in that experiment; they cannot serve as single-trial neural activity decoding accuracy, nor do they justify asserting that fNIRS and fMRI are interchangeable across all tasks, depths, and populations.

Verification scope: PMC author manuscript Abstract, Introduction, Results, text related to Figures 4–9, and Tables 2–3 (Huppert et al., 2006, NeuroImage).

### 8. Hemodynamic Signals Can Both Produce False Positives and Mask Brain Activity

**Study sources:** Tachtsidis & Scholkmann, 2016, Neurophotonics; Yücel et al., 2021, Neurophotonics.

The former points out that some hemodynamic changes in fNIRS recordings may not arise from the target neural activity via neurovascular coupling. Such changes can be misjudged as brain activation (false positives) or can cancel genuine task-related responses (false negatives).

The latter proposes reporting and methodological recommendations to improve reliability, reproducibility, and traceability of fNIRS studies, including regression of extracranial changes using short-separation channels.

**Evidence significance:** Being able to measure hemoglobin changes does not mean that a change can be uniquely attributed to a given neural activity source. Beyond spatial coverage, control of physiological confounds is also a necessary condition for determining observable neural information.

**Applicability boundary:** These two sources are respectively a methodological discussion and a best-practice guideline; they do not provide error rates uniformly valid across all fNIRS devices or establish that short-separation regression fully eliminates interference. Verification scope: official abstracts and searchable body excerpts on short-separation regression in the guideline (Tachtsidis & Scholkmann, 2016, Neurophotonics; Yücel et al., 2021, Neurophotonics).

## Current Best-Supported Answer

**Non-invasive recordings mainly obtain electromagnetic signals generated by neural population activity, or functional information formed by blood flow and blood oxygenation changes accompanying neural activity. The observable range covers local and distributed brain activity; specific methods can provide evidence of millimeter-scale functional organization or activity of deep brain regions under appropriate experimental conditions, but these results are not equivalent to directly recording single neurons or synapses.**

### Scale Questions Answerable by Each Recording Modality

| Recording modality | Physical measurement and analysis quantities | Temporal scale | Spatial and biological tissue scale | Evidence basis |
| --- | --- | --- | --- | --- |
| Scalp EEG | Potential differences; rhythms, event-related potentials, and neural source estimates | Millisecond-order sensitivity to population electrical activity; effective resolution varies with recording and analysis conditions | Synchronized population activity, regional or distributed activity; source estimates constrained by the non-unique inverse problem | (He et al., 2018, Annu Rev Biomed Eng; Tao et al., 2005, Epilepsia) |
| MEG | Extracranial magnetic fields or gradients; magnetic field time series and neural source estimates | Millisecond-order changes in population electrical activity | Cortical population activity and network dynamics; deep activity contributions detectable under specific conditions | (Baillet, 2017, Nat Neurosci; He et al., 2018, Annu Rev Biomed Eng; Pizzo et al., 2019, Nat Commun) |
| BOLD-fMRI | Oxygenation-related MR contrast; regional and voxel-wise activity changes | Hemodynamic responses mainly on the order of seconds; acquisition interval differs from neural temporal resolution | Brain regions, distributed functional organization; specific 7 T experiments can reveal approximately millimeter-scale functional organization | (Huppert et al., 2006, NeuroImage; Yacoub et al., 2008, PNAS; Polimeni et al., 2010, NeuroImage) |
| Conventional CW-fNIRS | Light intensity changes; estimated HbO and HbR concentration changes | Can be acquired at high frequency, but conventional task-related blood oxygenation responses are on the order of seconds | Superficial cortical hemodynamic information; extracranial tissue also contributes to the signal | (Huppert et al., 2006, NeuroImage; Strangman et al., 2013, PLoS One; Yücel et al., 2021, Neurophotonics) |

The table does not assign a fixed spatial resolution number to EEG, MEG, or fNIRS, because source location, depth, sensor configuration, signal-to-noise ratio, and reconstruction method all change that number. The specific areas, depths, voxel sizes, and tissue widths given in this node all carry their corresponding study conditions and cannot be compared as like-for-like technical specifications.

For a specific BCI study, it is advisable to state the target explicitly according to the information needed:

- If the focus is rapid population electrical activity time courses, distinguish measurable electromagnetic changes from intracellular/unit-level electrical activity in the brain.
- If the focus is local functional organization or regional distribution, specify the spatial specificity and validation conditions of the recording and source estimation method used.
- If the focus is task categories, continuous behavioral variables, or intention, separately verify whether these variables can be reliably decoded from the recorded information, rather than interpreting physical resolution directly as functional recognition capability.

These are evaluation requirements based on current measurement boundaries, not a recommendation of any optimal recording method or decoding algorithm.

## Evidence Quality and Inference Boundaries

### 1. Minimum Detectable Source Area, Localization Error, and Spatial Resolution Are Not Interchangeable

The source-area results of Tao et al. (2005, Epilepsia) show that detection of specific pathological spikes relates to activity extent; the results of Pizzo et al. (2019, Nat Commun) support detectability of specific deep activity. Neither provides a minimum independent source scale applicable to all non-invasive signals.

Judging whether a method can distinguish adjacent sources requires at least specifying source location and extent, orientation, concurrent activity, noise conditions, and reconstruction assumptions. Being able to localize the center of a source does not mean that two simultaneously active sources can be distinguished at the same error scale (He et al., 2018, Annu Rev Biomed Eng).

### 2. Number of Samples Does Not Equal Amount of Independent Neural Information

Increasing EEG electrodes, MEG sensors, or optical channels can change the sensitivity and constraints of the measurement with respect to active sources. However, if different sensors contain overlapping source contributions, their signals cannot simply be treated as the same number of independent neural recordings.

Likewise, reducing fMRI voxel size or shrinking the brain source estimation grid does not automatically improve physiological resolution by the same factor. Especially for hemodynamic imaging, vascular-related spatial spread can still limit effective localization (He et al., 2018, Annu Rev Biomed Eng; Polimeni et al., 2010, NeuroImage).

### 3. Temporal Resolution Must Correspond to the Target Physiological Variable

Sampling interval is determined by recording settings, while the time scale on which neural activity events can be distinguished also depends on the physiological process being measured. High-frequency recording of blood flow or blood oxygenation cannot directly provide synaptic activity time courses at the same frequency; high-speed EEG/MEG also cannot guarantee, on sampling rate alone, that all fast population components are detectable (He et al., 2018, Annu Rev Biomed Eng; Huppert et al., 2006, NeuroImage).

In addition, high-precision temporal parameters obtained through repeated stimulation, averaging, or model estimation should not be directly understood as real-time single-trial precision.

### 4. Absence of a Brain Signal Does Not Mean Absence of Brain Activity

Source orientation, activity scale, spatial cancellation, measurement depth, and physiological interference can all affect detectability. Intracranial activity without a corresponding scalp signal in clinical simultaneous recordings, and the false negatives discussed in fNIRS methodological literature, both indicate that failure to observe a target signal is insufficient to prove that the target neural activity does not exist (Tao et al., 2005, Epilepsia; Tachtsidis & Scholkmann, 2016, Neurophotonics).

Conversely, measuring a signal does not automatically prove that it originates from the presumed brain region or cognitive process. In particular, source estimation error and non-brain physiological contributions to the observable must be distinguished.

### 5. Functional Correlation, Anatomical Connection, and Causal Influence Are Different Inferences

Statistical correlation between regions or sensors can describe functional connectivity, but common source contributions, spatial mixing, and modeling assumptions affect interpretation. Correlation between two signals alone does not justify concluding a direct anatomical connection between two brain regions or determining the direction of causal influence (He et al., 2018, Annu Rev Biomed Eng).

Being able to decode a task label only shows that, under specified measurement and validation conditions, the recording contains information useful for prediction; it does not directly provide the cellular-scale mechanism by which neural activity generates that task representation. Task discrimination and cross-session stability require independent experimental evaluation.

### 6. Object of Evidence, Verification Scope, and Extrapolation Limits

- Simultaneous intracranial–extracranial recordings in epilepsy patients provide a direct reference for brain signal sources, but their pathological activity cannot directly represent ordinary cognitive activity in healthy people.
- Simultaneous electrophysiology and BOLD results in monkey visual cortex help clarify measurement mechanisms, but should not serve as a uniform neurovascular coupling model for all human brain regions.
- Light propagation simulations based on a single adult head template can quantify model sensitivity, but cannot replace individual measurements of tissue and blood flow.
- Columnar functional organization studies with high-field fMRI involve specific stimuli, field strengths, and analysis conditions; no claim is made that conventional fMRI or portable BCI already has equivalent performance.

Corresponding study conditions and results are given in the evidence items above. This node did not reanalyze raw data, nor did it conduct a systematic review or quantitative cross-technology comparison of unified resolution. For some papers only official abstracts or searchable publisher body excerpts were obtained, which limits the corresponding statements accordingly.

## Unresolved Questions

The following matters directly related to this question are not yet sufficiently answered by the evidence included in this node:

- For a specified human BCI task and device configuration, what is the minimum source separation and weakest source strength that can be stably distinguished? Existing included studies provide detection, localization, and sensitivity evidence under different conditions, but cannot give a unified threshold.
- How can multiple simultaneously active sources with different orientations and overlapping spatial sensitivity ranges be distinguished in a specific task? The source imaging inverse problem and its constraints still need evaluation in combination with concrete study conditions (He et al., 2018, Annu Rev Biomed Eng).
- To what extent can the temporal and spatial structure of neural activity be recovered from hemodynamic signals for a given individual, brain region, and physiological state? Available animal simultaneous recordings and human hemodynamic studies limit broad extrapolation (Logothetis et al., 2001, Nature; Huppert et al., 2006, NeuroImage).

The above is not a claim that the field lacks research on these topics. The specific performance of novel magnetic sensors, high-density optical tomography, functional ultrasound, and experimental direct neural current imaging has not been systematically verified in this node, so no judgment is made that they cannot obtain finer-scale information.

## References

Verification date: 2026-12-07. The table distinguishes accessed full-text-relevant sections, official abstracts, and searchable body excerpts. Literature for which full text was not obtained is used only for statements supported by the content actually retrieved.

| In-text citation | Author/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Buzsáki et al., 2012, Nat Rev Neurosci) | Buzsáki G, Anastassiou CA, Koch C. (2012). The origin of extracellular fields and currents — EEG, ECoG, LFP and spikes. | Nature Reviews Neuroscience, 13, 407–420. | [DOI](https://doi.org/10.1038/nrn3241)；[PubMed](https://pubmed.ncbi.nlm.nih.gov/22595786/)；[PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC4907333/) | Biophysics review | Official abstract and searchable publisher/PMC excerpts: transmembrane current sources of extracellular fields and multiple contributions; full-text page revisit restricted. |
| (He et al., 2018, Annu Rev Biomed Eng) | He B, Sohrabpour A, Brown E, Liu Z. (2018). Electrophysiological Source Imaging: A Noninvasive Window to Brain Dynamics. | Annual Review of Biomedical Engineering, 20, 171–196. | [DOI](https://doi.org/10.1146/annurev-bioeng-062117-120853)；[PMC Full Text](https://pmc.ncbi.nlm.nih.gov/articles/PMC7941524/) | Methodology and neurophysiology review | Verified PMC author manuscript abstract, Introduction, Source Imaging Concepts, and related content: population electrical activity, spatiotemporal scales, forward/inverse problems, and source imaging; does not provide uniform device resolution. |
| (Baillet, 2017, Nat Neurosci) | Baillet S. (2017). [[TBF-BS/EN/03_Methods and Models/Neural Activity Measurement/Magnetoencephalography\|Magnetoencephalography]] for brain electrophysiology and imaging. | Nature Neuroscience, 20, 327–339. | [DOI](https://doi.org/10.1038/nn.4504) | MEG methodology review | Verified official publisher abstract: millisecond-scale brain source imaging and interpretation limits of signal extraction; full text not fully verified. |
| (Tao et al., 2005, Epilepsia) | Tao JX, Ray A, Hawes-Ebersole S, Ebersole JS. (2005). Intracranial EEG Substrates of Scalp EEG Interictal Spikes. | Epilepsia, 46(5), 669–676. | [DOI/Publisher Abstract](https://doi.org/10.1111/j.1528-1167.2005.11404.x)；[PubMed](https://pubmed.ncbi.nlm.nih.gov/15857432/) | Human simultaneous intracranial and scalp EEG primary study | Verified complete publisher abstract: 16 subjects, approximately 600 spikes, and area-dependent detection results; pathological activity extent cannot be equated with EEG spatial resolution. |
| (Pizzo et al., 2019, Nat Commun) | Pizzo F et al. (2019). Deep brain activities can be detected with magnetoencephalography. | Nature Communications, 10, 971. | [DOI](https://doi.org/10.1038/s41467-019-08665-5)；[PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC6393515/) | Human simultaneous intracranial and MEG primary study | Verified official abstract and searchable body excerpts: ICA separation of hippocampal and amygdala activity contributions; patient-level data not fully verified, not general deep-source detection performance. |
| (Logothetis et al., 2001, Nature) | Logothetis NK, Pauls J, Augath M, Trinath T, Oeltermann A. (2001). Neurophysiological investigation of the basis of the fMRI signal. | Nature, 412, 150–157. | [DOI](https://doi.org/10.1038/35084005)；[PubMed](https://pubmed.ncbi.nlm.nih.gov/11449264/) | Animal simultaneous electrophysiology and fMRI primary study | Verified official Nature and PubMed abstracts: LFP prediction of BOLD in visual cortex and authors' interpretation; full text not fully verified, not extrapolated to all brain regions. |
| (Yacoub et al., 2008, PNAS) | Yacoub E, Harel N, Uğurbil K. (2008). High-field fMRI unveils orientation columns in humans. | Proceedings of the National Academy of Sciences, 105(30), 10607–10612. | [DOI](https://doi.org/10.1073/pnas.0804110105)；[PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC2492463/) | Human high-field fMRI primary study | Verified official abstract: 7 T visual cortex orientation-selective columns, approximately 1 mm width, and SE/GE differential contrast; full-text page revisit restricted. |
| (Polimeni et al., 2010, NeuroImage) | Polimeni JR, Fischl B, Greve DN, Wald LL. (2010). Laminar analysis of 7 T BOLD using an imposed spatial activation pattern in human V1. | NeuroImage, 52(4), 1334–1346. | [DOI](https://doi.org/10.1016/j.neuroimage.2010.05.005)；[PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC3130346/) | Human high-resolution fMRI primary study | Verified official abstract and searchable related publisher body excerpts: 1 mm isotropic voxels, cortical depth, and hemodynamic spatial specificity; not all quantitative results fully verified. |
| (Strangman et al., 2013, PLoS One) | Strangman GE, Li Z, Zhang Q. (2013). Depth Sensitivity and Source-Detector Separations for Near Infrared Spectroscopy Based on the Colin27 Brain Template. | PLoS ONE, 8(8), e66319. | [DOI/Full Text](https://doi.org/10.1371/journal.pone.0066319) | Light propagation simulation primary study | Verified publisher full-text Abstract, Results, Discussion, and text of Figures 4 and 6: tissue depth and separation-dependent sensitivity; model percentages are not measured neural signal proportions. |
| (Huppert et al., 2006, NeuroImage) | Huppert TJ, Hoge RD, Diamond SG, Franceschini MA, Boas DA. (2006). A temporal comparison of BOLD, ASL, and NIRS hemodynamic responses to motor stimuli in adult humans. | NeuroImage, 29(2), 368–382. | [DOI](https://doi.org/10.1016/j.neuroimage.2005.08.065)；[PMC Author Manuscript Full Text](https://pmc.ncbi.nlm.nih.gov/articles/PMC2692693/) | Human simultaneous functional imaging primary study | Verified Abstract, Introduction, Results, text related to Figures 4–9, and Tables 2–3: hemoglobin versus BOLD/ASL response timing; does not support direct neural electrical activity time reconstruction. |
| (Tachtsidis & Scholkmann, 2016, Neurophotonics) | Tachtsidis I, Scholkmann F. (2016). False positives and false negatives in functional near-infrared spectroscopy: issues, challenges, and the way forward. | Neurophotonics, 3(3), 031405. | [DOI](https://doi.org/10.1117/1.NPh.3.3.031405)；[PubMed](https://pubmed.ncbi.nlm.nih.gov/26989757/) | Methodological discussion | Verified official PubMed abstract and figure caption excerpts: non-target hemodynamic changes can cause false positives and false negatives; full text not fully verified. |
| (Yücel et al., 2021, Neurophotonics) | Yücel MA et al. (2021). Best practices for fNIRS publications. | Neurophotonics, 8(1), 012101. | [DOI](https://doi.org/10.1117/1.NPh.8.1.012101)；[PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC7793571/) | Professional best-practice guideline | Verified official abstract and searchable body excerpts on short-separation channel regression; full-text page revisit restricted, not used as primary evidence of specific device performance. |
