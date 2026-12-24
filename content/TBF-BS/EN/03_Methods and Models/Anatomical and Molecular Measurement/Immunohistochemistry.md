---
publish: true
type: method
title: "Immunohistochemistry"
axis: Methods and Models
category: "Anatomical and Molecular Measurement"
core: false
description: "A method that uses antibodies validated under the conditions of application to recognize antigen epitopes in tissue, combined with chromogenic or fluorescence imaging, to localize and compare protein-related signals in cells and tissue."
aliases:
  - "Immunohistochemistry"
  - "IHC"
  - "Immunohistochemistry"
  - "Tissue Immunofluorescence"
tags:
  - Type/Method
  - Layer/Observation
review_status: needs_review
agent: "GPT-6"
---

# Immunohistochemistry

> **One-sentence introduction:** Immunohistochemistry (IHC) uses antibodies to recognize antigen epitopes in tissue and reads out location by enzymatic chromogenesis or fluorescence, helping answer "**in which cells, subcellular structures, or brain regions a given molecule can be detected**"; however, staining signals also depend on antibody specificity, tissue preparation, and the detection system, and cannot naturally be taken as absolute protein abundance or cellular function. (Coons & Kaplan, 1950, J Exp Med; Ramos-Vara, 2005, Vet Pathol; Uhlen et al., 2016, Nat Methods)

## Quick Understanding

Think of immunohistochemistry as searching a map that preserves neighborhood structure for a "target with a distinguishing feature": the **primary antibody** recognizes the target epitope, an enzymatic or fluorescent detection system converts this binding event into a visible signal, and the microscope records the target's location in the tissue. Classic studies of fluorescent-labeled and enzyme-labeled antibodies respectively established important foundations of this technique. (Coons & Kaplan, 1950, J Exp Med; Nakane & Pierce, 1966, J Histochem Cytochem)

Four concepts need to be distinguished first:

- **IHC (broad sense)** includes chromogenic IHC and tissue immunofluorescence (IF); some clinical contexts use IHC specifically for brightfield chromogenesis, but this node uses the broad definition.
- **Immunocytochemistry (ICC)** is generally used for isolated cell preparations such as cultured cells; it is not identical to IHC, which preserves the in situ architecture of tissue.
- **Immunofluorescence is not synonymous with all histochemistry**: ordinary tissue dyes, some enzyme histochemistry, and nucleic acid in situ hybridization do not necessarily use antigen–antibody specific recognition as their readout basis.
- **One marker does not equal an entire cell class or functional state**: NeuN does not cover all neurons; positivity for GFAP, Iba1, or c-Fos cannot be written directly as "all astrocytes", "all microglia", or "neurons firing in real time", respectively. (Mullen et al., 1992, Development; Ito et al., 1998, Brain Res Mol Brain Res; Sagar et al., 1988, Science; Escartin et al., 2021, Nat Neurosci)

**Reading order:** first ask whether the antibody can reliably recognize the target in the current sample, then ask whether staining and imaging are affected by background and batch effects, and only then discuss biological interpretation. Manufacturer datasheets, experience from published papers, and a single beautiful image cannot independently replace validation under the current application conditions. (Bordeaux et al., 2010, Biotechniques; Uhlen et al., 2016, Nat Methods)

## Principles and Workflow

### 1. Antigens, Epitopes, and Reporter Signals

Antibodies generally recognize a specific **antigenic epitope** rather than "unconditionally recognizing an entire protein". Crosslinking fixation may mask epitopes, while antigen retrieval may re-expose them but can also damage tissue or increase nonspecific signal; the presence of a target protein and its detectability by a given antibody cannot simply be equated. (Shi et al., 1991, J Histochem Cytochem)

- **Direct labeling**: a fluorophore or enzyme is directly conjugated to the primary antibody; the recognition chain is shorter, but signal and compatibility depend on the labeling design.
- **Indirect labeling**: an unlabeled primary antibody first binds the epitope, then a reporter-bearing secondary antibody visualizes it; convenient for combination and amplification, but with added risk of secondary antibody cross-reactivity and background.
- **Brightfield enzymatic chromogenesis**: e.g., HRP-DAB deposits a visible product locally, facilitating observation of tissue morphology; the extent of reaction depends on enzyme activity, substrate, and time and is not universally linear.
- **Immunofluorescence**: uses excitation and emission light of fluorophores to form multicolor images; spectral crosstalk, autofluorescence, photobleaching, detector saturation, and display mapping must be controlled. (Nakane & Pierce, 1966, J Histochem Cytochem; Waters, 2009, J Cell Biol)

### 2. Different Detection and Signal Amplification Strategies

| Detection format | Main readout | Advantage | Limitation |
| --- | --- | --- | --- |
| Directly labeled fluorescent primary antibody | Fluorescent signal conjugated to the primary antibody | Can reduce some secondary-antibody crosstalk | Sensitivity depends on labeling design; the primary antibody still needs validation |
| Indirect fluorescent primary antibody + secondary antibody | Fluorescence carried by the secondary antibody | Facilitates multicolor labeling and improves visibility | Secondary antibody cross-binding, channel leakage, nonspecific adsorption |
| HRP-DAB chromogenesis | Enzymatically catalyzed insoluble product | Suitable for histopathology and brightfield | Endogenous enzymes, nonlinear reaction, overdevelopment |
| ABC complex | Biotin–avidin–enzyme signal | Classically high-sensitivity detection | Endogenous biotin-related background |
| TSA / tyramide amplification | Local deposition of enzymatically catalyzed reporter | Detection of weak signals; some multiplex staining | Background amplified in parallel, deposition saturation, and batch differences |
| Cyclic multiplex IF / DNA-barcoded antibodies | Multiple rounds of staining and fluorescence readout | More epitopes recorded in the same region | Cross-round registration, epitope loss, residual signal from earlier rounds |

(Hsu et al., 1981, J Histochem Cytochem; Wood & Warnke, 1981, J Histochem Cytochem; Bobrow et al., 1989, J Immunol Methods; Stack et al., 2014, Methods; Lin et al., 2018, eLife)

**Source boundary:** Bobrow and colleagues first validated the idea of enzymatic reporter deposition amplification in immunoassays; it is the principle behind later related techniques, not a direct replication trial of TSA multiplex staining in brain tissue. (Bobrow et al., 1989, J Immunol Methods)

### 3. Tissue Processing and Antigen Accessibility

**Fixation** preserves tissue morphology but may also mask epitopes. Paraffin-embedded sections (FFPE), frozen sections, free-floating sections, and whole-mount staining of thick tissue differ in permeability, morphology preservation, background, and sampling limitations, so a fixed antigen retrieval condition cannot be used universally. The 1991 heat-retrieval comparison documented outcomes of enhancement, no change, or decrease for different antibodies. (Shi et al., 1991, J Histochem Cytochem; Ramos-Vara, 2005, Vet Pathol)

Thin sections allow uniform labeling but may cut through cells; thick sections and cleared tissue are better suited to 3D morphology but introduce depth-dependent antibody penetration, refractive index, and tissue deformation problems. Studies of antibody labeling in intact brains and large organs show that some systems are feasible, but it cannot be assumed that staining depth has been adequately validated for every antibody or every brain region. (Susaki et al., 2020, Nat Commun; Yapp et al., 2025, Nat Methods)

### 4. Common Molecular Markers in Neuroscience and Interpretation Boundaries

| Marker | Commonly used to observe | Limitations and alternative explanations |
| --- | --- | --- |
| NeuN / RBFOX3 | Nuclear / somatic localization in most mature neurons | Negative exceptions exist in Purkinje cells, some olfactory bulb cells, etc.; developmental state also affects detection |
| MAP2, neurofilament | Dendritic or neuritic structure | Marker distribution is not equivalent to complete long-range axon reconstruction |
| GFAP | Intermediate filaments in some astrocytes and tissue reaction | GFAP alone is insufficient to define the entire astrocyte population or a unified "reactive" state |
| Iba1 / AIF1 | Morphology of many microglia and other myeloid cells | Affected by pathology and infiltration; cannot always identify microglial origin with a single marker |
| TMEM119, etc. | Helps distinguish microglia under specific conditions | Expression varies with species, development, and disease state |
| MBP / myelin proteins | Myelin-related distribution and lesions | Staining intensity need not be proportional to myelin integrity or total protein |
| TH | Enzyme phenotype related to catecholamine synthesis | Not exclusive to dopamine neurons; a single marker cannot prove dopamine release |
| c-Fos and other IEGs | Fixed time windows of stimulus-related transcriptional response | Cannot reconstruct real-time firing or prove causal roles in a task |
| PSD-95, synaptophysin | Candidate synaptic regions and protein puncta | Optical colocalization does not directly prove a single pre-/postsynaptic pair |

(Mullen et al., 1992, Development; Kim et al., 2009, J Biol Chem; Ito et al., 1998, Brain Res Mol Brain Res; Bennett et al., 2016, PNAS; Escartin et al., 2021, Nat Neurosci; Sagar et al., 1988, Science; Prehn et al., 2023, Front Cell Neurosci)

### 5. General Steps in Research Design (Not a Universal Reagent Recipe)

1. Determine which of **antigen localization, proportion of positive cells, molecular state, relative intensity, or total cell number in a brain region** is to be observed.
2. Validate the primary antibody in the current species, brain region, tissue preparation, and experimental state, preferably combining genetic negatives, positive / negative tissue, antibodies against different epitopes, and independent detection methods.
3. Predefine the corresponding detection system and controls: omitting the primary antibody alone cannot validate the primary antibody's specificity for the target protein.
4. Control tissue fixation, sectioning, labeling, and imaging conditions; fluorescence quantification in particular should remain within the detector's comparable linear range.
5. Define brain-region boundaries, ROI sampling, positivity thresholds, segmentation and blinding rules; specify the independent biological unit.
6. Verify key results with multiple indicators or cross-technology checks, then limit conclusions to the validated level of observation. (Uhlen et al., 2016, Nat Methods; West et al., 1991, Anat Rec; Jost & Waters, 2019, J Cell Biol)

## What Can It Answer, and What Can It Not Answer?

### 1. Direct Observations, Proxy Measures, and Levels of Extrapolation

| Research question | Actual readout observed | Can cautiously support | Cannot be directly inferred |
| --- | --- | --- | --- |
| Is a detectable target signal present in tissue? | Staining and background differences corresponding to the primary antibody / detection system | Candidate antigen localization under specific validation conditions | A protein is necessarily present / absent in all cells, or there is no cross-reaction at all |
| Which cells have a given marker phenotype? | Single or multiple antigen-positive somata, nuclei, and locations | Candidate cell populations defined by specified rules | One marker covers all members of a cell type |
| Does the number of positive cells change in the treatment group? | Number of positive objects obtained by segmentation and sampling rules | Change in the positive population under identical preprocessing and sampling conditions | A certain group of cells has certainly died / been generated; it may simply be expression crossing a threshold |
| Is a protein increased? | Relative fluorescence intensity, integrated optical density, positively stained area | Relative immunoreactivity change under comparable conditions | Absolute number of protein molecules, molar concentration per cell, or true functional activity |
| Do two antigens colocalize? | Pixel spatial overlap, double-positive cells, colocalization coefficients | Spatial co-occurrence under current optical and threshold definitions | Direct protein binding, residence in the same nanometer-scale complex, or synapse formation |
| Does c-Fos respond to a task? | c-Fos-positive cells and brain-region distribution at fixed time points | Activity-related molecular changes within an induction / detection window | Millisecond-scale spikes, instantaneous neural currents, or behavioral causal necessity |
| Are astrocytes / microglia in a pathological state? | Intensity and morphology of GFAP, Iba1, etc. | Changes in certain state-related immunophenotypes | All cells entering a single "harmful / protective" state |

(Sagar et al., 1988, Science; Kovács, 2008, J Neuroendocrinol; Dunn et al., 2011, Am J Physiol Cell Physiol; Escartin et al., 2021, Nat Neurosci)

### 2. Four Frequently Confused Quantities

**The number of positive cells, positive area, mean brightness per cell, and total regional fluorescence** are not the same measurement. Brightness is affected by antigen exposure, secondary antibody amount, reaction amplification, optics, detectors, and tissue background; positive area can also be affected by process morphology and threshold changes. In mice with focal ischemia, antibody clonality and tissue pretreatment once caused IF intensity to disagree with Western blot findings — a direct counterexample to "brighter staining necessarily means more protein". (Prehn et al., 2023, Front Cell Neurosci; Waters, 2009, J Cell Biol)

If the goal is the **total number of neurons** in a brain region, one cannot directly take the two-dimensional positive density obtained from a few randomly photographed sections as the total for the whole region. Stereological methods such as the optical fractionator specify systematic uniform random sampling and counting frames; but even unbiased sampling cannot correct errors in which the antibody fails to recognize a genuine class of cells. (West et al., 1991, Anat Rec; Schmitz & Hof, 2005, Neuroscience)

### 3. Colocalization and Molecular Interaction

Two colors overlapping in a light-microscopy image may result from spatial scale, out-of-focus background, or spectral leakage. Even with coefficients such as Pearson's or Manders', what is quantified remains spatial signal correlation. **Direct molecular interactions or identified pre-/postsynaptic pairing** requires additional high-resolution, genetic, biochemical, or electrophysiological evidence depending on the object of study. (Dunn et al., 2011, Am J Physiol Cell Physiol; Jost & Waters, 2019, J Cell Biol)

## Spatial and Temporal Scales and Applicable Subjects

### 1. Spatial Resolution and Tissue Coverage

- **Subcellular and cellular level**: nuclear antigens, membrane proteins, dendritic markers, and synapse-associated fluorescent puncta can be localized, but the actual resolvable scale depends on labeling, sample, objective, and point spread function, not solely on the microscope's nominal magnification. (Waters, 2009, J Cell Biol)
- **Local brain regions and tissue layers**: wide-field scanning, confocal microscopy, and image analysis support region-level cell distribution and positive cell statistics; atlas registration and definition of brain-region boundaries can change counting results. (Bankhead et al., 2017, Sci Rep)
- **Thick sections and whole organs**: clearing and light-sheet imaging can expand coverage, but whether antibodies can reach deep layers and whether shrinkage and deformation occur after fixation must be checked independently. Fluorescence imaging covering the whole brain volume does not mean every target molecule has been detected. (Renier et al., 2016, Cell; Susaki et al., 2020, Nat Commun)
- **Multiple rounds and 3D multiplexing**: cyclic IF can increase the number of indicators observable in the same sample, and 3D multiplex studies of thick sections point to the potential impact of cells being truncated in conventional thin sections on spatial proximity analysis; however, the relevant 2025 technical validation mainly used human tumor tissue and cannot automatically be transferred to brain tissue. (Lin et al., 2018, eLife; Yapp et al., 2025, Nat Methods)

### 2. Temporal Scales

Most IHC uses fixed tissue, so what is seen is the **protein and epitope state preserved at the sampling time point**, not a real-time video of physiological activity. Expression of immediate early gene proteins such as c-Fos has biological induction and detection time courses, so staining can represent an activity-related history within a certain time window but cannot recover all action potentials, synaptic inputs, or continuous cellular time series. (Sagar et al., 1988, Science; Kovács, 2008, J Neuroendocrinol)

### 3. Sample and Extrapolation Boundaries

- **Rodent brain**: has an abundance of classical markers and regional atlas practice, but antigen behavior may differ across developmental stages, strains, and pathological conditions.
- **Non-human primate brain**: published original methodological validation exists for multiplex immunofluorescence across batches in marmoset brain sections; the antibody panels and tissue processing conditions cannot be mechanically extrapolated to all primates and brain regions. (Chitsaz et al., 2025, Brain Behav)
- **Human postmortem brain**: cellular / pathological spatial labeling can be observed, but postmortem delay, fixation history, primary disease, and storage conditions affect epitope accessibility; it cannot be called real-time protein imaging of the living human brain.
- **Original non-brain tissue studies**: multiplex IF results in FFPE tumors and mouse spleen support the feasibility of staining platforms, but are **not** independent validation of labeling specificity in adult brain, myelin-rich brain regions, or diseased brain tissue. (Gerdes et al., 2013, PNAS; Goltsev et al., 2018, Cell; Yapp et al., 2025, Nat Methods)

## Quality Control and Typical Artifacts

### 1. Error Sources, Possible Misjudgments, and Verification Ideas

The following are **editorial quality-control recommendations for research**, not a single mandatory norm issued by a society. Different negative controls also control different biases. (Uhlen et al., 2016, Nat Methods; Jost & Waters, 2019, J Cell Biol)

| Error source | Possible misjudgment | Targeted verification and reporting |
| --- | --- | --- |
| Primary antibody cross-reacting with non-target proteins | Target protein positivity appearing in the wrong cells / brain regions | Target gene deletion, known positive / negative tissue, antibodies against different epitopes, orthogonal detection combinations |
| Incomplete batch / clone / manufacturer information | The same-named antibody giving different staining patterns across experiments | Report manufacturer, catalog number, clone, lot number, RRID, and validation in the current tissue |
| Only performing the primary-antibody-omission control | Overlooking nonspecific binding of the primary antibody itself | Distinguish secondary-antibody background controls from genuine target-specificity controls |
| Secondary antibody crosstalk or cross-reactivity in same-host multiplex staining | False double-positive cells and unreal colocalization | Secondary antibody adsorption validation, single-stain / crosstalk controls, switch to compatible labeling strategies |
| Endogenous peroxidase or biotin | Chromogenesis appearing even without the target antigen | Endogenous enzyme and avidin-binding background controls matched to the detection system used |
| Variation in fixation duration and antigen retrieval | Epitope masking or nonspecific enhancement | Document processing for all samples; validate the necessity of retrieval for the target antigen |
| Lipofuscin and tissue autofluorescence | Bright background puncta in multiple fluorescence channels | Examine no-primary-antibody or unlabeled tissue; check whether spectral handling and background subtraction also lose true signal |
| Photobleaching, exposure differences, detector saturation | Spurious between-group intensity differences or compression of real differences | Acquire within the same linear range; retain complete raw images and metadata |
| Antibody penetration gradients in thick tissue | Deep cells mistakenly judged as nonexpressing | Compare positivity rates and background at different tissue depths with corresponding thin-section controls |
| A single marker cannot fully define a cell type | E.g., NeuN-negative neurons mistaken for non-neuronal cells | Combine multiple indicators, anatomical context, and appropriate cell identity validation |
| Cell / fiber overlap and automatic segmentation errors | Merging adjacent somata or mistaking vessel background for somata | Perform blinded manual annotation spot-checks in representative brain regions and batches |
| Cell truncation in thin sections, section loss, or tissue deformation | Distorted cell counts and brain-region volumes | Record thickness, spacing, brain-region boundaries, and stereological / 3D sampling framework |
| Residual signal or antigen loss across staining rounds | False phenotype co-occurrence and systematically lower intensity in later rounds | Check inactivation / removal effectiveness and cross-round image registration at each round |
| Selecting the "brightest field" or treating cells as independent animals | Bias toward supporting the hypothesis and inflated significance | Predefine ROIs, sample blind, and aggregate statistics by actual animals / donors |
| Image thresholds, batch normalization, and post-processing | Artificially creating differences or hiding failed samples | Freeze the analysis version; preserve raw images, processing pipeline, and exclusion criteria together |

(Wood & Warnke, 1981, J Histochem Cytochem; Shi et al., 1991, J Histochem Cytochem; Schnell et al., 1999, J Histochem Cytochem; Bandrowski et al., 2016, Neuroinformatics; Wang et al., 2025, Cell Rep Methods)

### 2. Antibody Validation Should Not Rely on a Single Negative Control

- **Target gene knockout / deletion tissue**: if labeling disappears with loss of the target gene, this provides strong support for specificity within the current system, but changes in cell state and indirect effects caused by the knockout must still be checked.
- **A second antibody against a different epitope**: similar patterns from two independent antibodies increase confidence, but they may still share tissue background, fixation artifacts, or similar off-target binding.
- **Orthogonal evidence such as immunoblotting, mass spectrometry, or RNA in situ detection**: can help distinguish antigen identity and expression context but does not necessarily provide the same cellular spatial readout as tissue IF.
- **Primary-antibody omission, secondary-antibody blank, and isotype controls**: check the detection system and parts of nonspecific background respectively; **omitting the primary antibody is never equivalent to proving that the primary antibody recognizes only the target protein**.
- **Known positive / negative tissue and independent biological replicates**: jointly test labeling location, sample state, and batch comparability rather than merely confirming that a single image is visible. (Bordeaux et al., 2010, Biotechniques; Uhlen et al., 2016, Nat Methods)

### 3. Three Important Negative / Limiting Pieces of Evidence

**First, antigen retrieval is not always beneficial.** Early comparisons on FFPE tissue already showed that some antibodies were unchanged or had reduced signal after retrieval, so "stronger heat treatment" is not equivalent to "more authentic biological results". (Shi et al., 1991, J Histochem Cytochem)

**Second, brain injury tissue can change the relationship between IF and protein abundance.** In an ischemic mouse model, Prehn and colleagues used antibodies of different clonality and compared IF with Western blot, finding that some intensity differences could not be simply explained as changes in total protein; fixation and retrieval themselves may also affect damaged and undamaged tissue to different degrees. This is a direct counterexample from a local pathological environment, not grounds for claiming that all IHC quantification is invalid. (Prehn et al., 2023, Front Cell Neurosci)

**Third, a single marker is not the complete cell set.** NeuN has negative exceptions among genuine neurons, and GFAP alone is insufficient to delineate all reactive astrocyte states; "reduced labeling" can arise from antigen changes, detection changes, or changes in cell number, and these competing explanations should be retained. (Mullen et al., 1992, Development; Escartin et al., 2021, Nat Neurosci)

### 4. Counting, Algorithms, Batches, and Statistical Units

CellProfiler, Fiji, QuPath, Cellpose, etc. provide documentable image-analysis pipelines, but **software does not replace checking false positives / false negatives in the experiment at hand**; irregular neurons and glial processes in the brain particularly require careful examination of segmentation rules. (Carpenter et al., 2006, Genome Biol; Schindelin et al., 2012, Nat Methods; Bankhead et al., 2017, Sci Rep; Stringer et al., 2021, Nat Methods)

If the total cell number of a complete nucleus is studied, **systematic uniform random sampling** and a correct 3D counting framework are needed; if the relative intensity of a marker is studied, staining and imaging conditions should be kept as constant as possible, and the brightness of a post-exposure image should not be treated as the actual absolute concentration. (West et al., 1991, Anat Rec; Schmitz & Hof, 2005, Neuroscience; Waters, 2009, J Cell Biol)

The 2025 UniFORM offers an evaluable analysis scheme for batch normalization of multiplex imaging, but **normalization cannot recover cells that were never stained or antigens masked by fixation**. Independent biological samples are usually animals / donors, not every pixel or cell within one image. (Wang et al., 2025, Cell Rep Methods)

### 5. Recommended Reproducible Reporting Information

Report at least: species, strain / donor and age, experimental or pathological state, brain region and sampling boundaries, fixation method and duration, section thickness and tissue processing, manufacturer / catalog number / clone / lot number / RRID of all primary and secondary antibodies, in-application validation, positive and negative controls, chromogenic or fluorescence platform, channel settings and acquisition parameters, positivity thresholds and definition of counted objects, segmentation algorithm and version, sample exclusion rules, true biological replicate units, batches, and statistical methods. This is an **editorial checklist for transparent reporting**, not an established unified certification standard. (Bandrowski et al., 2016, Neuroinformatics; Jost & Waters, 2019, J Cell Biol)

## Representative Experiments or Applications

### 1. From fluorescent antibodies to enzymatic tissue chromogenesis

Coons and Kaplan demonstrated antigen localization with fluorescent antibodies in 1950; Nakane and Pierce developed enzyme-labeled antibody localization in 1966; Hsu and colleagues later compared ABC with other immunoperoxidase detection systems, while Wood and Warnke had already directly described non-target background arising from endogenous avidin binding in the same period. (Coons & Kaplan, 1950, J Exp Med; Nakane & Pierce, 1966, J Histochem Cytochem; Hsu et al., 1981, J Histochem Cytochem; Wood & Warnke, 1981, J Histochem Cytochem)

**Supported**: antibody recognition and multiple visualization routes can be operationally combined. **Cannot demonstrate**: that higher detection sensitivity means higher recognition specificity or that any tissue is free of background.

### 2. Historical advances in antigen retrieval and detection amplification

Bobrow and colleagues developed the basic technique of enzymatic reporter deposition; Shi and colleagues directly compared the effects of heat retrieval on multiple antibodies in FFPE sections. Subsequent methodological studies and reviews made antigen accessibility, development reactions, nonspecific background, and multiplex staining separate quality-control issues. (Bobrow et al., 1989, J Immunol Methods; Shi et al., 1991, J Histochem Cytochem; Stack et al., 2014, Methods)

### 3. NeuN cellular distribution and RBFOX3 molecular identity

Mullen and colleagues observed NeuN localization in most mature neurons and reported negative exceptions such as Purkinje cells; Kim and colleagues later linked NeuN's molecular identity to Fox-3 / RBFOX3. This group of studies shows that **what an antibody recognizes as antigen** and **which neurons that antigen covers** are two questions requiring separate demonstration. (Mullen et al., 1992, Development; Kim et al., 2009, J Biol Chem)

### 4. c-Fos: stimulus-related cellular localization and whole-brain spatial mapping

Sagar and colleagues showed that after stimulation Fos protein could produce regional cellular labeling by immunostaining; Renier and colleagues combined whole-tissue immunostaining, tissue clearing, and automated atlas statistics to extend immediate early gene spatial observation to the whole-brain scale. (Sagar et al., 1988, Science; Kovács, 2008, J Neuroendocrinol; Renier et al., 2016, Cell)

**Supported**: activity-related molecular maps within specific induction and detection time windows. **Cannot support**: millisecond-scale firing waveforms or the causal necessity of labeled cells for behavior.

### 5. Boundary validation of microglial / astrocytic markers

The discovery study of Iba1, the establishment of auxiliary microglial markers such as TMEM119, and the consensus on reactive astrocyte nomenclature provide cross-cell-type evidence: **an antigen marker can aid classification but does not automatically constitute a complete definition of cell type or cell state**. (Ito et al., 1998, Brain Res Mol Brain Res; Bennett et al., 2016, PNAS; Escartin et al., 2021, Nat Neurosci)

### 6. Multi-technique cross-evidence for microglia–synapse interactions

Tremblay and colleagues combined immunocytology, electron microscopic serial-section reconstruction, and in vivo two-photon imaging to analyze synaptic proximity and visual-experience-related changes in microglia in the visual cortex of young mice. The dynamic contacts and ultrastructural claims here come from a **combination of methods** and cannot be rewritten as all facts directly measured from ordinary Iba1 staining images. (Tremblay et al., 2010, PLoS Biol)

### 7. From single / double labeling to multiplex and whole-organ staining

Gerdes and colleagues demonstrated highly multiplexed single-cell phenotyping in FFPE tumor tissue, Lin and colleagues proposed t-CyCIF, Goltsev and colleagues used CODEX to analyze the spatial architecture of spleen cells; Susaki and colleagues advanced optimized whole-mount immunostaining to the brain and other large organs. (Gerdes et al., 2013, PNAS; Lin et al., 2018, eLife; Goltsev et al., 2018, Cell; Susaki et al., 2020, Nat Commun)

**Independence and extrapolation**: these are methodological advances in different tissues and with different detection mechanisms, not a multi-laboratory blinded replication of the same antibody across all cell types in the adult brain.

### 8. A 2023 quantitative counterexample in ischemic brain tissue

Prehn and colleagues directly compared the effects of antibody clonality and tissue processing on IF intensity in a mouse model of cerebral ischemia and compared the results with Western blot. Their findings support that immunostaining **should not be interpreted unconditionally as a direct measurement of protein abundance**, and also show that within-model results must be distinguished from general cross-tissue rules. (Prehn et al., 2023, Front Cell Neurosci)

### 9. 2025–2026: primate brain, 3D multiplex IF, and computational methods

Chitsaz and colleagues developed batch-processable multiplex immunofluorescence labeling in marmoset brain sections; Yapp and colleagues demonstrated the cell-integrity advantages of 3D cyclic IF in non-brain thick-section tissue; Wang and colleagues proposed an immunofluorescence batch normalization tool; Huang and colleagues proposed mViSE, a visual retrieval method dedicated to multiplex IHC brain tissue images, in 2026. (Chitsaz et al., 2025, Brain Behav; Yapp et al., 2025, Nat Methods; Wang et al., 2025, Cell Rep Methods; Huang et al., 2026, Sci Rep)

**Supported**: more complex spatial protein imaging and computational analysis tools. **Cannot demonstrate**: that cell neighborhoods retrieved by software are causal mechanisms of cell communication, or that all staining panels are exempt from antibody specificity validation.

## Relationships with Other Methods

| Adjacent method | How it complements | Evidence boundary |
| --- | --- | --- |
| **Single-cell RNA sequencing / single-nucleus RNA sequencing** | Obtains large-scale transcriptional identities of cells and helps select antibody markers | RNA and protein differ; dissociation-based sequencing generally loses original location |
| **Spatial transcriptomics and in situ hybridization** | Localizes RNA in tissue and complements protein molecular phenotypes | RNA positivity does not necessarily agree with protein IF intensity and localization |
| **Tissue clearing and light-sheet imaging** | Improves 3D coverage of antigen labeling in thick tissue / whole brain | Clearing is not antibody validation; deep penetration and tissue deformation must be measured separately |
| **Neural tracing, AAV viral vector tracing** | Tracing defines projection direction; IHC supplies the molecular identity of traced cells | Double positivity does not directly prove synaptic or functional connections |
| **Electron microscopy / correlative light and electron microscopy** | Examines candidate cellular contacts and subcellular ultrastructure | IF spatial proximity cannot directly substitute for nanometer-scale synaptic confirmation |
| **Proteomics / Western blot** | Helps check protein identity, relative abundance, and anomalous antibody results | Homogenates lack single-cell spatial localization and may also have epitope and detection biases |
| **[[TBF-BS/EN/03_Methods and Models/Causal Interventions/Optogenetics\|Optogenetics]] / patch clamp / in vivo calcium imaging** | Tests functional interpretations of activity markers from real-time signals and interventions | IEG positivity and immediate electrophysiological activity are not the same readout |
| **Cell-type genetic reporters and knockout** | Validates antibody recognition or cell identity | Reporter systems themselves also have expression and manipulation biases |
| **CyCIF, CODEX and other multiplex protein imaging** | Expands the number of comparable markers on the same tissue | Cross-round registration, antigen loss, and batch effects must be controlled |
| **Fiji, CellProfiler, QuPath, Cellpose, mViSE** | Provide computational methods from pixels to cell / region statistics | No algorithm can compensate for undetected antigens or a failed primary antibody validation |

(Dunn et al., 2011, Am J Physiol Cell Physiol; Yao et al., 2023, Nature; Prehn et al., 2023, Front Cell Neurosci; Huang et al., 2026, Sci Rep)

**Method selection principle:** to ask "where a given antigen can be detected", IHC is a powerful tool; to ask about gene transcriptional profiles, RNA methods are needed; to ask who truly forms synapses with whom, ultrastructure and other validated connectivity methods are needed; to ask about cellular activity or behavioral causality, real-time recording and intervention are needed. A staining image cannot span all these levels on its own. (Yao et al., 2023, Nature; Tremblay et al., 2010, PLoS Biol)

## Related Nodes

- **Adjacent methods already discussed**: single-cell RNA sequencing, tissue clearing and light-sheet imaging, neural tracing, AAV viral vector tracing, electron microscopy.
- **Technical subtopics that can be split out**: antibody validation, tissue immunofluorescence, antigen retrieval, immunochromogenesis, TSA signal amplification, multiplex immunohistochemistry, cyclic immunofluorescence, immunoelectron microscopy, design-based stereology.
- **Common molecules and indicators**: NeuN / RBFOX3, GFAP, Iba1, TMEM119, c-Fos, TH, MBP, MAP2, PSD-95, synaptophysin, AMPA receptor.
- **Measurement and evidence themes**: cell markers, protein abundance, spatial colocalization, epitope accessibility, autofluorescence, tissue processing artifacts, false positives and false negatives, reproducibility, [[TBF-BS/EN/04_Evidence and Reasoning/Types of Inference/Correlation and Causation|correlation and causation]].

## References

**The main text uses the format `(Author et al., Year, Journal abbreviation)`.** Two-author citations retain both surnames with `&`; single authors do not add `et al.`; multiple citations are separated by semicolons. The reference table includes citation keys consistent with the main text, titles, journal information, DOI permanent links, nature of source, and main support and limitations.

**Nature-of-source note:** includes original methods, antigen identity and tissue labeling experiments, technical specifications and reviews, cross-tissue applications, and recent software tools; expert proposals and commentaries do not count as independent replications. The 2025 tumor-tissue original method is not described as adult brain validation, and the 2026 brain spatial image retrieval tool is not described as a brain circuit causality study.

| In-text citation | Authors, year, and paper title | Journal and volume/pages | DOI / permanent link | Nature of source | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| `(Coons & Kaplan, 1950, J Exp Med)` | Coons AH, Kaplan MH (1950). Localization of antigen in tissue cells. II. Improvements in a method for the detection of antigen by means of fluorescent antibody. | J Exp Med 91(1):1–13 | [DOI](https://doi.org/10.1084/jem.91.1.1) | Original fluorescent antibody technique | Demonstrated that tissue antigens can be localized by fluorescent antibodies; does not validate the specificity of all modern primary antibodies. |
| `(Nakane & Pierce, 1966, J Histochem Cytochem)` | Nakane PK, Pierce GB Jr (1966). Enzyme-labeled antibodies: preparation and application for the localization of antigens. | J Histochem Cytochem 14(12):929–931 | [DOI](https://doi.org/10.1177/14.12.929) | Original enzyme-labeled antibody method | Demonstrated enzyme-labeled tissue localization; reaction intensity is not absolute protein quantification. |
| `(Hsu et al., 1981, J Histochem Cytochem)` | Hsu SM, Raine L, Fanger H (1981). Use of avidin-biotin-peroxidase complex (ABC) in immunoperoxidase techniques: a comparison between ABC and unlabeled antibody (PAP) procedures. | J Histochem Cytochem 29(4):577–580 | [DOI](https://doi.org/10.1177/29.4.6166661) | Original comparison of detection systems | ABC can enhance detection under specific conditions; does not imply absence of endogenous background. |
| `(Wood & Warnke, 1981, J Histochem Cytochem)` | Wood GS, Warnke R (1981). Suppression of endogenous avidin-binding activity in tissues and its relevance to biotin-avidin detection systems. | J Histochem Cytochem 29(10):1196–1204 | [DOI](https://doi.org/10.1177/29.10.7028859) | Original artifact-control study | Endogenous avidin-binding activity can create background; related to the detection system used. |
| `(Bobrow et al., 1989, J Immunol Methods)` | Bobrow MN, Harris TD, Shaughnessy KJ, Litt GJ (1989). Catalyzed reporter deposition, a novel method of signal amplification. Application to immunoassays. | J Immunol Methods 125(1–2):279–285 | [DOI](https://doi.org/10.1016/0022-1759\(89\)90104-X) | Original method for enzymatic reporter amplification | Introduced CARD chemical amplification; the original paper is not a TSA multiplex trial in brain tissue. |
| `(Shi et al., 1991, J Histochem Cytochem)` | Shi SR, Key ME, Kalra KL (1991). Antigen retrieval in formalin-fixed, paraffin-embedded tissues: an enhancement method for immunohistochemical staining based on microwave oven heating of tissue sections. | J Histochem Cytochem 39(6):741–748 | [DOI](https://doi.org/10.1177/39.6.1709656) | Original antigen retrieval comparison | Retrieval may enhance, have no effect, or reduce signal for different antibodies; no universal retrieval assumption applies. |
| `(Ramos-Vara, 2005, Vet Pathol)` | Ramos-Vara JA (2005). Technical aspects of immunohistochemistry. | Vet Pathol 42(4):405–426 | [DOI](https://doi.org/10.1354/vp.42-4-405) | Comprehensive technical review | Summarizes fixation, retrieval, antibodies, and detection; not a direct replication experiment in brain tissue. |
| `(Bordeaux et al., 2010, Biotechniques)` | Bordeaux J, Welsh AW, Agarwal S, et al. (2010). Antibody validation. | Biotechniques 48(3):197–209 | [DOI](https://doi.org/10.2144/000113382) | Review of antibody validation methods | Notes that product datasheets cannot replace validation; does not certify a specific primary antibody. |
| `(Uhlen et al., 2016, Nat Methods)` | Uhlen M, Bandrowski A, Carr S, et al. (2016). A proposal for validation of antibodies. | Nat Methods 13:823–827 | [DOI](https://doi.org/10.1038/nmeth.3995) | Expert proposal / normative recommendation | Proposes multi-strategy antibody validation; not a unified certification result. |
| `(Bandrowski et al., 2016, Neuroinformatics)` | Bandrowski A, Brush M, Grethe JS, et al. (2016). The Resource Identification Initiative: A cultural shift in publishing. | Neuroinformatics 14:169–182 | [DOI](https://doi.org/10.1007/s12021-015-9284-3) | Study of resource identification practice | RRID improves traceability; cannot replace in-application specificity validation of antibodies. |
| `(Jost & Waters, 2019, J Cell Biol)` | Jost AP-T, Waters JC (2019). Designing a rigorous microscopy experiment: Validating methods and avoiding bias. | J Cell Biol 218:1452–1466 | [DOI](https://doi.org/10.1083/jcb.201812109) | Review of microscopy experiment quality | Argues for acquisition, blinding, and method validation; not a performance evaluation of a specific brain primary antibody. |
| `(Mullen et al., 1992, Development)` | Mullen RJ, Buck CR, Smith AM (1992). NeuN, a neuronal specific nuclear protein in vertebrates. | Development 116:201–211 | [DOI](https://doi.org/10.1242/dev.116.1.201) | Original NeuN marker study | Most mature neurons are positive, with negative exceptions such as Purkinje cells documented. |
| `(Kim et al., 2009, J Biol Chem)` | Kim KK, Adelstein RS, Kawamoto S (2009). Identification of neuronal nuclei (NeuN) as Fox-3, a new member of the Fox-1 gene family of splicing factors. | J Biol Chem 284:31052–31061 | [DOI](https://doi.org/10.1074/jbc.M109.052969) | Original study of NeuN antigen identity | Identifies RBFOX3 / Fox-3; does not guarantee detectability in all tissue states. |
| `(Ito et al., 1998, Brain Res Mol Brain Res)` | Ito D, Imai Y, Ohsawa K, et al. (1998). [[TBF-BS/EN/02_Research Objects and Scales/Cell Types/Microglia\|Microglia]]-specific localisation of a novel calcium binding protein, Iba1. | Brain Res Mol Brain Res 57:1–9 | [DOI](https://doi.org/10.1016/S0169-328X\(98\)00040-0) | Original microglial marker study | Supports Iba1 labeling in the brain; cannot exclude expression in infiltrating myeloid cells. |
| `(Bennett et al., 2016, PNAS)` | Bennett ML, Bennett FC, Liddelow SA, et al. (2016). New tools for studying microglia in the mouse and human CNS. | PNAS 113:E1738–E1746 | [DOI](https://doi.org/10.1073/pnas.1525528113) | Original study of microglial identity tools | TMEM119 and related markers can supplement cell-origin determination, still subject to state and species limitations. |
| `(Escartin et al., 2021, Nat Neurosci)` | Escartin C, Galea E, Lakatos A, et al. (2021). Reactive astrocyte nomenclature, definitions, and future directions. | Nat Neurosci 24:312–325 | [DOI](https://doi.org/10.1038/s41593-020-00783-4) | Expert consensus on astrocytes | GFAP and morphology alone are insufficient to determine reactive states; multiple indicators are advocated. |
| `(Sagar et al., 1988, Science)` | Sagar SM, Sharp FR, Curran T (1988). Expression of c-fos protein in brain: metabolic mapping at the cellular level. | Science 240:1328–1331 | [DOI](https://doi.org/10.1126/science.3131879) | Original c-Fos neural stimulation study | An activity-related historical signal, not a real-time action potential measurement. |
| `(Kovács, 2008, J Neuroendocrinol)` | Kovács KJ (2008). Measurement of immediate-early gene activation—c-fos and beyond. | J Neuroendocrinol 20:665–672 | [DOI](https://doi.org/10.1111/j.1365-2826.2008.01734.x) | Review of IEG interpretation | Describes dependence on induction and sampling windows; negative does not mean absence of activity. |
| `(Tremblay et al., 2010, PLoS Biol)` | Tremblay M-È, Lowery RL, Majewska AK (2010). Microglial interactions with synapses are modulated by visual experience. | PLoS Biol 8:e1000527 | [DOI](https://doi.org/10.1371/journal.pbio.1000527) | Original multimodal circuit study | Immunostaining, EM, and in vivo two-photon used together; all dynamic evidence cannot be attributed to IHC. |
| `(Renier et al., 2016, Cell)` | Renier N, Adams EL, Kirst C, et al. (2016). Mapping of brain activity by automated volume analysis of immediate early genes. | Cell 165:1789–1802 | [DOI](https://doi.org/10.1016/j.cell.2016.05.007) | Original whole-brain IEG spatial imaging study | Whole-brain labeling statistics are an activity-related proxy, not continuous neural firing recordings. |
| `(Schnell et al., 1999, J Histochem Cytochem)` | Schnell SA, Staines WA, Wessendorf MW (1999). Reduction of lipofuscin-like autofluorescence in fluorescently labeled tissue. | J Histochem Cytochem 47:719–730 | [DOI](https://doi.org/10.1177/002215549904700601) | Original study of autofluorescence artifacts | Lipofuscin in brain tissue interferes with IF; background can be reduced but true signal after treatment must be checked. |
| `(Waters, 2009, J Cell Biol)` | Waters JC (2009). Accuracy and precision in quantitative fluorescence microscopy. | J Cell Biol 185:1135–1148 | [DOI](https://doi.org/10.1083/jcb.200903097) | Review of quantitative microscopy | Explains detection linearity, background, and imaging calibration; on-screen brightness is not protein abundance. |
| `(Dunn et al., 2011, Am J Physiol Cell Physiol)` | Dunn KW, Kamocka MM, McDonald JH (2011). A practical guide to evaluating colocalization in biological microscopy. | Am J Physiol Cell Physiol 300:C723–C742 | [DOI](https://doi.org/10.1152/ajpcell.00462.2010) | Guide to colocalization quantification | Discusses quantitative methods for spatial co-distribution; cannot prove direct molecular binding. |
| `(West et al., 1991, Anat Rec)` | West MJ, Slomianka L, Gundersen HJG (1991). Unbiased stereological estimation of the total number of neurons in the subdivisions of the rat hippocampus using the optical fractionator. | Anat Rec 231:482–497 | [DOI](https://doi.org/10.1002/ar.1092310411) | Original method for total neuron counting | Estimates total cell number under design-based sampling; cannot compensate for missed detection by immunolabeling itself. |
| `(Schmitz & Hof, 2005, Neuroscience)` | Schmitz C, Hof PR (2005). Design-based stereology in neuroscience. | Neuroscience 130:813–831 | [DOI](https://doi.org/10.1016/j.neuroscience.2004.08.050) | Review of stereology in neuroscience | Summarizes unbiased sampling principles for volume and total cell number; not equivalent to having met the requirements by randomly taking a few photographs. |
| `(Carpenter et al., 2006, Genome Biol)` | Carpenter AE, Jones TR, Lamprecht MR, et al. (2006). CellProfiler: image analysis software for identifying and quantifying cell phenotypes. | Genome Biol 7:R100 | [DOI](https://doi.org/10.1186/gb-2006-7-10-r100) | Original software for cell image analysis | Provides processing and quantification framework; brain-tissue-specific segmentation accuracy requires independent validation. |
| `(Schindelin et al., 2012, Nat Methods)` | Schindelin J, Arganda-Carreras I, Frise E, et al. (2012). Fiji: an open-source platform for biological-image analysis. | Nat Methods 9:676–682 | [DOI](https://doi.org/10.1038/nmeth.2019) | Original paper on an image analysis platform | Enhances reproducibility and sharing; software use does not guarantee unbiased thresholds and sampling. |
| `(Bankhead et al., 2017, Sci Rep)` | Bankhead P, Loughrey MB, Fernández JA, et al. (2017). QuPath: Open source software for digital pathology image analysis. | Sci Rep 7:16878 | [DOI](https://doi.org/10.1038/s41598-017-17204-5) | Original software for whole-slide quantitative analysis | Supports cell and region analysis; performance on brain-tissue target tasks must be validated. |
| `(Stringer et al., 2021, Nat Methods)` | Stringer C, Wang T, Michaelos M, Pachitariu M (2021). Cellpose: a generalist algorithm for cellular segmentation. | Nat Methods 18:100–106 | [DOI](https://doi.org/10.1038/s41592-020-01018-x) | Original cell segmentation algorithm | Performs well across image types, but complex glial processes and overlapping fibers still need local proofreading. |
| `(Stack et al., 2014, Methods)` | Stack EC, Wang C, Roman KA, Hoyt CC (2014). Multiplexed immunohistochemistry, imaging, and quantitation: a review, with an assessment of tyramide signal amplification, multispectral imaging and multiplex analysis. | Methods 70:46–58 | [DOI](https://doi.org/10.1016/j.ymeth.2014.08.016) | Review of TSA / multiplex staining | Amplification and multispectral imaging can increase information content but are still not linear molecular quantification. |
| `(Gerdes et al., 2013, PNAS)` | Gerdes MJ, Sevinsky CJ, Sood A, et al. (2013). Highly multiplexed single-cell analysis of formalin-fixed, paraffin-embedded cancer tissue. | PNAS 110:11982–11987 | [DOI](https://doi.org/10.1073/pnas.1300136110) | Original multiplex FFPE antibody imaging experiment | Shows the platform is feasible in tumor tissue; not direct validation of a panel in brain tissue. |
| `(Lin et al., 2018, eLife)` | Lin J-R, Izar B, Wang S, et al. (2018). Highly multiplexed immunofluorescence imaging of human tissues and tumors using t-CyCIF and conventional optical microscopes. | eLife 7:e31657 | [DOI](https://doi.org/10.7554/eLife.31657) | Original cyclic IF method | High-multiplex labeling on the same section; cross-round registration and epitope / fluorescence residue must be checked. |
| `(Goltsev et al., 2018, Cell)` | Goltsev Y, Samusik N, Kennedy-Darling J, et al. (2018). Deep profiling of mouse splenic architecture with CODEX multiplexed imaging. | Cell 174:968–981.e15 | [DOI](https://doi.org/10.1016/j.cell.2018.07.010) | Original CODEX multiplex imaging experiment | Spatial analysis of spleen cells, not an independent replication in neural tissue. |
| `(Susaki et al., 2020, Nat Commun)` | Susaki EA, Shimizu C, Kuno A, et al. (2020). Versatile whole-organ/body staining and imaging based on electrolyte-gel properties of biological tissues. | Nat Commun 11:1982 | [DOI](https://doi.org/10.1038/s41467-020-15906-5) | Original CUBIC thick-tissue staining method | Achieves deep labeling with specific panels and large organs; still requires antibody-by-antibody validation. |
| `(Yao et al., 2023, Nature)` | Yao Z, van Velthoven CTJ, Kunst M, et al. (2023). A high-resolution transcriptomic and spatial atlas of cell types in the whole mouse brain. | Nature 624:317–332 | [DOI](https://doi.org/10.1038/s41586-023-06812-z) | Spatial transcriptomic / cell-type atlas | Provides cross-modal corroboration for IHC cell identity; RNA and protein are not interchangeable. |
| `(Prehn et al., 2023, Front Cell Neurosci)` | Prehn A, Hobusch C, Härtig W, et al. (2023). Increasing reproducibility in preclinical stroke research: the correlation of immunofluorescence intensity measurements and Western blot analyses strongly depends on antibody clonality and tissue pre-treatment in a mouse model of focal cerebral ischemia. | Front Cell Neurosci 17:1183232 | [DOI](https://doi.org/10.3389/fncel.2023.1183232) | Direct counterexample of IF versus protein measurement in brain tissue | In a cerebral ischemia model IF intensity may disagree with protein abundance changes, depending on antibody and processing. |
| `(Chitsaz et al., 2025, Brain Behav)` | Chitsaz D, Rowley CD, Uccelli NA, et al. (2025). Multiplex Immunofluorescent Batch Labeling of Marmoset Brain Sections. | Brain Behav 15:e70308 | [DOI](https://doi.org/10.1002/brb3.70308) | Original method for multiplex labeling of marmoset brain sections | Validates a specific panel, brain tissue, and batch workflow; cannot assume all antibodies are universal. |
| `(Yapp et al., 2025, Nat Methods)` | Yapp C, Nirmal AJ, Zhou F, et al. (2025). Highly multiplexed 3D profiling of cell states and immune niches in human tumors. | Nat Methods 22:2180–2193 | [DOI](https://doi.org/10.1038/s41592-025-02824-x) | Original method for 3D cyclic IF in thick sections | Shows that thin-section truncation affects cell spatial analysis; validated mainly in tumor tissue. |
| `(Wang et al., 2025, Cell Rep Methods)` | Wang K, Ait-Ahmad K, Kupp S, et al. (2025). Toward universal immunofluorescence normalization for multiplex tissue imaging with UniFORM. | Cell Rep Methods 5:101172 | [DOI](https://doi.org/10.1016/j.crmeth.2025.101172) | Original algorithm for multiplex IF batch normalization | Mitigates technical batch differences; cannot restore unstained or missing biological information. |
| `(Huang et al., 2026, Sci Rep)` | Huang L, Mills R, Mandula S, et al. (2026). mViSE: A visual search engine for analyzing multiplex IHC brain tissue images (spatial proteomics). | Sci Rep 16:10245 | [DOI](https://doi.org/10.1038/s41598-026-40620-5) | Algorithm for retrieving multiplex IHC brain tissue images | Can retrieve spatial protein and cell-neighborhood features but does not demonstrate molecular mechanisms or behavioral causality. |

1. **Relatively stable foundation**: antibodies validated in-application can localize target-related antigens in a tissue spatial context; staining is also affected by fixation, epitope exposure, enzymatic amplification, optical acquisition, and algorithmic thresholds.
2. **Conditionally valid**: specific cell-type markers, true positive cell counts, pathological state comparisons, multiplex staining, and whole-organ staining all depend on species, antibody, tissue, and analysis protocol.
3. **Cannot be concluded directly**: fluorescence intensity equals absolute protein amount; color overlap equals molecular interaction; NeuN covers all neurons; a single GFAP / Iba1 / c-Fos marker determines the complete cellular functional state.
4. **Evidence independence**: different primary antigen / staining methods provide multi-mechanism validation, but platform upgrades on the same system, secondary analysis of the same data, and technical demonstrations in non-brain tissue cannot be counted as entirely new independent biological replications of brain tissue results.
