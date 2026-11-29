---
publish: true
aliases:
  - border cell
  - border cells
  - boundary-coding neurons
title: Boundary Cells
description: A class of spatially coding neurons whose firing is primarily associated with the relative position of environmental edges; the classic representative example is border cells in the medial entorhinal cortex, which are not fully synonymous with boundary vector cells.
created: 2026-11-29T02:02:38.727Z
tags:
  - Type/concept
  - Layer/world
---

# Boundary Cells

> **One-sentence definition:** Boundary cells (border cell) are functional neurons that fire selectively according to the spatial relationship between the animal and the geometric edges of the environment (such as walls); the classic examples are found in the rodent medial entorhinal cortex, providing the brain with cues about "where I am relative to the environment's boundaries" (Solstad et al., 2008, Science; Savelli et al., 2008, Hippocampus).

## Quick Understanding

Imagine a rat moving freely in a square room. Some neurons do not fire only in a fixed corner, but become markedly active when the animal approaches **a stretch of wall in a particular environmental direction**; if the enclosure changes size or shape, the corresponding firing region may also follow the new geometric edge. This is the classic **border cell (boundary cell in the narrow sense)** firing signature (Solstad et al., 2008, Science).

But "neurons encoding boundaries" does not take only one form:

- Some cells fire when **immediately adjacent to a wall** (typical border cells).
- Some cells prefer a boundary "at a certain allocentric direction and a certain distance from the animal," and thus may fire at locations far from the wall; this description corresponds to **boundary vector cells (BVCs)** (Hartley et al., 2000, Hippocampus; Lever et al., 2009, J Neurosci).
- Still other cells encode "how far the wall is **to my left / in front of me**," i.e., egocentric boundary signals (Alexander et al., 2020, Sci Adv; van Wijngaarden et al., 2020, eLife).
- There are also cells that respond generally to enclosure edges, or that retain short-term to hours-long traces of spatial responses after an object/obstacle is removed (Stewart et al., 2014, Philos Trans R Soc B; Matulewicz et al., 2019, Sci Rep; Poulter et al., 2021, Nat Neurosci).

Therefore, the significance of boundary cells is not simply "signal when you touch a wall," but rather how environmental geometric information enters the nervous system's spatial representation, and how it may contribute to localization, memory, and navigation. **Encoding a boundary ≠ having proven that the cell is necessary for navigation.**

## Conceptual Definition and Boundaries

### 1. Core Definition and Term Hierarchy

**This node focuses primarily on the classic border cell**, while introducing adjacent categories of boundary-coding neurons so that the entire research field is not reduced to a single firing pattern.

| Concept | Main operational characteristic | Relationship to this node |
| --- | --- | --- |
| **Border cell (narrow sense)** | Firing field hugs and extends along a geometric boundary of the environment; classic studies usually describe a preference for a particular allocentric direction | Core concept of this node; main evidence comes from the medial entorhinal cortex (MEC) and the adjacent parasubiculum (Solstad et al., 2008, Science) |
| **Boundary vector cell (BVC)** | Prefers the **allocentric direction and distance** of a boundary relative to the animal; firing fields need not hug the wall, and inserting a new obstacle may generate new firing fields | Closely related, but cannot be equated directly with border cells; originally a model, later supported by single-unit recordings in the subiculum (Hartley et al., 2000, Hippocampus; Lever et al., 2009, J Neurosci) |
| **Egocentric boundary cell (EBC)** | Sensitive to boundary direction and distance referenced to the animal's body/head frame | Different from classic allocentric coding; the retrosplenial cortex (RSC) is an important study site, and related signals have also been found in MEC (Alexander et al., 2020, Sci Adv; van Wijngaarden et al., 2020, eLife; Long et al., 2025, Nat Commun) |
| **Perimeter / boundary-off cell** | Generally increases or decreases firing across multiple stretches of the environmental perimeter, not necessarily sensitive to only a single allocentric direction | Not all such cells satisfy the classic border cell or BVC criteria (Stewart et al., 2014, Philos Trans R Soc B; Matulewicz et al., 2019, Sci Rep) |
| **Vector trace cell (VTC)** | Maintains a vector-type firing trace related to a former location after an obstacle or object is removed | Suggests boundary/goal vector representations may contain a memory component, but is not a general property of all BVCs (Poulter et al., 2021, Nat Neurosci) |
| **Place cells, grid cells, head-direction cells** | Characterized by place fields, periodic grid fields, and head-direction selectivity, respectively | Interact with boundary information in the spatial localization network; must not be conflated solely on the basis of "firing near a wall" (O’Keefe & Burgess, 1996, Nature; Hardcastle et al., 2015, Neuron; Krupic et al., 2015, Nature) |
| **Object-vector cell** | Encodes the spatial vector between the animal and discrete objects, not only the enclosure | An important discriminandum: movable objects, enclosed boundaries, and drop-offs are not naturally equivalent (Høydal et al., 2019, Nature) |

**Note:** The literature uses _border cells_, _boundary cells_, and _boundary vector cells_ for conceptual sets of different breadth. In particular, in a 2024 direct comparison, the cell populations classified by "border score" and by BVC model fitting **partially overlapped and were not identical** (Muessig et al., 2024, Nat Commun). Therefore the alias list does **not** include "boundary vector cell / BVC" as a strict synonym of this node.

### 2. What "Boundary" Means

- **Walls or fences** are the most commonly used operational objects; studies typically stretch, reshape, insert/remove partitions, or move boundaries to distinguish genuine geometric coding from incidental spatial correlation (O’Keefe & Burgess, 1996, Nature; Solstad et al., 2008, Science; Savelli et al., 2008, Hippocampus; Lever et al., 2009, J Neurosci).
- **Platform edges or drop-offs** can also form effective boundary signals in some subicular BVCs and thalamic perimeter cells, but it cannot be inferred that all boundary cells in all brain regions respond indifferently to walls and drop-offs (Lever et al., 2009, J Neurosci; Stewart et al., 2014, Philos Trans R Soc B; Matulewicz et al., 2019, Sci Rep).
- **Internal obstacles and discrete objects** must be distinguished. A new partition can trigger repeated BVC firing fields, whereas object-vector coding and corner/vertex coding in posterior cortices have different criteria (Stewart et al., 2014, Philos Trans R Soc B; Høydal et al., 2019, Nature; Park et al., 2024, Nat Commun).
- **Geometric direction** is a direction fixed relative to distal laboratory cues (allocentric), not the front/back/left/right the animal happens to be facing (egocentric) (Lever et al., 2009, J Neurosci; Alexander et al., 2020, Sci Adv).

### 3. What Type of "Cell Population" Is It?

"Boundary cells" are a population **classified by firing function in a task**, not a single cell type already defined by a unified morphology, neurotransmitter, transcriptomic marker, layer, or developmental lineage. Similar representations are found in MEC, parasubiculum, subiculum, retrosplenial cortex, some thalamic nuclei, and the claustrum; these populations **need not share the same microcircuit mechanism** (Solstad et al., 2008, Science; Lever et al., 2009, J Neurosci; Jankowski & O’Mara, 2015, Front Behav Neurosci; Jankowski et al., 2015, Front Behav Neurosci; Matulewicz et al., 2019, Sci Rep; van Wijngaarden et al., 2020, eLife).

## Structure and Mechanisms (Where Applicable)

### 1. From "Distance to Wall" to Neural Firing Fields

Early hippocampal place-cell studies found that changing the length and width of a rectangular environment altered the distribution of place fields relative to the walls, giving rise to the explanation that "boundaries can provide spatial coordinates" (O’Keefe & Burgess, 1996, Nature). Subsequent BVC models proposed that if an input neuron prefers a **fixed allocentric direction** \\(\theta\_0\\) and a **boundary distance** \\(d\_0\\), then whenever a boundary occurs at the corresponding direction and distance, that input is more likely to be active; combinations of different inputs can generate the spatial firing patterns of place cells (Hartley et al., 2000, Hippocampus; Burgess et al., 2000, Biol Cybern; Barry & Burgess, 2007, Hippocampus).

**Illustrative example (not a law for all experiments):** a cell that prefers "a wall to my east at a certain distance from me" may show band-like firing as the animal translates along the wall; changing the room to a circle, extending the wall, or inserting a new partition may produce curved, shifted, or repeated firing fields (Hartley et al., 2000, Hippocampus; Lever et al., 2009, J Neurosci). This construction is a **testable computational explanation**, and model fitting alone cannot prove a specific monosynaptic causal chain between BVCs and hippocampal place cells.

### 2. Classic Observations in Experiments and Their Variants

- **Classic MEC border cells:** fire along edges near square, rectangular, and other enclosures, with some regular preservation across changes in enclosure size and shape; the original report also observed related populations in multiple MEC layers and the adjacent parasubiculum (Solstad et al., 2008, Science).
- **Subicular BVCs:** maintain responses explainable by vector preferences to walls, differently shaped enclosures, and some drop-off-type boundaries; adding a partition may generate another spatial firing region (Lever et al., 2009, J Neurosci; Stewart et al., 2014, Philos Trans R Soc B).
- **Plasticity and environmental geometry:** boundary or shape changes affect place fields and grid patterns; however, "boundaries changed grid firing" and "a particular class of border cells directly caused the grid change" are claims at different levels (Lever et al., 2002, Nature; Barry & Burgess, 2007, Hippocampus; Hardcastle et al., 2015, Neuron; Krupic et al., 2015, Nature; Stensola et al., 2015, Nature).
- **Recent classificatory revision:** a 2024 study of subicular BVCs found that square versus circular environments could change the estimated direction preference; inserting partitions also revealed excitatory/inhibitory components in some firing fields. This suggests "fixed direction tuning" should not be read as completely unaffected by geometric context (Muessig et al., 2024, Nat Commun).

### 3. Sensory Sources and Localization Coordinates

Boundary information may integrate visual, whisker/somatosensory, movement and vestibular information, head-direction signals, and previously learned environmental structure. Optic flow can support estimation of wall distance and direction in **computational models**, but "a model can generate BVC-like firing from optic flow" does not mean real neurons have been proven to rely only on that channel (Raudies & Hasselmo, 2012, PLoS Comput Biol).

Conversely, one mouse MEC recording study found that after removal of visual landmarks, some border-cell firing became less confined to edges; yet some rat thalamic perimeter cells maintained perimeter-related activity in darkness and with transparent enclosures. **Different brain regions, individual experience, and experimental conditions must be discussed separately.** (Pérez-Escobar et al., 2016, eLife; Matulewicz et al., 2019, Sci Rep)

### 4. Relationship to Coordinate Transformations and Navigation Circuits

Classic MEC border cells are usually described as biased toward an **allocentric** reference frame, whereas the retrosplenial cortex shows **egocentric** boundary-vector coding (Solstad et al., 2008, Science; Alexander et al., 2020, Sci Adv). One experiment on MEC and retrosplenial cortex used pharmacological and optogenetic interventions: inhibiting MEC disrupted boundary-related coding in the retrosplenial cortex, while the reverse intervention did not show the same effect, supporting MEC→retrosplenial pathway involvement in coordinate transformation under that experimental condition (van Wijngaarden et al., 2020, eLife).

However, a unidirectional functional dependence does not mean all intermediate synapses, cell types, and behavioral causal mechanisms have been worked out. The 2024 comparison of retrosplenial and postrhinal cortices, and the 2025 recording of both reference frames coexisting in deep MEC layers, both suggest the transformation network is more complex than "one brain region uses only one coordinate system" (LaChance & Hasselmo, 2024, Nat Commun; Long et al., 2025, Nat Commun).

### 5. Development, Cross-Species Factors, and Memory Extensions

- **Development:** border-like firing in the MEC of young rats can already appear relatively mature at an early free-exploration stage; by contrast, some spatial features of subicular BVCs mature more slowly. The two findings come from different structures and criteria and cannot be merged directly into "the entire boundary cell system develops earlier than the grid system" (Bjerknes et al., 2014, Neuron; Muessig et al., 2024, Nat Commun).
- **Cross-species:** recordings in goldfish telencephalon also found activity matching some boundary-vector coding features, providing comparative evidence across vertebrates; however, the precise homology between fish telencephalon and mammalian subiculum, and consistency of computational mechanisms, still require independent verification (Cohen et al., 2023, PLoS Biol).
- **Memory and prediction:** subicular VTCs can leave vector firing traces after the original obstacle/object is removed; a 2026 study used a computational model to try to explain such dynamic updating, and another study reanalyzed historical BVC data and reported a temporal bias toward future positions. The former is primarily a **model**, the latter primarily a **reanalysis of old data**; neither is a recent independent physiological replication (Poulter et al., 2021, Nat Neurosci; Wang & Bicanski, 2026, Hippocampus; Newman et al., 2026, Hippocampus).

### 6. Identification and Analysis: Do Not Judge by a Single Attractive Heatmap

Common experimental analyses include extracellular single-unit firing combined with position tracking, occupancy-corrected firing rate maps, first/second-half stability, position or boundary shuffle tests, enclosure/inner-obstacle manipulations, verification of recorded cell locations, and control for confounds such as speed, head direction, and wall-following behavior (Solstad et al., 2008, Science; Savelli et al., 2008, Hippocampus; Lever et al., 2009, J Neurosci; Cohen et al., 2023, PLoS Biol; Muessig et al., 2024, Nat Commun).

Some studies use the **border score** as an operational classification tool. One used form is

\\\[
BS=\frac{c\_M-d\_m}{c\_M+d\_m},
\\]

where \\(c\_M\\) is the maximum normalized length of the firing field covered along a given wall and \\(d\_m\\) is the mean normalized distance from the firing field to the nearest wall. Higher values favor firing "along and close to a wall"; studies must also use their own stability thresholds and shuffled distributions to determine significance (Long et al., 2025, Nat Commun). **Thresholds, spatial sampling, smoothing, binning, enclosure size, and BVC fitting models are not naturally comparable across papers**, so a single unified threshold cannot be used to re-judge all historical data (Muessig et al., 2024, Nat Commun; Long et al., 2025, Nat Commun).

## Key Research and Reproducibility

### Phase 1: Deriving Boundary Inputs from Geometric Effects in Place Cells (1996–2007)

- **Original phenomenon:** O'Keefe and Burgess (1996) showed by changing enclosure geometry that place-cell firing could change with wall relationships (O’Keefe & Burgess, 1996, Nature).
- **Computational predictions:** Hartley et al. (2000) and Burgess et al. (2000) gave models of boundary direction/distance inputs and hippocampal localization (Hartley et al., 2000, Hippocampus; Burgess et al., 2000, Biol Cybern).
- **Learning-related correlational evidence:** long-term representational changes to environmental shape in the hippocampus, and learning rules in models that can explain some firing-field evolution; but this is not an independent identification of BVC cell identity (Lever et al., 2002, Nature; Barry & Burgess, 2007, Hippocampus).

### Phase 2: Classic Single-Unit Discoveries and Multi-Lab Convergence (2008–2014)

- **Original recordings from different teams:** Solstad et al. (2008) formally described MEC border cells; Savelli et al. (2008) used local boundary removal and found non-grid-like neurons in MEC sensitive to boundary/corner changes (Solstad et al., 2008, Science; Savelli et al., 2008, Hippocampus).
- **Model expectations meet cell recordings:** Lever et al. (2009) found neurons in freely moving rat subiculum matching BVC predictions (Lever et al., 2009, J Neurosci).
- **Finer operational tests:** Stewart et al. (2014) inserted partitions and compared walls with drop-offs, observed BVC field repetition, and reported boundary-off cells (Stewart et al., 2014, Philos Trans R Soc B).
- **Developmental timeline:** Bjerknes et al. (2014) recorded cells with early boundary selectivity in the MEC of developing rats (Bjerknes et al., 2014, Neuron).

**Assessment:** boundary-related firing is not supplied by a single study or a single laboratory; multiple experimental teams, structures, and enclosure manipulations provide mutual support. But "observing boundary coding" is not the same as "fully reproducing the same classification threshold and cell proportion."

### Phase 3: Different Sensory Modalities, Structures, and Reference Frames (2015–2025)

- **Side evidence that geometry influences the network:** work by Hardcastle, Krupic, and Stensola showed that boundary/geometric environments can influence grid firing and error correction, and **does not directly prove** grid changes are driven solely by one particular boundary-cell population (Hardcastle et al., 2015, Neuron; Krupic et al., 2015, Nature; Stensola et al., 2015, Nature).
- **Expanded distribution:** boundary-related neurons have been reported in claustrum, thalamus, and other structures, showing boundary representation is not limited to MEC/subiculum; but their coding strategies may differ from classic BVCs (Jankowski & O’Mara, 2015, Front Behav Neurosci; Jankowski et al., 2015, Front Behav Neurosci; Matulewicz et al., 2019, Sci Rep).
- **Differences in sensory dependence:** the landmark-removal effect in MEC recordings is important limiting evidence against the claim that "boundary cells are necessarily completely visually independent" (Pérez-Escobar et al., 2016, eLife).
- **Direct comparison of coordinate systems:** Alexander et al. and van Wijngaarden et al. provided evidence for retrosplenial egocentric coding and pathway interventions, respectively; later region comparisons and deep-MEC recordings added heterogeneity (Alexander et al., 2020, Sci Adv; van Wijngaarden et al., 2020, eLife; LaChance & Hasselmo, 2024, Nat Commun; Long et al., 2025, Nat Commun).
- **Geometric classification and counterexamples:** Muessig et al. (2024) compared BVC and border-cell criteria within the same study, directly demonstrating the overlap and difference between the two functional definitions; different enclosure shapes could also change BVC direction preferences (Muessig et al., 2024, Nat Commun).
- **Related but nonequivalent coding:** the discovery of discrete object-vector cells and corner coding helps test whether a neuron follows boundaries, objects, or local geometric vertices (Høydal et al., 2019, Nature; Park et al., 2024, Nat Commun).

### Phase 4: Cross-Species, Memory, and Recent Reanalyses (2021–2026)

- **Original experiment on memory traces:** Poulter et al. reported that subicular VTCs can retain spatial responses after cue removal, providing evidence for "vector coding beyond immediate perception" (Poulter et al., 2021, Nat Neurosci).
- **Comparative neurophysiology:** Cohen et al. found boundary-vector-like firing in goldfish telencephalon, suggesting cross-species functional similarity, but not homology identification of a mammalian cell type (Cohen et al., 2023, PLoS Biol).
- **2026 theoretical extension:** Wang and Bicanski built a model of subicular vector traces / memory updating whose circuit predictions await new experimental tests (Wang & Bicanski, 2026, Hippocampus).
- **2026 data reanalysis:** Newman et al. performed temporal-offset and integration-window analyses on Lever's 2009 subicular data, finding future bias and multiple timescales, but non-BVC subicular neurons showed similar distributions, **so this temporal signature cannot be called a biomarker unique to BVCs** (Newman et al., 2026, Hippocampus).

### How to Understand "Replication"

This field is closer to **convergence on a core phenomenon across different teams, tasks, and analytical approaches** than to a large-scale, multicenter replication project with a unified preregistered protocol. It is useful to split reproducibility into three questions: ① can boundary-dependent firing be rediscovered? ② can a same cell's response to geometric manipulations be predicted? ③ are cell proportions, boundary scores, developmental order, sensory weights, and circuit causality consistent across experiments? The first two have considerable experimental support; the third remains limited by definitions and paradigms (Solstad et al., 2008, Science; Lever et al., 2009, J Neurosci; Stewart et al., 2014, Philos Trans R Soc B; Pérez-Escobar et al., 2016, eLife; Muessig et al., 2024, Nat Commun; Long et al., 2025, Nat Commun).

## Currently More Stable Understandings

1. **Boundary-related spatial firing is a real, experimentally manipulable neural phenomenon.** Both classic MEC border cells and subicular BVCs are supported by single-unit recordings in freely behaving rodents; changing environmental boundaries can alter their firing according to regularities (Solstad et al., 2008, Science; Savelli et al., 2008, Hippocampus; Lever et al., 2009, J Neurosci; Stewart et al., 2014, Philos Trans R Soc B).
2. **Boundary representation is not equivalent to a single "the closer to the wall, the stronger the firing."** Firing can depend on direction, distance, reference frame, and environmental shape; the operational definitions of border cell, BVC, and EBC are not interchangeable without distinction (Lever et al., 2009, J Neurosci; Alexander et al., 2020, Sci Adv; Muessig et al., 2024, Nat Commun; Long et al., 2025, Nat Commun).
3. **Boundary information is closely related to other spatial representations in the hippocampal–entorhinal system.** That place fields and grid fields are influenced by geometric manipulations is a reliable experimental phenomenon; but the specific information flow and necessity still require separate proof (O’Keefe & Burgess, 1996, Nature; Hardcastle et al., 2015, Neuron; Krupic et al., 2015, Nature; Stensola et al., 2015, Nature).
4. **Boundary-related coding has structure- and state-dependence.** Boundary coding differs across MEC, subiculum, retrosplenial cortex, thalamus, and other locations; vision, drop-offs, partitions, and other environmental conditions alter some neurons' responses (Stewart et al., 2014, Philos Trans R Soc B; Pérez-Escobar et al., 2016, eLife; Matulewicz et al., 2019, Sci Rep; van Wijngaarden et al., 2020, eLife).
5. **At least some boundary/vector-related responses reflect experience and temporal factors.** Development, environmental experience, vector traces, and temporal offsets all have research support, but these properties are not common criteria of all boundary cells (Bjerknes et al., 2014, Neuron; Poulter et al., 2021, Nat Neurosci; Muessig et al., 2024, Nat Commun; Newman et al., 2026, Hippocampus).

## Controversies and Boundaries of Inference

### 1. "Border cell = BVC" Is Not an Accepted Strict One-to-One Correspondence

BVCs in models include preferences for distant boundaries, whereas the classic border score preferentially identifies firing fields extending along walls. The two criteria can not only overlap but also each select cells the other does not cover (Hartley et al., 2000, Hippocampus; Solstad et al., 2008, Science; Muessig et al., 2024, Nat Commun). **A more appropriate statement is "partial functional and model continuity," not that all belong to the same identifiable cell lineage.**

### 2. "Boundary Signals Anchor Grid and Place Representations" Is a Plausible Mechanistic Hypothesis, Not a Complete Causal Conclusion

The influence of environmental boundaries on grid and place fields has experimental support (O’Keefe & Burgess, 1996, Nature; Hardcastle et al., 2015, Neuron; Krupic et al., 2015, Nature; Stensola et al., 2015, Nature), but single-cell correlations, behavioral effects of environmental geometry, and the necessity of specific pathways are at different levels of evidence. One must avoid rewriting "changes together with the boundary" directly as "that boundary cell determines localization."

### 3. There Is No Single Cross-Region Answer for the Sensory Channel

Some subicular or thalamic neurons retain boundary responses under drop-off or dark conditions, whereas MEC border-cell localization can degrade in darkness (Stewart et al., 2014, Philos Trans R Soc B; Pérez-Escobar et al., 2016, eLife; Matulewicz et al., 2019, Sci Rep). Different experiments are not necessarily "mutually overturning"; priority should be given to checking species, brain region, enclosure material, cue history, duration of dark conditions, and measurement methods.

### 4. Reference-Frame Classification Can Be Confounded with Other Geometric Variables

In regular enclosures such as a square, regressors like "pointing to the center," "how far from a given wall," and "a wall on the body's left" tend to be correlated with one another. The 2025 deep-MEC work explicitly reported considerable overlap between egocentric boundary and center-direction coding, suggesting the need to remove confounds by varying geometry, direction distributions, and model cross-validation (Long et al., 2025, Nat Commun). Local vertex and global shape coding may also affect boundary-type criteria (Park et al., 2024, Nat Commun; LaChance & Hasselmo, 2024, Nat Commun).

### 5. Development, Cell Types, and "Cross-Species Conservation" Must Not Be Over-Extrapolated

The maturation timelines of early MEC border-cell signals and subicular BVCs are not fully consistent (Bjerknes et al., 2014, Neuron; Muessig et al., 2024, Nat Commun); functional similarity in goldfish does not automatically prove cell-lineage or neural-network homology (Cohen et al., 2023, PLoS Biol); the classic literature comes mainly from rodents, **so boundary-related activation in human fMRI cannot be taken as direct evidence that the same border cells as in rodents have been recorded in humans** (Doeller & Burgess, 2008, PNAS; Doeller et al., 2008, PNAS).

### 6. Recent Studies Must Be Weighted by Data Type

- The 2026 VTC updating study is a testable **computational circuit model**, not final confirmation of prescribed synaptic mechanisms (Wang & Bicanski, 2026, Hippocampus).
- The 2026 BVC "future-position coding" study is a **reanalysis of existing subicular data**, cannot count as replication in an independent new cohort, and did not prove the temporal property is specific to BVCs (Newman et al., 2026, Hippocampus).
- Some memory-type/predictive spatial representations cross the categories of "boundary," "object," and "goal"; folding all of them into "boundary cells" would inflate the definition (Høydal et al., 2019, Nature; Poulter et al., 2021, Nat Neurosci).

## Related Nodes

- **Similar neuron classes:** boundary vector cells (BVC), egocentric boundary cells (EBC), perimeter cells, boundary-off cells, vector trace cells (VTC), object-vector cells, vertex cells, place cells, grid cells, head-direction cells.
- **Brain regions and networks:** medial entorhinal cortex, parasubiculum, subiculum, hippocampal CA1, retrosplenial cortex, postrhinal cortex, claustrum, anterior thalamus / rostral thalamic nuclei.
- **Scientific questions:** spatial navigation, environmental geometry coding, cognitive map, path integration, coordinate reference-frame transformation, localization error correction, spatial memory, integration of geometry and landmarks.
- **Methods and evidence:** in vivo single-unit electrophysiology, tetrode recordings, firing rate maps, border score, BVC model fitting, enclosure geometry manipulations, cell firing shuffle tests, pathway-specific interventions, computational models, and independent replication.

## Key Literature and Resources

**Citation format:** the main text uses `(author, year, journal abbreviation)`. For three or more authors use `et al.`; for two authors retain both surnames; multiple citations are combined in the same parentheses separated by semicolons. The "citation in text" column below corresponds exactly to the main text; original paper titles, authors, DOIs, and evidence boundaries are preserved.

| Citation in text | Authors, year, and full paper title | Journal information | DOI / permanent link | Nature of resource | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (O’Keefe & Burgess, 1996, Nature) | O’Keefe J; Burgess N (1996). [Geometric determinants of the place fields of hippocampal neurons](https://doi.org/10.1038/381425a0) | _Nature 381:425–428_ | [`10.1038/381425a0`](https://doi.org/10.1038/381425a0) | Original experiment | Enclosure geometry changes can systematically affect hippocampal place fields; not a direct cell identification of BVCs |
| (Hartley et al., 2000, Hippocampus) | Hartley T; Burgess N; Lever C; Cacucci F; O’Keefe J (2000). [Modeling place fields in terms of the cortical inputs to the hippocampus](https://pubmed.ncbi.nlm.nih.gov/10985276/) | _Hippocampus 10:369–379_ | [PubMed](https://pubmed.ncbi.nlm.nih.gov/10985276/); DOI: `10.1002/1098-1063(2000)10:4<369::AID-HIPO3>3.0.CO;2-0` | Computational model | Proposed quantitative prediction that boundary direction/distance inputs generate place fields |
| (Burgess et al., 2000, Biol Cybern) | Burgess N; Jackson A; Hartley T; O’Keefe J (2000). [Predictions derived from modelling the hippocampal role in navigation](https://doi.org/10.1007/s004220000172) | _Biological Cybernetics 83:301–312_ | [`10.1007/s004220000172`](https://doi.org/10.1007/s004220000172) | Computational model | Unified boundaries, self-motion, and navigation behavior in a theoretical framework |
| (Lever et al., 2002, Nature) | Lever C; Wills T; Cacucci F; Burgess N; O’Keefe J (2002). [Long-term plasticity in hippocampal place-cell representation of environmental geometry](https://doi.org/10.1038/416090a) | _Nature 416:90–94_ | [`10.1038/416090a`](https://doi.org/10.1038/416090a) | Original experiment | Environmental shape experience induces long-term changes in spatial representations; does not alone prove BVC causality |
| (Barry & Burgess, 2007, Hippocampus) | Barry C; Burgess N (2007). [Learning in a geometric model of place cell firing](https://doi.org/10.1002/hipo.20324) | _Hippocampus 17:786–800_ | [`10.1002/hipo.20324`](https://doi.org/10.1002/hipo.20324) | Computational model | Elaborated how geometric inputs and plasticity affect place fields |
| (Doeller & Burgess, 2008, PNAS) | Doeller CF; Burgess N (2008). [Distinct error-correcting and incidental learning of location relative to landmarks and boundaries](https://doi.org/10.1073/pnas.0711433105) | _PNAS 105:5909–5914_ | [`10.1073/pnas.0711433105`](https://doi.org/10.1073/pnas.0711433105) | Human behavioral experiment | Humans can use different learning strategies for landmarks and boundaries; not single-unit recording |
| (Doeller et al., 2008, PNAS) | Doeller CF; King JA; Burgess N (2008). [Parallel striatal and hippocampal systems for landmarks and boundaries in spatial memory](https://doi.org/10.1073/pnas.0801489105) | _PNAS 105:5915–5920_ | [`10.1073/pnas.0801489105`](https://doi.org/10.1073/pnas.0801489105) | Original human fMRI study | Boundary-related spatial memory is associated with hippocampal activity; cannot localize human border cells from this |
| (Solstad et al., 2008, Science) | Solstad T; Boccara CN; Kropff E; Moser M-B; Moser EI (2008). [Representation of geometric borders in the entorhinal cortex](https://doi.org/10.1126/science.1166466) | _Science 322:1865–1868_ | [`10.1126/science.1166466`](https://doi.org/10.1126/science.1166466) | Original single-unit experiment | Direct discovery of classic border cells in MEC/parasubiculum with cross-shape testing |
| (Savelli et al., 2008, Hippocampus) | Savelli F; Yoganarasimha D; Knierim JJ (2008). [Influence of boundary removal on the spatial representations of the medial entorhinal cortex](https://doi.org/10.1002/hipo.20511) | _Hippocampus 18:1270–1282_ | [`10.1002/hipo.20511`](https://doi.org/10.1002/hipo.20511) | Original single-unit experiment | MEC spatial firing reorganizes after local enclosure boundary changes, providing independent-team evidence |
| (Lever et al., 2009, J Neurosci) | Lever C; Burton S; Jeewajee A; O’Keefe J; Burgess N (2009). [Boundary vector cells in the subiculum of the hippocampal formation](https://doi.org/10.1523/JNEUROSCI.1319-09.2009) | _Journal of Neuroscience 29:9771–9777_ | [`10.1523/JNEUROSCI.1319-09.2009`](https://doi.org/10.1523/JNEUROSCI.1319-09.2009) | Original single-unit experiment | Subicular recordings directly support earlier BVC model predictions |
| (Raudies & Hasselmo, 2012, PLoS Comput Biol) | Raudies F; Hasselmo ME (2012). [Modeling Boundary Vector Cell Firing Given Optic Flow as a Cue](https://doi.org/10.1371/journal.pcbi.1002553) | _PLOS Computational Biology 8:e1002553_ | [`10.1371/journal.pcbi.1002553`](https://doi.org/10.1371/journal.pcbi.1002553) | Computational model | Shows optic flow could support boundary distance/direction estimation under assumptions |
| (Stewart et al., 2014, Philos Trans R Soc B) | Stewart S; Jeewajee A; Wills TJ; Burgess N; Lever C (2014). [Boundary coding in the rat subiculum](https://doi.org/10.1098/rstb.2012.0514) | _Philosophical Transactions of the Royal Society B 369:20120514_ | [`10.1098/rstb.2012.0514`](https://doi.org/10.1098/rstb.2012.0514) | Original single-unit experiment | Partition insertion, wall/drop-off coding, and boundary-off phenotype |
| (Bjerknes et al., 2014, Neuron) | Bjerknes TL; Moser EI; Moser M-B (2014). [Representation of geometric borders in the developing rat](https://doi.org/10.1016/j.neuron.2014.02.014) | _Neuron 82:71–78_ | [`10.1016/j.neuron.2014.02.014`](https://doi.org/10.1016/j.neuron.2014.02.014) | Original developmental experiment | Boundary-related firing in MEC of early developing rats |
| (Hardcastle et al., 2015, Neuron) | Hardcastle K; Ganguli S; Giocomo LM (2015). [Environmental boundaries as an error correction mechanism for grid cells](https://doi.org/10.1016/j.neuron.2015.03.039) | _Neuron 86:827–839_ | [`10.1016/j.neuron.2015.03.039`](https://doi.org/10.1016/j.neuron.2015.03.039) | Experiment/model combination | Environmental boundaries may support grid representation error correction; cannot prove necessity of a single pathway |
| (Krupic et al., 2015, Nature) | Krupic J; Bauza M; Burton S; Barry C; O’Keefe J (2015). [Grid cell symmetry is shaped by environmental geometry](https://doi.org/10.1038/nature14153) | _Nature 518:232–235_ | [`10.1038/nature14153`](https://doi.org/10.1038/nature14153) | Original single-unit experiment | Different environmental geometries alter grid symmetry and orientation |
| (Stensola et al., 2015, Nature) | Stensola T; Stensola H; Moser M-B; Moser EI (2015). [Shearing-induced asymmetry in entorhinal grid cells](https://doi.org/10.1038/nature14151) | _Nature 518:207–212_ | [`10.1038/nature14151`](https://doi.org/10.1038/nature14151) | Original single-unit experiment | Another team's evidence on grid patterns versus wall orientation and geometric deformation |
| (Jankowski & O’Mara, 2015, Front Behav Neurosci) | Jankowski MM; O’Mara SM (2015). [Dynamics of place, boundary and object encoding in rat anterior claustrum](https://doi.org/10.3389/fnbeh.2015.00250) | _Frontiers in Behavioral Neuroscience 9:250_ | [`10.3389/fnbeh.2015.00250`](https://doi.org/10.3389/fnbeh.2015.00250) | Original single-unit experiment | Boundary-, place-, and object-related representations in rat anterior claustrum |
| (Jankowski et al., 2015, Front Behav Neurosci) | Jankowski MM; Passecker J; Islam MN; et al. (2015). [Evidence for spatially-responsive neurons in the rostral thalamus](https://doi.org/10.3389/fnbeh.2015.00256) | _Frontiers in Behavioral Neuroscience 9:256_ | [`10.3389/fnbeh.2015.00256`](https://doi.org/10.3389/fnbeh.2015.00256) | Original single-unit experiment | Multiple spatially related firing phenotypes in rostral thalamus |
| (Pérez-Escobar et al., 2016, eLife) | Pérez-Escobar JA; Kornienko O; Latuske P; Kohler L; Allen K (2016). [Visual landmarks sharpen grid cell metric and confer context specificity to neurons of the medial entorhinal cortex](https://doi.org/10.7554/eLife.16937) | _eLife 5:e16937_ | [`10.7554/eLife.16937`](https://doi.org/10.7554/eLife.16937) | Original experiment / limited evidence | Some MEC border cells show reduced edge confinement in darkness |
| (Matulewicz et al., 2019, Sci Rep) | Matulewicz P; Ulrich K; Islam MN; et al. (2019). [Proximal perimeter encoding in the rat rostral thalamus](https://doi.org/10.1038/s41598-019-39396-8) | _Scientific Reports 9:2865_ | [`10.1038/s41598-019-39396-8`](https://doi.org/10.1038/s41598-019-39396-8) | Original single-unit experiment | Thalamic perimeter cells respond to walls and drop-offs; not the same definition as classic BVCs |
| (Høydal et al., 2019, Nature) | Høydal ØA; Skytøen ER; Andersson SO; Moser M-B; Moser EI (2019). [Object-vector coding in the medial entorhinal cortex](https://doi.org/10.1038/s41586-019-1077-7) | _Nature 568:400–404_ | [`10.1038/s41586-019-1077-7`](https://doi.org/10.1038/s41586-019-1077-7) | Original single-unit experiment | Object-vector coding, the basis for distinguishing boundary from discrete object responses |
| (Alexander et al., 2020, Sci Adv) | Alexander AS; Carstensen LC; Hinman JR; Raudies F; Chapman GW; Hasselmo ME (2020). [Egocentric boundary vector tuning of the retrosplenial cortex](https://doi.org/10.1126/sciadv.aaz2322) | _Science Advances 6:eaaz2322_ | [`10.1126/sciadv.aaz2322`](https://doi.org/10.1126/sciadv.aaz2322) | Original single-unit experiment | Egocentric boundary-vector coding in retrosplenial cortex |
| (van Wijngaarden et al., 2020, eLife) | van Wijngaarden JBG; Babl SS; Ito HT (2020). [Entorhinal-retrosplenial circuits for allocentric-egocentric transformation of boundary coding](https://doi.org/10.7554/eLife.59816) | _eLife 9:e59816_ | [`10.7554/eLife.59816`](https://doi.org/10.7554/eLife.59816) | Recording plus pharmacological/optogenetic intervention | Supports a functional MEC influence on retrosplenial boundary coding |
| (Poulter et al., 2021, Nat Neurosci) | Poulter S; Lee SA; Dachtler J; Wills TJ; Lever C (2021; online 2020). [Vector trace cells in the subiculum of the hippocampal formation](https://doi.org/10.1038/s41593-020-00761-w) | _Nature Neuroscience 24:266–275_ | [`10.1038/s41593-020-00761-w`](https://doi.org/10.1038/s41593-020-00761-w) | Original single-unit experiment | Some vector responses can leave relatively persistent traces after cue removal |
| (Cohen et al., 2023, PLoS Biol) | Cohen L; Vinepinsky E; Donchin O; Segev R (2023). [Boundary vector cells in the goldfish central telencephalon encode spatial information](https://doi.org/10.1371/journal.pbio.3001747) | _PLOS Biology 21:e3001747_ | [`10.1371/journal.pbio.3001747`](https://doi.org/10.1371/journal.pbio.3001747) | Cross-species original experiment | Boundary-vector-like firing in goldfish telencephalon; does not prove cell-lineage homology |
| (Muessig et al., 2024, Nat Commun) | Muessig L; Ribeiro Rodrigues F; Bjerknes TL; et al. (2024). [Environment geometry alters subiculum boundary vector cell receptive fields in adulthood and early development](https://doi.org/10.1038/s41467-024-45098-1) | _Nature Communications 15:982_ | [`10.1038/s41467-024-45098-1`](https://doi.org/10.1038/s41467-024-45098-1) | Original experiment / criterion comparison | Geometry dependence, inhibitory components, developmental differences, and border/BVC classification overlap |
| (Park et al., 2024, Nat Commun) | Park K; Yeo Y; Shin K; Kwag J (2024). [Egocentric neural representation of geometric vertex in the retrosplenial cortex](https://doi.org/10.1038/s41467-024-51391-w) | _Nature Communications 15:7156_ | [`10.1038/s41467-024-51391-w`](https://doi.org/10.1038/s41467-024-51391-w) | Original single-unit experiment | Distinguishes egocentric vertex coding from general boundary coding |
| (LaChance & Hasselmo, 2024, Nat Commun) | LaChance PA; Hasselmo ME (2024). [Distinct codes for environment structure and symmetry in postrhinal and retrosplenial cortices](https://doi.org/10.1038/s41467-024-52315-4) | _Nature Communications 15:8025_ | [`10.1038/s41467-024-52315-4`](https://doi.org/10.1038/s41467-024-52315-4) | Original single-unit experiment | Different preferences for local/global geometric structure in retrosplenial and postrhinal cortices |
| (Long et al., 2025, Nat Commun) | Long X; Bush D; Deng B; Burgess N; Zhang S-J (2025). [Allocentric and egocentric spatial representations coexist in rodent medial entorhinal cortex](https://doi.org/10.1038/s41467-024-54699-9) | _Nature Communications 16:356_ | [`10.1038/s41467-024-54699-9`](https://doi.org/10.1038/s41467-024-54699-9) | Original single-unit experiment / analysis criteria | Allocentric and egocentric spatial coding coexist in deep MEC; border score criteria reported |
| (Wang & Bicanski, 2026, Hippocampus) | Wang F; Bicanski A (2026). [Dynamic Updating of Cognitive Maps via Traces of Experience in the Subiculum](https://doi.org/10.1002/hipo.70078) | _Hippocampus 36:e70078_ | [`10.1002/hipo.70078`](https://doi.org/10.1002/hipo.70078) | Computational circuit model | Provides a mechanistic model, awaiting experimental tests, for subicular vector traces and memory updating |
| (Newman et al., 2026, Hippocampus) | Newman EL; Mashanova-Galikova I; Tiganj Z; Lever C (2026). [Boundary Vector Cells Encode a Future-Biased Spectrum of Positions in the Rat](https://doi.org/10.1002/hipo.70110) | _Hippocampus 36:e70110_ | [`10.1002/hipo.70110`](https://doi.org/10.1002/hipo.70110) | Published reanalysis of existing data | Tests future bias and multiple timescales using Lever 2009 data; not a new physiological sample |

### Source Verification and Attribution Notes

- **Evidence ranking:** original single-unit recordings and boundary geometry manipulations take priority for supporting "what firing exists"; pathway interventions support functional dependence under specific experimental conditions; computational models support only mechanistic feasibility and predictions; human behavioral or fMRI studies support only corresponding human-level conclusions.
- **Literature review scope:** the authors, years, titles, journals, and DOI/permanent links of the above resources were checked against public records; not all articles have undergone recomputation of raw data. Analysis thresholds and data reuse relationships across labs still merit manual review.
- **Primary location:** `forAccess/02_Research Objects and Scales/Functional Neuronal Populations/Boundary Cells.md`. The main explanatory object of this topic is a neuronal population identified by spatial firing function, rather than a molecule, method, or single testable claim, so a `concept` node under the Research Objects and Scales axis is used.
