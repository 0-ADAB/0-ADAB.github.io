---
publish: true
type: method
title: "Electron Microscopy"
axis: Methods and Models
category: "Anatomical and Molecular Measurement"
core: false
description: "A family of measurement techniques that use the interaction of an electron beam with a sample to generate nanoscale structural images, studying the ultrastructure of neural cells, synaptic morphology, and candidate structural connections obtained through three-dimensional reconstruction."
aliases:
  - "Electron microscopy"
  - "Electron microscope"
  - "Electron microscopy"
  - "EM"
tags:
  - Type/Method
  - Layer/Observation
review_status: needs_review
agent: "GPT-6"
---

# Electron Microscopy

> **In one sentence:** Electron microscopy (EM) uses an electron beam rather than visible light to form images, helping researchers observe neuronal membranes, synaptic vesicles, pre- and postsynaptic dense structures, and organelles; with serial sectioning or layer-by-layer milling it can also reconstruct the three-dimensional structure of neural circuits, but **static ultrastructural evidence is not equivalent to synaptic transmission strength, real-time neural activity, or behavioral causality**. (Gray, 1959, J Anat; Briggman & Bock, 2012, Curr Opin Neurobiol)

## Quick Understanding

In ordinary light-microscope images, an axon segment may appear "stuck together" with a dendrite, but researchers cannot reliably distinguish whether they have formed a chemical synapse. EM, through finer combined features such as membrane structure, synaptic cleft, vesicle clustering, and postsynaptic density, allows such questions to be tested more strongly by anatomy; classical morphological observations of cortical synapses were an important starting point for this research line. (Gray, 1959, J Anat)

Research scales can be divided into three tiers:

- **Local "parts":** how mitochondria, synaptic vesicles, myelin, postsynaptic densities, and cell membranes are arranged;
- **Three-dimensional "wiring":** serially acquiring many tissue sections and tracing layer by layer along axons/dendrites to build a structural map of neurons and candidate synaptic partners;
- **Molecular "machines":** using local structures of purified protein complexes or flash-frozen cells in cryo-electron microscopy to resolve the configuration and spatial arrangement of receptor or vesicle proteins.

These are **different sample-preparation, instrument, and readout systems**; one should not assume that a single experiment possesses all three capabilities merely because they are all called "EM." (White et al., 1986, Philos Trans R Soc Lond B Biol Sci; Zhao et al., 2016, Nature; Held et al., 2024, PNAS)

**The four most common conceptual errors:**

1. **TEM and SEM are not equivalent:** transmission electron microscopy (TEM) generally analyzes information from electrons passing through a thin sample; scanning electron microscopy (SEM) scans a surface or block face point by point and can be combined with sectioning to obtain volumetric data.
2. **A single ultrathin section is not the same as a complete three-dimensional connectome:** a single image shows only a cross-section; continuous data spanning the structure are needed to determine the course of a thin axon and its pre- and postsynaptic partners. (Denk & Horstmann, 2004, PLoS Biol)
3. **Conventional chemically fixed EM is not the same as cryo-EM:** fixation, dehydration, embedding, and staining affect sample state; cryogenic vitrification can improve preservation of some near-native structures but does not guarantee that the sample is entirely free of preparation bias. (Korogod et al., 2015, eLife)
4. **EM images are not the same as an EM connectome:** large-scale EM images must undergo alignment, segmentation, synapse identification, manual proofreading, and version management before they form a structural connectivity map usable for scientific analysis. (Zheng et al., 2018, Cell; Dorkenwald et al., 2025, Nat Methods)

## Principles and Workflow

### 1. Why Can Electrons Resolve Finer Structures?

Accelerated electrons have a much shorter wavelength scale than visible light; under suitable electron optics, sample thickness, signal-to-noise ratio, and preparation conditions, cellular nanostructures that are hard to resolve with conventional light microscopy can be observed. **A short electron wavelength does not automatically mean the final image has atomic resolution**; electron scattering, sample damage, detectors, beam current, sampling, and data reconstruction also determine what information can be interpreted. (Briggman & Bock, 2012, Curr Opin Neurobiol)

Conventional TEM/SEM of neural tissue often relies on fixation, heavy-metal contrast staining, and resin embedding to enhance electron contrast of membrane- and protein-related structures. Cryo approaches instead try to preserve hydrated structures through rapid vitrification and low temperature, followed by transmission, tomography, or cryo-ion-beam preparation. **Different preparations have different sources of image contrast and different artifacts.** (Korogod et al., 2015, eLife; Held et al., 2024, PNAS)

### 2. Differences Among EM Techniques Commonly Used in Neuroscience

| Technique | Basic mechanism | Main readout / suitable questions | Key limitations |
| --- | --- | --- | --- |
| **TEM: transmission electron microscopy** | Electrons pass through a thin section, forming a projection image related to internal ultrastructure | Synaptic membranes, vesicles, myelin, organelles, synapse types, and local structures | A single two-dimensional section can easily mislead about contacts and morphology; samples usually require fixation/embedding |
| **SEM: scanning electron microscopy** | The electron beam scans the sample surface/block face point by point; detects secondary or backscattered electrons, etc. | Sample surfaces and heavy-metal-treated tissue block faces; also the hardware basis of volume EM | A single SEM image is not a complete three-dimensional neuronal circuit |
| **ssTEM: serial-section TEM** | Collect serial ultrathin sections and image them layer by layer with TEM | Long-range fine tracing along axons, dendrites, and synapses | Physical sections can be lost, wrinkled, rotated, torn, or misaligned between sections |
| **ATUM-SEM: automated tape-collecting ultramicrotomy / SEM** | Sections are automatically collected on tape, then revisited and stitched by SEM as needed | Larger-volume reconstruction and a section archive with scalable resolution | Sections are preserved and revisitable, but discontinuities, folds, and cross-section registration difficulties occur |
| **SBF-SEM: serial block-face SEM** | In-chamber ultrathin cutting exposes a new block face, with alternating image acquisition | Automated serial three-dimensional voxels, reconstruction of local neural circuits and synapses | The removed material generally cannot be recovered; sampling and cutting limits along the Z axis cannot be ignored |
| **FIB-SEM: focused ion beam–SEM** | An ion beam mills layer by layer while the electron beam images the newly exposed block face | High-quality serial local volumes, fine geometry of complex neurites and synapses | Clear trade-offs among volume, speed, beam damage, and resource investment |
| **cryo-EM single-particle analysis (SPA)** | Images, classifies, and reconstructs three-dimensional densities from large numbers of molecular particles in vitrified samples | Structure and conformation of protein complexes such as AMPA receptors and auxiliary subunits | Particle selection, conformational heterogeneity, and reconstruction averaging affect conclusions; native positions in the membrane may not be preserved |
| **cryo-ET: cryo-electron tomography** | Tilt-series imaging and three-dimensional reconstruction of vitrified thin samples, which can be combined with cryo-FIB preparation | In situ synaptic vesicles, local macromolecular geometry of the active zone, membrane-associated complexes | Sample thickness, limited tilt range, low electron dose, and small field of view limit coverage; cannot be treated as a whole-brain connectome |

(Denk & Horstmann, 2004, PLoS Biol; Hayworth et al., 2014, Front Neural Circuits; Xu et al., 2017, eLife; Zhao et al., 2016, Nature; Held et al., 2024, PNAS)

**Special distinction:** both "FIB-SEM" and "cryo-FIB + cryo-ET" involve the term FIB, but the former usually refers to three-dimensional microscopy that repeatedly mills and images resin block faces in an SEM, while the latter typically mills frozen samples into transmission-ready thin lamellae for observation by cryo-transmission tomography. The imaging physics and research goals of these two workflows differ. (Knott et al., 2008, J Neurosci; Held et al., 2024, PNAS)

### 3. How Are Synapses Converted from Images into Structural Criteria?

For a typical chemical synapse, researchers usually combine the following morphological features: **a continuously traceable presynaptic membrane, presynaptic vesicle clustering, a synaptic cleft, a postsynaptic membrane, and local dense structures**. Classical Gray-type morphological differences include relatively asymmetric and relatively symmetric synaptic appearances, but image appearance alone cannot identify a synapse as belonging to a particular neurotransmitter or physiological effect. (Gray, 1959, J Anat; Kasthuri et al., 2015, Cell)

In large datasets, the statistical unit of "one synapse" must be defined in advance: for example, whether what is counted is an ultrastructural site, one presynaptic–postsynaptic cell pair, or each partnership within an insect polyadic region with multiple postsynaptic partners. Structural features in Drosophila and mammals may give the same number called "synapse count" different operational meanings. (Buhmann et al., 2021, Nat Methods; Dorkenwald et al., 2024, Nature)

### 4. From Sample to Connectivity Matrix: A Typical Volume-EM Workflow

1. **Define the research question:** determine whether it is local organelle morphology, synaptic distribution, three-dimensional cellular wiring, or molecular complex structure; do not first write all techniques into one unified workflow.
2. **Set preparation and error constraints:** fixation or vitrification, contrast staining, tissue region and boundaries, sample orientation, imaging depth, revisability, and whether registration with in vivo functional recordings is needed.
3. **Choose an acquisition mode:** TEM/serial ssTEM, ATUM-SEM, SBF-SEM, FIB-SEM, single-particle cryo-EM, or cryo-ET; each route has different coverage scale, thickness, and optical/electronic imaging constraints.
4. **Acquire raw images and align them:** scan fields of view, serial sections, correct drift and distortion; record missing sections, damaged sections, block-face scratches, beam-current changes, re-imaged areas, and data versions.
5. **Segment and reconstruct neurites:** manually trace or use deep learning to segment axons, dendrites, somata, glia, and other structures; distinguish split errors ("one cell broken into multiple segments") from merge errors ("multiple cells wrongly combined into one"). (Januszewski et al., 2018, Nat Methods)
6. **Label candidate synaptic relationships:** set species-appropriate synapse-recognition criteria, and store pre/postsynaptic positions, confidence, soma or cell-segment associations, and uncertain cases. (Buhmann et al., 2021, Nat Methods)
7. **Expert proofreading and versioning:** spot-check weak regions and critical connections, record changes, atlas versions, and the history of identity merges or splits to ensure reproducible queries later. (Dorkenwald et al., 2025, Nat Methods; Celii et al., 2025, Nature)
8. **Cross-method validation:** if pre/postsynaptic cell identity or activity relationships are to be inferred, cross-check with fluorescence localization, molecular labeling, functional imaging, and electrophysiology. (Bock et al., 2011, Nature; MICrONS Consortium, 2025, Nature)

The above is a **conceptual workflow of research methods**, not a directly applicable prescription of instrument voltage, imaging dose, staining recipes, or fixation times.

## What Can and Cannot Be Answered

### 1. Strength of Evidence of Different EM Observations

| Research question | Actual observation / data readout | Can be answered under appropriate quality control | Cannot be automatically inferred |
| --- | --- | --- | --- |
| **What ultrastructure is present here?** | Electron density, membrane morphology, vesicles, mitochondria, myelin, organelle cross-sections | Distinguishable structural classes and morphology within the sampled tissue | Molecular identity of proteins, precise dynamic state of the tissue in vivo |
| **Are A and B candidate direct chemical synaptic partners?** | Membranes and specific pre/postsynaptic ultrastructure in serial images, traceable cell segments | Supports, within structural criteria, the existence of a chemical synapse between the cell pair | That the synapse necessarily releases a particular transmitter, or is necessary for behavior |
| **How many candidate synapses does a neuron have?** | Synaptic sites/cell pairs labeled within a complete, well-defined scope | Operationally defined counts of structural synapses and regional distribution | Unbiased estimation of all synapses in the whole brain, or treating number as functional strength |
| **How are three-dimensional circuits in different brain regions connected?** | Neuronal skeletons, synaptic partners, and regional assignment in serial volumes | Structural networks and several connectivity motifs within the specified tissue scope | That connections in uncovered brain regions do not exist; generalizing the sample to all individuals of a species |
| **Is synaptic connectivity correlated with visual tuning?** | Aligned functional imaging and EM structural connectivity | Studying morphology–function correlations when registration and statistics are valid | Proving learning rules or behavioral causal mechanisms from correlation alone |
| **How do AMPA receptors open and close?** | cryo-EM densities and conformational models of purified complexes in different experimental states | Molecular conformations and possible structural mechanisms of gating | Directly recording the actual current trace of a single native synapse |
| **What is the spatial relationship between vesicles and scaffolds?** | cryo-ET three-dimensional densities, membrane-proximal positions | Local spatial layout under the measured sample conditions | Determining the exact protein identity or release probability of all visible densities on its own |

(Kasthuri et al., 2015, Cell; Twomey et al., 2017, Nature; Held et al., 2024, PNAS; Ding et al., 2025, Nature)

### 2. Direct Observation, Proxy Variables, and Model Inference

- **Direct observation:** two-dimensional images/reconstructed densities generated from electron–sample interactions and detectors; membranes, vesicles, and cellular ultrastructure are visible subject to sampling and imaging parameters.
- **Proxy quantities:** numbers of segmented synaptic sites, area/volume, vesicle counts, spine size, contact area, in-/out-degree of a cell class, and statistical connection weights. These values are affected by tissue processing, sampling boundaries, tracing completeness, and algorithmic criteria.
- **Model inference:** synaptic identity, type, pre/postsynaptic direction, cell-type assignment, the significance of information propagation in a circuit, and behavior-related mechanisms; some receive strong support from EM morphology, but different levels still require corresponding external data. (Briggman & Bock, 2012, Curr Opin Neurobiol; Schlegel et al., 2024, Nature)

**In particular, avoid** "a high-resolution EM micrograph = a complete synaptic wiring diagram," "more synapses = stronger synaptic currents," "a path present in a volume-EM atlas = that path necessarily functions in natural behavior," and "a static protein cryo-EM conformation = the real temporal dynamics of the receptor." These non-equivalences are determined by research scale and experimental readout, not a denial of the value of EM. (Kasthuri et al., 2015, Cell; Zhao et al., 2016, Nature; MICrONS Consortium, 2025, Nature)

### 3. Connection Weight and the Operational Boundaries of a "Complete Connectome"

Common "connection strength" metrics may be the **number of synaptic sites between a cell pair, the size of synaptic structures, local path weight within a volume, or an algorithmically estimated connection probability**; they are not measured synaptic currents or release probabilities. For dense reconstructions, one must state whether what is covered is **all interpretable cell segments within a certain tissue volume** or circuits spanning the complete nervous system of the whole animal; truncated axons cannot on this basis be defined as "naturally terminating." (White et al., 1986, Philos Trans R Soc Lond B Biol Sci; Kasthuri et al., 2015, Cell; Dorkenwald et al., 2024, Nature)

## Spatial and Temporal Scales and Applicable Subjects

### 1. Spatial Scale

- **Local ultrastructure:** TEM, FIB-SEM, and related serial imaging can observe nanometer-scale membrane and synaptic organization, suitable for local organelles, synaptic connections, and fine geometry in small volumes; image **voxel size is not equivalent to the size of structures actually resolvable**, and sampling along each axis, contrast, and recognition performance should be reported. (Knott et al., 2008, J Neurosci; Xu et al., 2017, eLife)
- **Long-range morphology and local connectomes:** serial sectioning or block-face imaging expands spatial coverage, supporting tracing along neurites and structural links between regions; the larger the reconstruction scope, the higher the demands on imaging, stitching, and proofreading resources. (Hayworth et al., 2014, Front Neural Circuits; Hildebrand et al., 2017, Nature)
- **Whole-brain model organisms:** famous connectome resources exist for C. elegans, Drosophila larvae, and adult Drosophila, but a **complete insect brain** is not a **complete mammalian brain**, nor should a single imaged subject be generalized as the fixed wiring of all individuals of a species. (White et al., 1986, Philos Trans R Soc Lond B Biol Sci; Winding et al., 2023, Science; Dorkenwald et al., 2024, Nature)
- **Human ex vivo small-volume cortex:** cellular and synaptic ultrastructure can be reconstructed in surgical tissue; even with enormous local data volume, this cannot be called obtaining a synaptic-level connectome of the entire human brain. (Shapson-Coe et al., 2024, Science)
- **Molecular scale:** single-particle cryo-EM and cryo-ET excel respectively at reconstruction of purified molecular complexes and at local near-native ultrastructure limited by thickness and field of view; they are not part of the same task as conventional "whole-brain synapse-by-synapse tracing." (Zhao et al., 2016, Nature; Kravčenko et al., 2024, PNAS)

### 2. Temporal Scale

For conventional EM of neural tissue, what is usually observed after fixation is a **structural snapshot** of the tissue; even high-resolution cryo-ET does not directly play back the millisecond-scale activity of a living brain during behavior as a continuous movie. Time variables may come from different treatment conditions, fixation delays, developmental stages, or independent samples at each time point. Witvliet et al.'s comparison of C. elegans connectomes at different developmental ages is a cross-sample/cross-stage structural comparison, not continuous tracking of all synaptic growth within a single living brain. (Witvliet et al., 2021, Nature)

### 3. Applicable Systems and Generalization

- **Model invertebrates:** structural reconstruction and cell identity can reach high coverage in small nervous systems; cross-individual stability and developmental changes still require comparison. (Winding et al., 2023, Science; Schlegel et al., 2024, Nature)
- **Rodent cortex and retina:** the main strength is local dense structural networks in specified samples, cross-referenced with calcium imaging, histology, and genetic labeling; large-scale registration and machine-learning errors deserve prominent reporting. (Helmstaedter et al., 2013, Nature; MICrONS Consortium, 2025, Nature)
- **Human samples:** suitable for ex vivo nanoscale structural examination of leftover clinical tissue, but sample source, disease background, region, processing time, and spatial coverage limit generalization to the "normal healthy brain" or the "whole brain." (Shapson-Coe et al., 2024, Science)
- **Purified proteins / cultured neurons:** cryo-structural methods can provide AMPA receptor complexes or local nanoscale geometry of synapses, but their systems do not fully represent all cell types and activity states of normal brain networks in situ. (Twomey et al., 2017, Nature; Held et al., 2024, PNAS)

## Quality Control and Typical Artifacts

### 1. Sources of Error, Risks, and Verification Actions

The following table consists of **research quality-control recommendations**, not mandatory acceptance standards universally adopted by any society. (Korogod et al., 2015, eLife; Dorkenwald et al., 2025, Nat Methods)

| Source | Possible artifacts or biases | Recommended verification and reporting |
| --- | --- | --- |
| **Structural changes from fixation, dehydration, and resin embedding** | Extracellular space shrinks; membrane spacing, glial ensheathment, and vesicle arrangement change | Record preparation route, tissue-collection delay, and tissue source; compare sensitive structures with cryo-fixation data |
| **Freezing rate and cryo-sectioning defects** | Ice crystals, incomplete local vitrification, deformation of cryo-sections | Inspect sample state and representative lamellae; report coverage of cryo-FIB and cryo-ET target regions |
| **Uneven heavy-metal staining or electron-beam damage** | Local contrast reversal, blurred membranes, tissue shrinkage, or local contamination | Standardize exposure and contrast; mark damaged regions and do not score damaged areas as structurally negative |
| **Lost / folded / compressed serial sections** | An axon appears broken, local synapses are missed, paths are joined incorrectly | Provide serial-section quality records and perform cross-section manual review of important branches |
| **Cutting and milling artifacts in SBF-SEM/FIB-SEM** | Knife marks, milling stripes, block-face charging, Z-axis scaling, or contrast changes | Check section-thickness stability, image drift, and anisotropy of voxel sampling |
| **Multi-field alignment and non-rigid deformation** | Cells misconnected at seams, synapses placed on wrong skeletons | Save registration parameters and deformation residuals; prioritize spot-checking seams and both sides of missing sections |
| **Automatic segmentation error: false merge** | Two cells are mistakenly treated as one neuron, producing spurious long-range connections | Check with structural continuity and morphological constraints; perform manual splits on critical connections |
| **Automatic segmentation error: false split** | One cell is split into multiple segments, causing true projections and connections to be underestimated | Trace continuously along thin neurites, perform merges where appropriate, and retain historical versions |
| **False positives/negatives in synapse detection** | Membrane apposition misjudged as a synapse; genuine low-contrast synapses missed | Apply species-appropriate criteria to pre/postsynaptic candidates, with manual review and region-wise performance reporting |
| **Inferring three-dimensional endpoints from two-dimensional sections** | A cut end of an axon, an extrasynaptic structure, or incidental proximity misjudged as a real connection | Confirm object identity, direction, and continuity in available serial volumes |
| **Cell-type annotation errors** | A morphological group mistakenly treated as a molecular or transmitter class | Cross-assess with available transcriptomes, genetic markers, and morphological criteria; retain uncertain classes |
| **Boundary truncation and sparse sampling** | Many neuronal fibers leave the volume but are counted as terminating or nonexistent | Report ROI, boundary neighborhoods, truncation rates, and the regions genuinely eligible for comparison |
| **Tissue source and biological pseudoreplication** | Millions of synapses within a single animal/surgical specimen treated as millions of independent biological samples | Distinguish the hierarchy of cells, synapses, animals/donors, and experimental batches; avoid inflated significance |
| **Database version changes after proofreading** | Existing cell IDs, synaptic partners, and statistics disagree with the new version | Record dataset version, materialization time, model and manual editing history; freeze the version before reanalysis |

(Kasthuri et al., 2015, Cell; Korogod et al., 2015, eLife; Januszewski et al., 2018, Nat Methods; Buhmann et al., 2021, Nat Methods; Dorkenwald et al., 2025, Nat Methods; Celii et al., 2025, Nature)

### 2. Three Especially Important Counterexamples

**Fixation method changes physiological morphological proxies.** Korogod et al. directly compared aldehyde perfusion fixation with cryo-fixation in mouse cortex and found differences in metrics such as extracellular space, membrane-apposed synaptic vesicles, and glial coverage. Distances or ensheathment ratios seen under one fixation technique should therefore not be written directly as unconditional precise measurements of native tissue structure. (Korogod et al., 2015, eLife)

**Morphological proximity cannot replace genuine synapse determination.** Kasthuri et al. discussed, in a mouse cortex reconstruction, the difference between spatial proximity of cellular processes and genuine chemical synapses. Even if two structures are sufficiently close, spatial geometry or optical colocalization alone cannot establish a definite pre/postsynaptic pairing. (Kasthuri et al., 2015, Cell)

**"Successful automatic reconstruction" does not mean zero errors.** Deep learning has scaled up neuron tracing and synapse detection, but a few false merges/splits at critical connection points can change path topology. Large projects such as FlyWire and MICrONS rely on large-scale manual proofreading, automated assistance, and database versioning; multiple papers on the same raw EM data do not count as independent acquisition replicates. (Januszewski et al., 2018, Nat Methods; Buhmann et al., 2021, Nat Methods; Dorkenwald et al., 2025, Nat Methods; Celii et al., 2025, Nature)

### 3. How Can Reproducibility Be Discussed?

- **Method reproducibility:** whether different laboratories can follow well-defined serial-sectioning, block-face imaging, FIB imaging, or cryo-imaging systems to obtain sufficiently clear structures of the same kind.
- **Reconstruction reliability:** whether different experts/algorithms produce similar results for neurites and synapses in the same volume, and whether critical circuits underwent manual proofreading.
- **Biological replication:** whether multiple independent animals or donors of the same species, brain region, and developmental stage show similar network patterns. **Multiple computational analyses of the same large dataset are not additional independent biological samples.**
- **Cross-evidence consistency:** whether the morphological network agrees with fluorescent cell types, in vivo calcium imaging, and electrophysiological data; these data may come from the same animal or across experiments and be subject to different registration errors. (Witvliet et al., 2021, Nature; Schlegel et al., 2024, Nature; MICrONS Consortium, 2025, Nature; Ding et al., 2025, Nature)

### 4. Recommended Minimum Reporting Information

It is recommended to record at least: species/donor and developmental stage, tissue source and brain region, actual sample number, fixation/vitrification route, staining and embedding conditions, EM type and effective imaging volume, X/Y/Z sampling parameters, imaging dose or beam-damage monitoring, missing or damaged regions, light/electron registration metrics, segmentation algorithm and training domain, synapse-determination rules, scope of manual proofreading, model performance, database version, the true unit of biological replication, and criteria for outlier exclusion. If a study claims to directly represent structure–function relationships, matched functional readouts and their registration uncertainty must also be disclosed. (Briggman & Bock, 2012, Curr Opin Neurobiol; Begemann & Galic, 2016, Front Synaptic Neurosci; Dorkenwald et al., 2025, Nat Methods)

## Representative Experiments or Applications

### 1. Classical Synaptic Ultrastructure and C. elegans System Wiring

Gray's cortical synapse observations were one foundation for the classification of neural ultrastructures by electron microscopy; White et al. subsequently reconstructed the cells and candidate connections of the C. elegans nervous system by systematic serial-section EM, providing a classic example of "going from a single micrograph to a network atlas." (Gray, 1959, J Anat; White et al., 1986, Philos Trans R Soc Lond B Biol Sci)

**Direct support:** observable and traceable membranes, synaptic morphology, and circuits in the specified tissue. **Evidence boundary:** classical reconstructions are not real-time physiology cell by cell; the wiring of a single animal cannot replace structural differences across developmental stages and individuals.

### 2. 2004–2017: Block Faces, Focused Ion Beams, and Revisitable Serial Sections

Denk and Horstmann demonstrated the feasibility of volume reconstruction by serial block-face SEM; Knott et al. applied FIB milling to serial scanning of adult brain tissue; Hayworth et al. linked automated collection of ultrathin sections to multi-scale revisitation via ATUM + WaferMapper; Xu et al. further improved FIB-SEM instruments suited to large-volume imaging. (Denk & Horstmann, 2004, PLoS Biol; Knott et al., 2008, J Neurosci; Hayworth et al., 2014, Front Neural Circuits; Xu et al., 2017, eLife)

**Support:** three-dimensional acquisition of neural ultrastructure gradually moved from purely manual to larger-scale automation. **Limitations:** section loss, revisitation capability, imaging scope, and axial sampling are not equivalent across protocols.

### 3. Retinal Direction Selectivity and Functional Registration in Cortex

Bock et al. combined in vivo functional recordings in mouse visual cortex with subsequent structural reconstruction; Briggman et al. found functionally related connection specificity between retinal direction-selective ganglion cells and starburst amacrine cells; Helmstaedter et al. further demonstrated the feasibility of high-density local reconstruction in retina. (Bock et al., 2011, Nature; Briggman et al., 2011, Nature; Helmstaedter et al., 2013, Nature)

**Support:** EM structure and visual neural function can be cross-referenced in suitable experiments. **Limitations:** physiological meaning comes from cross-method evidence, not from reading EM images themselves as activity recordings.

### 4. Dense Reconstruction of Mouse Cortex and the "Spatial Proximity" Counterexample

Kasthuri et al. reconstructed neurites, synapses, and non-neuronal structures within a volume of mouse cortex, showing that morphological closeness and genuine synaptic connectivity do not have a simple one-to-one correspondence. This is a **negative inferential boundary** that should be repeatedly cited when interpreting local wiring networks: potential contact opportunities are not the same as actually observed synapses. (Kasthuri et al., 2015, Cell)

### 5. Contributions of Cryo-EM Single-Particle Analysis to AMPA Receptor Structure

Zhao et al. resolved the architecture of the GluA2 AMPA receptor with the TARP γ2 auxiliary subunit by cryo-EM; Twomey et al. compared AMPA receptor complexes in different ligand states and proposed a structural mechanism for channel opening and closing. These works directly relate to the earlier "AMPA receptor" concept node, but are not equivalent to directly measuring the real-time state changes of each receptor in intact native synapses. (Zhao et al., 2016, Nature; Twomey et al., 2017, Nature)

### 6. Larval Zebrafish, C. elegans Development, and Drosophila Larvae

Hildebrand et al. completed serial whole-brain EM acquisition in larval zebrafish and analyzed some circuits using structural and other experimental data; Witvliet et al. used connectomes from multiple C. elegans individuals at different developmental stages to study maturation; Winding et al. carried out a complete connectome reconstruction of the Drosophila larval brain. (Hildebrand et al., 2017, Nature; Witvliet et al., 2021, Nature; Winding et al., 2023, Science)

**Support:** three-dimensional EM can be used to study structural organization across different model animals and developmental scales. **Limitations:** whole-brain imaging, whole-cell segmentation, complete synapse detection, and cross-individual generalizability are not the same completion criterion.

### 7. 2018–2024: A Multi-Stage Evidence Chain for the Adult Drosophila Connectome

Zheng et al. provided serial EM data for the complete brain of adult female Drosophila; Scheffer et al. performed dense reconstruction of neurons and synapses in a portion of the fly brain; Dorkenwald et al. used FlyWire collaborative proofreading to produce a whole-brain connectome of adult Drosophila; Schlegel et al. added cross-atlas cell-type annotations, and Lin et al. further analyzed network statistics. (Zheng et al., 2018, Cell; Scheffer et al., 2020, eLife; Dorkenwald et al., 2024, Nature; Schlegel et al., 2024, Nature; Lin et al., 2024, Nature)

**Special note on evidence independence:** the 2018 original imaging and the 2024 FlyWire structural reconstruction have a **direct data-inheritance relationship** in their primary images; the accompanying 2024 annotation and statistics papers also share the same atlas. They are not four independent samples reproducing a consistent "adult Drosophila whole-brain" result. Drosophila brain synaptic architecture and cell-type annotations must still be used within defined quality control and species scales.

### 8. 2024: Large-Volume Reconstruction Reached in Human Local Cortex

Shapson-Coe et al. performed ultrastructural imaging and automated reconstruction of surgically obtained human temporal cortex fragments, studying cells, blood vessels, axons, and synapses in a specific local volume. **Here "petavoxel" refers to data scale, not a whole-brain sample**, still less does it mean that a complete synaptic wiring diagram of the ordinary healthy population has been obtained. (Shapson-Coe et al., 2024, Science)

### 9. 2024: Cryo-Electron Tomography of Near-Native Synaptic Vesicles and Scaffolds

Held et al. used cryo-FIB combined with cryo-ET to study the nanoscale spatial relationship between vesicles and trans-synaptic scaffolds at synapses of cultured neurons; Kravčenko et al. performed cryo-tomographic studies of vesicle components in isolated mouse brain synaptic vesicles and cultured neurons. These results emphasize that **some subcellular structures can be observed at low temperature with less chemical-fixation disturbance**, but identity assignment of molecular-level densities and differences between isolated and in situ conditions still require cautious interpretation. (Held et al., 2024, PNAS; Kravčenko et al., 2024, PNAS)

### 10. 2025: The MICrONS Joint Structure–Function Resource and Its Further Analyses

The MICrONS Consortium registered in vivo calcium imaging with subsequent dense EM reconstruction across multiple areas of mouse visual cortex; Ding et al. analyzed functional tuning similarity and structural connectivity patterns on the same large-scale resource. (MICrONS Consortium, 2025, Nature; Ding et al., 2025, Nature)

**Support:** candidate chemical synaptic circuits of observed cells and task-related proxies of neural activity can be studied together. **Limitations:** follow-up analyses on the same data do not count as independent validation in new animals; calcium signals and membrane potential/synaptic currents are not identical measurements either.

### 11. 2025: Automated Proofreading and Reproducible Queries of Connectomes

Januszewski et al. previously proposed flood-filling network segmentation; Buhmann et al. developed an algorithm for identifying synaptic partners; Dorkenwald et al.'s CAVE supports reproducible queries and version control during ongoing proofreading; Celii et al.'s NEURD combines automated proofreading with morphological feature extraction. This evidence chain shows that **from images to the final synaptic matrix, connectomes must always be considered together with algorithmic output and human quality control**. (Januszewski et al., 2018, Nat Methods; Buhmann et al., 2021, Nat Methods; Dorkenwald et al., 2025, Nat Methods; Celii et al., 2025, Nature)

## Relationships with Other Methods

| Related method | What information does it add to EM? | Irreplaceability between the two |
| --- | --- | --- |
| **Tissue clearing and light-sheet imaging** | Rapidly provides spatial locations of fluorescent cells, axons, and molecular labels in large-volume organs, guiding EM target regions | Whole-organ visibility by light sheet is not equivalent to nanometer-scale synaptic structure; EM's nanometer detail also does not imply coverage of the entire mammalian brain with comparable resources |
| **Neural tracing** | Dyes, AAV, or other tracers provide information on the origin, termination, and cell-type selectivity of long-range axons | Tracer positivity alone cannot determine each chemical synapse; a local EM synaptic map may not cover an entire long-range projection |
| **AAV viral vector tracing** | Provides genetic conditional labeling and projection restriction, which can be correlated with pre-EM fluorescence localization | Conventional AAV is not a naturally transsynaptic tool for EM synapse determination |
| **CLEM: correlative light and electron microscopy** | Links fluorescent identity and in vivo experimental records to ultrastructure in the same sample or a corresponding registrable area | Registration errors and identity mismatches from different preparations must be verified separately |
| **[[TBF-BS/EN/03_Methods and Models/Causal Interventions/Optogenetics\|Optogenetics]] / patch-clamp electrophysiology** | Tests whether a structural circuit produces functional synaptic responses under defined stimulation and cell conditions | Current amplitude correlates with, but is not equivalent to, structural synapse number, and tissue-slice conditions can affect functional readouts |
| **In vivo calcium imaging / functional imaging** | Labels cellular responses to stimuli and behavioral conditions, which can later be registered with part of an EM atlas | Calcium signals are proxies of activity; fixed EM itself contains no continuous functional time series |
| **Single-cell RNA sequencing / spatial transcriptomics** | Provides clues to cell type, gene expression, and molecular identity, helping analyze connection types | RNA profiles do not directly describe genuine ultrastructural synapses between cells; EM appearance does not necessarily imply transmitter gene expression |
| **Immuno-EM / array tomography** | Adds molecular localization of specific proteins within limited structural regions | Antibody specificity, epitope preservation, and localization error determine whether a density can be assigned to a particular molecule |
| **Cryo-EM single-particle analysis / cryo-ET** | Complements conventional resin volume EM with molecular geometry of receptors and vesicles | Molecular complex structure, local cryo in situ tissue structure, and neuronal wiring diagrams serve different research questions |
| **Diffusion MRI tractography** | Infers macroscopic white-matter fiber paths in the living human brain where invasive tissue EM is impossible | dMRI is a diffusion-model inference; its fiber bundles cannot be treated as axons and synapses individually confirmed by EM |

(Micheva & Smith, 2007, Neuron; de Boer et al., 2015, Nat Methods; Begemann & Galic, 2016, Front Synaptic Neurosci; Bock et al., 2011, Nature; Zhao et al., 2016, Nature)

**Principle of use:** to study whether synapses have a specific **morphological contact**, use explicit serial-EM structural criteria; to study where a brain region **projects**, use neural tracing and cross-scale atlases; to study which cells **respond in real time**, use in vivo recording; to study the **structural state** of a protein, turn to cryo-EM/cryo-ET; to study whether a structure causes a behavior, dedicated intervention experiments are still required. (Briggman & Bock, 2012, Curr Opin Neurobiol; MICrONS Consortium, 2025, Nature)

## Related Nodes

- **Higher- and lower-level techniques:** electron microscopy, transmission electron microscopy (TEM), scanning electron microscopy (SEM), serial-section electron microscopy (ssTEM), SBF-SEM, FIB-SEM, ATUM-SEM, cryo-electron microscopy (cryo-EM), cryo-electron tomography (cryo-ET), CLEM, array tomography.
- **Previously related method nodes:** neural tracing, AAV viral vector tracing, tissue clearing and light-sheet imaging, single-cell RNA sequencing.
- **Structure and scale:** synapse, presynaptic active zone, postsynaptic density, synaptic vesicle, dendritic spine, myelin, mitochondrion, structural connectome, neuronal morphological reconstruction.
- **Data processing and evidence:** brain-region segmentation, three-dimensional image registration, deep-learning neuron segmentation, manual proofreading, synapse identification, data version management, false positives and false negatives, reproducibility, measurement validity.
- **Cross-evidence associations:** AMPA receptor, functional connectivity, optogenetics, patch clamp, in vivo calcium imaging, [[TBF-BS/EN/04_Evidence and Reasoning/Types of Inference/Correlation and Causation|correlation and causation]].

## References

The main text uniformly uses `(Author et al., Year, Journal abbreviation)`, with `&` for two authors and no `et al.` when there is a single first author; institutional collaborative papers use the institution name. Each row contains a **citation key exactly matching the main text**, the full title, journal information, DOI or accessible permanent entry, evidence type, and inferential boundaries.

**Principles of literature vetting:** prioritize original technical papers, application studies across multiple experimental systems, direct comparisons of fixation methods, and data-reconstruction quality-control studies; reviews are labeled separately. The 2024 FlyWire companion papers and the 2025 MICrONS further analyses use data shared with the main resource and cannot be counted as additional independent biological replications. Gray (1959) uses a PubMed permanent entry, and no DOI is fabricated.

| In-text citation | Authors, year, and paper title | Journal and volume/pages | DOI / permanent link | Nature of source | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| `(Gray, 1959, J Anat)` | Gray EG (1959). Axo-somatic and axo-dendritic synapses of the cerebral cortex: an electron microscope study. | J Anat 93:420–433 | [Original entry](https://pubmed.ncbi.nlm.nih.gov/13829103/) | Classic original ultrastructural study | Showed ultrastructural differences of cortical chemical synapses and the basis of morphological classification; morphological types cannot alone determine transmitter identity or physiological effects. |
| `(White et al., 1986, Philos Trans R Soc Lond B Biol Sci)` | White JG, Southgate E, Thomson JN, Brenner S (1986). The structure of the nervous system of the nematode Caenorhabditis elegans. | Philos Trans R Soc Lond B Biol Sci 314:1–340 | [Original entry](https://doi.org/10.1098/rstb.1986.0056) | Classic serial-section connectome | Provided systematic morphology and connectivity reconstruction of the C. elegans nervous system; a single reconstructed individual cannot be treated as the constant network at all developmental stages. |
| `(Denk & Horstmann, 2004, PLoS Biol)` | Denk W, Horstmann H (2004). Serial block-face scanning electron microscopy to reconstruct three-dimensional tissue nanostructure. | PLoS Biol 2:e329 | [Original entry](https://doi.org/10.1371/journal.pbio.0020329) | Original SBF-SEM method | Demonstrated the automated potential of serial block-face imaging; material removed at each cut usually cannot be recovered as-is, and axial resolution depends on cutting and imaging conditions. |
| `(Micheva & Smith, 2007, Neuron)` | Micheva KD, Smith SJ (2007). Array tomography: a new tool for imaging the molecular architecture and ultrastructure of neural circuits. | Neuron 55:25–36 | [Original entry](https://doi.org/10.1016/j.neuron.2007.06.014) | Original array tomography / multi-round labeling method | Ultrathin section arrays allow repeated labeling and integration of molecular and structural information; fluorescence-positive protein labeling is not equivalent to confirmed synaptic contact. |
| `(Knott et al., 2008, J Neurosci)` | Knott G, Marchman H, Wall D, Lich B (2008). Serial section scanning electron microscopy of adult brain tissue using focused ion beam milling. | J Neurosci 28:2959–2964 | [Original entry](https://doi.org/10.1523/JNEUROSCI.3189-07.2008) | Original FIB-SEM application to neural tissue | Layer-by-layer ion-beam milling with SEM imaging enabled three-dimensional observation of synaptic morphology; volume, speed, and sample loss must be considered together. |
| `(Bock et al., 2011, Nature)` | Bock DD, Lee WCA, Kerlin AM, et al. (2011). Network anatomy and in vivo physiology of visual cortical neurons. | Nature 471:177–182 | [Original entry](https://doi.org/10.1038/nature09802) | Original study correlating functional imaging with serial EM | Combined functional responses of visual cortical neurons with synaptic-level structure; sample and registration constraints do not permit inference about the entire brain network. |
| `(Briggman et al., 2011, Nature)` | Briggman KL, Helmstaedter M, Denk W (2011). Wiring specificity in the direction-selectivity circuit of the retina. | Nature 471:183–188 | [Original entry](https://doi.org/10.1038/nature09818) | Original structure–function registration study | Linked direction selectivity of retinal cells to asymmetric synaptic inputs; provides mechanistic clues for specific circuits, not equivalent to proving function by morphology alone. |
| `(Briggman & Bock, 2012, Curr Opin Neurobiol)` | Briggman KL, Bock DD (2012). Volume electron microscopy for neuronal circuit reconstruction. | Curr Opin Neurobiol 22:154–161 | [Original entry](https://doi.org/10.1016/j.conb.2011.10.022) | Volume EM review | Compared acquisition scale and reconstruction bottlenecks of serial TEM and emerging SEM techniques; does not mean that a numerical performance has been uniformly reproduced across instruments. |
| `(Helmstaedter et al., 2013, Nature)` | Helmstaedter M, Briggman KL, Turaga SC, et al. (2013). Connectomic reconstruction of the inner plexiform layer in the mouse retina. | Nature 500:168–174 | [Original entry](https://doi.org/10.1038/nature12346) | Original reconstruction of a local dense circuit | Reconstructed cell contacts and circuitry in the inner plexiform layer of the retina; the original article has a subsequent erratum, and specific network interpretations should consult the correction. |
| `(Hayworth et al., 2014, Front Neural Circuits)` | Hayworth KJ, Morgan JL, Schalek R, et al. (2014). Imaging ATUM ultrathin section libraries with WaferMapper: a multi-scale approach to EM reconstruction of neural circuits. | Front Neural Circuits 8:68 | [Original entry](https://doi.org/10.3389/fncir.2014.00068) | Original ATUM-SEM / stitching workflow method | Automated collection of ultrathin sections supporting multi-scale image acquisition and revisitation; section wrinkles and alignment still require checking. |
| `(Kasthuri et al., 2015, Cell)` | Kasthuri N, Hayworth KJ, Berger DR, et al. (2015). Saturated reconstruction of a volume of neocortex. | Cell 162:648–661 | [Original entry](https://doi.org/10.1016/j.cell.2015.06.054) | Dense volume-EM reconstruction of mouse cortex | Allows joint analysis of somatic processes, synapses, and glia; shows that spatial proximity cannot reliably predict synapses actually formed. |
| `(Korogod et al., 2015, eLife)` | Korogod N, Petersen CCH, Knott GW (2015). Ultrastructural analysis of adult mouse neocortex comparing aldehyde perfusion with cryo fixation. | eLife 4:e05793 | [Original entry](https://doi.org/10.7554/eLife.05793) | Direct comparison of chemical and cryo-fixation | Showed that readouts such as extracellular space, glial coverage, and membrane-apposed vesicles are affected by fixation method; subjects limited to the compared tissue and conditions. |
| `(de Boer et al., 2015, Nat Methods)` | de Boer P, Hoogenboom JP, Giepmans BNG (2015). Correlated light and electron microscopy: ultrastructure lights up! | Nat Methods 12:503–513 | [Original entry](https://doi.org/10.1038/nmeth.3400) | CLEM methodological review | Discussed the value and limits of registering fluorescent molecular identity with EM ultrastructure; a review is not an independent experimental replication. |
| `(Begemann & Galic, 2016, Front Synaptic Neurosci)` | Begemann I, Galic M (2016). Correlative light electron microscopy: connecting synaptic structure and function. | Front Synaptic Neurosci 8:28 | [Original entry](https://doi.org/10.3389/fnsyn.2016.00028) | CLEM methods review in neuroscience | Introduces correlative designs from fluorescence/functional readouts to ultrastructure; misregistration and sampling differences between the two instruments can still affect cell assignment. |
| `(Zhao et al., 2016, Nature)` | Zhao Y, Chen S, Yoshioka C, et al. (2016). Architecture of fully occupied GluA2 AMPA receptor–TARP complex elucidated by cryo-EM. | Nature 536:108–111 | [Original entry](https://doi.org/10.1038/nature18961) | Original cryo-EM single-particle structure of a neural receptor | Showed the configuration of the GluA2–TARP γ2 complex; structures in purified/recombinant states do not automatically determine assembly in each native synapse. |
| `(Hildebrand et al., 2017, Nature)` | Hildebrand DGC, Cicconet M, Torres RM, et al. (2017). Whole-brain serial-section electron microscopy in larval zebrafish. | Nature 545:345–349 | [Original entry](https://doi.org/10.1038/nature22356) | Whole-brain EM imaging resource for a vertebrate larva | Serial sections covered the larval zebrafish brain and analyzed some long-range pathways; whole-brain images are not equivalent to a dense connectome with all synaptic pairings completed. |
| `(Xu et al., 2017, eLife)` | Xu CS, Hayworth KJ, Lu Z, et al. (2017). Enhanced FIB-SEM systems for large-volume 3D imaging. | eLife 6:e25916 | [Original entry](https://doi.org/10.7554/eLife.25916) | High-volume FIB-SEM instrument engineering | Improved tractable volume and acquisition stability; resolution, field of view, and cost of complete reconstruction remain mutually constraining. |
| `(Twomey et al., 2017, Nature)` | Twomey EC, Yelshanskaya MV, Grassucci RA, Frank J, Sobolevsky AI (2017). Channel opening and gating mechanism in AMPA-subtype glutamate receptors. | Nature 549:60–65 | [Original entry](https://doi.org/10.1038/nature23479) | Original multi-conformation cryo-EM study | Inferred structural mechanisms of receptor opening and closing from different ligand states; a set of static conformations does not directly provide real-time current recordings of a single channel. |
| `(Zheng et al., 2018, Cell)` | Zheng Z, Lauritzen JS, Perlman E, et al. (2018). A complete electron microscopy volume of the brain of adult Drosophila melanogaster. | Cell 174:730–743.e22 | [Original entry](https://doi.org/10.1016/j.cell.2018.06.019) | Original EM image acquisition of the adult Drosophila whole brain | Provided the raw image volume for later projects such as FlyWire; completing image acquisition does not mean all neurons have been accurately segmented and proofread. |
| `(Januszewski et al., 2018, Nat Methods)` | Januszewski M, Kornfeld J, Li PH, et al. (2018). High-precision automated reconstruction of neurons with flood-filling networks. | Nat Methods 15:605–610 | [Original entry](https://doi.org/10.1038/s41592-018-0049-4) | Original validation of an automatic segmentation algorithm | Flood-filling networks reduced some tracing errors; cross-species/brain-region and rare structures still require manual proofreading. |
| `(Scheffer et al., 2020, eLife)` | Scheffer LK, Xu CS, Januszewski M, et al. (2020). A connectome and analysis of the adult Drosophila central brain. | eLife 9:e57443 | [Original entry](https://doi.org/10.7554/eLife.57443) | Dense reconstruction of the Drosophila hemibrain | Synaptic-level reconstruction and cell-type atlas at half-brain scale; shares domain methods with the FlyWire whole brain but is not the same scope or a fully independent platform. |
| `(Buhmann et al., 2021, Nat Methods)` | Buhmann J, Sheridan A, Malin-Mayor C, et al. (2021). Automatic detection of synaptic partners in a whole-brain Drosophila electron microscopy data set. | Nat Methods 18:771–774 | [Original entry](https://doi.org/10.1038/s41592-021-01183-7) | Automatic synaptic-partner identification algorithm | Predicts pre/postsynaptic positions from insect EM images; model false detections and synaptic morphology differences across animals require validation. |
| `(Witvliet et al., 2021, Nature)` | Witvliet D, Mulcahy B, Mitchell JK, et al. (2021). Connectomes across development reveal principles of brain maturation. | Nature 596:257–261 | [Original entry](https://doi.org/10.1038/s41586-021-03778-8) | Multi-sample / multi-stage C. elegans connectomes | Compared circuit remodeling across multiple individual stages; individual differences and population patterns require layered discussion. |
| `(Winding et al., 2023, Science)` | Winding M, Pedigo BD, Barnes CL, et al. (2023). The connectome of an insect brain. | Science 379:eadd9330 | [Original entry](https://doi.org/10.1126/science.add9330) | Original whole-brain connectome of the Drosophila larva | Provided a complete larval brain connectome; the developmental stage differs, so the larva cannot directly represent the adult fly. |
| `(Shapson-Coe et al., 2024, Science)` | Shapson-Coe A, Januszewski M, Berger DR, et al. (2024). A petavoxel fragment of human cerebral cortex reconstructed at nanoscale resolution. | Science 384:eadk4858 | [Original entry](https://doi.org/10.1126/science.adk4858) | Ultrastructural reconstruction of human ex vivo surgical cortical tissue | Demonstrated large-volume reconstruction of local human tissue; a small fragment from a specific clinical source, not a complete or unbiased human brain connectivity map. |
| `(Dorkenwald et al., 2024, Nature)` | Dorkenwald S, Matsliah A, Sterling AR, et al. (2024). Neuronal wiring diagram of an adult brain. | Nature 634:124–138 | [Original entry](https://doi.org/10.1038/s41586-024-07558-y) | FlyWire whole-brain connectome of adult Drosophila | Large-scale labeling of neurons and chemical synapses in the adult female fly brain; residual errors remain in automated analysis and community proofreading. |
| `(Schlegel et al., 2024, Nature)` | Schlegel P, Yin Y, Bates AS, et al. (2024). Whole-brain annotation and multi-connectome cell typing of Drosophila. | Nature 634:139–152 | [Original entry](https://doi.org/10.1038/s41586-024-07686-5) | FlyWire companion cell-type annotation study | Added cell-type and morphological identities and cross-atlas comparisons to the whole-brain connectome; shares data resources and should not be called an independent re-measurement of a whole brain. |
| `(Lin et al., 2024, Nature)` | Lin A, Yang R, Dorkenwald S, et al. (2024). Network statistics of the whole-brain connectome of Drosophila. | Nature 634:153–165 | [Original entry](https://doi.org/10.1038/s41586-024-07968-y) | Network statistics on the same FlyWire data | Analyzed statistical patterns of the constructed Drosophila structural network; still shares raw data and annotation uncertainty with the FlyWire reconstruction. |
| `(Held et al., 2024, PNAS)` | Held RG, Liang J, Brunger AT (2024). Nanoscale architecture of synaptic vesicles and scaffolding complexes revealed by cryo-electron tomography. | PNAS 121:e2403136121 | [Original entry](https://doi.org/10.1073/pnas.2403136121) | Original cryo-electron tomography experiment on synapses | Observed the spatial positions of membrane-apposed vesicles and trans-synaptic scaffolds in the measured cultured neurons; molecular identity is partly inferred from morphological consistency rather than direct sequencing of each particle. |
| `(Kravčenko et al., 2024, PNAS)` | Kravčenko U, et al. (2024). Molecular architecture of synaptic vesicles. | PNAS 121:e2407375121 | [Original entry](https://doi.org/10.1073/pnas.2407375121) | Vesicle cryo-tomography and subtomogram averaging | Observed vesicle protein densities in isolated mouse brain vesicles and cultured neurons; isolated samples are not fully equivalent to the in situ synaptic environment. |
| `(MICrONS Consortium, 2025, Nature)` | The MICrONS Consortium (2025). Functional connectomics spanning multiple areas of mouse visual cortex. | Nature 640:435–447 | [Original entry](https://doi.org/10.1038/s41586-025-08790-w) | Joint mouse cortex EM–in vivo calcium imaging resource | Registered large-scale synaptic structure with stimulus-evoked calcium responses; data from one experimental animal and a specific visual task cannot represent all brain regions or individuals. |
| `(Ding et al., 2025, Nature)` | Ding Z, Fahey PG, Papadopoulos S, et al. (2025). Functional connectomics reveals general wiring rule in mouse visual cortex. | Nature 640:459–469 | [Original entry](https://doi.org/10.1038/s41586-025-08840-3) | Structure–function analysis of the same MICrONS data | Compared structural connectivity with similarity of visual responses; uses a shared data resource and does not constitute a repeated reconstruction in independent animals. |
| `(Dorkenwald et al., 2025, Nat Methods)` | Dorkenwald S, Schneider-Mizell CM, Brittain D, et al. (2025). CAVE: Connectome Annotation Versioning Engine. | Nat Methods 22:1112–1120 | [Original entry](https://doi.org/10.1038/s41592-024-02426-z) | Original method for collaborative connectome proofreading and versioning | Enables historically versioned queries of continuously corrected cell segmentations and synaptic annotations; does not eliminate systematic errors of acquisition itself or of the model. |
| `(Celii et al., 2025, Nature)` | Celii B, Papadopoulos S, Ding Z, et al. (2025). NEURD offers automated proofreading and feature extraction for connectomics. | Nature 640:487–496 | [Original entry](https://doi.org/10.1038/s41586-025-08660-5) | Automated proofreading / neuronal feature extraction method | Provides tools to reduce segmentation merge and split errors in dense connectomes; automated proofreading must not be treated as a zero-error method requiring no spot-checking. |

1. **Relatively stable:** EM can observe nanometer-scale ultrastructure of neurons and synapses; serial three-dimensional EM can trace cellular processes and construct candidate chemical synaptic networks within a defined sampling scope; cryo-EM can provide molecular geometry of receptors and vesicles under different preparation routes.
2. **Highly condition-dependent:** extracellular space, the fraction of membrane-apposed synaptic vesicles, synapse number, brain-region connection weights, inferred cell identity, and wiring reliability are all affected by fixation, sampling, reconstruction scope, models, and proofreading rules.
3. **Cannot be concluded directly:** that an electron density necessarily belongs to a certain protein; that a structural contact necessarily represents a strong electrophysiological synapse; that a single-animal EM connectome necessarily represents all individuals of a species; that one ex vivo cortical volume equals a complete living human brain connectome; that precision instruments remove the need for human verification.
4. **Data and reproducibility:** FlyWire's 2018 original images, 2024 complete reconstruction, and accompanying annotation/network analyses have data inheritance; the MICrONS 2025 main resource and the analysis by Ding et al. share the corresponding data. Research cases should distinguish technical feasibility, resource scaling, reanalysis of the same data, and independent replication in different animals.
