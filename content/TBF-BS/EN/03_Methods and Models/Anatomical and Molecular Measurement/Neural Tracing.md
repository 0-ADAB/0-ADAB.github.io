---
publish: true
type: method
title: "Neural Tracing"
axis: Methods and Models
category: "Anatomical and Molecular Measurement"
core: false
description: "A group of experimental methods that use transportable or expressible labels to track the origin, course, terminals, and some transneuronal connections of neurons and their axons, thereby inferring the anatomical organization of neural circuits in a hierarchical manner."
aliases:
  - "Neural Circuit Tracing"
  - "Neuroanatomical Tracing"
  - "Neural Pathway Tracing"
  - "Neural tracing"
  - "Neuroanatomical tract tracing"
tags:
  - Type/Method
  - Layer/Observation
review_status: needs_review
agent: "GPT-6"
---

# Neural Tracing

> **In one sentence:** Neural tracing (neural tracing / neuroanatomical tract tracing) is a family of anatomical methods that use labels which can be taken up, transported, expressed, or transferred transneuronally in experimental tissue to observe **where neurons come from, where their axons go, and which cells they may connect with under the assumptions of a particular tool**; it is not the proper name of any single dye or virus. (Köbbert et al., 2000, Prog Neurobiol; Saleeba et al., 2019, Front Neurosci)

## Quick Understanding

When researchers want to know "whether neurons in brain region A project to region B," they can label **cells in region A** and trace their axon terminals; when they want to know "what projections region B receives," they can place a label with retrograde transport capability in **region B** and then search for labeled cell bodies at a distance. These are the typical questions of **anterograde tracing** and **retrograde tracing**, respectively. Early demonstrations of retrograde axonal transport of protein, and classic tracers such as PHA-L, Fluoro-Gold, CTB, and BDA, made such structural measurements a foundation of neuroanatomy. (Kristensson & Olsson, 1971, Brain Res; Gerfen & Sawchenko, 1984, Brain Res; Schmued & Fallon, 1986, Brain Res; Luppi et al., 1990, Brain Res)

One can think of a neural network as a subway system: **anterograde tracing** asks "which stations a line starting from a given station passes through and reaches"; **retrograde tracing** asks "which lines can reach this station"; **single-step transsynaptic tracing** tries to go further and find "the passengers at the previous station connected to a specific starting cell," but requires specially designed transneuronal mechanisms and negative controls to guarantee the number of propagation steps. **Seeing fluorescent fibers ≠ proving a synapse; seeing retrograde cell bodies ≠ proving an electrophysiologically effective connection.** (Wickersham et al., 2007, Neuron; Callaway & Luo, 2015, J Neurosci)

### First, Recognize Seven Common Types of Results

| Question to answer | Common method | What is read out directly | Primary inferential boundary |
| --- | --- | --- | --- |
| **Where do** axons from region A **go**? | PHA-L, BDA, AAV expressing fluorescent proteins | Tissue distribution of source-region cells or their labeled axons | Fibers passing through a target region do not represent synapses with neurons there |
| **Who projects to region B?** | Fluoro-Gold, CTB, retrograde viral vectors | Distant cell bodies that take up and transport/express the label retrogradely | Vector negativity does not mean there is absolutely no projection |
| **How does a single neuronal axon branch?** | Sparse labeling, whole-brain serial imaging, and three-dimensional reconstruction | Visible axonal branches and terminal-like distribution of the reconstructed cell | Does not guarantee complete identification of all extremely fine branches or genuine synapses |
| **Which cells are direct presynaptic inputs to a specified starter cell?** | Conditionally restricted ΔG rabies virus monosynaptic retrograde transsynaptic tracing | Candidate first-order input cells constrained by viral design and transfer efficiency | Positive counts are not the complete number of inputs or true synaptic weights |
| **Along what chains might a multi-step network be organized?** | Some transneuronally spreading viruses such as PRV and HSV | Distribution of nodes labeled by the virus at different stages | Temporal order does not directly give exact numbers of synaptic hops |
| **What is a statistical map of many single-neuron projections?** | Molecular barcodes such as MAPseq and BARseq | Barcode transcript readouts associated with region or cell location | Molecular readouts do not show continuous axons, nor do they prove synapses |
| **Does a pathway produce a genuine electrophysiological effect?** | Functional validation such as optical stimulation of axons plus patch clamp | Postsynaptic currents under specific stimulation conditions | This is additional evidence for functional connectivity, not obtained from dye tracing alone |

(Lanciego & Wouterlood, 2011, J Chem Neuroanat; Saleeba et al., 2019, Front Neurosci; Kim et al., 2016, Cell Rep; Kebschull et al., 2016, Neuron; Petreanu et al., 2007, Nat Neurosci)

## Principles and Workflow

### 1. Everything Begins with the "Mode of Movement" of the Label

(1) Non-viral tracing by axonal transport. Exogenous proteins, lectin conjugates, fluorescent dyes, or dextran amine derivatives are taken up by local neurons and/or their axons and transported along axons by intracellular transport processes. Classic examples include anterograde PHA-L, BDA commonly used anterogradely, and Fluoro-Gold and CTB commonly used retrogradely. **"Commonly used in a direction" is not an absolutely exclusive property of a chemical label**; for example, CTB can also be transported anterogradely under some conditions, and nonspecific uptake by damaged fibers can alter readouts. (Gerfen & Sawchenko, 1984, Brain Res; Veenman et al., 1992, J Neurosci Methods; Luppi et al., 1990, Brain Res)

(2) Membrane-diffusion dye labeling. The lipophilic carbocyanine dyes DiI and DiO can diffuse along membrane systems, revealing axons and cell bodies in already fixed developing tissue, suitable for some tissue studies where in vivo labeling is impractical. Such diffusion spreading is **not** retrograde transport, neural electrical activity, or synaptic crossing in living neurons. (Godement et al., 1987, Development)

(3) Non-transsynaptic viral delivery. Conventional recombinant AAV expresses fluorescent proteins, recombinases, or other reporter molecules in transduced cells; the reporter products fill somata and axons to reveal source-cell projections. Retrograde capsids such as rAAV2-retro can enter from axon terminals in specific circuits, causing distant projection source cells to express the reporter. **Here "retrograde" refers to the direction of vector entry and transduction, while "anterograde" usually refers to the distribution of the reporter protein in the source cell's axons**; neither readout implies that viral particles crossed a synapse. (Oh et al., 2014, Nature; Tervo et al., 2016, Neuron)

(4) Transneuronal/transsynaptic viral spread. Some neurotropic viruses can spread between connected cells. Conventional polysynaptic PRV can provide clues to indirect chains; glycoprotein-deleted (ΔG) rabies virus relies on a receptor/glycoprotein complementation system in starter cells to restrict transfer to candidate first-order retrograde presynaptic cells. Special AAV1 protocols also have evidence of anterograde transneuronal labeling in specific validated circuits. Transfer efficiency, direction, the spectrum of infected cells, complementation systems, and possible unintended transfer determine what can ultimately be claimed. (Card & Enquist, 2014, Curr Protoc Neurosci; Wickersham et al., 2007, Neuron; Zingg et al., 2017, Neuron; Zingg et al., 2020, J Neurosci)

(5) Sequencing-based projection labeling. MAPseq labels a population of neurons with distinct RNA barcodes and reads barcodes recovered from candidate target regions to estimate individual neurons' projection destinations; BARseq further reads barcodes in situ in the source region and associates them with spatial location and some gene expression. Its raw data are **sequenced molecular signals and information on sampled regions**, not "personally seeing a continuous axon under the microscope." (Kebschull et al., 2016, Neuron; Chen et al., 2019, Cell)

### 2. Tracing Direction, Steps, and Cell Selectivity Are Three Independent Dimensions

- **Transport direction:** anterograde vs. retrograde; the same molecule may show mixed features under different experimental conditions.
- **Number of transcellular steps:** projection labeling that does not cross neurons vs. specific single-step transsynaptic vs. multi-step transneuronal spread. **Directionality does not equal number of steps**; conventional retrograde tracing is not automatically monosynaptic tracing.
- **Starter-cell restriction:** defined by anatomical injection, genetic identity, projection target, or the intersection of multiple conditions. TRIO/cTRIO are intersectional designs for tracing input–output relationships, but the inputs obtained are still affected by infection/labeling efficiency. (Lanciego & Wouterlood, 2011, J Chem Neuroanat; Schwarz et al., 2015, Nature; Callaway & Luo, 2015, J Neurosci)

### 3. General Research Workflow (Conceptual Level)

1. **Formulate an anatomical question:** clarify whether it is "source-region output," "target-region input," "single-neuron branching," "presynaptic sources of specific cells," or "cross-brain-region molecular–projection coupling."
2. **Determine the actually required level of evidence:** if only a brain-region-level projection map is needed, transsynaptic tools are not mandatory; if synapses between specified cells must be verified, functional or ultrastructural validation should be added.
3. **Choose a tracer family based on mechanism:** assess transport direction, cell tropism, the number of connection steps that can be crossed, the species under study, visibility, and compatibility with existing molecular markers.
4. **Define the anatomical and sampling framework:** predetermine injection sites/sampling boundaries, reporter-positive criteria, rules for distinguishing fibers from terminal fields, and negative and positive controls.
5. **Obtain labeling and tissue observations:** use vectors, biosafety approvals, and histological procedures matching the experimental conditions; record the labeling window, tissue storage, and imaging method. This article provides no virus-culture, dose, or injection prescription applicable to arbitrary systems.
6. **Spatial localization and quantification:** report soma/axon/barcode and regional information on sections, cleared tissue, serial whole-brain images, or molecular barcode data; retain the original sample hierarchy.
7. **Cross-validation:** verify key conclusions with reverse tracing, alternative labels, synaptic morphology, or functional readouts, separating observable facts from inference. (Köbbert et al., 2000, Prog Neurobiol; Saleeba et al., 2019, Front Neurosci; Ueda et al., 2020, Nat Rev Neurosci)

**Division of labor with the previous AAV node:** this page discusses the classification, evidence levels, and mutual validation among techniques of the **higher-level method family** "neural tracing"; "AAV viral vector tracing," as a sub-topic, is suited to an in-depth discussion of capsids, payloads, cell-type expression, and AAV-specific anterograde/retrograde errors. The two should not be written redundantly as synonymous articles on viral tracing.

## What Can and Cannot Be Answered

### 1. Observable Quantities and Levels of Inference

| Evidence level | What researchers actually see or count | Can cautiously support | **Still cannot automatically support** |
| --- | --- | --- | --- |
| **E1: visible labeling** | Dye- or reporter-positive somata, fibers, terminal-like morphology; molecular barcode readouts | Structures/candidate projections covered by the labeling system | Whether the anatomical source interpretation is entirely correct requires checking injection sites and uptake mechanisms |
| **E2: anatomical projection direction** | Source and target regions confirmed; anterograde/retrograde data consistent with pathway distribution | Candidate anatomical projection A→B; the set of candidate projection sources to B | Exactly which two cells form a synapse, and synaptic strength |
| **E3: candidate direct synaptic inputs** | A specifically validated single-step transsynaptic design labeled first-order inputs to a starter cell; or independent ultrastructural evidence of synapses | Candidate direct connections within the corresponding operational rules | Unbiased estimate of the true input population; physiological strength corresponding to static structure |
| **E4: effective functional connectivity** | Postsynaptic currents under specific stimulation / neural activity effects attributable to that pathway | A functional signaling channel under specific experimental conditions | Sufficiency or necessity for behavior, or long-term roles in natural states |
| **E5: behavioral causal role** | Pathway-specific intervention changes behavior, with independent control experiments | A causal contribution under the defined experimental design | That the same circuit mechanism applies to any species, population, or task |

These levels are an **editorial judgment framework proposed by this node for reading papers**, not a unified classification issued by an international society. Both single-step transsynaptic tracing and electron-microscopic structure require specific determination of pre/postsynaptic pairing; one cannot jump levels merely on the basis of "proximity of synaptic markers"; E4/E5 must also specify the cell selectivity of stimulation and behavioral confounds. (Wickersham et al., 2007, Neuron; Petreanu et al., 2007, Nat Neurosci; Witvliet et al., 2021, Nature)

### 2. Which Common "Connectivity Conclusions" Warrant Caution?

- **"Region B contains axons from A, so A must synapse onto some cell in B":** axons may pass through, and terminal-like signals are not necessarily paired with the specified postsynaptic cell.
- **"Retrograde labeling did not reach A, so A certainly does not project to B":** uptake, viral transduction, sampling, or detection efficiency may be insufficient; when using engineered viruses across species, negative counterexamples must be examined. (Cushnie et al., 2020, J Neurosci Methods)
- **"More monosynaptic rabies labeling means more synapses from that input":** starter-cell selection, G complementation, viral strain, and transfer efficiency can all change counts. (Kim et al., 2016, Cell Rep; Reardon et al., 2016, Neuron)
- **"If polysynaptic virus infects a third batch of cells, that is the third synaptic order":** propagation rate and replication efficiency are not a uniform constant clock per step; bypass spread must also be excluded. (Card & Enquist, 2014, Curr Protoc Neurosci)
- **"An MRI fiber bundle is as real as a dye-traced neuronal axon":** diffusion MR tractography infers paths from water diffusion directions rather than directly tracing labeled axons in tissue; the two should not be conflated as one measurement. (Maier-Hein et al., 2017, Nat Commun; Reveley et al., 2015, PNAS)

### 3. Quantifying Connection Strength: Must Be Bound to an Operational Definition

Across studies, "connection weight" may mean at least: the fraction of labeled somata in the target region, counts of retrogradely labeled cells, anterograde fiber coverage volume, integrated fluorescence signal, target-region reads of a single-neuron barcode, number of rabies-positive cells, ultrastructural synapse counts, or postsynaptic current amplitude. **These quantities are not a naturally synonymous "brain connection strength"** unless independent calibration among vectors, sampling, and analysis methods has been performed. Markov et al.'s use of FLNe (fraction of labeled neurons) to define interareal retrograde projection weights in primates exemplifies how "reporting clearly which weight is used" is more replicable than vaguely writing "strong connection." (Markov et al., 2014, Cereb Cortex; Oh et al., 2014, Nature)

## Spatial and Temporal Scales and Applicable Subjects

### 1. Spatial Scale: From a Single Axon to Mesoscale Atlases

- **Neuron/dendrite/axon level:** local tracing can identify cell bodies, initial segments, branches, and axonal morphology in different target regions; complete long-range reconstruction depends on sparse labeling and serial large-volume imaging, with loss of especially fine branches and mis-stitching still problematic. (Economo et al., 2016, eLife; Winnubst et al., 2019, Cell)
- **Brain-region/mesoscale level:** regional injection plus registration to a standard brain atlas can produce multi-region directed projection networks; the 2014 mouse cortical tracing and whole-brain AAV projects are representatives from different teams and different parcellation systems, neither replacing a synaptic-level complete connectome. (Zingg et al., 2014, Cell; Oh et al., 2014, Nature)
- **Single-cell molecular–projection level:** MAPseq and BARseq can estimate, at high throughput, the distribution of distant target regions corresponding to barcodes; BARseq can combine source-region space and cell-type expression; the work published online in 2024 mainly validated large-scale spatial gene expression and regional identity and should not be misread as newly measuring all microscopic synapses. (Kebschull et al., 2016, Neuron; Chen et al., 2019, Cell; Chen et al., 2024, Nature)
- **Genuine synaptic ultrastructure level:** serial EM can identify synaptic structures and trace cellular connections in limited samples, but is a measurement technique distinct from fluorescence/viral tracing; higher spatial resolution and large-volume coverage involve resource trade-offs. (Witvliet et al., 2021, Nature)

### 2. Temporal Scale: Labeling Mechanism Matters More Than Fixed Number of Days

- **Lipophilic dye diffusion in fixed tissue** depends on diffusion and tissue processing and must not be understood as signal-transduction time in a living animal. (Godement et al., 1987, Development)
- **Non-viral transport-based tracing** requires transport, detection, and a tissue-fixation observation window, affected by transport distance, cell state, injection extent, and detection method.
- **AAV expression-based tracing** requires waiting for expression of the protein of interest and is often not immediately observable; detection windows for different vectors and brain regions do not share a single "standard number of days."
- **Replicating transneuronal viral tracing** also has time-related variables such as intracellular replication/spread/toxicity; different labeling times can yield different observed network stages, but the number of synapses traversed cannot be precisely inferred backward from time. (Card & Enquist, 2014, Curr Protoc Neurosci; Reardon et al., 2016, Neuron)

This node does not provide fixed injection volumes, survival days, or infection durations as "universal operating parameters"; these must be determined according to the specific species, tracer, ethical/biosafety procedures, and original methods papers.

### 3. Animals, Developing Tissue, and the Human Brain

- **Rodents:** provide the empirical basis for much classic tracing, AAV, monosynaptic rabies virus, and single-neuron axon reconstruction work, and cell-type selection can be implemented using genetically driven animals. (Oh et al., 2014, Nature)
- **Non-human primates:** conventional retrograde tracing supports brain-region-level projection weight maps; the transduction efficiency of mouse capsids should not be extrapolated wholesale to monkey brain. (Markov et al., 2014, Cereb Cortex; Cushnie et al., 2020, J Neurosci Methods)
- **Fixed developing tissue:** DiI/DiO can be used for developmental anatomy and pre-existing fixed samples, but do not provide in vivo functional readouts. (Godement et al., 1987, Development)
- **Humans:** direct evidence from invasive viral/dye tracing in animals is not equivalent to having obtained individual axonal maps in living humans. Diffusion MRI can noninvasively estimate fiber paths, with systematic false positives and missed detections; postmortem tissue microscopic observations are limited by sampling and preservation conditions. (Maier-Hein et al., 2017, Nat Commun; Reveley et al., 2015, PNAS)

## Quality Control and Typical Artifacts

### 1. Traditional Dyes and Non-Transsynaptic Tracing

| Artifact / bias | Possible misjudgment | Verification and reporting recommendations |
| --- | --- | --- |
| **Inaccurate injection site, leakage into adjacent nuclei** | Projections of neighboring populations mistakenly counted as belonging to the target region | Report center, spread boundaries, and exclusion criteria per individual; show representative raw tissue images |
| **Uptake by fibers of passage or damaged axons** | Cell bodies that are not terminals of the injection site identified as genuine retrograde inputs | Combine tracer mechanism with tissue-damage inspection; use alternative tracers for important pathways |
| **Bidirectional anterograde/retrograde transport** | Distal labeling classes confused with true source/target directions | Check molecular properties; strict unidirectionality cannot be inferred from tracer names such as CTB alone |
| **Fibers passing through the target tissue** | Passing axons misjudged as local projection terminals | Examine terminal morphology and laminar distribution, and converge with functional or synaptic validation |
| **Photobleaching, detection thresholds, and missing tissue sections** | False negatives and amplified population differences | Retain microscopy acquisition parameters, negative background, serial sections, and signal thresholds |
| **Sample-to-atlas registration bias** | Projections assigned incorrectly across brain-region boundaries | Check individual differences, atlas version, registration quality, and parcellation sensitivity |

(Luppi et al., 1990, Brain Res; Veenman et al., 1992, J Neurosci Methods; Saleeba et al., 2019, Front Neurosci)

### 2. Viral and Transneuronal Tools

| Artifact / bias | Possible misjudgment | Verification and reporting recommendations |
| --- | --- | --- |
| **Differences in cell tropism among viral capsids/strains** | True projections in positive and negative regions sampled at different rates | Report capsid, viral strain, and expression payload; test key brain regions and species |
| **Incomplete infection and transgene expression** | Genuine projection sources missed | Check expression patterns in target tissue and cross-validate with tracing of a different mechanism |
| **Unclear starter cells / helper virus leak** | Cells that should not be infected or spread become "starter cells" | Count starter cells clearly and retain corresponding receptor/glycoprotein negative controls |
| **Transsynaptic spread greater or less than expected** | Multi-step spread mistaken for single-step, or negativity mistaken for absence of connection | Check the necessary helper conditions and direction of spread of the transneuronal system |
| **Viral toxicity and tissue reaction** | Different observation windows change surviving cells and labeling distribution | Record tissue integrity, controls, and abnormal samples; avoid interpreting cell loss as circuit absence |
| **Bias in cell-type/projection condition intersection** | Combined labeling misses some true-positive cells or wrongly mixes different populations | Report labeling efficiency at each layer and the intersection separately, not only the final double-positive fraction |

Transfer efficiency can differ markedly among rabies virus strains and glycoprotein constructs, indicating that "the number of labeled cells in a region" should not be used as a direct comparison of input strength across brain regions without calibration. (Kim et al., 2016, Cell Rep; Reardon et al., 2016, Neuron; Boldogkői et al., 2026, Front Neural Circuits)

### 3. Molecular Barcodes, Whole-Brain Imaging, and Connectivity Matrices

- **Barcode collisions / missed detection:** different cells may share or be mistakenly assigned barcodes, and target-region reads are affected by tissue parcellation, RNA transport, amplification, extraction, and sequencing depth; "not read" does not mean the neuron absolutely does not project there. (Kebschull et al., 2016, Neuron; Chen et al., 2019, Cell)
- **Automatic axon reconstruction errors:** crossings, close appositions, breaks, and fluorescent background produce incorrect stitching or missed fine branches; manual corrections and model versions affect consistency. (Economo et al., 2016, eLife; Winnubst et al., 2019, Cell)
- **Distortion in clearing and large-volume imaging:** tissue deformation, staining depth, and optical inhomogeneity affect long-range geometric reconstruction; clearing aids observation but does not by itself create information about projection direction. (Renier et al., 2014, Cell; Ueda et al., 2020, Nat Rev Neurosci)
- **Denominator problem in region-weighted graphs:** labeling density, soma fraction, axon volume, virus-positive counts, and barcode reads have different meanings; cross-atlas comparisons require explicit anatomical parcellation, normalization, and thresholds. (Markov et al., 2014, Cereb Cortex; Oh et al., 2014, Nature)

### 4. Evidence Reproducibility: Three Kinds of "Validation" That Are Not the Same

1. **Follow-up performance evaluation by the same team:** for example, the design paper of a transsynaptic tool and subsequent mechanistic studies show that the same technical route was further tested, but this is not equivalent to fully independent replication. (Zingg et al., 2017, Neuron; Zingg et al., 2020, J Neurosci)
2. **Convergence of different teams and different tracing mechanisms on similar projection questions:** can increase confidence that a certain interregional projection exists, but weights from different atlases should not be treated as interchangeable numbers. (Zingg et al., 2014, Cell; Oh et al., 2014, Nature)
3. **Cross-corroboration with functional or electron-microscopic data:** can advance evidence from projection distribution to the physiological or ultrastructural level of specific connections, but new methods have their own false positives and generalization boundaries. (Petreanu et al., 2007, Nat Neurosci; Witvliet et al., 2021, Nature)

### 5. Minimum Fields Recommended for Reporting

It is recommended to record: species/strain, age, and sex of the subjects; target brain regions and anatomical parcellation criteria; the full identity of the label/viral vector; tracing direction and expected number of transneuronal steps; injection site and actual coverage; acquisition time window; staining and imaging systems; thresholds for scoring cells and terminals as positive; starter cells, and negative and positive controls; sample exclusions, batches, and statistical units; atlas and software versions; control methods and negative results. This table consists of **editorial quality-control recommendations**, not mandatory standards of any society. (Saleeba et al., 2019, Front Neurosci; Ruigrok, 2026, [[TBF-BS/EN/02_Research Objects and Scales/Brain Regions and Nuclei/Cerebellum|Cerebellum]])

## Representative Experiments or Applications

### 1. 1971–1992: Technical Foundations of Classic Anterograde and Retrograde Tracing

Early work by Kristensson and Olsson reported retrograde axonal transport of exogenous protein; in 1984 Gerfen and Sawchenko used PHA-L for detailed anterograde visualization of axonal morphology; in 1986 Schmued and Fallon validated the retrograde staining properties of Fluoro-Gold; in 1990 Luppi et al. demonstrated the combination of CTB retrograde labeling with immunohistochemistry of transmitter phenotype; in 1992 Veenman et al. studied the use of BDA for anterograde double labeling. (Kristensson & Olsson, 1971, Brain Res; Gerfen & Sawchenko, 1984, Brain Res; Schmued & Fallon, 1986, Brain Res; Luppi et al., 1990, Brain Res; Veenman et al., 1992, J Neurosci Methods)

**Nature of evidence:** independent original studies developing several tools. **Limitations:** the properties of different tracers cannot simply be added together into "one optimal tool for all brain regions"; their signals primarily support projections rather than confirmed monosynaptic actions.

### 2. 2014: Mouse Cortical Networks and Whole-Brain Mesoscale Projection Maps

Zingg et al. systematically mapped mouse cortical projection networks; Oh et al. used EGFP-expressing AAV and serial two-photon tomography to produce a whole-brain mesoscale structural atlas. Starting from different teams and workflows, together they demonstrated that projection distributions across large-scale brain regions can be systematically compared. (Zingg et al., 2014, Cell; Oh et al., 2014, Nature)

**Support:** scalable brain-region-level anatomical circuitry. **Limitations:** injection coverage, boundary registration, projection thresholds, and parcellation differences affect network maps; the two projects cannot be called complete replicates of the same dataset.

### 3. Primate Retrograde Counts and Directed Network Weights

Markov et al. used the proportion of retrogradely labeled somata across multiple cortical areas of rhesus macaques to define interareal connection weights (FLNe). This is a clear example of constructing a directed weighted graph from tracing data and represents a different operational strength metric from AAV-EGFP density matrices. (Markov et al., 2014, Cereb Cortex)

**Support:** region-level input distribution under specified sampling and normalization conditions. **Limitations:** FLNe is not equivalent to synapse number, neural efficacy, or behavioral causality.

### 4. 2007–2016: Conditionally Restricted Monosynaptic Rabies Virus and Input–Output Circuits

Wickersham et al. established a strategy using ΔG rabies virus to label first-order presynaptic inputs to starter cells; Miyamichi et al. applied this tool to networks related to mouse olfactory cortex; Schwarz et al. used TRIO/cTRIO, which intersects projection target with cell type, in noradrenergic circuits. Subsequent improvements of strains/glycoproteins by Reardon and Kim et al. showed that input-labeling efficiency is affected by tool design and that raw cell counts cannot naturally serve as unbiased true connection numbers. (Wickersham et al., 2007, Neuron; Miyamichi et al., 2011, Nature; Schwarz et al., 2015, Nature; Reardon et al., 2016, Neuron; Kim et al., 2016, Cell Rep)

**Support:** identification of candidate direct presynaptic sources under specific starter-cell and viral helper designs. **Limitations:** missed labeling, infection tropism, toxicity, and starter-cell number limit simple cross-study count comparisons.

### 5. 2016–2020: Retrograde AAV Tools and Transneuronal Labeling Coexist

Tervo et al. developed rAAV2-retro; subsequent evaluation in non-human primates noted that some known inputs were not labeled and that anterograde terminal-field labeling could still occur. Zingg et al.'s work on a specific AAV1 anterograde transneuronal tool and subsequent mechanistic validation demonstrate that **some AAV protocols have special spread capacity, from which one cannot infer that all conventional AAVs cross synapses**. (Tervo et al., 2016, Neuron; Cushnie et al., 2020, J Neurosci Methods; Zingg et al., 2017, Neuron; Zingg et al., 2020, J Neurosci)

**Support:** within the AAV family, retrograde transduction can be enhanced by engineering, or specific transneuronal labeling schemes can be constructed. **Limitations:** transduction preferences are strongly brain-region- and species-selective, and "label coverage" cannot be treated as the total amount of natural connections.

### 6. 2016–2024: Single-Cell Long-Range Reconstruction and Molecular Barcodes

Economo et al. developed a platform for serial whole-brain imaging and reconstruction of single neurons; Winnubst et al. further reconstructed a large number of single-neuron projections, showing branch diversity among neurons in the same region. Along another route, Kebschull et al. used MAPseq for high-throughput reading of long-range projection barcodes, and Chen et al. used BARseq to associate source-region space with projection information. The whole-cortex BARseq work published online in 2024 expanded its focus to molecular types and brain-region identity, and **should not be misstated as having obtained complete axon and synaptic connectivity maps for every sequenced cell**. (Economo et al., 2016, eLife; Winnubst et al., 2019, Cell; Kebschull et al., 2016, Neuron; Chen et al., 2019, Cell; Chen et al., 2024, Nature)

**Support:** microscopic reconstruction and sequencing-based projection can enrich single-cell information along different dimensions. **Limitations:** whole-axon morphology and regional barcodes are complementary readouts, neither equivalent to functional synaptic strength.

### 7. Re-examination in 2026: The Stronger the Viral Tools, the Higher the Demands on Interpretation

Boldogkői et al. synthesized single-step and multi-step transsynaptic viruses and conditionally targeted tools; Ruigrok focused on cerebellar circuits to discuss how viral tracing results may be overinterpreted. These articles emphasize that the directionality, spread efficiency, experimental conditions, and evidence levels of transviral tools must be clearly defined. (Boldogkői et al., 2026, Front Neural Circuits; Ruigrok, 2026, [[TBF-BS/EN/02_Research Objects and Scales/Brain Regions and Nuclei/Cerebellum|Cerebellum]])

**Nature of evidence:** recent methodological reviews and critical discussion, **not** new large-scale independent replication experiments, still less proof that all viral tracing conclusions are wrong.

## Relationships with Other Methods

| Method | Relationship to neural tracing | When to introduce / main limitation |
| --- | --- | --- |
| **AAV viral vector tracing** | A subfamily of neural tracing focusing on conditional expression-based projection labeling, anterograde axon visualization, and engineered retrograde transduction | Suitable for genetic targeting and long-term reporting, but conventional AAV does not automatically cross synapses |
| **Monosynaptic rabies virus transsynaptic tracing** | Suitable for studying first-order candidate presynaptic inputs to starter neurons | Requires strict confirmation of starter cells, viral strain, and helper systems; labeling efficiency affects conclusions |
| **Traditional non-viral tracers** | Differ from AAV or other viruses in cell-tropism mechanisms and can serve as independent cross-validation of projections | Different chemical tools still have uptake, directionality, tissue-damage, and optical biases |
| **MAPseq / BARseq** | Use molecular barcodes to read widely distributed candidate single-neuron projections, complementing the low throughput of microscope-by-microscope reconstruction | Cannot by themselves recover continuous axon trajectories or direct synaptic pairings |
| **Sparse labeling + serial whole-brain imaging / clearing** | Converts the same tracing readout into three-dimensional cell morphology and brain-region projection resources | Requires handling branch stitching, tissue deformation, section continuity, and registration |
| **Electron microscopy connectomics** | Obtains higher-resolution synaptic structural evidence within limited sample volumes to test contact relationships | Observes fixed tissue structure and does not directly prove effective signal transmission under natural activity states |
| **[[TBF-BS/EN/03_Methods and Models/Causal Interventions/Optogenetics\|Optogenetics]]-assisted patch clamp** | Tests functional synaptic inputs for candidate pathways suggested by tracing, helping resolve some anatomy–function gaps | Slices, illumination conditions, and indirect network activation affect readouts |
| **Diffusion MRI tractography** | Can noninvasively estimate white-matter fiber bundles in the human brain for large-scale comparison with invasive anatomical tracing in animals | Measures a water-diffusion model; false and missed paths have been directly demonstrated |
| **Single-cell / spatial transcriptomics** | Adds cell-type or molecular identity to labeled neurons, establishing "cell type–projection" associations | Knowing gene expression alone cannot determine actual projections or synaptic partners |
| **Lineage tracing** | Shares the vocabulary of "label and trace" with this node but mainly concerns cell descendants and developmental fate | Cell-lineage connections should not be mistaken for information-transmission pathways between neurons |

(Wickersham et al., 2007, Neuron; Kebschull et al., 2016, Neuron; Renier et al., 2014, Cell; Petreanu et al., 2007, Nat Neurosci; Maier-Hein et al., 2017, Nat Commun)

**Summary on method selection:** first deciding whether the question is "where the circuitry goes," "source cells," "single-neuron branching," "candidate first-order synaptic inputs," "functional synaptic efficacy," or "behavioral causal role," and then choosing the tool according to the required evidence level, is generally more reliable than starting with a virus or dye and then interpreting all the highlights in reverse. (Lanciego & Wouterlood, 2011, J Chem Neuroanat; Boldogkői et al., 2026, Front Neural Circuits)

## Related Nodes

- **Higher-/lower-level methods:** AAV viral vector tracing, anterograde tracing, retrograde tracing, transsynaptic tracing, monosynaptic rabies virus tracing, PRV multi-step tracing, TRIO/cTRIO, MAPseq, BARseq, single-neuron morphological reconstruction.
- **Observation and imaging methods:** PHA-L, Fluoro-Gold, cholera toxin B subunit (CTB), BDA, DiI, tissue clearing, light-sheet microscopy, serial two-photon tomography, electron microscopy connectomics.
- **Adjacent scientific concepts:** anatomical connectivity, synaptic connectivity, functional connectivity, neural circuits, axonal transport, cortical projection, transsynaptic spread, cell type, structural connectome.
- **Complementary validation and reasoning:** optogenetics, patch clamp, diffusion MR tractography, reproducibility, measurement validity, false positives and false negatives, [[TBF-BS/EN/04_Evidence and Reasoning/Types of Inference/Correlation and Causation|correlation and causation]].

## References

**In-text citation format:** `(Author et al., Year, Journal abbreviation)`, with `&` for two authors and semicolons separating multiple citations. Each end-of-text row gives the same citation key, title, journal volume/pages, DOI, nature of source, and evidence support and limitations. Priority is given to original experiments, method comparisons, and counterexamples; reviews are explicitly labeled as reviews and do not masquerade as independent replication experiments.

**Special note:** the Nature article by Chen et al. published online in 2024 is assigned to the 2025 volume/issue on the journal website; the main text codes it by the **first online publication year (2024)** and states both dates explicitly in the bibliographic information; the Miyamichi et al. article was online in 2010 and in volume/issue 2011, and the main text uses the volume/issue year (2011).

| In-text citation | Authors, year, and paper title | Journal and volume/pages | DOI / permanent link | Nature of source | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| `(Kristensson & Olsson, 1971, Brain Res)` | Kristensson K, Olsson Y (1971). Retrograde axonal transport of protein. | Brain Res 29(2):363–365 | [DOI](https://doi.org/10.1016/0006-8993\(71\)90044-8) | Classic original experiment | Early evidence that exogenous protein can be transported retrogradely along axons; does not prove that tracers are generally free of uptake bias. |
| `(Gerfen & Sawchenko, 1984, Brain Res)` | Gerfen CR, Sawchenko PE (1984). An anterograde neuroanatomical tracing method that shows the detailed morphology of neurons, their axons and terminals: Immunohistochemical localization of an axonally transported plant lectin, Phaseolus vulgaris-leucoagglutinin (PHA-L). | Brain Res 290(2):219–238 | [DOI](https://doi.org/10.1016/0006-8993\(84\)90940-5) | Original anterograde tracing method | Established PHA-L anterograde labeling of axons and terminal morphology; seeing terminal-like structures is not equivalent to determining pre/postsynaptic pairing. |
| `(Schmued & Fallon, 1986, Brain Res)` | Schmued LC, Fallon JH (1986). Fluoro-Gold: a new fluorescent retrograde axonal tracer with numerous unique properties. | Brain Res 377(1):147–154 | [DOI](https://doi.org/10.1016/0006-8993\(86\)91199-6) | Original evaluation of a retrograde dye | Validated the visibility and transport characteristics of Fluoro-Gold as a retrograde tracer; fiber uptake features under specific conditions cannot be generalized to all dyes. |
| `(Godement et al., 1987, Development)` | Godement P, Vanselow J, Thanos S, Bonhoeffer F (1987). A study in developing visual systems with a new method of staining neurones and their processes in fixed tissue. | Development 101(4):697–713 | [DOI](https://doi.org/10.1242/dev.101.4.697) | Original tracing experiment in fixed tissue | Confirmed that DiI/DiO can label neurites along membranes in already fixed developing tissue; not a measurement of axonal transport in living organisms. |
| `(Luppi et al., 1990, Brain Res)` | Luppi PH, Fort P, Jouvet M (1990). Iontophoretic application of unconjugated cholera toxin B subunit (CTb) combined with immunohistochemistry of neurochemical substances: a method for transmitter identification of retrogradely labeled neurons. | Brain Res 534(1–2):209–224 | [DOI](https://doi.org/10.1016/0006-8993\(90\)90131-T) | Original CTB method experiment | CTB has both sensitive retrograde and some anterograde transport features and can be combined with chemical phenotype measurements; uptake by damaged fibers can cause confusion. |
| `(Veenman et al., 1992, J Neurosci Methods)` | Veenman CL, Reiner A, Honig MG (1992). Biotinylated dextran amine as an anterograde tracer for single- and double-labeling studies. | J Neurosci Methods 41(3):239–254 | [DOI](https://doi.org/10.1016/0165-0270\(92\)90089-V) | BDA anterograde method study | Biotinylated dextran amine can label axons and terminals; tracing direction and interpretation of double labeling must be assessed with the specific molecular weight and conditions. |
| `(Köbbert et al., 2000, Prog Neurobiol)` | Köbbert C, Apps R, Bechmann I, Lanciego JL, Mey J, Thanos S (2000). Current concepts in neuroanatomical tracing. | Prog Neurobiol 62(4):327–351 | [DOI](https://doi.org/10.1016/S0301-0082\(00\)00019-8) | Comprehensive historical methods review | Systematically discusses tracing principles and method selection; review recommendations are not equivalent to validation in every research system. |
| `(Lanciego & Wouterlood, 2011, J Chem Neuroanat)` | Lanciego JL, Wouterlood FG (2011). A half century of experimental neuroanatomical tracing. | J Chem Neuroanat 42(3):157–183 | [DOI](https://doi.org/10.1016/j.jchemneu.2011.07.001) | Classic methodological review | Compares non-viral and viral tracing tools over half a century; useful as a historical and selection framework, not as evidence of efficiency for any individual vector. |
| `(Saleeba et al., 2019, Front Neurosci)` | Saleeba C, Dempsey B, Le S, Goodchild A, McMullan S (2019). A Student’s Guide to Neural Circuit Tracing. | Front Neurosci 13:897 (with a 2020 erratum) | [DOI](https://doi.org/10.3389/fnins.2019.00897) | Cross-platform teaching review | Organizes anterograde/retrograde tracing, viral transsynaptic tracing, and evidence limitations; the original article published an erratum in 2020, and specific details should be checked against the corrected version. |
| `(Wickersham et al., 2007, Neuron)` | Wickersham IR, Lyon DC, Barnard RJO, et al. (2007). Monosynaptic Restriction of Transsynaptic Tracing from Single, Genetically Targeted Neurons. | Neuron 53(5):639–647 | [DOI](https://doi.org/10.1016/j.neuron.2007.01.033) | Original monosynaptic rabies virus technique study | Glycoprotein-deleted rabies virus with helper expression in starter cells can restrict spread to first-order presynaptic inputs; still affected by starter cells and transfer efficiency. |
| `(Callaway & Luo, 2015, J Neurosci)` | Callaway EM, Luo L (2015). Monosynaptic Circuit Tracing with Glycoprotein-Deleted Rabies Viruses. | J Neurosci 35(24):8979–8985 | [DOI](https://doi.org/10.1523/JNEUROSCI.0409-15.2015) | Review of monosynaptic transsynaptic methods | Explains the logic of TVA/EnvA, starter cells, and G complementation designs; does not justify assuming that all real inputs are detected. |
| `(Card & Enquist, 2014, Curr Protoc Neurosci)` | Card JP, Enquist LW (2014). Transneuronal Circuit Analysis with Pseudorabies Viruses. | Curr Protoc Neurosci 68:1.5.1–1.5.39 | [DOI](https://doi.org/10.1002/0471142301.ns0105s68) | Review of PRV polysynaptic methods and protocols | PRV can reveal candidate neural circuits across cascades; propagation order and time should not be mechanically converted into exact synaptic step numbers. |
| `(Reardon et al., 2016, Neuron)` | Reardon TR, Murray AJ, Turi GF, et al. (2016). Rabies Virus CVS-N2c(ΔG) Strain Enhances Retrograde Synaptic Transfer and Neuronal Viability. | Neuron 89(4):711–724 | [DOI](https://doi.org/10.1016/j.neuron.2016.01.004) | Original comparison of performance across viral strains | CVS-N2c(ΔG) differs from SAD-B19(ΔG) in transfer performance and toxicity; shows that viral strain can markedly affect the measured input spectrum. |
| `(Kim et al., 2016, Cell Rep)` | Kim EJ, Jacobs MW, Ito-Cole T, Callaway EM (2016). Improved Monosynaptic Neural Circuit Tracing Using Engineered Rabies Virus Glycoproteins. | Cell Rep 15(4):692–699 | [DOI](https://doi.org/10.1016/j.celrep.2016.03.067) | Method improvement with performance controls | Optimized glycoproteins improved transsynaptic labeling efficiency in some circuits; counted inputs cannot be taken directly as true synapse numbers or strengths of each region. |
| `(Miyamichi et al., 2011, Nature)` | Miyamichi K, Amat F, Moussavi F, et al. (2011). Cortical representations of olfactory input by trans-synaptic tracing. | Nature 472:191–196 (published online 2010-12) | [DOI](https://doi.org/10.1038/nature09714) | Original transsynaptic application | Applied the monosynaptic transsynaptic tool to study the spatial organization of inputs in olfactory circuits; depends on starter cells and method specificity. |
| `(Schwarz et al., 2015, Nature)` | Schwarz LA, Miyamichi K, Gao XJ, et al. (2015). Viral-genetic tracing of the input–output organization of a central noradrenaline circuit. | Nature 524:88–92 | [DOI](https://doi.org/10.1038/nature14600) | Original TRIO/cTRIO experiment | Identified candidate inputs to cells with specific output targets through the intersection of projection and cell-type conditions; still limited by co-infection and recombination efficiency. |
| `(Tervo et al., 2016, Neuron)` | Tervo DGR, Hwang BY, Viswanathan S, et al. (2016). A Designer AAV Variant Permits Efficient Retrograde Access to Projection Neurons. | Neuron 92(2):372–382 | [DOI](https://doi.org/10.1016/j.neuron.2016.09.021) | Development of a retrograde AAV capsid | rAAV2-retro achieved efficient retrograde transduction in several circuits; does not imply complete, unbiased enumeration of all axonal sources. |
| `(Cushnie et al., 2020, J Neurosci Methods)` | Cushnie AK, El-Nahal HG, Bohlen MO, et al. (2020). Using rAAV2-retro in rhesus macaques: Promise and caveats for circuit manipulation. | J Neurosci Methods 345:108859 | [DOI](https://doi.org/10.1016/j.jneumeth.2020.108859) | Cross-species validation and counterexample in primates | Some known inputs were not labeled by rAAV2-retro, and anterograde terminal-field signals appeared; negative vector readouts cannot exclude genuine pathways. |
| `(Zingg et al., 2017, Neuron)` | Zingg B, Chou XL, Zhang ZG, et al. (2017). AAV-Mediated Anterograde Transsynaptic Tagging: Mapping Corticocollicular Input-Defined Neural Pathways for Defense Behaviors. | Neuron 93(1):33–47 | [DOI](https://doi.org/10.1016/j.neuron.2016.11.045) | Specific AAV1 transneuronal experiment | Specific AAV1-related systems can label candidate downstream neurons; does not allow the inference that any AAV can cross synapses. |
| `(Zingg et al., 2020, J Neurosci)` | Zingg B, Peng B, Huang J, Tao HW, Zhang LI (2020). Synaptic Specificity and Application of Anterograde Transsynaptic AAV for Probing Neural Circuitry. | J Neurosci 40(16):3250–3267 | [DOI](https://doi.org/10.1523/JNEUROSCI.2158-19.2020) | Follow-up verification of the same-direction mechanism | Provided experimental assessment of the synaptic dependence of AAV1-related transneuronal labeling; most mechanistic validation remains from the teams involved. |
| `(Oh et al., 2014, Nature)` | Oh SW, Harris JA, Ng L, et al. (2014). A mesoscale connectome of the mouse brain. | Nature 508:207–214 | [DOI](https://doi.org/10.1038/nature13186) | Systematic AAV projection atlas | Serial whole-brain imaging established a mesoscale projection matrix of the mouse brain; not a synapse-by-synapse connectome. |
| `(Zingg et al., 2014, Cell)` | Zingg B, Hintiryan H, Gou L, et al. (2014). Neural Networks of the Mouse Neocortex. | Cell 156(5):1096–1111 | [DOI](https://doi.org/10.1016/j.cell.2014.02.023) | Independent-team mouse network atlas | Reconstructed cortical networks using systematic anatomical tracing, providing convergent evidence across teams and acquisition methods; not directly interchangeable numerically with the Allen atlas. |
| `(Markov et al., 2014, Cereb Cortex)` | Markov NT, Ercsey-Ravasz MM, Ribeiro Gomes AR, et al. (2014). A Weighted and Directed Interareal Connectivity Matrix for Macaque Cerebral Cortex. | Cereb Cortex 24(1):17–36 (online 2012-09) | [DOI](https://doi.org/10.1093/cercor/bhs270) | Non-human primate retrograde projection atlas | Used the fraction of labeled somata (FLNe) as a projection weight under a strict operational definition; cannot be directly treated as synaptic electrophysiological strength. |
| `(Economo et al., 2016, eLife)` | Economo MN, Clack NG, Lavis LD, et al. (2016). A platform for brain-wide imaging and reconstruction of individual neurons. | eLife 5:e10566 | [DOI](https://doi.org/10.7554/eLife.10566) | Whole-brain single-cell projection reconstruction technique | Serial two-photon imaging and three-dimensional reconstruction improved visibility of long-range single-cell morphology; continuous axon tracing differs from full synaptic validation. |
| `(Winnubst et al., 2019, Cell)` | Winnubst J, Bas E, Ferreira TA, et al. (2019). Reconstruction of 1,000 Projection Neurons Reveals New Cell Types and Organization of Long-Range Connectivity in the Mouse Brain. | Cell 179(1):268–281.e13 | [DOI](https://doi.org/10.1016/j.cell.2019.07.042) | Thousand-neuron single-neuron morphology resource | Shows that neurons in similar brain regions also have diverse projections; labeling/reconstruction samples have selection bias. |
| `(Kebschull et al., 2016, Neuron)` | Kebschull JM, Garcia da Silva P, Reid AP, et al. (2016). High-Throughput Mapping of Single-Neuron Projections by Sequencing of Barcoded RNA. | Neuron 91(5):975–987 | [DOI](https://doi.org/10.1016/j.neuron.2016.07.036) | Original MAPseq molecular barcoding method | Barcode transcripts in projection regions provide molecular readouts of candidate single-neuron projections; do not present axon paths or synaptic pairings. |
| `(Chen et al., 2019, Cell)` | Chen X, Sun YC, Zhan H, et al. (2019). High-Throughput Mapping of Long-Range Neuronal Projection Using In Situ Sequencing. | Cell 179(3):772–786.e19 | [DOI](https://doi.org/10.1016/j.cell.2019.09.023) | Original BARseq method and application | Associated projections with spatial locations of source-region cells by reading barcodes in situ; still depends on barcode recovery and target-region sampling. |
| `(Chen et al., 2024, Nature)` | Chen X, Fischer S, Rue MCP, et al. (2024 online; 2025 volume). Whole-cortex in situ sequencing reveals input-dependent area identity. | Nature 647:203–212 (online 2024-04; 2025 volume/issue) | [DOI](https://doi.org/10.1038/s41586-024-07221-6) | Extension of BARseq to a molecular spatial atlas | Examined cortical cell types and regional expression composition and compared with existing connectivity relationships; the focus of this study was not direct observation of synapses one by one. |
| `(Renier et al., 2014, Cell)` | Renier N, Wu Z, Simon DJ, Yang J, Ariel P, Tessier-Lavigne M (2014). iDISCO: A Simple, Rapid Method to Immunolabel Large Tissue Samples for Volume Imaging. | Cell 159(4):896–910 | [DOI](https://doi.org/10.1016/j.cell.2014.10.010) | Original tissue-clearing and volume-imaging method | Improved three-dimensional imaging of molecular labels in large-volume samples; clearing itself is not a tracer that determines projection direction. |
| `(Ueda et al., 2020, Nat Rev Neurosci)` | Ueda HR, Ertürk A, Chung K, et al. (2020). Tissue clearing and its applications in neuroscience. | Nat Rev Neurosci 21:61–79 | [DOI](https://doi.org/10.1038/s41583-019-0250-1) | Cross-method imaging review | Summarizes advantages and disadvantages of clearing-based imaging at tissue scale; not equivalent to causal evidence for a particular neural pathway. |
| `(Witvliet et al., 2021, Nature)` | Witvliet D, Mulcahy B, Mitchell JK, et al. (2021). Connectomes across development reveal principles of brain maturation. | Nature 596:257–261 | [DOI](https://doi.org/10.1038/s41586-021-03778-8) | Original serial-EM connectome study | Synaptic-level ultrastructural reconstruction during C. elegans development provides a scale comparison; differs in mechanism from chemical/viral projection tracing. |
| `(Maier-Hein et al., 2017, Nat Commun)` | Maier-Hein KH, Neher PF, Houde JC, et al. (2017). The challenge of mapping the human connectome based on diffusion tractography. | Nat Commun 8:1349 | [DOI](https://doi.org/10.1038/s41467-017-01285-x) | Cross-team algorithmic challenge | False positives and path ambiguity in diffusion MRI tractography; not equivalent to experimentally labeled cellular axons. |
| `(Reveley et al., 2015, PNAS)` | Reveley C, Seth AK, Pierpaoli C, et al. (2015). Superficial white matter fiber systems impede detection of long-range cortical connections in diffusion MR tractography. | PNAS 112(21):E2820–E2828 | [DOI](https://doi.org/10.1073/pnas.1418198112) | Imaging–histology validation | Showed that superficial white-matter layout can cause missed detections in tractography; a negative dMRI result cannot be taken as absence of axonal projection. |
| `(Petreanu et al., 2007, Nat Neurosci)` | Petreanu L, Huber D, Sobczyk A, Svoboda K (2007). Channelrhodopsin-2-assisted circuit mapping of long-range callosal projections. | Nat Neurosci 10:663–668 | [DOI](https://doi.org/10.1038/nn1891) | Original structure–function cross-validation experiment | Optical stimulation of labeled projecting axons plus patch clamp can test candidate functional synaptic inputs; indirect network activity must be controlled. |
| `(Boldogkői et al., 2026, Front Neural Circuits)` | Boldogkői Z, Torma G, Csabai Z, et al. (2026). Transsynaptic viral tools in neural circuit analysis: from anatomical mapping to functional interrogation. | Front Neural Circuits 20 (online 2026-07-22) | [DOI](https://doi.org/10.3389/fncir.2026.1893057) | Recent review of transsynaptic tools | Compares multi-step and single-step transneuronal viruses and cell-targeting schemes; a review synthesis is not independent replication. |
| `(Ruigrok, 2026, Cerebellum)` | Ruigrok TJH (2026). Viral Tracing Gone Viral: Expanded Possibilities Call for Increased Caution in Describing Cerebellar Network Connections. | [[TBF-BS/EN/02_Research Objects and Scales/Brain Regions and Nuclei/Cerebellum\|Cerebellum]] 25:147 (2026-09-29) | [DOI](https://doi.org/10.1007/s12311-026-02089-w) | Recent critical methodological review | Focuses on cerebellar networks to discuss interpretive pitfalls of viral tracing; cannot serve as a general quantitative calibration for all other brain regions. |

1. **Relatively stable:** traditional retrograde/anterograde labels have genuine transport or membrane-diffusion mechanisms; multiple independent techniques support the systematic measurement of interregional anatomical projections; monosynaptic rabies tools can provide candidate first-order presynaptic inputs under conditional restrictions, but are not perfect or complete connectivity lists.
2. **Conditionally valid:** the retrograde efficiency of a given AAV, the spread pattern of a given PRV, the direction and selectivity of a given transsynaptic tool, barcode recovery rates, and comparisons of connection strength across atlases must all be qualified by virus/dye, species, brain region, expression system, and statistical criteria.
3. **Cannot be concluded directly:** claiming functional input to a specific postsynaptic cell from the mere presence of an axon; inferring synaptic currents directly from the fraction of positive somata; asserting behavioral causality from projection density; excluding an entire circuit on the basis of a single negative virus result; treating dMRI-tracked paths as stained cellular axons.
4. **Independent verification and open issues:** DOIs correspond to original public records, and in-text citations map to the table; the 2020 erratum to the 2019 review by Saleeba et al. should be checked separately when citing its specific details ([Original erratum](https://doi.org/10.3389/fnins.2020.00177)). Without the complete Vault directory and experimental data, it is impossible to verify which node links actually exist or to judge the biological replicability of a particular laboratory.
