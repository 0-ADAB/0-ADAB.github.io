---
publish: true
type: method
title: "Tissue Clearing and Light-Sheet Imaging"
axis: Methods and Models
category: "Anatomical and Molecular Measurement"
core: false
description: "A combined approach that obtains three-dimensional images of cells and anatomical structures in large intact biological specimens by reducing light scattering and absorption in fixed tissue and using light-sheet microscopy to acquire fluorescence signals layer by layer."
aliases:
  - "Tissue clearing"
  - "Tissue clearance"
  - "Transparent brain imaging"
  - "Light-sheet fluorescence microscopy"
  - "LSFM"
  - "Tissue clearing and light-sheet imaging"
  - "Light-sheet fluorescence microscopy"
tags:
  - Type/Method
  - Layer/Observation
review_status: needs_review
agent: "GPT-6"
---

# Tissue Clearing and Light-Sheet Imaging

> **One-sentence introduction:** Tissue clearing and light-sheet fluorescence microscopy (LSFM) are a complementary set of techniques: chemical treatment first reduces the **scattering and absorption** of thicker tissue, then thin-sheet illumination and orthogonal detection collect fluorescence layer by layer to reconstruct the three-dimensional distribution of cells and axons in the brain, spinal cord, and other organs; what is directly measured is **visible fluorescence and spatial location**, and it does not automatically provide real-time neural activity, synaptic connections, or causality. (Richardson & Lichtman, 2015, Cell; Ueda et al., 2020, Nat Rev Neurosci)

## Quick Understanding

A conventional optical microscope cannot see deeply not simply because "the lens is not good enough": differences in refractive index (RI) caused by lipids, proteins, and organelles in fixed brain tissue scatter light, while heme and other pigments absorb both the incident light and the emitted fluorescence. The idea of tissue clearing is to **reduce these optical obstacles while preserving as much as possible the cell morphology and biomolecules of interest**. (Richardson & Lichtman, 2015, Cell; Tainaka et al., 2014, Cell)

A light-sheet microscope is like using a thin sheet of "light paper" to illuminate one plane of the sample at a time, with a camera oriented roughly perpendicular to the illumination direction collecting that plane's fluorescence. Moving layer by layer and stacking produces a volumetric image; compared with illuminating the whole volume at once, this reduces unnecessary out-of-focus excitation, but **for fixed tissue, less photobleaching does not mean no photobleaching at all**. (Huisken et al., 2004, Science; Dodt et al., 2007, Nat Methods)

**Three concepts must be separated:**

- **Tissue clearing:** a process of sample preparation / changing optical conditions. Being transparent does not mean all original molecules are perfectly preserved, nor that biological information automatically becomes visible.
- **Light-sheet imaging (LSFM/SPIM):** an illumination and imaging geometry. It can image cleared **fixed tissue** but can also record **dynamic living embryos** in suitable experimental systems; a "light sheet" does not presuppose clearing. (Huisken et al., 2004, Science; Keller et al., 2008, Science)
- **Molecular and structural labeling:** GFP, viral reporter proteins, antibodies, nuclear dyes, vascular dyes, immediate-early-gene markers, etc., determine "what can actually be seen". Their biological meaning is not determined by transparency or by the microscope's optical system. (Renier et al., 2014, Cell; Renier et al., 2016, Cell)

**Core reminder when reading images:** "seeing many c-Fos-positive somata throughout the brain" is not the same as recording moment-by-moment firing of all brain neurons; "seeing very fine axonal branches" does not mean specific synaptic partnerships have been identified; "the sample looks optically uniform and transparent" does not prove that deep antibody staining is equally uniform. (Renier et al., 2016, Cell; Weiss et al., 2021, Nat Protoc)

## Principles and Workflow

### 1. Physical Principles of Clearing: Scattering, Absorption, and Refractive Index

- **Reduce scattering:** remove some sources of scattering and improve RI matching between the remaining tissue and the immersion / mounting medium, thereby improving light penetration; different tissue components respond inconsistently to different treatment protocols.
- **Reduce absorption:** blood-containing samples can be decolorized to reduce heme-related light absorption; aged tissue, pigments, and lipofuscin can still cause high background.
- **Preserve structures of interest:** the goal is not merely to make a sample "transparent to the naked eye", but also to maintain morphological continuity, tissue scale, endogenous fluorescence such as GFP, antigenicity, RNA, and compatibility with subsequent imaging media. Some clearing steps cause shrinkage or expansion. (Chung et al., 2013, Nature; Tainaka et al., 2018, Cell Rep; Ueda et al., 2020, Nat Rev Neurosci)

**Transparency is one necessary condition for imaging, but not a sufficient one.** A method may greatly reduce deep background while simultaneously reducing reporter fluorescence in a channel or changing the spatial distances between axons; transparency alone, without signal preservation and geometric verification, cannot directly justify high-quality cell counting and morphological quantification. (Richardson & Lichtman, 2015, Cell; Weiss et al., 2021, Nat Protoc)

### 2. Three Major Chemical Clearing Routes and Their Representatives

| Method family and examples | Principle and typical features | Advantages / typical research tasks | Costs that cannot be ignored |
| --- | --- | --- | --- |
| **Hydrophilic / water-miscible reagent route**: Scale, CUBIC, CUBIC-X, CUBIC-HistoVision | Uses water-miscible chemical systems for delipidation, decolorization, and RI matching; specific CUBIC-X routes can expand tissue | Compatible with some fluorescent proteins and multiple immunostaining protocols; suitable for cell distribution and 3D maps of brain regions | Different systems may cause expansion, altered protein signals, and sample-dependent decolorization and antibody penetration depth |
| **Organic solvent route**: 3DISCO, iDISCO/iDISCO+, uDISCO, vDISCO | Dehydration, delipidation, and high-RI medium matching; iDISCO emphasizes whole-mount immunolabeling, uDISCO uses volume shrinkage, vDISCO uses signal enhancement | Suitable for visualizing large cleared organs / whole bodies and displaying long-range axons | Some solvents lose fluorescent protein signals, cause shrinkage, or affect antibodies; impose requirements on objectives, chamber materials, and safety management |
| **Hydrogel / tissue-stabilization route**: CLARITY, PACT/PARS, SWITCH, SHIELD | Immobilizes some biomolecules in a hydrogel or increases chemical stability through crosslinking, followed by delipidation and labeling | Suitable for integrating cell morphology with molecular labels; some protocols support multiple rounds of staining and repeated imaging | Sample permeability, processing time, crosslinking-induced epitope changes, and 3D tissue deformation must be checked experimentally |

(Hama et al., 2011, Nat Neurosci; Ertürk et al., 2012, Nat Protoc; Chung et al., 2013, Nature; Susaki et al., 2014, Cell; Yang et al., 2014, Cell; Renier et al., 2014, Cell; Murray et al., 2015, Cell; Pan et al., 2016, Nat Methods; Cai et al., 2019, Nat Neurosci; Park et al., 2019, Nat Biotechnol)

**Boundary 1: a chemical route is not a ranking of good versus bad.** "Fastest", "most transparent", and "best for immunostaining" are different evaluation goals. A systematic 2018 screening of hydrophilic reagents treated delipidation, decolorization, RI matching, and decalcification separately, showing that optimizing a single parameter alone does not yield a universally best protocol. (Tainaka et al., 2018, Cell Rep)

**Boundary 2: geometrically induced changes from chemical treatment can be deliberately exploited by researchers.** uDISCO reduces the sample to be imaged through shrinkage, while CUBIC-X achieves more efficient cell-level spatial annotation through expansion; both require discussing **whether original tissue coordinates have been altered** according to the research purpose, and uncorrected post-expansion / post-shrinkage lengths cannot be directly compared with original tissue lengths. (Pan et al., 2016, Nat Methods; Murakami et al., 2018, Nat Neurosci)

### 3. How a Light-Sheet Microscope Images: Optics, Resolution, and Throughput

1. **Thin-sheet illumination:** a cylindrical lens, scanning beam, etc., generates one or a series of thin illumination planes, reducing out-of-focus excitation within the volume.
2. **Orthogonal camera detection:** the detection objective collects fluorescence along an optical axis approximately perpendicular to the illumination direction, and a camera records the two-dimensional pixels of the current plane in one exposure.
3. **Acquire a Z-axis volume:** move the sample or focal plane to form a volumetric image; large samples often require multiple fields of view, multi-directional acquisition, and stitching.
4. **Software processing:** background subtraction, aberration correction, image stitching, 3D segmentation, brain-atlas registration, and statistics by brain region determine every step from raw voxels to research conclusions. (Huisken et al., 2004, Science; Voigt et al., 2019, Nat Methods; Hörl et al., 2019, Nat Methods)

**Do not confuse "voxel size" with "true optical resolution":** a voxel is the size of the digital sampling grid; actual lateral / axial resolution also depends on the numerical aperture of the detection objective, light-sheet thickness, the optical transfer function or point spread function (PSF), sample scattering, RI matching, and the reconstruction pipeline. Nor can the resolution of a single best field of view be generalized as a constant resolution across an entire transparent brain tissue. (Chakraborty et al., 2019, Nat Methods; Aakhte et al., 2025, Nat Biotechnol)

**The resolution–field-of-view–imaging-time trade-off:** conventional thin light sheets often face a narrow high-resolution region and increased axial thickness or aberrations as the field of view grows. mesoSPIM, axially swept light-sheet microscopy (ASLM), curved light sheets, pLSM, and hybrid solid–liquid optics (HySIL/SCOPE) address part of these obstacles from different angles—light-sheet scanning, optical aberrations, objective cost, or large-sample adaptation; these advances are **imaging systems engineering progress** and do not mean that biological biases in cleared labeling disappear along with them. (Voigt et al., 2019, Nat Methods; Chen et al., 2024, Nat Biomed Eng; Tang et al., 2025, Nat Photonics; Aakhte et al., 2025, Nat Biotechnol; Gong et al., 2026, Nat Biotechnol)

### 4. Where Signal Comes From: What Determines What Can Be Measured

| Signal channel | Common labeling strategies | Directly observable quantity | What should not be directly inferred |
| --- | --- | --- | --- |
| **Cell nuclei / soma distribution** | Nuclear dyes, cell-type fluorescent reporter proteins, antibodies | Location and shape of positive structures, candidate cell counts after segmentation | No label means the cell is absent; staining equals an unbiased total cell count |
| **Axons and neural pathways** | AAV reporter proteins, nonviral tracers, sparse genetic labeling | Visible fibers and branch trajectories, candidate terminal fields | True synaptic partnerships, synaptic strength, or the behavioral necessity of a single pathway |
| **Molecular and cellular state** | Immunostaining, some RNA labels, immediate early genes (e.g., c-Fos) | Molecular distribution revealed by specific antibodies or reporter systems | Continuous firing sequences, unique functional cell states from a single marker |
| **Vasculature / immune microenvironment** | Vessel-wall markers, endothelial or immune cell antibodies, tissue-associated dyes | Three-dimensional vascular morphology, immune cell distribution, and spatial proximity | Direct perfusion dynamics, physiological function, or cross-structural causal effects |

(Susaki et al., 2020, Nat Commun; Renier et al., 2016, Cell; Zhao et al., 2020, Cell; Lerner et al., 2015, Cell)

### 5. General Research Workflow (Design-Level, Not a Universal Cross-Sample Recipe)

1. **Formulate a precise question:** is it whole-brain soma counting, the spatial distribution of a specific protein, the continuity of projection fibers, vascular morphology, or local histopathology of a fixed human organ?
2. **Confirm sample–label compatibility:** species, age, fixation method, antibody / fluorescent reporter system, target size, and tissue pigment determine candidate routes; first evaluate retention and penetration on test samples.
3. **Select a chemical protocol:** state the effects of delipidation, decolorization, RI matching, crosslinking, volume shrinkage or expansion; for multiple labels, test signal integrity across channels.
4. **Confirm microscope optical geometry:** detection objective working distance, usable RI, field of view, imaging depth, PSF, sample chamber compatibility, illumination direction, and whether multi-tile stitching is needed.
5. **Implement layered quality control:** acquire volumes, retain raw data, sample shallow and deep regions and edges uniformly, and include uncleared / single-channel-stained sections and negative samples as controls.
6. **Perform standardized analysis:** 3D segmentation, cross-sample registration and brain-atlas mapping, statistics by truly independent biological samples; record segmentation models and parameter versions.
7. **Add evidence for strong conclusions:** if synaptic connections, electrophysiological activity, or behavioral causality must be established, use appropriate electron microscopy, recording, and intervention experiments. (Weiss et al., 2021, Nat Protoc; Hörl et al., 2019, Nat Methods)

This workflow describes a **research-design and evidence-checking path**; it cannot replace the specific operating protocols and biosafety approvals required for each reagent, virus, or tissue.

## What Can It Answer, and What Can It Not Answer?

| Research proposition | Information directly provided by this method | Cautious conclusions it can support | Conclusions it cannot yield on its own |
| --- | --- | --- | --- |
| Where is a given brain region in the whole brain, and what is its shape? | Registered tissue structure and marker 3D signals | Brain-region morphology and spatial relationships of labeled structures | Functional necessity of that structure |
| Where are cells with a given marker mainly distributed? | Positive objects and coordinates of cell-type or molecular markers | Spatial distribution of cells under validated labeling conditions | Unstained cells do not exist; a single antibody is fully specific |
| Is c-Fos higher in a given region? | Positive signal / cell counts within a defined experimental window | Spatial differences in immediate-early-gene-related states under that task or treatment | Moment-by-moment firing sequences, or that activated cells necessarily drive behavior |
| Does a neural projection reach a distal target? | Continuous structure of labeled axons and candidate terminal fields | Candidate anatomical projection direction and distribution defined by the tool | Exact pre-/postsynaptic partners and transmission efficacy |
| Does large-organ vasculature show morphological changes? | Three-dimensional structures and measurements from endothelial / vessel-wall signals | Differences in morphology, branching, and density under that label | Real-time blood flow, perfusion function, or local physiological causality |
| Do two samples differ in cell density? | Counts after compensating for sample volume, tissue deformation, and detection bias | Comparison under common statistical definitions and sufficient biological replicates | Brighter uncorrected fluorescence means more cells |
| Do two cells form a synapse? | Morphological proximity, local protein-marker colocalization, etc. | Candidate spatial proximity / contact of the related structures | Definitive synaptic pairing without ultrastructure or other specific validation |

(Renier et al., 2016, Cell; Murakami et al., 2018, Nat Neurosci; Lerner et al., 2015, Cell; Ueda et al., 2020, Nat Rev Neurosci)

### Direct Readouts, Proxy Measures, and Model Dependence

- **Direct readouts:** fluorescence pixels / voxels, signal intensity in the corresponding channels, and three-dimensional spatial distribution, plus optical and stage coordinates at acquisition.
- **Proxy variables:** algorithmically identified nuclear counts, antigen-positive cell fractions, fiber density, neurite branch length, c-Fos positivity rate, number of vascular branch points. These are jointly affected by sample preparation, labeling, optical conditions, and analysis thresholds.
- **Model inferences:** that a segmented object belongs to a certain cell type, corresponds to a region of a standard brain atlas, or reflects a certain type of activity history or disease state. The model, validation samples, and uncertainty should be reported together. (Renier et al., 2016, Cell; Hörl et al., 2019, Nat Methods)

### Common but Invalid Equivalences

**Tissue "transparency" ≠ intact preservation of biomolecules; "cellular resolution" ≠ synaptic resolution; a "whole-brain c-Fos map" ≠ real-time whole-brain functional imaging; "continuous visualization of long-range axons" ≠ functional synapses already established; "cleared sample became larger / smaller" ≠ the same physiological change occurred in the original brain tissue.** (Richardson & Lichtman, 2015, Cell; Murakami et al., 2018, Nat Neurosci; Weiss et al., 2021, Nat Protoc)

## Spatial and Temporal Scales, and Applicable Objects

### 1. Spatial Scale: Nominal Range and Actually Resolvable Objects

- **Millimeter- to centimeter-scale organs:** whole mouse brain, spinal cord, and other organs can be fully observed with appropriately matched chemical clearing and multi-field light-sheet imaging; "whole brain" describes sample coverage, **not a guarantee that every location reaches the same actual resolution or signal-to-noise ratio**. (Dodt et al., 2007, Nat Methods; Voigt et al., 2019, Nat Methods)
- **Cells and some subcellular structures:** with suitable labels and high-resolution optics, single cells and fine fibers are visible; report the actual PSF, illumination, and sampling parameters rather than only pixel size. CUBIC-X uses expansion to aid whole-brain cell-level annotation, but expansion itself changes sample dimensions. (Murakami et al., 2018, Nat Neurosci; Chakraborty et al., 2019, Nat Methods)
- **True synaptic-scale structures:** axon and synaptic-protein fluorescence obtained by conventional light-sheet imaging alone is insufficient to generate a cell-to-cell complete synaptic connectome; particularly critical contacts require higher-resolution ultrastructure or auxiliary methods with appropriate specificity. (Lerner et al., 2015, Cell; Ueda et al., 2020, Nat Rev Neurosci)
- **Recent optical advances:** pLSM in 2024, curved light sheets and aberration-corrected ASLM in 2025, and HySIL/SCOPE in 2026 all improved imaging constraints for large cleared samples in their respective setups, but system cost, stitching workload, and batch calibration remain dimensions that must be explicitly reported. (Chen et al., 2024, Nat Biomed Eng; Tang et al., 2025, Nat Photonics; Aakhte et al., 2025, Nat Biotechnol; Gong et al., 2026, Nat Biotechnol)

### 2. Temporal Scale: Tissue Observation and Living Activity Should Not Be Confused

- **Cleared fixed samples:** generally a snapshot of tissue at the time of collection and fixation (or the molecular-label history preserved at that time); clearing, whole-mount staining, imaging, and computational analysis each take time that varies with organ size, protocol, and signal depth, so a uniform "completed in a few days" cannot be applied.
- **Living light sheet:** in suitable systems that do not use destructive fixation and clearing (e.g., fish embryos), cell movement or developmental processes can be acquired continuously; the low phototoxicity and sample-geometry conditions required for living imaging differ from those of large solvent-cleared fixed brains. (Huisken et al., 2004, Science; Keller et al., 2008, Science)
- **Activity-history labels:** after fixation, detection of c-Fos / Arc reflects molecular responses within a specific induction and expression time window; a volumetric image taken after collection cannot be treated as millisecond-scale real-time neural activity. (Renier et al., 2016, Cell)

### 3. Applicable Samples and Extrapolation Limits

- **Mice and other laboratory animals:** numerous studies of brain, spinal cord, whole-body projections, and drug / behavior-related labels have a solid methodological basis and work with many genetic or viral reporter systems. (Ertürk et al., 2012, Nat Med; Cai et al., 2019, Nat Neurosci)
- **Nonhuman primate tissue:** whole-mount 3D immunolabeling of thick tissue has been demonstrated, but brain volume, myelin proportion, and penetration problems mean mouse protocols cannot be copied directly. (Susaki et al., 2020, Nat Commun)
- **Human ex vivo samples / cadaveric organs:** methods such as SHANEL have performed centimeter-scale deep staining and 3D observation of fixed large human organs; this is not whole-brain clearing performed on living people, nor can ex vivo labeling be treated as in vivo physiological measurement. (Zhao et al., 2020, Cell)
- **Tissue source and pathological conditions:** disease, age, fixation duration, residual blood, and antigen changes affect the degree of clearing and staining uniformity; small-sample pilot tests should be prioritized. (Weiss et al., 2021, Nat Protoc)

## Quality Control and Common Artifacts

### 1. Checklist of Biases from Both Chemistry and Optics

| Source / artifact | How it misleads conclusions | Recommended verification |
| --- | --- | --- |
| **Sample shrinkage / expansion and anisotropic deformation** | Distorted axon lengths, brain-region volumes, and cell densities | Collect comparable morphological references before and after processing; report scale changes and nonrigid registration residuals; distinguish pre- and post-deformation coordinates |
| **Uneven delipidation / decolorization or residual scattering / absorption** | Deeper images are darker, creating the illusion of "fewer deep cells" | Compare background and signal across depths; check channel-specific penetration |
| **Fluorescent protein quenching and antigen denaturation** | True positives are missed; results differ between clearing batches | Cross-check with appropriate original sections or immunolabels; record signal retention at each processing step |
| **Uneven antibody penetration and nonspecific background** | Strong surface signal, weak deep signal, or false positives around ventricles / vessels | Analyze positivity rate, background, negative controls, and different antibodies from surface to depth |
| **RI mismatch and objective spherical / chromatic aberration** | Increasing blur with depth and channel registration drift | Verify medium RI against objective compensation range; measure PSF and channel alignment at different depths |
| **Light-sheet striping, shadows, and uneven illumination** | False "low-density bands" in one direction, or fibers appearing disconnected | Bilateral / multi-directional illumination, flat-field correction, and reporting of residual striping |
| **Photobleaching, scattering background, and detector saturation** | Regional intensity changes with scan order, or fused cell outlines | Fix reasonable acquisition parameters; check bleaching curves and unsaturated raw intensity distributions |
| **Light-sheet thickness and degraded axial resolution** | Nearby cells merge along Z or are incorrectly combined into one object | Report true axial resolution, Z step size, and corresponding object-recognition accuracy |
| **Multi-tile / multi-angle image seams** | The same cell counted twice or thin projections cut off | Manually spot-check stitching overlaps; save registration transforms and software parameters |
| **Brain-atlas registration and region-boundary shifts** | Positive somata assigned to wrong nuclei, especially small regions after deformation | Spot-check anatomical landmarks per sample; use registration uncertainty and alternative boundary schemes for sensitivity analysis |
| **Bias in automated segmentation and deep-learning models** | Weakly stained populations undercounted; different detection rates in deep versus superficial layers | Independent manually annotated subset; report precision and recall by depth, brain region, and batch |
| **Sample selection and pseudoreplication** | Treating voxels or cells as independent animals inflates statistical significance | Use true biological individuals as the main independent unit; report technical and individual replicates separately |

(Richardson & Lichtman, 2015, Cell; Pan et al., 2016, Nat Methods; Renier et al., 2016, Cell; Hörl et al., 2019, Nat Methods; Susaki et al., 2020, Nat Commun; Weiss et al., 2021, Nat Protoc)

### 2. Three Often-Overlooked Kinds of "False Consistency"

**（A）Transparency consistency ≠ consistency of antibody penetration depth.** Even if a sample is transparent under brightfield, recognition / diffusion of antibodies against different antigens can depend strongly on conditions. One focus of CUBIC-HistoVision is optimizing whole-organ staining conditions, showing that "clearing succeeded" and "labeling succeeded" should be accepted separately. (Susaki et al., 2020, Nat Commun)

**（B）High optical resolution ≠ accurate cell counts.** In high-background regions, axially stretched regions, or brain regions not covered by a model, algorithms can merge several adjacent cells or split one cell into multiple objects. ClearMap and BigStitcher respectively show that segmentation, registration, and multi-tile reconstruction are independent error stages. (Renier et al., 2016, Cell; Hörl et al., 2019, Nat Methods)

**（C）A single beautiful 3D image ≠ comparable large-sample statistical evidence.** A beautiful reconstruction proves only that the sample was visible under those parameters; it does not mean cell / axon differences between treatment groups have independent biological replication, still less that mechanistic specificity of a label has been verified. (Weiss et al., 2021, Nat Protoc; Ueda et al., 2020, Nat Rev Neurosci)

### 3. Recommended Information to Record

At minimum: species, strain / tissue source and age, fixation and collection method, clearing protocol and batch, whether shrinkage / expansion occurred, fluorescence / antibody labeling and validation, RI-matching medium, light-sheet geometry and objective NA / working distance, camera pixels and Z sampling, PSF measurement, imaging channel order, stitching and segmentation versions, brain-atlas version, depth-dependent signal curves, exclusion criteria, number of individuals and statistical hierarchy, negative controls, and raw data storage location. This checklist is **a suggestion for research editing quality**, not a claim that a unified certified field-wide mandatory standard exists. (Weiss et al., 2021, Nat Protoc)

## Representative Experiments and Applications

### 1. 2004–2008: Light Sheets Enter Large-Volume Neural Tissue from Living Embryos

Huisken and colleagues validated selective plane illumination for living embryos and reduced out-of-focus excitation through an imaging geometry different from conventional illumination; Dodt and colleagues applied clearing plus light-sheet methods to 3D visualization of neuronal networks in the whole mouse brain; Keller and colleagues further used scanned light sheets to reconstruct early zebrafish development. Together these show that **the light sheet is an optical imaging platform**, with cleared fixed tissue and living time series being just two different applications. (Huisken et al., 2004, Science; Dodt et al., 2007, Nat Methods; Keller et al., 2008, Science)

**Supported:** technical feasibility of rapid optical sectioning of large volumes. **Limitation:** experience with living embryos does not automatically apply to real-time imaging of the intact adult mammalian brain.

### 2. 2011–2014: Clearing Chemistry Routes Develop in Parallel

Scale demonstrated aqueous clearing combined with reporter fluorescence; 3DISCO emphasized rapid solvent processing; CLARITY and PACT/PARS aimed to preserve molecular labels; CUBIC emphasized uniform large-volume clearing and computational imaging; iDISCO focused on whole-mount immunostaining; later CUBIC decolorization versions extended to blood-containing tissue and whole-body observation. The independent emergence of multiple routes supports "reducing scattering + preserving labels + appropriate imaging" as a reusable technical framework, but **it is not a single trial directly ranking the best method for the whole field**. (Hama et al., 2011, Nat Neurosci; Ertürk et al., 2012, Nat Protoc; Chung et al., 2013, Nature; Susaki et al., 2014, Cell; Yang et al., 2014, Cell; Renier et al., 2014, Cell; Tainaka et al., 2014, Cell)

### 3. CLARITY and Multimodal Substantia Nigra Dopamine Circuit Research

Lerner and colleagues used CLARITY / light-sheet-related morphological observations combined with viral tracing, optogenetics, and fiber photometry to study substantia nigra dopamine neuron subcircuits with different projection targets. This example illustrates **how anatomical and functional methods are assembled into a multilayer evidence chain**, but the functional / behavioral inferences in the paper should not all be attributed to cleared light-sheet imaging alone. (Lerner et al., 2015, Cell)

### 4. Whole-Brain Immediate-Early-Gene Maps: iDISCO+ and ClearMap

Renier and colleagues combined whole-brain immunostaining, iDISCO+, light-sheet imaging, and automated cell recognition / atlas registration to study activity-related molecular maps under drug and behavioral conditions. Their conclusion is **whole-brain activity-related spatial mapping under defined tasks, molecules, and statistical protocols**, not single-cell electrophysiological waveforms, and c-Fos-positive regions alone cannot establish behavioral causal necessity. (Renier et al., 2016, Cell)

### 5. Tissue Size Changes: uDISCO Shrinkage and CUBIC-X Expansion

uDISCO deliberately shrinks organ scale to improve imaging coverage and throughput; CUBIC-X uses controlled expansion to aid cell resolution and whole-brain punctate map construction. This contrast directly shows that **sample size is both a technical tool and a measurement transformation that must be reported**, and uncorrected volumes and lengths cannot be used for cross-protocol biological interpretation. (Pan et al., 2016, Nat Methods; Murakami et al., 2018, Nat Neurosci)

### 6. Whole-Body Neural Projections, Spinal Cord, and Human ex vivo Organs

Unsectioned spinal cord studies can observe axonal and glial morphology after injury; vDISCO greatly expanded the visualization range of neural projections in whole mice; SHANEL further provides tools for centimeter-scale 3D staining and pathological observation of adult human ex vivo organs. Cross-tissue and cross-species feasibility is stronger, **but clearing of large human organs cannot be written as functional brain imaging in living humans**. (Ertürk et al., 2012, Nat Med; Cai et al., 2019, Nat Neurosci; Zhao et al., 2020, Cell)

### 7. Antibody Penetration, Molecular Preservation, and Repeated Staining

SWITCH and SHIELD improve molecular retention in intact tissue from the perspectives of molecular stability, crosslinking, and multiple rounds of labeling; CUBIC-HistoVision optimizes thick-tissue staining based on the electrolyte-gel properties of tissue. They show that the same core conflict can be addressed from different chemical entry points: **sample transparency, molecular preservation, and deep staining are not the same parameter**. (Murray et al., 2015, Cell; Park et al., 2019, Nat Biotechnol; Susaki et al., 2020, Nat Commun)

### 8. 2019–2026: Improvements in Optical Accessibility, Field of View, and Computational Reconstruction

mesoSPIM provides an open middlescale light-sheet hardware solution; BigStitcher handles multi-view and multi-tile images; isotropic imaging studies, pLSM, curved light sheets, and new ASLM and HySIL/SCOPE optical interfaces improve throughput, field of view, aberrations, and hardware adaptation respectively. These achievements can be seen as **a gradual extension of engineering metrics**, but because samples, devices, and definitions differ, they do not constitute independent validation that "every cell and synapse in the whole brain can be reliably measured". (Hörl et al., 2019, Nat Methods; Voigt et al., 2019, Nat Methods; Chakraborty et al., 2019, Nat Methods; Chen et al., 2024, Nat Biomed Eng; Tang et al., 2025, Nat Photonics; Aakhte et al., 2025, Nat Biotechnol; Gong et al., 2026, Nat Biotechnol)

## Relationships with Other Methods

| Method / technique | Relationship to clearing–light sheet | When to choose it and what to watch |
| --- | --- | --- |
| **Conventional section immunohistochemistry / confocal microscopy** | Can perform high-resolution checks, antibody validation, and local morphological analysis in thinner tissue; complementary to whole-organ coverage | Sectioning destroys some global continuity but often provides a direct comparison for uneven deep labeling |
| **Two-photon / in vivo imaging** | Suitable for live dynamic activity and local structure in a limited field of view; light sheets have different advantages in large-volume imaging and illumination efficiency | Living imaging and cleared fixed tissue serve different purposes; time scales cannot be directly exchanged |
| **AAV viral vector tracing / other neural tracing** | Provides fluorescent sources of cells and axons in cleared tissue; light sheet is the readout platform | Conventional AAV axonal labeling does not automatically cross synapses, still less can light sheet replace the determination of connection efficacy |
| **Electron-microscopy connectomics** | Can validate nanoscale synaptic ultrastructure and some cell pairings; cross-check with large-volume fluorescence maps | Sampling volume, stitching, and computational costs differ, and fixed ultrastructure does not directly provide electrophysiological strength |
| **Patch clamp, optogenetics, and in vivo activity recording** | Can verify whether candidate circuits suggested by morphology have effective physiological transmission | Evidence for anatomical structure and functional response must be collected separately |
| **Spatial transcriptomics / in situ hybridization** | Supplements location-related molecular identity under appropriate preservation and whole-mount staining strategies | Probe penetration and expression state are conditional; light sheet itself does not perform sequencing |
| **Standard brain atlases, ClearMap, BigStitcher, and other computational pipelines** | Convert multi-tile images into comparable 3D objects and brain-region statistics | Each algorithm has its own registration, threshold, and data-format assumptions; record versions and manual validation |
| **Expansion microscopy (ExM)** | Can be combined with tissue-expansion ideas such as CUBIC-X to improve visibility of fine structures | Isotropy of expansion, stability of molecular anchoring, and recoverability of original spatial lengths all require verification |
| **Tissue-fixation pathology / human ex vivo imaging** | SHANEL and others enhance whole-organ 3D histological examination of thick tissue | Ex vivo cell distributions cannot be inferred as real-time tissue physiology in living humans |

(Lerner et al., 2015, Cell; Murakami et al., 2018, Nat Neurosci; Renier et al., 2016, Cell; Hörl et al., 2019, Nat Methods; Zhao et al., 2020, Cell; Ueda et al., 2020, Nat Rev Neurosci)

**Selection principle:** if the question is "where the complete structure is", clearing plus light sheet usually has greater value; if it is "who the exact synaptic partners are", add ultrastructure or highly specific tools; if it is "which cells are firing in real time", use in vivo functional recording; if it is "whether a circuit causes behavior", appropriate interventions and independent controls are still needed. Three-dimensional visualization cannot bridge all levels of inference. (Weiss et al., 2021, Nat Protoc)

## Related Nodes

- **Parent and related measurement methods:** neural tracing, AAV viral vector tracing, brain tissue immunohistochemistry, three-dimensional tissue imaging, microscope optics, morphological measurement.
- **Specific clearing submethods:** CLARITY, PACT/PARS, CUBIC, CUBIC-X, iDISCO/iDISCO+, 3DISCO, uDISCO, vDISCO, SHIELD, SWITCH, SHANEL.
- **Optics and software:** selective plane illumination microscopy, LSFM, mesoSPIM, pLSM, ASLM, BigStitcher, ClearMap, brain-atlas registration, 3D cell segmentation, expansion microscopy.
- **Biological objects and inference:** axonal projections, neural circuits, immediate early genes, c-Fos, cell types, neurovascular system, synaptic connections, anatomical connections, activity-related labels.
- **Evidence quality and statistics:** reproducibility, measurement validity, false negatives, sampling bias, image artifacts, pseudoreplication, [[TBF-BS/EN/04_Evidence and Reasoning/Types of Inference/Correlation and Causation|correlation and causation]].

## References

The main text follows **`(Author et al., Year, Journal abbreviation)`**; two-author citations retain both surnames, and combined citations are separated by semicolons. The table below provides the in-text citation key, authors and title, volume/pages or publication status, DOI, nature of source, and "what it can support and what cannot be extrapolated". References are ordered by main content group, and field reviews are not treated as original experiments.

**Year note:** Cai et al. was published online in December 2018 but belongs to the **2019** journal volume; Park et al. was online in December 2018 but belongs to the **2019** volume; the Ertürk et al. spinal cord study was online in December 2011 but belongs to the **2012** volume. For consistency, the main text uses the **journal volume year**. Aakhte (2025) and Gong (2026) are labeled by verifiable online publication dates; no unverified formal volume or page numbers are invented.

| In-text citation | Authors, year, and paper title | Journal, volume/pages or publication status | DOI / permanent link | Nature of source | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| `(Huisken et al., 2004, Science)` | Huisken J, Swoger J, Del Bene F, Wittbrodt J, Stelzer EHK (2004). Optical sectioning deep inside live embryos by selective plane illumination microscopy. | Science 305:1007–1009 | [DOI](https://doi.org/10.1126/science.1100035) | Original optical method | SPIM's orthogonal illumination–detection and living-embryo application; not a performance validation on cleared fixed brain tissue. |
| `(Dodt et al., 2007, Nat Methods)` | Dodt H-U, Leischner U, Schierloh A, et al. (2007). Ultramicroscopy: three-dimensional visualization of neuronal networks in the whole mouse brain. | Nat Methods 4:331–336 | [DOI](https://doi.org/10.1038/nmeth1036) | Original study of 3D imaging of cleared tissue | Feasibility of light-sheet imaging of cleared whole brain; clear fiber images do not mean all synaptic connections have been verified. |
| `(Keller et al., 2008, Science)` | Keller PJ, Schmidt AD, Wittbrodt J, Stelzer EHK (2008). Reconstruction of zebrafish early embryonic development by scanned light sheet microscopy. | Science 322:1065–1069 | [DOI](https://doi.org/10.1126/science.1162493) | Living-imaging comparison | Shows light-sheet technology can also produce living time series, whereas fixed-tissue clearing generally cannot provide live dynamic readouts. |
| `(Hama et al., 2011, Nat Neurosci)` | Hama H, Kurokawa H, Kawano H, et al. (2011). Scale: a chemical approach for fluorescence imaging and reconstruction of transparent mouse brain. | Nat Neurosci 14:1481–1488 | [DOI](https://doi.org/10.1038/nn.2928) | Original aqueous clearing method | Scale chemical clearing and fluorescent protein observation; protocol-specific volume changes and clearing effects cannot be generalized. |
| `(Ertürk et al., 2012, Nat Med)` | Ertürk A, Mauch CP, Hellal F, et al. (2012, online 2011-12). Three-dimensional imaging of the unsectioned adult spinal cord to assess axon regeneration and glial responses after injury. | Nat Med 18:166–171 | [DOI](https://doi.org/10.1038/nm.2600) | Original study of spinal-cord injury application | 3D observation of long-range axons and glia in unsectioned adult spinal cord; morphological labeling alone does not prove functional recovery. |
| `(Ertürk et al., 2012, Nat Protoc)` | Ertürk A, Becker K, Jährling N, et al. (2012). Three-dimensional imaging of solvent-cleared organs using 3DISCO. | Nat Protoc 7:1983–1995 | [DOI](https://doi.org/10.1038/nprot.2012.119) | Solvent-clearing protocol | 3DISCO large-volume solvent clearing and imaging workflow; subject to conditions on fluorescence retention and tissue shrinkage. |
| `(Chung et al., 2013, Nature)` | Chung K, Wallace J, Kim S-Y, et al. (2013). Structural and molecular interrogation of intact biological systems. | Nature 497:332–337 | [DOI](https://doi.org/10.1038/nature12107) | Original CLARITY method | Hydrogel immobilization–delipidation–antibody relabeling; molecular retention and uniform labeling still need separate evaluation in different samples. |
| `(Susaki et al., 2014, Cell)` | Susaki EA, Tainaka K, Perrin D, et al. (2014). Whole-brain imaging with single-cell resolution using chemical cocktails and computational analysis. | Cell 157:726–739 | [DOI](https://doi.org/10.1016/j.cell.2014.03.042) | Original CUBIC method and atlas | Aqueous chemical cocktails for brain clearing, cell-level whole-brain imaging, and computational analysis; not a synaptic-level connectome. |
| `(Yang et al., 2014, Cell)` | Yang B, Treweek JB, Kulkarni RP, et al. (2014). Single-cell phenotyping within transparent intact tissue through whole-body clearing. | Cell 158:945–958 | [DOI](https://doi.org/10.1016/j.cell.2014.07.017) | Original PACT/PARS method | Passive clearing, perfusion-assisted processing, and intact-tissue phenotyping; does not mean all staining probes penetrate every organ uniformly. |
| `(Renier et al., 2014, Cell)` | Renier N, Wu Z, Simon DJ, et al. (2014). iDISCO: A Simple, Rapid Method to Immunolabel Large Tissue Samples for Volume Imaging. | Cell 159:896–910 | [DOI](https://doi.org/10.1016/j.cell.2014.10.010) | Original iDISCO immunolabeling method | Whole-mount immunostaining of thick tissue with solvent-clearing imaging; antibody compatibility varies with antigen and processing conditions. |
| `(Tainaka et al., 2014, Cell)` | Tainaka K, Kubota SI, Suyama TQ, et al. (2014). Whole-body imaging with single-cell resolution by tissue decolorization. | Cell 159:911–924 | [DOI](https://doi.org/10.1016/j.cell.2014.10.034) | Original CUBIC decolorization extension | Amine-based heme removal improves visibility and whole-body imaging of blood-containing tissue; decolorization sufficiency varies with tissue. |
| `(Richardson & Lichtman, 2015, Cell)` | Richardson DS, Lichtman JW (2015). Clarifying Tissue Clearing. | Cell 162:246–257 | [DOI](https://doi.org/10.1016/j.cell.2015.06.067) | Review of physical mechanisms and chemical routes | Theoretical and historical framework of light scattering, RI matching, and reagent routes; not an independent replication experiment of any single protocol. |
| `(Murray et al., 2015, Cell)` | Murray E, Cho JH, Goodwin D, et al. (2015). Simple, Scalable Proteomic Imaging for High-Dimensional Profiling of Intact Systems. | Cell 163:1500–1514 | [DOI](https://doi.org/10.1016/j.cell.2015.11.025) | Original SWITCH method | Tissue stabilization and repeated rounds of labeling; reliability of multiplex staining requires assessing antigen retention and cumulative registration error. |
| `(Lerner et al., 2015, Cell)` | Lerner TN, Shilyansky C, Davidson TJ, et al. (2015). Intact-Brain Analyses Reveal Distinct Information Carried by SNc [[TBF-BS/EN/02_Research Objects and Scales/Molecules and Neurotransmitters/Dopamine\|Dopamine]] Subcircuits. | Cell 162:635–647 | [DOI](https://doi.org/10.1016/j.cell.2015.07.014) | Multimethod circuit application | Integrated CLARITY/COLM, viral tracing, and functional recording to study substantia nigra dopamine subcircuits; causal evidence comes from additional interventions, not clearing itself. |
| `(Renier et al., 2016, Cell)` | Renier N, Adams EL, Kirst C, et al. (2016). Mapping of Brain Activity by Automated Volume Analysis of Immediate Early Genes. | Cell 165:1789–1802 | [DOI](https://doi.org/10.1016/j.cell.2016.05.007) | Original iDISCO+ / ClearMap study | Whole-brain immediate-early-gene labeling, light-sheet acquisition, and brain-region statistics; c-Fos etc. are activity-related proxies, not continuous real-time electrophysiological recordings. |
| `(Pan et al., 2016, Nat Methods)` | Pan C, Cai R, Quacquarelli FP, et al. (2016). Shrinkage-mediated imaging of entire organs and organisms using uDISCO. | Nat Methods 13:859–867 | [DOI](https://doi.org/10.1038/nmeth.3964) | Original uDISCO method | Deliberate sample shrinkage to improve large-volume imaging accessibility; geometric measurements require volume-change correction. |
| `(Murakami et al., 2018, Nat Neurosci)` | Murakami TC, Mano T, Saikawa S, et al. (2018). A three-dimensional single-cell-resolution whole-brain atlas using CUBIC-X expansion microscopy and tissue clearing. | Nat Neurosci 21:625–637 | [DOI](https://doi.org/10.1038/s41593-018-0109-1) | Original CUBIC-X resource / method | Expansion and whole-brain single-cell localization atlas; coordinates of expanded samples require deformation correction before in situ geometric comparison. |
| `(Tainaka et al., 2018, Cell Rep)` | Tainaka K, Kuno A, Kubota SI, et al. (2018). Chemical Landscape for Tissue Clearing Based on Hydrophilic Reagents. | Cell Rep 24:2196–2210.e9 | [DOI](https://doi.org/10.1016/j.celrep.2018.07.056) | Systematic screening of clearing reagents | Delipidation, decolorization, refractive index matching, and decalcification optimized separately; no fixed recipe is best for all labels. |
| `(Cai et al., 2019, Nat Neurosci)` | Cai R, Pan C, Ghasemigharagoz A, et al. (2019, online 2018-12). Panoptic imaging of transparent mice reveals whole-body neuronal projections and skull-meninges connections. | Nat Neurosci 22:317–327 | [DOI](https://doi.org/10.1038/s41593-018-0301-3) | Original vDISCO whole-body imaging application | 3D visualization of neural projections throughout whole mice under signal enhancement; completeness of target detection must consider labeling bias. |
| `(Park et al., 2019, Nat Biotechnol)` | Park Y-G, Sohn CH, Chen R, et al. (2019, online 2018-12). Protection of tissue physicochemical properties using polyfunctional crosslinkers. | Nat Biotechnol 37:73–83 | [DOI](https://doi.org/10.1038/nbt.4281) | Original SHIELD tissue-preservation method | Multifunctional crosslinking improves preservation of some proteins / transcripts; does not ensure all epitopes remain visible in every sample. |
| `(Hörl et al., 2019, Nat Methods)` | Hörl D, Rojas Rusak F, Preusser F, et al. (2019). BigStitcher: reconstructing high-resolution image datasets of cleared and expanded samples. | Nat Methods 16:870–874 | [DOI](https://doi.org/10.1038/s41592-019-0501-0) | Original stitching and registration software paper | Multi-view / multi-tile registration and fusion improve data usability; algorithm output should be checked for seams and reconstruction quality. |
| `(Voigt et al., 2019, Nat Methods)` | Voigt FF, Kirschenbaum D, Platonova E, et al. (2019). The mesoSPIM initiative: open-source light-sheet microscopes for imaging cleared tissue. | Nat Methods 16:1105–1108 | [DOI](https://doi.org/10.1038/s41592-019-0554-0) | Original open light-sheet hardware method | Provides a reusable instrumentation route for centimeter-scale cleared-tissue imaging; actual resolution and sample matching must be calibrated per device. |
| `(Chakraborty et al., 2019, Nat Methods)` | Chakraborty T, Driscoll MK, Jeffery E, et al. (2019). Light-sheet microscopy of cleared tissues with isotropic, subcellular resolution. | Nat Methods 16:1109–1113 | [DOI](https://doi.org/10.1038/s41592-019-0615-4) | Original high-resolution light-sheet improvement | Compared instrument designs with large fields of view, scanning, and near-isotropic resolution; nominal voxel size must not be mistaken for the true PSF. |
| `(Ueda et al., 2020, Nat Rev Neurosci)` | Ueda HR, Ertürk A, Chung K, et al. (2020). Tissue clearing and its applications in neuroscience. | Nat Rev Neurosci 21:61–79 | [DOI](https://doi.org/10.1038/s41583-019-0250-1) | Field review / classification framework | Overview of three major chemical clearing routes, whole-organ staining, light sheet, and computational analysis; a synthetic review, not independent empirical evidence. |
| `(Susaki et al., 2020, Nat Commun)` | Susaki EA, Shimizu C, Kuno A, et al. (2020). Versatile whole-organ/body staining and imaging based on electrolyte-gel properties of biological tissues. | Nat Commun 11:1982 | [DOI](https://doi.org/10.1038/s41467-020-15906-5) | Original CUBIC-HistoVision method | 3D immunostaining of thick tissue and cross-species applications; each antibody still requires penetration and background validation. |
| `(Zhao et al., 2020, Cell)` | Zhao S, Todorov MI, Cai R, et al. (2020). Cellular and Molecular Probing of Intact Human Organs. | Cell 180:796–812.e19 | [DOI](https://doi.org/10.1016/j.cell.2020.01.030) | Original SHANEL human-organ study | Deep antibody / dye labeling and 3D tissue observation in fixed large human organs; not functional brain imaging in living humans. |
| `(Weiss et al., 2021, Nat Protoc)` | Weiss KR, Voigt FF, Shepherd DP, Huisken J (2021). Tutorial: practical considerations for tissue clearing and imaging. | Nat Protoc 16:2732–2748 | [DOI](https://doi.org/10.1038/s41596-021-00502-8) | Practical methods review / quality advice | Treats transparency, antibody penetration, signal retention, objective compatibility, and image analysis as an integrated experimental design; methodological advice, not a single metric validated as a universal standard. |
| `(Chen et al., 2024, Nat Biomed Eng)` | Chen Y, Chauhan S, Gong C, et al. (2024). Low-cost and scalable projected light-sheet microscopy for the high-resolution imaging of cleared tissue and living samples. | Nat Biomed Eng 8:1109–1123 | [DOI](https://doi.org/10.1038/s41551-024-01249-9) | Original pLSM engineering study | Uses relatively accessible components for a scalable light-sheet platform applied to cleared brain tissue; performance varies with configuration and sample. |
| `(Tang et al., 2025, Nat Photonics)` | Tang L, Wang J, Ding J, et al. (2025). Curved light sheet microscopy for centimetre-scale cleared tissue imaging. | Nat Photonics 19:577–584 | [DOI](https://doi.org/10.1038/s41566-025-01659-4) | Original curved light-sheet technique | Overcame large-field-of-view and field-curvature problems, supporting rapid 3D acquisition of the whole mouse brain; local optical performance cannot be exaggerated as a constant for all depths and all tissues. |
| `(Aakhte et al., 2025, Nat Biotechnol)` | Aakhte M, Müller GF, Roos L, et al. (online 2025-11-13). Isotropic, aberration-corrected light sheet microscopy for rapid high-resolution imaging of cleared tissue. | Nat Biotechnol, published online (2025-11-13) | [DOI](https://doi.org/10.1038/s41587-025-02882-8) | Original ASLM aberration-correction study | Showed rapid, near-isotropic high-resolution imaging within the studied apparatus and sample range; the fastest demonstration cannot imply every sample reaches the same throughput. |
| `(Gong et al., 2026, Nat Biotechnol)` | Gong C, Affatato P, Fay M, et al. (online 2026-06-09). Hybrid solid−liquid optics enable scalable, high-resolution light-sheet microscopy across diverse immersion media. | Nat Biotechnol, published online (2026-06-09) | [DOI](https://doi.org/10.1038/s41587-026-03172-7) | Original HySIL/SCOPE optical engineering study | Improved aberrations and resolution for long-working-distance large samples through RI-matched solid–liquid hybrid optical interfaces; an instrumentation-engineering result that does not mean clearing chemistry or imaging biases have all been solved. |

1. **Relatively robust understanding:** chemical clearing can improve tissue optical visibility by reducing scattering, absorption, and RI mismatch; LSFM achieves optical sectioning of large volumes with thin-plane excitation and orthogonal camera detection; multiple independent routes have demonstrated observability of structure and specific molecular signals in intact brains or organs.
2. **Still depends on the specific experiment:** reporter fluorescence and antigen retention, deep antibody penetration, morphological recovery after shrinkage or expansion, true optical resolution, cell detection rate, cross-atlas registration bias, and applicability to large organs. **There is no evidence for a single universal protocol that requires no optimization for all samples.**
3. **No cross-level inference:** cleared brain tissue cannot directly provide living millisecond-scale electrical activity; c-Fos / Arc positivity is not a definite firing sequence; mere fluorescence proximity cannot prove a synapse; visible large-volume fibers do not mean every projection has been unbiasedly displayed; a single-sample image cannot replace independent biological replication.
4. **Distinguish source types:** Scale, CLARITY, CUBIC, iDISCO, PACT/PARS, uDISCO, vDISCO, CUBIC-X, pLSM, curved light sheets, and HySIL are original method / engineering evidence; Ueda (2020), Richardson & Lichtman (2015), and Weiss (2021) are reviews or methodological guidance. Lerner (2015) is a multimodal circuit application, and its functional causal conclusions cannot be credited to clearing measurement alone.
5. **Independence statement:** within the CUBIC series, the iDISCO series, and follow-up papers from the same optical platform, some are in-team improvements or same-system extrapolations, **not blind independent replication of one numerical endpoint by multiple teams**.
