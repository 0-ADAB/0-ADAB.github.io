---
publish: true
type: method
title: "Monosynaptic Rabies Virus Tracing"
axis: Methods and Models
category: "Anatomical and Molecular Measurement"
core: false
description: "Uses spread-restricted retrograde transneuronal rabies virus labeling to map candidate direct presynaptic inputs and their distribution for a defined population of starter neurons, while making explicit the limits of labeling efficiency and functional inference."
aliases:
  - "Monosynaptic RV Tracing"
  - "Monosynaptic Retrograde Rabies Virus Tracing"
  - "monosynaptic rabies tracing"
tags:
  - Type/Method
  - Layer/Observation
review_status: needs_review
agent: "GPT-6"
---

# Monosynaptic Rabies Virus Tracing

> **One-sentence introduction:** Monosynaptic rabies virus tracing (monosynaptic rabies tracing) uses rabies virus with restricted spread as a labeling tool to trace backward one step from preselected "starter neurons" to their candidate direct presynaptic neurons, producing a cell-level anatomical map of **who may provide direct input to the target cell population**; it does not directly measure synaptic currents, connection strength, or behavioral causality. (Wickersham et al., 2007b, Neuron; Callaway & Luo, 2015, J Neurosci; Rogers & Beier, 2021, J Neurosci Methods)

## Quick Understanding

Imagine treating a specific group of neurons in a brain region as "recipients" and, starting from these recipients, searching for upstream neurons that have directly "mailed" them. Ordinary axonal projection tracing mainly shows where axons come from and where they go; **monosynaptic retrograde tracing goes a step further, attempting to restrict labeling to the first-order presynaptic inputs of the target population**. It is therefore especially suited to comparing input sources across cell types rather than depicting an indefinitely extended polysynaptic pathway. (Wall et al., 2010, PNAS; Watabe-Uchida et al., 2012, Neuron)

This map has three limitations to keep in mind immediately:

1. **What is labeled is "candidate inputs successfully sampled by the system", not all inputs.** Absence of labeling cannot prove the absence of a connection. (Callaway & Luo, 2015, J Neurosci; Patiño et al., 2023, eLife)
2. **The number of labeled neurons is not the number of synapses, still less synaptic strength.** Cross-experiment comparisons are also affected by starter cell number, viral system, and analysis methods. (Tran-Van-Minh et al., 2023, PLOS One; Rogers & Beier, 2021, J Neurosci Methods)
3. **"Monosynaptic" is an operational restriction supported by experimental design and controls.** The exact microscopic contact conditions under which the virus transfers still require caution; unexpected labeling in specific contexts must be ruled out. (Rogers & Beier, 2021, J Neurosci Methods; Ruigrok, 2026, [[TBF-BS/EN/02_Research Objects and Scales/Brain Regions and Nuclei/Cerebellum|Cerebellum]])

**Reading convention:** starter cells are the target cells experimentally selected that receive the initial infection and can support restricted spread; input cells are the subsequently labeled candidate direct presynaptic cells. For population experiments with multiple starter cells, the labeling of one input cell **cannot by itself indicate which starter cell it is connected to**. (Wickersham et al., 2007b, Neuron; Zhang et al., 2024, eLife)

## Principles and Workflow

### 1. Basic Logic of Spread Restriction

Classic systems are based on recombinant rabies virus with a deleted viral glycoprotein gene (usually denoted RVΔG). Glycoprotein deletion generally prevents it from completing another round of neuron-to-neuron spread on its own; only when functional complementation is obtained in specifically defined starter cells is spread from these cells to upstream neurons allowed. Initial targeting and subsequent spread restriction are **two distinct selectivity gates** and must not be conflated. (Wickersham et al., 2007a, Nat Methods; Wickersham et al., 2007b, Neuron)

Common genetic targeting frameworks use cell-type-associated genetic markers, helper vectors, and specific viral entry recognition mechanisms to give the starter cell population experimental selectivity; microscopy then determines the distribution of starter cells and upstream labeling. The key scientific questions of this framework are **whether the starter scope is trustworthy, whether spread is limited to a single order, and whether output labeling can be independently verified**, not merely whether fluorescence is ultimately visible. (Wall et al., 2010, PNAS; Weible et al., 2010, J Neurosci; Lavin et al., 2019, J Chem Neuroanat)

### 2. Conceptual Workflow of Research Design (Not an Experimental Operating Protocol)

- **Define the analysis goal:** specify whether the object is a genetically defined cell type, a population defined by a particular projection, or a single neuron; state in advance which neighboring populations are excluded. (Marshel et al., 2010, Neuron; Beier et al., 2015, Cell)
- **Define starter cells:** histologically confirm spatial overlap of the target marker with initial infection and spread-supporting signals, and review whether non-target infection occurred. (Wall et al., 2010, PNAS; Lavin et al., 2020, Front Synaptic Neurosci)
- **Identify first-order inputs:** distinguish labeled cells inside and outside the starter region from starter cells, and tally upstream brain regions and cell types; apply stricter confound screening to local inputs. (Callaway & Luo, 2015, J Neurosci; Ährlund-Richter et al., 2019, Nat Neurosci)
- **Run controls and sensitivity analysis:** use appropriate genetic negative, spread-restriction, and histological controls; examine whether results are sensitive to starter group size, brain-region registration, and quantification rules. (Lavin et al., 2020, Front Synaptic Neurosci; Tran-Van-Minh et al., 2023, PLOS One)
- **Validate key edges with independent methods:** for the most important candidate connections, combine anatomy, optogenetics-assisted electrophysiology, synaptic ultrastructure, or other compatible evidence; no single method can replace the full evidence chain. (Beier et al., 2015, Cell; Rogers & Beier, 2021, J Neurosci Methods)

> **Experimental safety boundary:** rabies virus-derived tools involve infectious material and animal research. This node only describes research logic and evidence evaluation and does not provide parameters for virus preparation, concentration, administration, rescue, culture, or surgery. Actual work requires institutional biosafety and animal ethics approval and must be implemented in accordance with approved professional protocols.

### 3. Similarly Named but Different Tracing Modes

| Mode | Observable | Must Not Be Directly Inferred |
| --- | --- | --- |
| RVΔG retrograde labeling without transneuronal spread | Neurons projecting to a given location that were successfully retrogradely infected by the virus | First-order synaptic connection with neurons at that location |
| **Restricted monosynaptic rabies virus tracing** | Candidate first-order presynaptic inputs of an experimentally defined starter population | Complete connectome, synaptic strength, behavioral necessity |
| Wild-type or multi-order neurotropic viral tracing | Neuronal networks changing with spread order | Confirmation of direct connections cell by cell without additional evidence |
| Conventional AAV axonal / retrograde projection tracing | Axonal projections and projecting cells revealed by infection or expression | Viral labeling automatically constitutes transsynaptic evidence |

This difference is already present in the two foundational papers on early RVΔG retrograde labeling and restricted transsynaptic spread; results cannot be merged and interpreted simply because "both used rabies virus". (Wickersham et al., 2007a, Nat Methods; Wickersham et al., 2007b, Neuron; Boldogkői et al., 2026, Front Neural Circuits)

## What Can It Answer, and What Can It Not Answer?

| Research question | Evidence it can provide | Limitations that must be stated |
| --- | --- | --- |
| Which brain regions have candidate direct upstream inputs? | Location and number of labeled input cells in each region | Detection is incomplete; zero labeling cannot assert zero connections |
| Which cell subtypes provide input to the target population? | Genetic labels, histochemical or transcriptomic classification of input cells | Category definitions, sampling biases, and infection-induced expression changes need review |
| Do two types of starter neurons differ in input composition? | Distribution patterns or statistical models under comparable conditions | Starter cell number, targeting specificity, transduction bias, and batch effects can all change ratios |
| Does a given input form a functional excitatory / inhibitory synapse? | **This method cannot answer directly** | Requires independent validation such as electrophysiology |
| How many synapses does a given cell–cell edge have, and how large is its weight? | **Usually cannot be answered directly** | Population starter experiments do not retain each exact cell pairing; label counts are not weights |
| Does an input cause a behavior? | **This method cannot prove by itself** | Requires targeted causal manipulation with behavioral and nonspecific-effect controls |

In a specific experimental system in mouse visual cortex, one study estimated at synaptic resolution that **about 40% of the evaluated excitatory synaptic contacts** had their upstream cells successfully labeled; this is a result for specific material and conditions, **not a universal detection rate for all neurons, all synapse types, and all experiments**. (Patiño et al., 2023, eLife)

Be especially wary of the so-called "convergence index" (a measure normalized as the number of input cells relative to the number of starter cells) being directly labeled "connection strength". The relationship between starter cell number and input cell number may be nonlinear, and indices from different experimental conditions cannot be interchanged without testing. (Tran-Van-Minh et al., 2023, PLOS One)

## Spatial and Temporal Scales and Applicable Subjects

**Spatial scale:** output can reach single-cell soma localization, with input distributions across the whole brain or across brain regions as the analysis scope; however, the location of a labeled soma is not the spatial coordinate of every contacting synapse, and usually cannot reconstruct all subcellular connections. (Marshel et al., 2010, Neuron; Ährlund-Richter et al., 2019, Nat Neurosci)

**Temporal scale:** the common readout is a **structural snapshot** at the end of the tracing window, not millisecond-scale neural activity or real-time information flow. Traditional systems may affect the survival or physiological state of labeled cells, so activity outside the tracing window cannot be regarded as a natural state without qualification. (Ciabatti et al., 2017, Cell; Jin et al., 2024, Nat Neurosci)

**Applicable subjects:** mainly found in research systems allowing genetic targeting, histology, and animal experiments; applications include single-cell cortical / hippocampal tracing, dopamine neurons defined by different projections, and different cortical cell types. Labeling performance cannot be assumed to be the same across brain regions, species, and neuronal classes. (Rancz et al., 2011, Nat Neurosci; Jacobsen et al., 2022, Cell Rep Methods; Watabe-Uchida et al., 2012, Neuron)

**Design constraints:** a cross-region input map is highly sensitive to brain-region boundary decisions, starter cell attribution, and rules for comparing cell populations; before extrapolating across laboratories, batches, viral strains, and brain regions, the comparability of measurement conditions must first be demonstrated. (Lavin et al., 2020, Front Synaptic Neurosci; Tran-Van-Minh et al., 2023, PLOS One)

### Updates to Common Systems Do Not Automatically Eliminate Old Problems

The classic SAD-B19ΔG system established the basic framework; subsequent studies of CVS-N2cΔG and engineered glycoproteins reported improved transneuronal labeling efficiency or cell survival under the conditions tested. But optimization may also change sample composition, and **absolute input counts from the two systems should not be directly concatenated as evidence of a biological difference**. (Reardon et al., 2016, Neuron; Kim et al., 2016, Cell Rep)

Low-toxicity / long-term labeling should also be viewed separately: initial reports of self-inactivating systems, challenges to the stability of the attenuating modification, and subsequent genetic stability verification yield conditional conclusions that are not entirely consistent; a dual-gene deletion system has also shown longer labeling and imaging capability under its study conditions. It cannot be written that "all new rabies virus tracing is avirulent". (Ciabatti et al., 2017, Cell; Jin et al., 2023, PNAS; Ciabatti et al., 2023, eLife; Jin et al., 2024, Nat Neurosci)

## Quality Control and Typical Artifacts

### A. Incorrect Starter Cell Definition

- **Impure cell types or localization offset:** genetic driver expression does not necessarily equal a strictly single cell type; confounding by neighboring cell populations, fibers of passage, and projection-defined cells changes the understanding of "who is the starting point". (Beier et al., 2015, Cell; Ruigrok, 2026, [[TBF-BS/EN/02_Research Objects and Scales/Brain Regions and Nuclei/Cerebellum|Cerebellum]])
- **Confusion of starter cells with local inputs:** within the same brain region there may be both genuine local presynaptic neurons and non-target infected cells; independent evidence distinguishing initial infection from spread products should be used rather than judging from a single fluorescence channel. (Wall et al., 2010, PNAS; Lavin et al., 2019, J Chem Neuroanat)

### B. False Positives and "Beyond First Order" Misjudgments

- **Non-target expression, initial entry, or helper system leakage:** genetic negative controls can still show unexpected labeling; trace amounts of targeting molecule expression and properties of different preparation batches can affect background. (Lavin et al., 2020, Front Synaptic Neurosci)
- **Treating "monosynaptic" as a label requiring no validation:** although the experimental restriction design aims to block second-order and more distant spread, there are still methodological discussions about strict synaptic specificity of viral transfer and the possibility of local non-synaptic spread. (Rogers & Beier, 2021, J Neurosci Methods; Boldogkői et al., 2026, Front Neural Circuits)

### C. False Negatives and Sampling Bias

- **Incomplete transsynaptic detection:** efficiency depends on the tracing system and biological conditions used; sparse inputs or certain connections may not be labeled. (Callaway & Luo, 2015, J Neurosci; Patiño et al., 2023, eLife)
- **Mistaking detection density for strength:** more labeled cells does not mean each synapse is stronger; the same upstream neuron can contact multiple starter cells, and population input counts cannot directly reconstruct the connection matrix. (Tran-Van-Minh et al., 2023, PLOS One; Zhang et al., 2024, eLife)

### D. Cellular Physiological Changes and Condition Sensitivity

- **Toxicity, tissue reaction, and expression drift:** the infection process can affect health state, cell-type determination, and downstream functional measurements; claims of low-toxicity versions must be assessed for the specific version, quality validation, and observation window. (Ciabatti et al., 2017, Cell; Jin et al., 2023, PNAS; Jin et al., 2024, Nat Neurosci)
- **Differences introduced by behavioral treatment or anesthesia:** a study formally published in 2026 found that drug exposure and even specific anesthetic conditions may be associated with changes in tracing-derived input distributions; this reminds researchers to check experimental state as a source of confounding and not interpret all labeling changes directly as the formation or elimination of real synapses. (Bartas et al., 2026, eLife)

### E. Image and Statistical Analysis Biases

- Check brain-region atlas registration, section / imaging coverage, manual boundary decisions, duplicate counting, and blinding; report starter cell scale, distribution, and analysis inclusion criteria for each sample. (Ährlund-Richter et al., 2019, Nat Neurosci; Ruigrok, 2026, [[TBF-BS/EN/02_Research Objects and Scales/Brain Regions and Nuclei/Cerebellum|Cerebellum]])
- Report not only input percentages but also raw input cell counts and starter cell counts, between-animal differences, data exclusion rules, and assess whether conclusions hold under other normalization schemes. (Tran-Van-Minh et al., 2023, PLOS One)
- Although new barcode and transcriptomic joint measurements enhance subtype resolution, issues of viral infection, nuclei extraction, sequence assignment, regional errors, and lack of exact single-cell pairing must still be handled. (Zhang et al., 2024, eLife; Patiño et al., 2024, Neuron)

### Minimum Results Reporting Checklist

- Starter cell **definition and localization evidence** (including whether the labeled cell population is mixed).
- **Methodological identity and version** of the virus / helper system, and comparability across the groups tested; "all called RV tracing" is not a substitute.
- Negative controls, evidence of spread restriction, checks of local non-target labeling.
- Input cells' **raw numbers, normalization rules, brain-region registration, and inter-individual variation**.
- Plans for independent verification of the most critical connections, and wording limits for unverified parts.
- Biosafety and animal ethics approval status, and observations of infection-related health state (no operating parameters listed here).

## Representative Experiments or Applications

| Research direction | Representative finding | Nature of evidence and key boundary |
| --- | --- | --- |
| Foundational and single-cell tracing | Used restricted transneuronal tools to identify candidate direct inputs of defined starter cells, extending to single neocortical neurons | Original methodological validation; not complete synaptic-omics sequencing (Wickersham et al., 2007b, Neuron; Marshel et al., 2010, Neuron) |
| Genetically defined cell populations | Combined genetic selectivity for cell types with first-order input maps | Results depend on the true specificity of the starter population (Wall et al., 2010, PNAS; Weible et al., 2010, J Neurosci) |
| Single-cell functional and anatomical linkage | Combined single-cell electrophysiological characterization with labeling of candidate presynaptic inputs | Functional recordings apply to the recorded cell and do not automatically assign defined functional weights to all input cells (Rancz et al., 2011, Nat Neurosci) |
| Sensory and cortical microcircuits | Observed input organization patterns in the olfactory system and different cortical target cell populations | Brain-region maps and cell-type composition must be redefined for each experiment (Miyamichi et al., 2011, Nature; Ährlund-Richter et al., 2019, Nat Neurosci) |
| Midbrain dopamine circuits | Compared input sources of different midbrain dopamine cell groups or projection subsets, in combination with electrophysiology and behavior | Tracing itself is evidence of anatomical linkage; causal conclusions come from separately performed interventions (Watabe-Uchida et al., 2012, Neuron; Beier et al., 2015, Cell) |
| Finer starter scope | Combined single-cell, developmental birthdate, and brain-region specificity to reduce ambiguity from population averaging | Finer starter selection does not automatically improve detection rates for all inputs (Jacobsen et al., 2022, Cell Rep Methods) |
| Measurement of input labeling efficiency | Examined starter cell number, input cell number, and labeling fraction at synaptic resolution | Quantitative inference depends strongly on the system, sampling model, and experimental conditions (Tran-Van-Minh et al., 2023, PLOS One; Patiño et al., 2023, eLife) |
| New systems for long-term tracking | Studied cell survival and functional impact of dual-gene deletion rabies virus tools in long-term imaging | Low-toxicity conclusions hold for the specific new system and cannot be generalized to traditional or all new tools (Jin et al., 2024, Nat Neurosci) |
| Integration of single-cell transcriptomics and spatial sequencing | Used barcodes with in situ sequencing, or the START approach, to further describe the molecular identity of input cells | Molecular subtyping is not equivalent to directly measuring synaptic function or precisely recovering connection edges between every cell (Zhang et al., 2024, eLife; Patiño et al., 2024, Neuron) |
| State-dependent differences in input maps | Analyzed associations of drug and anesthetic states with changes in labeled input composition | Changes in detection due to genuine structural reorganization, plasticity, viral transfer, or physiological state changes must be carefully distinguished (Bartas et al., 2026, eLife) |

**How to understand cross-study reproducibility:** researchers have repeatedly used monosynaptic RV systems in different neural systems of mice to produce interpretable input maps, indicating that this **methodological framework is reusable**; but because starter cell definitions, viral strains, tissue states, and quantification methods are not fully consistent, **wide adoption of the framework ≠ any specific connection proportion has been independently and precisely replicated**. (Callaway & Luo, 2015, J Neurosci; Rogers & Beier, 2021, J Neurosci Methods)

## Relationships with Other Methods

| Method | Complementarity with monosynaptic rabies virus tracing | What cannot replace the other |
| --- | --- | --- |
| **AAV anterograde axonal tracing** | Shows the morphology and terminal distribution of candidate upstream brain regions projecting to the target area | Axonal proximity does not automatically prove synapses formed with specific starter cells |
| **AAV retrograde tracing, conventional RVΔG retrograde labeling** | Confirms which neurons project to the target area and helps define projection-defined cell populations | Projecting to an area does not equal being a direct presynaptic input to the selected cell population |
| **Electron microscopy / connectome reconstruction** | Examines genuine synaptic morphology and cell pairing within an analyzable volume | Spatial coverage, sample processing, and functional weights each have limitations |
| **Electrophysiology and optogenetics-assisted input measurement** | Tests whether short-latency synaptic responses can be observed when specific candidate inputs are stimulated | A response supports functional connectivity; but a single stimulation / recording cannot map the complete whole-brain input map |
| **Single-cell / spatial transcriptomics** | Supplies molecular identity and cell state information for virally labeled neurons | Molecular similarity or spatial colocalization does not equal direct synaptic connection |
| **Calcium imaging / causal behavioral manipulation** | Studies activity correlates and necessity / sufficiency conditions on the basis of candidate circuits | Structural tracing results cannot substitute for targeted causal experiments |

The above complementary relationships are an evidence hierarchy for research design, not a prescribed fixed experimental sequence. (Luo et al., 2018, Neuron; Rogers & Beier, 2021, J Neurosci Methods; Boldogkői et al., 2026, Front Neural Circuits)

## Related Nodes

- **Candidates checkable against existing templates:** AAV viral vector tracing (distinguishing regional projection labeling from transsynaptic input evidence).
- **Concepts suggested for future linking:** synaptic connections, presynaptic neurons, starter cells, cell-type specificity, retrograde tracing, viral tracing, Cre/Flp genetic targeting, neural circuit connectome, excitatory synapses, inhibitory synapses, optogenetics, electrophysiological recording.
- **Methodological / evidence nodes suggested for future linking:** biosafety, negative controls, false positives and false negatives, connection strength, sampling bias, brain-region registration, reproducibility, structural versus functional connectivity, causal inference.

## References

The "main support and limitations" in the table below refer to **the purpose for which this node cites the work** and are not a summary of all findings in each paper. In-text citations correspond one-to-one with "In-text citation" in the table; journal years follow the formally published / verifiable version where possible, and in the few cases where early online publication differs from the print volume, the volume year is used. The 2026 literature consists of published sources; preprints are not treated as independent replications of the same standing.

| In-text citation | Authors, year, and paper title | Journal, volume/pages or article number | DOI / permanent link | Nature of evidence | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Wickersham et al., 2007a, Nat Methods) | Wickersham IR, Finke S, Conzelmann KK & Callaway EM (2007). _Retrograde neuronal tracing with a deletion-mutant rabies virus._ | Nat Methods 4:47–49 | [DOI](https://doi.org/10.1038/nmeth999) | Original method study | Demonstrated that glycoprotein-deleted RV can serve as a retrograde neuronal label; **not equivalent to having performed monosynaptic spread**. |
| (Wickersham et al., 2007b, Neuron) | Wickersham IR et al. (2007). _Monosynaptic restriction of transsynaptic tracing from single, genetically targeted neurons._ | Neuron 53:639–647 | [DOI](https://doi.org/10.1016/j.neuron.2007.01.033) | Foundational original study | Established the concept and experimental evidence of single-step retrograde transneuronal labeling; not a complete, unbiased measurement of all inputs. |
| (Marshel et al., 2010, Neuron) | Marshel JH et al. (2010). _Targeting single neuronal networks for gene expression and cell labeling in vivo._ | Neuron 67:562–574 | [DOI](https://doi.org/10.1016/j.neuron.2010.08.001) | Original method study | Extended input labeling to single-cell starters; a specific cell sample should not be treated as a universally applicable connectivity map. |
| (Wall et al., 2010, PNAS) | Wall NR et al. (2010). _Monosynaptic circuit tracing in vivo through Cre-dependent targeting and complementation of modified rabies virus._ | PNAS 107:21848–21853 | [DOI](https://doi.org/10.1073/pnas.1011756107) | Original method study | Genetically restricted starter populations and input labeling; depends on genetic driver and helper expression specificity. |
| (Weible et al., 2010, J Neurosci) | Weible AP et al. (2010). _Transgenic targeting of recombinant rabies virus reveals monosynaptic connectivity of specific neurons._ | J Neurosci 30:16509–16513 | [DOI](https://doi.org/10.1523/JNEUROSCI.2442-10.2010) | Independent application / method validation | Transgenic strategy for cell-type selection and first-order input identification; does not guarantee detection of all weak inputs. |
| (Miyamichi et al., 2011, Nature) | Miyamichi K et al. (2011). _Cortical representations of olfactory input by trans-synaptic tracing._ | Nature 472:191–196 | [DOI](https://doi.org/10.1038/nature09714) | Original application study | Revealed olfactory-related input / connectivity organization; cannot be directly extrapolated to other sensory systems. |
| (Rancz et al., 2011, Nat Neurosci) | Rancz EA et al. (2011). _Transfection via whole-cell recording in vivo: bridging single-cell physiology, genetics and connectomics._ | Nat Neurosci 14:527–532 | [DOI](https://doi.org/10.1038/nn.2765) | Method integration study | Combined single-cell electrophysiology with candidate upstream labeling; cannot assign functional weights to all inputs on this basis. |
| (Watabe-Uchida et al., 2012, Neuron) | Watabe-Uchida M et al. (2012). _Whole-brain mapping of direct inputs to midbrain dopamine neurons._ | Neuron 74:858–873 | [DOI](https://doi.org/10.1016/j.neuron.2012.03.017) | Original application study | Compared direct input sources of midbrain dopamine populations; regional input cannot be directly equated with signal causality. |
| (Beier et al., 2015, Cell) | Beier KT et al. (2015). _Circuit architecture of VTA dopamine neurons revealed by systematic input-output mapping._ | Cell 162:622–634 | [DOI](https://doi.org/10.1016/j.cell.2015.07.015) | Original cross-method study | Combined input–output tracing with functional validation; behavioral causality comes from separate intervention components. |
| (Callaway & Luo, 2015, J Neurosci) | Callaway EM & Luo L (2015). _Monosynaptic circuit tracing with glycoprotein-deleted rabies viruses._ | J Neurosci 35:8979–8985 | [DOI](https://doi.org/10.1523/JNEUROSCI.0409-15.2015) | Field methods review | Summarizes principles, uses, missed detections, and toxicity; an evidence synthesis rather than a new independent experiment. |
| (Reardon et al., 2016, Neuron) | Reardon TR et al. (2016). _Rabies virus CVS-N2c(ΔG) strain enhances retrograde synaptic transfer and neuronal viability._ | Neuron 89:711–724 | [DOI](https://doi.org/10.1016/j.neuron.2016.01.004) | Original comparative study | Compared transfer and survival with SAD-B19ΔG; advantages depend on study conditions and do not imply universal avirulence. |
| (Kim et al., 2016, Cell Rep) | Kim EJ et al. (2016). _Improved monosynaptic neural circuit tracing using engineered rabies virus glycoproteins._ | Cell Rep 15:692–699 | [DOI](https://doi.org/10.1016/j.celrep.2016.03.067) | Original engineering comparison study | Engineered glycoproteins improve labeling efficiency in the systems tested; improved detection may change cross-system quantitative comparability. |
| (Ciabatti et al., 2017, Cell) | Ciabatti E et al. (2017). _Life-long genetic and functional access to neural circuits using self-inactivating rabies virus._ | Cell 170:382–392.e14 | [DOI](https://doi.org/10.1016/j.cell.2017.06.014) | Original report of a new tool | Proposed the possibility of self-inactivating, long-term studies; its stability and replicability were subsequently re-examined. |
| (Luo et al., 2018, Neuron) | Luo L, Callaway EM & Svoboda K (2018). _Genetic dissection of neural circuits: a decade of progress._ | Neuron 98:256–281 | [DOI](https://doi.org/10.1016/j.neuron.2018.03.040) | Comprehensive review | Places genetic circuit dissection within a multi-method evidence chain; not direct proof of any specific connection. |
| (Ährlund-Richter et al., 2019, Nat Neurosci) | Ährlund-Richter S et al. (2019). _A whole-brain atlas of monosynaptic input targeting four different cell types in the medial prefrontal cortex of the mouse._ | Nat Neurosci 22:657–668 | [DOI](https://doi.org/10.1038/s41593-019-0354-y) | Open atlas / original study | Whole-brain input resource for different mPFC cell populations; the atlas depends on cell classification and registration methods. |
| (Lavin et al., 2019, J Chem Neuroanat) | Lavin TK, Jin L & Wickersham IR (2019). _Monosynaptic tracing: a step-by-step protocol._ | J Chem Neuroanat 102:101661 | [DOI](https://doi.org/10.1016/j.jchemneu.2019.101661) | Methods guide | Explains the classic system and control requirements; **a guide is not an independent finding**, and this node does not reproduce biological operating details. |
| (Lavin et al., 2020, Front Synaptic Neurosci) | Lavin TK et al. (2020). _Monosynaptic tracing success depends critically on helper virus concentrations._ | Front Synaptic Neurosci 12:6 | [DOI](https://doi.org/10.3389/fnsyn.2020.00006) | Original quality-control study | Differences in helper systems affect success and background labeling; does not provide universally reproducible numerical thresholds. |
| (Rogers & Beier, 2021, J Neurosci Methods) | Rogers A & Beier KT (2021). _Can transsynaptic viral strategies be used to reveal functional aspects of neural circuitry?_ | J Neurosci Methods 348:109005 | [DOI](https://doi.org/10.1016/j.jneumeth.2020.109005) | Critical review | Summarizes limits of synaptic specificity, efficiency, and functional inference; each conclusion depends on the evidence system evaluated. |
| (Jacobsen et al., 2022, Cell Rep Methods) | Jacobsen RI et al. (2022). _All-viral tracing of monosynaptic inputs to single birthdate-defined neurons in the intact brain._ | Cell Rep Methods 2:100221 | [DOI](https://doi.org/10.1016/j.crmeth.2022.100221) | Original technical extension study | Extends input labeling to deep / developmentally defined single cells; technical feasibility does not mean all starter cells are successfully labeled. |
| (Tran-Van-Minh et al., 2023, PLOS One) | Tran-Van-Minh A, Ye Z & Rancz E (2023). _Quantitative analysis of rabies virus-based synaptic connectivity tracing._ | PLOS One 18:e0278053 | [DOI](https://doi.org/10.1371/journal.pone.0278053) | Original quantitative / modeling study | Shows that starter cell number affects input fraction and convergence index; should not be interpreted directly as connection strength. |
| (Jin et al., 2023, PNAS) | Jin L et al. (2023). _“Self-inactivating” rabies viruses are susceptible to loss of their intended attenuating modification._ | PNAS 120:e2023481120 | [DOI](https://doi.org/10.1073/pnas.2023481120) | Original study of challenge and re-checking | Found problems with the attenuating modification in the materials examined; does not imply that all self-inactivating designs fail. |
| (Ciabatti et al., 2023, eLife) | Ciabatti E et al. (2023). _Genomic stability of self-inactivating rabies._ | eLife 12:e83459 | [DOI](https://doi.org/10.7554/eLife.83459) | Original response / verification study | Analyzes conditions of mutation accumulation and reports stability in a specific system; should be read alongside opposing evidence. |
| (Patiño et al., 2023, eLife) | Patiño M et al. (2023). _Postsynaptic cell type and synaptic distance do not determine efficiency of monosynaptic rabies virus spread measured at synaptic resolution._ | eLife 12:e89297 | [DOI](https://doi.org/10.7554/eLife.89297) | Quantitative study at synaptic resolution | Measured detection fractions for a subset of excitatory contacts under the conditions tested in mouse visual cortex; does not constitute a universal detection rate. |
| (Jin et al., 2024, Nat Neurosci) | Jin L et al. (2024). _Long-term labeling and imaging of synaptically connected neuronal networks in vivo using double-deletion-mutant rabies viruses._ | Nat Neurosci 27:373–383 | [DOI](https://doi.org/10.1038/s41593-023-01545-8) | Long-term labeling method study | The dual-gene deletion system reports lower toxicity and long-term imaging; the specific tools, conditions, and time windows cannot be extrapolated. |
| (Zhang et al., 2024, eLife) | Zhang A et al. (2024). _Rabies virus-based barcoded neuroanatomy resolved by single-cell RNA and in situ sequencing._ | eLife 12:RP87866 | [DOI](https://doi.org/10.7554/eLife.87866.3) | Original omics integration study | Enhances input subtyping and localization with barcodes and sequencing; does not automatically recover each identified synaptic edge. |
| (Patiño et al., 2024, Neuron) | Patiño M et al. (2024). _Transcriptomic cell-type specificity of local cortical circuits._ | Neuron 112:3851–3866.e4 | [DOI](https://doi.org/10.1016/j.neuron.2024.09.003) | Original omics integration study | START combines monosynaptic labeling with single-nucleus transcriptomics to identify input cell subtypes; infection and subtyping quality must be checked. |
| (Bartas et al., 2026, eLife) | Bartas K et al. (2026). _Drug-induced changes in connectivity to midbrain dopamine cells revealed by rabies monosynaptic tracing._ | eLife 13:RP93664 | [DOI](https://doi.org/10.7554/eLife.93664) | Re-analysis / partial new experiments | Drug- or anesthesia-related differences in labeling distribution suggest state confounding; insufficient to prove synapse formation / elimination from counts alone. |
| (Boldogkői et al., 2026, Front Neural Circuits) | Boldogkői Z et al. (2026). _Transsynaptic viral tools in neural circuit analysis: from anatomical mapping to functional interrogation._ | Front Neural Circuits 20:1893057 | [DOI](https://doi.org/10.3389/fncir.2026.1893057) | Comprehensive methods review | Compares monosynaptic and polysynaptic tools, different viral tools, and validation approaches; not an independent replication experiment. |
| (Ruigrok, 2026, [[TBF-BS/EN/02_Research Objects and Scales/Brain Regions and Nuclei/Cerebellum\|Cerebellum]]) | Ruigrok TJH (2026). _Viral tracing gone viral: expanded possibilities call for increased caution in describing cerebellar network connections._ | [[TBF-BS/EN/02_Research Objects and Scales/Brain Regions and Nuclei/Cerebellum\|Cerebellum]] 25:147 | [DOI](https://doi.org/10.1007/s12311-026-02089-w) | Critical methodological review | Emphasizes caution regarding unexpected labeling and interpretation of neural networks; focused on the cerebellum, and specific examples cannot be mechanically generalized. |

- **Relatively stable:** with appropriate starter restrictions and controls, monosynaptic RV tracing can provide maps of candidate first-order presynaptic inputs at the brain-region / cell-type level; input labeling is not complete. (Wickersham et al., 2007b, Neuron; Callaway & Luo, 2015, J Neurosci; Patiño et al., 2023, eLife)
- **Clearly method-dependent:** starter cell number, helper system, viral strain, and transsynaptic efficiency change the number and proportion of labeled cells; methodological "improvements" cannot be treated as genuine increases in biological connectivity without calibration. (Reardon et al., 2016, Neuron; Lavin et al., 2020, Front Synaptic Neurosci; Tran-Van-Minh et al., 2023, PLOS One)
- **Contested:** the strict ultrastructural transfer mechanism, true miss rates for different classes of inputs, and the stability and reproducibility of self-inactivating / long-term low-toxicity systems under different conditions. (Rogers & Beier, 2021, J Neurosci Methods; Jin et al., 2023, PNAS; Ciabatti et al., 2023, eLife)
- **Cannot be concluded directly:** that a labeled neuron necessarily has a certain synaptic strength, that a treatment has caused definite synapse formation, or that a circuit is a necessary cause of a behavior. These require additional structural, functional, and causal experiments. (Beier et al., 2015, Cell; Bartas et al., 2026, eLife)
