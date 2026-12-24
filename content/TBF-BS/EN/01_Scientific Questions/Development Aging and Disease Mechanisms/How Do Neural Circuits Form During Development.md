---
publish: true
type: question
title: "How Do Neural Circuits Form During Development"
axis: Scientific Questions
category: "Development, Aging, and Disease Mechanisms"
core: false
description: "Using the mammalian retina—midbrain/thalamus—primary visual cortex pathway as the main model, this note traces the assembly of neural circuits from neurogenesis, axon pathfinding, and topographic map formation, through refinement by spontaneous activity, to the selective elimination of overproduced synapses, and distinguishes the strength of evidence for two classes of mechanisms: molecular prespecification and neural activity."
aliases:
  - circuit assembly during development
  - neural circuit development
  - mechanisms of circuit formation
  - axon pathfinding and topographic map formation
tags:
  - Type/Scientific Question
  - Layer/World
review_status: needs_review
objects:
  - retinal ganglion cells
  - superior colliculus
  - thalamus
  - primary visual cortex
  - growth cone
  - microglia
  - astrocytes
scales:
  - molecular
  - synaptic
  - cellular
  - circuit
  - whole organism
methods:
  - gene knockout and knockin
  - pharmacological intervention
  - calcium imaging
  - patch clamp
  - neural tracing
  - electron microscopy
  - single-cell RNA sequencing
knowledge_status: partially answered
agent: "hy4-preview"
---

# How Do Neural Circuits Form During Development

> **Core question:** Restricted to the mammalian central nervous system (central nervous system, CNS), using the retina → superior colliculus (superior colliculus, SC) / dorsal lateral geniculate nucleus (dorsal lateral geniculate nucleus, dLGN) → primary visual cortex (primary visual cortex, V1) pathway as the principal source of evidence; the time window extends from embryonic neurogenesis to circuit stabilization (which in human prefrontal cortex can continue into the third decade of life (Petanjek et al., 2011, PNAS)). This question asks "how does a group of neurons progressively build, from scattered precursor cells, an ordered network with specific projection targets, topographic order, eye-specific layering, and connection strengths," and breaks it into six separately testable stages: neurogenesis and regional prespecification → axon pathfinding → establishment of a coarse topographic map → refinement driven by spontaneous correlated activity → refinement driven by sensory experience → selective elimination and stabilization after synaptic overproduction.
>
> **Boundary:** For the question of how adult plasticity is limited by molecular brakes and can be reopened, see the sister node [[TBF-BS/EN/01_Scientific Questions/Development Aging and Disease Mechanisms/What Are the Molecular Brakes on Critical Period Plasticity|What Are the Molecular Brakes on Critical Period Plasticity]]; for "the specific rules by which experience guides pruning," see this vault's node "[[TBF-BS/EN/01_Scientific Questions/Development Aging and Disease Mechanisms/How Is Synaptic Pruning Guided by Experience|How Is Synaptic Pruning Guided by Experience]]" (not yet published). This node does not discuss axon regeneration, transplantation, or artificial compensation.

## Why Does It Matter?

At the intuitive scale, the structure of the human brain still changes dramatically after birth. A quantitative analysis of layer 3 of the middle frontal gyrus in 21 human brains from birth to about 90 years of age showed that synaptic density rises in early childhood and peaks at 1–2 years of age, about 50% above the adult mean, then declines between 2 and 16 years of age (Huttenlocher, 1979, Brain Res). Dendritic spine counts in larger samples further showed that spine density on layer IIIC and layer V pyramidal neurons in prefrontal cortex is about 2–3 times the adult level during childhood, begins to decline at puberty, but the overproduction and reorganization process continues until around age 30 before stabilizing at the adult level (Petanjek et al., 2011, PNAS). In other words, in humans "circuit completion" is not a prenatal event.

In terms of research significance, there are three points:

1. **It is the causal entry point for explaining adult circuit structure.** Adult connection patterns are the result of developmental selection processes; without development, one cannot judge whether a given connection exists because it was specified or because it was retained (Changeux & Danchin, 1976, Nature; Rakic, 1988, Science).
2. **It determines the time window and targets of intervention.** Molecular labels dominate at one stage, activity rules at another; if the boundary between the two is unclear, any intervention targeting developmental disorders lacks a basis for its target.
3. **It is directly linked to disease risk hypotheses.** Birth to about 2 years of age is a stage of rapid structural, network, and functional change, thought to play an important role in cognitive development and in the risk of disorders such as autism and schizophrenia (Gilmore et al., 2018, Nat Rev Neurosci).

## Question Scope and Operational Definitions

**The six stages in scope:**

1. **Neurogenesis, migration, and cortical regional prespecification** — whether precursor cell proliferation units carry regional identity in advance (Rakic, 1988, Science; Bystron et al., 2008, Nat Rev Neurosci).
2. **Axon pathfinding** — how growth cones travel long distances to the correct target region under the influence of secreted and contact-mediated guidance cues (Luo et al., 1993, Cell; Kolodkin et al., 1993, Cell; Serafini et al., 1994, Cell; Kidd et al., 1998, Cell).
3. **Establishment of a coarse topographic map** — how connection order within the target region is determined by molecular gradients (Cheng et al., 1995, Cell; Drescher et al., 1995, Cell; Frisén et al., 1998, Neuron; Feldheim et al., 1998, Neuron; Brown et al., 2000, Cell).
4. **Refinement driven by spontaneous correlated activity** — how, before sensory experience begins, endogenously generated sequences of action potentials normalize connections that have already been coarsely mapped (Shatz & Stryker, 1988, Science; Meister et al., 1991, Science; Wong et al., 1993, Neuron; Feller et al., 1996, Science; McLaughlin et al., 2003, Neuron; Ackman et al., 2012, Nature; Burbridge et al., 2014, Neuron).
5. **Refinement and maintenance driven by sensory experience** — how visual activity after eye opening further modifies and maintains connections (Hubel & Wiesel, 1970, J Physiol; Chapman & Stryker, 1993, J Neurosci; Hooks & Chen, 2006, Neuron).
6. **Elimination and stabilization of excess connections** — how surplus synaptic inputs are selectively removed, and who performs this removal (Chen & Regehr, 2000, Neuron; Walsh & Lichtman, 2003, Neuron; Stevens et al., 2007, Cell; Schafer et al., 2012, Neuron).

**Out of scope:** Reopening of adult plasticity and "molecular brakes" (see sister node); synaptic changes in adult learning and memory; regeneration of peripheral or central axons.

**Operational definition.** To avoid treating "formation" as a vague catch-all, this node decomposes it into four independently testable kinds of judgment:

| Type of judgment | What it asks | Common methods |
| --- | --- | --- |
| Existence | Does this connection exist | anterograde/retrograde tracing, serial-section electron microscopy |
| Orderliness | Are connections correctly ordered along topographic axes, by eye identity, and by layer/region | functional imaging, tracing quantification, three-dimensional reconstruction |
| Dynamics | How connection number and strength change over time | ex vivo patch clamp, in vivo calcium imaging, two-photon time series |
| Causality | Does the process fail when a given mechanism is removed | gene knockout/knockin, conditional knockout, tetrodotoxin (tetrodotoxin, TTX), pharmacological blockade |

**Three-tier classification of evidence strength** (used throughout this node): ①**molecular necessity** — a phenotype appears after genetic removal; ②**activity necessity** — the process fails when activity is blocked; ③**instructive rather than permissive** — change the spatiotemporal pattern of activity while keeping its total amount constant, and see whether the outcome changes accordingly. The third tier is the most demanding, and only a few experiments have achieved it (Xu et al., 2011, Neuron; Burbridge et al., 2014, Neuron; Xu et al., 2015, Dev Neurobiol).

## Main Hypotheses and Competing Explanations

### Hypothesis 1: Chemoaffinity and molecular labels (molecular prespecification hypothesis)

Sperry proposed that neurons carry position-specific chemical markers, by which growing fibers recognize and bind to corresponding target cells, thereby reconstructing an ordered pattern of connections (Sperry, 1963, PNAS) (for a general review, see (Tessier-Lavigne & Goodman, 1996, Science; Kolodkin & Tessier-Lavigne, 2011, Cold Spring Harb Perspect Biol)). Operationally, this hypothesis was converted into a testable prediction: **there exist paired, complementarily expressed gradient molecules, and altering them shifts projection positions.**

Supporting evidence (escalating stage by stage by target region):

- **Transient scaffolding layer.** In human and monkey fetal brains, the transient subplate zone (subplate zone) appears between the intermediate zone and the cortical plate at the beginning of the middle third of gestation, containing migrating and post-migratory neurons, growth cones, loosely arranged axons, dendrites, and synapses; at its widest, its width ratio relative to the cortical plate is about 2:1 in monkey and 4:1 in human somatosensory areas, and it appears earlier in somatosensory than in visual areas (Kostović & Rakic, 1990, J Comp Neurol). This provides an intermediate point of contact for incoming axons before they reach the cortical plate.
- **Paired gradients of ligands and receptors.** In the retinotectal system, tectal ELF-1 and retinal receptor Mek4 show complementary expression gradients, and alkaline phosphatase fusion protein binding assays directly demonstrated molecular complementarity between the two reciprocal fields (Cheng et al., 1995, Cell). The posterior tectal gradient protein RAGS (repulsive axon guidance signal, a 25 kDa GPI-anchored glycoprotein), independently purified and cloned the same year, induced growth cone collapse and axon repulsion in two in vitro systems (Drescher et al., 1995, Cell).
- **Necessity.** In ephrin-A5-deficient mice, within the superior colliculus, retinal axons established and maintained dense branches at incorrect topographic positions corresponding to sites of low expression of the related ligand ephrin-A2, and transiently grew abnormally far into the inferior colliculus (Frisén et al., 1998, Neuron). In the forebrain target dLGN, retinal EphA5 and target ephrin-A2/ephrin-A5 are complementarily expressed, act as topography-specific repellents in vitro, and are required for normal dLGN mapping in vivo (Feldheim et al., 1998, Neuron).
- **Relative rather than absolute signal readout.** Genetically raising EphA receptor expression in a subset of retinal ganglion cells produced two intermingled populations of ganglion cells carrying different EphA gradients; the result was that they formed **two mutually segregated maps** in the superior colliculus, and their endpoint positions could be predicted from each cell's net EphA receptor level relative to its neighbors (Brown et al., 2000, Cell). This supports an economical and modular mechanism: the same set of labels can be reused to mark multiple target regions (Feldheim et al., 1998, Neuron).
- **Upstream to cortex.** In mice lacking ephrin-A2, -A3, and -A5, V1 as a whole shifted inward, rotated, and compressed, with degraded internal structure; in utero electroporation to ectopically express ephrin-A5 in lateral cortex shifted the V1 map inward as a whole (Cang et al., 2005, Neuron).

**Counterexamples and limitations (equally important):**

- In their original work, Drescher et al. already noted that RAGS causes repulsion of axons originating from **both temporal and nasal** retina alike, so "some additional activity is needed to confer nasal–temporal specificity" (Drescher et al., 1995, Cell).
- Single-gene deletions cause errors only locally where ligand expression complementarity declines (Frisén et al., 1998, Neuron); after triple deletion a residual V1 map remains, with the authors explicitly stating that "factors other than redundant ephrin-As are responsible for the residual map" (Cang et al., 2005, Neuron).
- Therefore, in its current form, the molecular label hypothesis is **necessary but not sufficient**.

### Hypothesis 2: Overproduction + activity-dependent selective stabilization (selectivism hypothesis)

Changeux and Danchin proposed that developing synapses are first overproduced, and activity then determines which are stabilized and which eliminated (Changeux & Danchin, 1976, Nature) (for the scope of correlated spontaneous activity, see review (Kirkby et al., 2013, Neuron)). Its core prediction is: **connection number first rises then falls, and this decline depends on neural activity rather than on synaptic identity.**

Supporting evidence:

- **Overproduction itself.** In primate (monkey) cortex, synaptogenesis in visual, somatosensory, motor, and prefrontal areas proceeds **simultaneously and at the same rate**: these anatomically and functionally distinct areas generate synapses on the same schedule, leading the authors to infer that synaptogenesis across the whole cortex may be coordinated by a common set of genetic or humoral signals (Rakic et al., 1986, Science).
- **Activity necessity.** During the window in which eye-specific layering normally occurs in the fetal cat LGN (embryonic day 45 to postnatal day 65), continuous intracranial infusion of TTX from E42 for two weeks prevented layering: contralateral projections uniformly filled the entire LGN, while ipsilateral projections expanded to occupy most of layer A, which should have belonged to contralateral input (Shatz & Stryker, 1988, Science).
- **The source of activity.** The developing mammalian retina exhibits spontaneous correlated firing before vision begins: simultaneous recording of up to 100 ganglion cells in isolated newborn ferret and fetal cat retina revealed near-synchronous bursts lasting seconds, separated by 1–2 minutes of silence; each burst is a wave of excitation roughly hundreds of micrometers wide sweeping across the retina at about 100 μm/s (Meister et al., 1991, Science). Such waves are spatially composed of a mosaic of localized activity domains; their generation requires synaptic activation of nicotinic acetylcholine receptors on ganglion cells, and the sole cholinergic source is a uniformly distributed population of bistratified starburst amacrine cells (Feller et al., 1996, Science).
- **Unfolding through successive relay levels.** In living newborn mice, these spontaneous waves propagate throughout the visual system before eye opening, depend on cholinergic transmission, and preferentially originate in the retina corresponding to the binocular visual field; they are the main activity source for the midbrain and V1, whereas in secondary visual areas they only modulate already-existing activity (Ackman et al., 2012, Nature).
- **Quantification at the synaptic level.** Each geniculate cell continues to receive >20 retinal inputs for a considerable period after eye-specific layering has formed; over the 3 weeks spanning eye opening, all but 1–3 of these inputs are eliminated, while the surviving input's strength increases about 50-fold, contributed mainly by an increase in the number of release sites, partly by an increase in quantum size, with no significant contribution from changes in release probability (Chen & Regehr, 2000, Neuron).
- **The executors of elimination.** C1q, the initiating protein of the classical complement cascade, is expressed by postnatal neurons under induction by immature astrocytes and localizes to synapses; mice deficient in C1q or downstream C3 show persistent defects in central synapse elimination, including failure of anatomical refinement of retina–geniculate connections (Stevens et al., 2007, Cell). [[TBF-BS/EN/02_Research Objects and Scales/Cell Types/Microglia|Microglia]] engulf presynaptic inputs during the peak of pruning, and this engulfment depends on neural activity and the microglia-specific complement receptor 3 / C3 pathway (Schafer et al., 2012, Neuron).
- **The rules of competition.** Genetic evidence shows that **relative** synaptic efficacy, not absolute efficacy, determines the outcome of competition (Buffelli et al., 2003, Nature); in vivo time-lapse imaging directly recorded a single motor axon progressively "taking over" original synaptic sites on a muscle fiber (Walsh & Lichtman, 2003, Neuron).
- **Parallel confirmation across relay levels.** Beyond dLGN, independent evidence in the superior colliculus supports an instructive role of retinal activity in topographic map refinement (Chandrasekaran et al., 2005, J Neurosci).

### Hypothesis 3: Intrinsic spontaneous activity "rehearses" the external world before sensory experience (recent strengthened version)

The first two hypotheses tend to treat spontaneous activity as a generic correlated statistic. Results from the last decade plus are more radical: this activity itself carries structure, and that structure corresponds to the input patterns that will later be used.

- In mouse barrel cortex, thalamocortical columnar structure appears before sensory input arrives and coincides temporally with calcium waves in embryonic thalamus; removing thalamic calcium waves renders cortical circuits hyperexcitable, columnar and barrel organization fails to form, and the somatosensory topographic map loses anatomical and functional structure (Antón-Bolaños et al., 2019, Science). The authors argue that embryonic thalamus contains a self-organizing "protomap" that drives the functional assembly of sensory circuits.
- In newborn mice there is a transient window during which the spatial propagation direction of spontaneous retinal waves **resembles the optic flow generated by self-motion**; the circuit elements on which wave directionality depends are the same as those of adult direction-selective retinal circuits, and chronically disrupting wave directionality alters the development of direction-selective responses in superior colliculus neurons (Ge et al., 2021, Science).

### Competing explanations and cross-cutting distinctions

1. **Molecule vs. activity is not either/or, but a division of labor across stages.** Ferret LGN axons already segregate into clear eye-dominance columns less than 7 days after first growing into layer 4, and these early columns are unaffected by experimentally induced imbalances in retinal activity; the authors thus propose that "the mechanism determining initial column formation" and "the mechanism modifying them during the critical period" are different (Crowley & Katz, 2000, Science). This constitutes an important **negative result**: **not all fine structure is shaped by activity.**
2. **Whether activity's role is permissive or instructive depends on the rigor of the test.** By transgenically expressing the β2 nicotinic receptor in retinal ganglion cells, researchers changed the **pattern** of activity without changing its total amount, arguing that spontaneous activity plays an instructive, not merely permissive, role in eye-specific layering and topographic refinement (Xu et al., 2011, Neuron). But in retina-specific β2 conditional knockout mice, total activity fell to levels comparable to whole-body knockout, while residual waves retained wild-type-like local propagation features and strong near-neighbor correlation; the result was that **eye-specific layering was impaired, while the topographic map was preserved in a competition-dependent manner** (Xu et al., 2015, Dev Neurobiol). Taken together, the two results indicate that the same source of spontaneous activity contributes asymmetrically to the two mapping dimensions of "eye identity" and "topography": eye-specific layering depends more on total activity and competitive balance, while retinal topography depends more on the spatial propagation pattern of activity.
3. **Activity-dependent ≠ visually driven.** In ferret V1, from the age at which visual responses can first be recorded (postnatal day 23) to postnatal week 5, only about 25% of cells show orientation selectivity; by postnatal week 7, about 75% show adult-like selectivity. Infusing TTX into visual cortex **completely blocks** the maturation of orientation selectivity, whereas bilateral eyelid suture only weakens but does not completely block it (Chapman & Stryker, 1993, J Neurosci). Necessity of activity is not the same as necessity of sensory experience. Similarly, most maturation of retinogeniculate synapses occurs within the 4 days spanning eye opening and does not require patterned sensory activity; during this period TTX, but not visual deprivation, delayed synaptic strengthening and pruning of surplus inputs, and only after about 1 week of visual experience had accumulated did remodeling become sensitive to deprivation (Hooks & Chen, 2006, Neuron).
4. **"Are cortical areas prespecified or sculpted by afferent input" is still not fully settled.** Rakic's radial unit hypothesis holds that proliferative units of the embryonic ventricle provide a protomap of future cytoarchitectonic areas, whose output is translated via radial glia into ontogenetic columns, while **the final column number in each area can be altered by afferent input** (Rakic, 1988, Science). This is a compromise form of molecular prespecification plus activity modification. Bystron et al.'s update of the classic Boulder Committee model emphasizes that three subsequent decades of data revealed important interspecies differences, especially in the timing and complexity of human neocortex (Bystron et al., 2008, Nat Rev Neurosci).
5. **How two maps are aligned favors activity over shared labels.** In genetically engineered mice with **repeated** functional retinotectal maps but only a single map in V1, corticotectal projections branched to align with the repeated tectal maps, and this alignment depended on normal spontaneous activity patterns during development (Triplett et al., 2009, Cell). The authors proposed a general model: converging maps achieve alignment through coincident activity patterns.
6. **Are individual differences underestimated.** Serial-section electron microscopic whole-brain reconstruction of 8 same-genotype nematodes from birth to adulthood at successive stages showed: overall brain geometry remains constant from birth to adult, but chemical synaptic connections change substantially at positions that remain constant; comparisons among individuals further revealed connection differences that make each brain "partly unique" (Witvliet et al., 2021, Nature). This is not fully consistent with the naive picture in which a developmental program deterministically wires circuits into a single correct pattern.

## Key Experiments and Research Designs

| No. | Experimental design | Key result | Methodological limitation |
| --- | --- | --- | --- |
| 1 | Complementary gradient detection + in vitro repulsion (chick embryo tectum) | Bidirectional complementary gradients of ELF-1 and Mek4; RAGS induces growth cone collapse | In vitro, lacking in vivo time series; RAGES repels both nasal and temporal sides |
| 2 | Gene knockout to establish molecular necessity (mouse) | After ephrin-A5 deletion, retinal axons establish and maintain dense branches at incorrect topographic sites matching low ephrin-A2 expression | Whole-body knockout, with developmental compensation and non-cell-autonomous effects |
| 3 | Raised receptor levels + mixed population (mouse) | Two ganglion cell populations form two predictable maps by relative EphA level | Topographic readout depends on tracing, does not directly measure function |
| 4 | Reuse of one label across multiple targets (mouse) | EphA5 and ephrin-A2/A5 support mapping of multiple target regions | Covers only some target regions |
| 5 | Intrauterine TTX infusion (fetal cat) | Two weeks of TTX from E42 completely prevents LGN eye-specific layering | TTX blocks all activity, not only spontaneous; systemic exposure |
| 6 | Multi-electrode simultaneous recording (ferret/cat isolated retina) | Seconds-scale synchronous bursts, waves hundreds of micrometers wide, speed about 100 μm/s | Ex vivo, lacking downstream structures |
| 7 | Wave generation mechanism (mouse ex vivo + optical imaging) | Mosaic of activity domains; requires cholinergic transmission from starburst amacrine cells | Ex vivo; not directly linked to downstream refinement |
| 8 | β2 subunit deletion (mouse) | No waves in the first postnatal week, high uncorrelated firing; P8 projection zones large and diffuse, not remodeled later | Whole-body knockout; "no wave" accompanied by high uncorrelated firing, confound not fully excluded |
| 9 | β2 transgenic overexpression altering wave pattern (mouse) | Pattern changed while total amount unchanged, still disrupts mapping → instructive evidence | Which specific features of the pattern act is still being dissected |
| 10 | Retina-specific conditional knockout (Cre-loxP, mouse) | Activity reduced to β2KO levels but residual waves retain local propagation → eye identity blocked, topography preserved | Incomplete retinal recombination may remain; the two readout tasks differ |
| 11 | In vivo whole-brain calcium imaging (newborn mouse) | Before eye opening spontaneous waves sweep the entire visual system and show cross-hemisphere spatiotemporal correlation | Limits of imaging depth and anesthetic state in neonates |
| 12 | Synaptic functional quantification (mouse brain-slice patch clamp) | Input number >20 → 1–3 (3 weeks), surviving input strengthened about 50-fold | Brain slices lose in vivo modulatory inputs |
| 13 | Separation of activity forms (TTX vs. eyelid suture, mouse) | Within the 4 days spanning eye opening, TTX but not deprivation blocks pruning | TTX non-specific; timing effects of visual deprivation complex |
| 14 | Complement/microglia cascade (mouse) | C1q or C3 deficiency causes persistent elimination defects; microglial engulfment depends on CR3/C3 | Relative weight of immune effects vs. neuron-autonomous mechanisms still debated |
| 15 | Genetic bias of competition (mouse neuromuscular junction) | Relative synaptic efficacy determines the outcome of competition | Peripheral synapse; extrapolation to CNS requires caution |
| 16 | Cortical organization before sensory arrival (mouse embryo) | Barrel/columnar structures appear before sensory input and coincide with thalamic calcium waves | Specificity of calcium-wave suppression and developmental compensation |
| 17 | Developmental connectome (nematode, serial-section EM) | Geometry preserved, chemical synaptic connections change substantially, individual differences marked | Invertebrate; n=8 individuals, all same-genotype background |

**A cross-cutting methodological note:** The vast majority of causal evidence above comes from mice, ferrets, and cats; human data consist mainly of postmortem quantitative anatomy (Huttenlocher, 1979, Brain Res; Petanjek et al., 2011, PNAS), mid-gestation single-cell transcriptomics (Polioudakis et al., 2019, Neuron), and childhood MRI/fMRI (Gilmore et al., 2018, Nat Rev Neurosci), none of which can serve directly as causal evidence. For how to evaluate the strength of such cross-species, cross-method convergent evidence, see [[TBF-BS/EN/04_Evidence and Reasoning/Evidence Quality/Reproducibility|Reproducibility]].

## Current Best-Supported Answer

**One-sentence version:** First molecular gradients deliver axons to a roughly correct neighborhood; then spontaneous, **correlated** activity refines the coarse map into topographically ordered connections; finally sensory experience maintains and readjusts these already-refined connections; throughout this process, connections are first overproduced in number and then selectively removed to a stable level.

**Stage-by-stage evidence status:**

| Stage | Dominant mechanism | Representative evidence | Current certainty |
| --- | --- | --- | --- |
| Neurogenesis and regional prespecification | Proliferative units provide a protomap; afferent input can modify final column number | radial unit hypothesis (Rakic, 1988, Science); subplate transitional structure (Kostović & Rakic, 1990, J Comp Neurol); interspecies differences (Bystron et al., 2008, Nat Rev Neurosci) | Descriptive strength, limited causal intervention evidence |
| Target arrival and long-distance pathfinding | Attraction/repulsion by secreted and contact guidance cues | netrin, semaphorin, collapsin, Roundabout families (Luo et al., 1993, Cell; Kolodkin et al., 1993, Cell; Serafini et al., 1994, Cell; Kidd et al., 1998, Cell) | High (in vitro and genetic mutual confirmation) |
| Coarse topographic map establishment | Eph/ephrin complementary gradients, reading relative rather than absolute signal | (Cheng et al., 1995, Cell; Drescher et al., 1995, Cell; Frisén et al., 1998, Neuron; Feldheim et al., 1998, Neuron; Brown et al., 2000, Cell; Cang et al., 2005, Neuron) | High, but "insufficient to explain everything" |
| Spontaneous-activity-driven refinement | Correlated activity selectively stabilizes synchronous inputs | (Shatz & Stryker, 1988, Science; Meister et al., 1991, Science; Feller et al., 1996, Science; McLaughlin et al., 2003, Neuron; Ackman et al., 2012, Nature; Burbridge et al., 2014, Neuron) | High necessity; instructive strong in the eye-identity dimension, weaker in the topographic dimension |
| Experience-driven refinement and maintenance | Sensory-driven activity maintains existing connections | (Hubel & Wiesel, 1970, J Physiol; Chapman & Stryker, 1993, J Neurosci; Hooks & Chen, 2006, Neuron) | High; molecular brake mechanisms in sister node |
| Elimination of excess connections | Overproduction followed by selective elimination, partly executed by complement and microglia | (Chen & Regehr, 2000, Neuron; Buffelli et al., 2003, Nature; Walsh & Lichtman, 2003, Neuron; Stevens et al., 2007, Cell; Schafer et al., 2012, Neuron) | Medium to high; selection rules of executors not fully clarified |

**Necessary restraint:**

- "Molecules establish the coarse map, activity refines the details" is a **weighted generalization**, not a law. A direct counterexample already exists: initial formation of eye-dominance columns is insensitive to activity imbalance (Crowley & Katz, 2000, Science).
- Instructive claims have been tested only in a few rigorous experiments, and conclusions vary with the mapping dimension tested (Xu et al., 2011, Neuron; Xu et al., 2015, Dev Neurobiol).
- Extrapolation to humans is not closed. Human dendritic spine overproduction and pruning differ in magnitude (childhood 2–3 times adult) and timing (continuing to around age 30) from common rodent models (Petanjek et al., 2011, PNAS), and pediatric imaging still provides macroscopic volume and network measures rather than synaptic connections themselves (Gilmore et al., 2018, Nat Rev Neurosci).

## Evidence Quality and Reproducibility

**Cross-method and cross-laboratory confirmation:**

- On the **molecular gradient** side, independent laboratories obtained results in the same year via two routes — ligand cloning/purification (Drescher et al., 1995, Cell) and receptor–ligand complementary gradients (Cheng et al., 1995, Cell) — subsequently replicated at three successive relay levels in mouse superior colliculus (Frisén et al., 1998, Neuron), forebrain dLGN (Feldheim et al., 1998, Neuron), and V1 (Cang et al., 2005, Neuron), with predictable quantitative readouts from the mixed-population experiment that artificially raised receptor levels (Brown et al., 2000, Cell).
- On the **activity refinement** side, evidence converges from mutually independent approaches: fetal cat TTX (Shatz & Stryker, 1988, Science), mouse retinal multi-unit recording (Meister et al., 1991, Science; Feller et al., 1996, Science), receptor subunit knockout (McLaughlin et al., 2003, Neuron), β2 receptor transgenic re-expression (Xu et al., 2011, Neuron), retina-specific conditional knockout (Xu et al., 2015, Dev Neurobiol), and in vivo calcium imaging (Burbridge et al., 2014, Neuron).
- On the **executors of elimination** side, there are two chains — the complement cascade (Stevens et al., 2007, Cell) and microglial engulfment (Schafer et al., 2012, Neuron) — sharing the C3 node.
- A **full-coverage resource layer** provides a hypothesis-independent descriptive substrate: single-cell transcriptomics from gastrulation to birth in mouse embryos identified nearly 800 cell states (La Manno et al., 2021, Nature); a single-cell atlas of human neocortex at mid-gestation (Polioudakis et al., 2019, Neuron).

**Negative results, narrow results, and uncertainties:**

- **Initial coarse-grained structure may not depend on activity.** Early ferret eye-dominance columns are insensitive to experimental activity imbalance (Crowley & Katz, 2000, Science); a residual V1 map persists after triple ephrin-A deletion (Cang et al., 2005, Neuron).
- **"Instructive" is not a universal conclusion.** Under conditions where total activity is reduced to levels comparable to whole-body knockout while spatial propagation features are preserved, the topographic map is preserved but eye-specific layering is impaired (Xu et al., 2015, Dev Neurobiol). Citing "spontaneous activity shapes circuits" from the literature as an undifferentiated statement loses this distinction.
- **Non-specificity of activity blockade.** TTX eliminates spontaneous activity, sensory-driven activity, and any as-yet-unidentified forms of activity simultaneously; the correct attribution of "activity blocked" should be to an "action-potential-dependent process" rather than to "the absence of one specific kind of activity."
- **Temporal limits of human anatomical evidence.** The middle frontal gyrus sample was 21 cases, relied on phosphotungstic acid staining, and required fixation within 36 hours postmortem (Huttenlocher, 1979, Brain Res); different laboratories correct for neuronal density differently, so absolute spine-density values should not be compared directly across studies.
- **Individual differences.** Even among same-genotype individuals, the developmental connectome shows connection differences that make each individual partly unique (Witvliet et al., 2021, Nature); the "typical developmental circuit" is therefore a statistic, not an entity.

## Open Questions

1. **The capacity problem of molecular labels.** How can a few Eph/ephrin gradients accommodate the connection specificity required by thousands of neuronal cell types? There is clear evidence that factors beyond redundant ephrin-As support the residual map (Cang et al., 2005, Neuron); candidate mechanisms include cell-type-specific combinations of adhesion molecules and temporal coding (reviewed in (Sanes & Yamagata, 2009, Annu Rev Cell Dev Biol)), but systematic tests are lacking.
2. **The instructive boundary of spontaneous activity.** Evidence is stronger for eye-specific layering, and causal evidence for the retinal topographic map is weaker and sensitive to the spatial pattern of residual activity (Xu et al., 2015, Dev Neurobiol). What is needed are manipulations that can separate "wave spatial pattern" from "total amount, frequency, and binocular synchrony" one at a time; for recent progress on real-time imaging of activity-dependent axon refinement at the single-axon level in vivo, see review (Matsumoto, 2025, Neurosci Res).
3. **The mechanistic link from spontaneous activity to sensory experience.** What does the spontaneous stage shape such that experience can immediately take over processing? Hooks and Chen's results show that "deprivation is effective only after about a week of visual experience" (Hooks & Chen, 2006, Neuron), but the synaptic basis of this "primed" state is unknown.
4. **The selection rules for elimination tags.** The complement pathway explains only part of it; where the upstream information about "which synapse gets tagged" comes from, and the division of labor among astrocytes, microglia, and neurons, remain unsettled (Stevens et al., 2007, Cell; Schafer et al., 2012, Neuron).
5. **Human correspondence.** To what extent must we assume humans use the same set of mechanisms? What is available is mostly postmortem morphology (Huttenlocher, 1979, Brain Res; Petanjek et al., 2011, PNAS), transcriptomics (Polioudakis et al., 2019, Neuron), and macroscopic imaging (Gilmore et al., 2018, Nat Rev Neurosci), with no causal space.
6. **Species mismatch of timescales.** Human prefrontal reorganization continues into the third decade (Petanjek et al., 2011, PNAS), whereas most key experiments in mouse models focus on the first three postnatal weeks; there is no consensus on how to match the two developmental clocks.

## Related Nodes

- **Published and linkable:**
  - [[TBF-BS/EN/04_Evidence and Reasoning/Evidence Quality/Reproducibility|Reproducibility]] (general framework for evaluating evidence strength)
  - [[TBF-BS/EN/01_Scientific Questions/Development Aging and Disease Mechanisms/What Are the Molecular Brakes on Critical Period Plasticity|What Are the Molecular Brakes on Critical Period Plasticity]] (downstream of this node: why adult plasticity is limited)
- **Candidate related nodes (already in the vault, not yet published):**
  - Scientific question: [[TBF-BS/EN/01_Scientific Questions/Development Aging and Disease Mechanisms/How Is Synaptic Pruning Guided by Experience|How Is Synaptic Pruning Guided by Experience]]
  - Objects: retinal ganglion cells, growth cone, superior colliculus, thalamus, primary visual cortex, thalamocortical circuit, direction-selective cells, pyramidal neurons, neural stem cells, microglia, astrocytes, [[TBF-BS/EN/02_Research Objects and Scales/Molecules and Neurotransmitters/BDNF|BDNF]], NMDA receptor, acetylcholine
  - Model systems: mouse model, nematode model, non-human primate model, human brain organoids
  - Methods: gene knockout and knockin, pharmacological intervention, lesion experiment, optogenetics, calcium imaging, two-photon microscopy, patch clamp, voltage clamp, electron microscopy, connectomics, neural tracing, single-cell RNA sequencing, spatial transcriptomics, Hebbian learning, spike-timing-dependent plasticity
  - Reasoning: necessity and sufficiency, extrapolation from animal models to humans, [[TBF-BS/EN/04_Evidence and Reasoning/Types of Inference/Correlation and Causation|correlation and causation]], external validity, convergence of evidence

## Key Literature and Resources

**Editorial note:** In-text citations are unified as "author–year–journal abbreviation": parenthetical citations are written as `(Author et al., Year, Journal)`, and Chinese narrative citations as "Author et al. (Year, Journal)". Three or more authors use `et al.`, two authors use `&`, and a single author uses the single surname. The table below is sorted by publication year; the "In-text citation" column gives the corresponding parenthetical form. Original paper titles, journals, volumes/pages, DOIs, evidence nature, and support scope are all retained. Bibliographies and abstracts were cross-checked against public sources and do not represent independent recomputation of raw data for every paper; resources are current through October 2026, and items not independently replicated are not listed as established consensus.

| In-text citation | Authors, year, and paper title | Journal / volume:pages | DOI / permanent link | Evidence nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Sperry, 1963, PNAS) | Sperry RW (1963). Chemoaffinity in the orderly growth of nerve fiber patterns and connections | PNAS 50(4):703-710 | [Original entry](https://doi.org/10.1073/pnas.50.4.703) | — | — |
| (Hubel & Wiesel, 1970, J Physiol) | Hubel DH, Wiesel TN (1970). The period of susceptibility to the physiological effects of unilateral eye closure in kittens | J Physiol 206(2):419-436 | [Original entry](https://doi.org/10.1113/jphysiol.1970.sp009022) | — | — |
| (Changeux & Danchin, 1976, Nature) | Changeux JP, Danchin A (1976). Selective stabilisation of developing synapses as a mechanism for the specification of neuronal networks | Nature 264(5588):705-712 | [Original entry](https://doi.org/10.1038/264705a0) | — | — |
| (Huttenlocher, 1979, Brain Res) | Huttenlocher PR (1979). Synaptic density in human frontal cortex — developmental changes and effects of aging | Brain Res 163(2):195-205 | [Original entry](https://doi.org/10.1016/0006-8993\(79\)90349-4) | — | — |
| (Rakic et al., 1986, Science) | Rakic P, Bourgeois JP, Eckenhoff MF, Zecevic N, Goldman-Rakic PS (1986). Concurrent overproduction of synapses in diverse regions of the primate cerebral cortex | Science 232(4747):232-235 | [Original entry](https://doi.org/10.1126/science.3952506) | — | — |
| (Rakic, 1988, Science) | Rakic P (1988). Specification of cerebral cortical areas | Science 241(4862):170-176 | [Original entry](https://doi.org/10.1126/science.3291116) | — | — |
| (Shatz & Stryker, 1988, Science) | Shatz CJ, Stryker MP (1988). Prenatal tetrodotoxin infusion blocks segregation of retinogeniculate afferents | Science 242(4875):87-89 | [Original entry](https://doi.org/10.1126/science.3175636) | — | — |
| (Kostović & Rakic, 1990, J Comp Neurol) | Kostović I, Rakic P (1990). Developmental history of the transient subplate zone in the visual and somatosensory cortex of the macaque monkey and human brain | J Comp Neurol 297(3):441-470 | [Original entry](https://doi.org/10.1002/cne.902970309) | — | — |
| (Meister et al., 1991, Science) | Meister M, Wong RO, Baylor DA, Shatz CJ (1991). Synchronous bursts of action potentials in ganglion cells of the developing mammalian retina | Science 252(5008):939-943 | [Original entry](https://doi.org/10.1126/science.2035024) | — | — |
| (Chapman & Stryker, 1993, J Neurosci) | Chapman B, Stryker MP (1993). Development of orientation selectivity in ferret visual cortex and effects of deprivation | J Neurosci 13(12):5251-5262 | [Original entry](https://doi.org/10.1523/JNEUROSCI.13-12-05251.1993) | — | — |
| (Kolodkin et al., 1993, Cell) | Kolodkin AL, Matthes DJ, Goodman CS (1993). The semaphorin genes encode a family of transmembrane and secreted growth cone guidance molecules | Cell 75(7):1389-1399 | [Original entry](https://doi.org/10.1016/0092-8674\(93\)90625-Z) | — | — |
| (Luo et al., 1993, Cell) | Luo Y, Raible D, Raper JA (1993). Collapsin: a protein in brain that induces the collapse and paralysis of neuronal growth cones | Cell 75(2):217-227 | [Original entry](https://doi.org/10.1016/0092-8674\(93\)80064-L) | — | — |
| (Wong et al., 1993, Neuron) | Wong RO, Meister M, Shatz CJ (1993). Transient period of correlated bursting activity during development of the mammalian retina | Neuron 11(5):923-938 | [Original entry](https://doi.org/10.1016/0896-6273\(93\)90122-8) | — | — |
| (Serafini et al., 1994, Cell) | Serafini T, Kennedy TE, Galko MJ, Mirzayan C, Jessell TM, Tessier-Lavigne M (1994). The netrins define a family of axon outgrowth-promoting proteins homologous to _C. elegans_ UNC-6 | Cell 78(3):409-424 | [Original entry](https://doi.org/10.1016/0092-8674\(94\)90420-0) | — | — |
| (Cheng et al., 1995, Cell) | Cheng HJ, Nakamoto M, Bergemann AD, Flanagan JG (1995). Complementary gradients in expression and binding of ELF-1 and Mek4 in development of the topographic retinotectal projection map | Cell 82(3):371-381 | [Original entry](https://doi.org/10.1016/0092-8674\(95\)90426-3) | — | — |
| (Drescher et al., 1995, Cell) | Drescher U, Kremoser C, Handwerker C, Löschinger J, Noda M, Bonhoeffer F (1995). In vitro guidance of retinal ganglion cell axons by RAGS, a 25 kDa tectal protein related to ligands for Eph receptor tyrosine kinases | Cell 82(3):359-370 | [Original entry](https://doi.org/10.1016/0092-8674\(95\)90425-5) | — | — |
| (Feller et al., 1996, Science) | Feller MB, Wellis DP, Stellwagen D, Werblin FS, Shatz CJ (1996). Requirement for cholinergic synaptic transmission in the propagation of spontaneous retinal waves | Science 272(5265):1182-1187 | [Original entry](https://doi.org/10.1126/science.272.5265.1182) | — | — |
| (Tessier-Lavigne & Goodman, 1996, Science) | Tessier-Lavigne M, Goodman CS (1996). The molecular biology of axon guidance | Science 274(5290):1123-1133 | [Original entry](https://doi.org/10.1126/science.274.5290.1123) | — | — |
| (Feldheim et al., 1998, Neuron) | Feldheim DA, Vanderhaeghen P, Hansen MJ, Frisén J, Lu Q, Barbacid M, Flanagan JG (1998). Topographic guidance labels in a sensory projection to the forebrain | Neuron 21(6):1303-1313 | [Original entry](https://doi.org/10.1016/S0896-6273\(00\)80650-9) | — | — |
| (Frisén et al., 1998, Neuron) | Frisén J, Yates PA, McLaughlin T, Friedman GC, O'Leary DDM, Barbacid M (1998). Ephrin-A5 (AL-1/RAGS) is essential for proper retinal axon guidance and topographic mapping in the mammalian visual system | Neuron 20(2):235-243 | [Original entry](https://doi.org/10.1016/S0896-6273\(00\)80452-3) | — | — |
| (Kidd et al., 1998, Cell) | Kidd T, Brose K, Mitchell KJ, Fetter RD, Tessier-Lavigne M, Goodman CS, Tear G (1998). Roundabout controls axon crossing of the CNS midline and defines a novel subfamily of evolutionarily conserved guidance receptors | Cell 92(2):205-215 | [Original entry](https://doi.org/10.1016/S0092-8674\(00\)80915-0) | — | — |
| (Brown et al., 2000, Cell) | Brown A, Yates PA, Burrola P, Ortuño D, Vaidya A, Jessell TM, Pfaff SL, O'Leary DDM, Lemke G (2000). Topographic mapping from the retina to the midbrain is controlled by relative but not absolute levels of EphA receptor signaling | Cell 102(1):77-88 | [Original entry](https://doi.org/10.1016/S0092-8674\(00\)00012-X) | — | — |
| (Chen & Regehr, 2000, Neuron) | Chen C, Regehr WG (2000). Developmental remodeling of the retinogeniculate synapse | Neuron 28(3):955-966 | [Original entry](https://doi.org/10.1016/S0896-6273\(00\)00166-5) | — | — |
| (Crowley & Katz, 2000, Science) | Crowley JC, Katz LC (2000). Early development of ocular dominance columns | Science 290(5495):1321-1324 | [Original entry](https://doi.org/10.1126/science.290.5495.1321) | — | — |
| (Buffelli et al., 2003, Nature) | Buffelli M, Burgess RW, Feng G, Lobe CG, Lichtman JW, Sanes JR (2003). Genetic evidence that relative synaptic efficacy biases the outcome of synaptic competition | Nature 424(6947):430-434 | [Original entry](https://doi.org/10.1038/nature01844) | — | — |
| (McLaughlin et al., 2003, Neuron) | McLaughlin T, Torborg CL, Feller MB, O'Leary DDM (2003). Retinotopic map refinement requires spontaneous retinal waves during a brief critical period of development | Neuron 40(6):1147-1160 | [Original entry](https://doi.org/10.1016/S0896-6273\(03\)00790-6) | — | — |
| (Walsh & Lichtman, 2003, Neuron) | Walsh MK, Lichtman JW (2003). In vivo time-lapse imaging of synaptic takeover associated with naturally occurring synapse elimination | Neuron 37(1):67-73 | [Original entry](https://doi.org/10.1016/S0896-6273\(02\)01142-X) | — | — |
| (Cang et al., 2005, Neuron) | Cang J, Kaneko M, Yamada J, Woods G, Stryker MP, Feldheim DA (2005). Ephrin-As guide the formation of functional maps in the visual cortex | Neuron 48(4):577-589 | [Original entry](https://doi.org/10.1016/j.neuron.2005.10.026) | — | — |
| (Chandrasekaran et al., 2005, J Neurosci) | Chandrasekaran AR, Plas DT, Gonzalez E, Crair MC (2005). Evidence for an instructive role of retinal activity in retinotopic map refinement in the superior colliculus of the mouse | J Neurosci 25(29):6929-6938 | [Original entry](https://doi.org/10.1523/JNEUROSCI.1470-05.2005) | — | — |
| (Hooks & Chen, 2006, Neuron) | Hooks BM, Chen C (2006). Distinct roles for spontaneous and visual activity in remodeling of the retinogeniculate synapse | Neuron 52(2):281-291 | [Original entry](https://doi.org/10.1016/j.neuron.2006.07.007) | — | — |
| (Stevens et al., 2007, Cell) | Stevens B, Allen NJ, Vazquez LE, Howell GR, Christopherson KS, Nouri N, Micheva KD, Mehalow AK, Huberman AD, Stafford B, Sher A, Litke AM, Lambris JD, Smith SJ, John SWM, Barres BA (2007). The classical complement cascade mediates CNS synapse elimination | Cell 131(6):1164-1178 | [Original entry](https://doi.org/10.1016/j.cell.2007.10.036) | — | — |
| (Bystron et al., 2008, Nat Rev Neurosci) | Bystron I, Blakemore C, Rakic P (2008). Development of the human cerebral cortex: Boulder Committee revisited | Nat Rev Neurosci 9(2):110-122 | [Original entry](https://doi.org/10.1038/nrn2252) | — | — |
| (Sanes & Yamagata, 2009, Annu Rev Cell Dev Biol) | Sanes JR, Yamagata M (2009). Many paths to synaptic specificity | Annu Rev Cell Dev Biol 25(1):161-195 | [Original entry](https://doi.org/10.1146/annurev.cellbio.24.110707.175402) | — | — |
| (Triplett et al., 2009, Cell) | Triplett JW, Owens MT, Yamada J, Lemke G, Cang J, Stryker MP, Feldheim DA (2009). Retinal input instructs alignment of visual topographic maps | Cell 139(1):175-185 | [Original entry](https://doi.org/10.1016/j.cell.2009.08.028) | — | — |
| (Kolodkin & Tessier-Lavigne, 2011, Cold Spring Harb Perspect Biol) | Kolodkin AL, Tessier-Lavigne M (2011). Mechanisms and molecules of neuronal wiring: a primer | Cold Spring Harb Perspect Biol 3(6):a001727 | [Original entry](https://doi.org/10.1101/cshperspect.a001727) | — | — |
| (Petanjek et al., 2011, PNAS) | Petanjek Z, Judaš M, Šimić G, Rasin MR, Uylings HBM, Rakic P, Kostović I (2011). Extraordinary neoteny of synaptic spines in the human prefrontal cortex | PNAS 108(32):13281-13286 | [Original entry](https://doi.org/10.1073/pnas.1105108108) | — | — |
| (Xu et al., 2011, Neuron) | Xu HP, Furman M, Mineur YS, Chen H, King SL, Zenisek D, Zhou ZJ, Butts DA, Tian N, Picciotto MR, Crair MC (2011). An instructive role for patterned spontaneous retinal activity in mouse visual map development | Neuron 70(6):1115-1127 | [Original entry](https://doi.org/10.1016/j.neuron.2011.04.028) | — | — |
| (Ackman et al., 2012, Nature) | Ackman JB, Burbridge TJ, Crair MC (2012). Retinal waves coordinate patterned activity throughout the developing visual system | Nature 490(7419):219-225 | [Original entry](https://doi.org/10.1038/nature11529) | — | — |
| (Schafer et al., 2012, Neuron) | Schafer DP, Lehrman EK, Kautzman AG, Koyama R, Mardinly AR, Yamasaki R, Ransohoff RM, Greenberg ME, Barres BA, Stevens B (2012). [[TBF-BS/EN/02_Research Objects and Scales/Cell Types/Microglia\|Microglia]] sculpt postnatal neural circuits in an activity and complement-dependent manner | Neuron 74(4):691-705 | [Original entry](https://doi.org/10.1016/j.neuron.2012.03.026) | — | — |
| (Kirkby et al., 2013, Neuron) | Kirkby LA, Sack GS, Firl A, Feller MB (2013). A role for correlated spontaneous activity in the assembly of neural circuits | Neuron 80(5):1129-1144 | [Original entry](https://doi.org/10.1016/j.neuron.2013.10.030) | — | — |
| (Burbridge et al., 2014, Neuron) | Burbridge TJ, Xu HP, Ackman JB, Ge X, Zhang Y, Ye MJ, Zhou ZJ, Xu J, Contractor A, Crair MC (2014). Visual circuit development requires patterned activity mediated by retinal acetylcholine receptors | Neuron 84(5):1049-1064 | [Original entry](https://doi.org/10.1016/j.neuron.2014.10.051) | — | — |
| (Xu et al., 2015, Dev Neurobiol) | Xu HP, Burbridge TJ, Chen MG, Ge X, Zhang Y, Zhou ZJ, Crair MC (2015). Spatial pattern of spontaneous retinal waves instructs retinotopic map refinement more than activity frequency | Dev Neurobiol 75(6):621-640 | [Original entry](https://doi.org/10.1002/dneu.22288) | — | — |
| (Gilmore et al., 2018, Nat Rev Neurosci) | Gilmore JH, Knickmeyer RC, Gao W (2018). Imaging structural and functional brain development in early childhood | Nat Rev Neurosci 19(3):123-137 | [Original entry](https://doi.org/10.1038/nrn.2018.1) | — | — |
| (Antón-Bolaños et al., 2019, Science) | Antón-Bolaños N, Sempere-Ferràndez A, Guillamón-Vivancos T, Martini FJ, Pérez-Saiz L, Gezelius H, Filipchuk A, Valdeolmillos M, López-Bendito G (2019). Prenatal activity from thalamic neurons governs the emergence of functional cortical maps in mice | Science 364(6444):987-990 | [Original entry](https://doi.org/10.1126/science.aav7617) | — | — |
| (Polioudakis et al., 2019, Neuron) | Polioudakis D, de la Torre-Ubieta L, Langerman J, Elkins AG, Shi X, Stein JL, Vuong CK, Nichterwitz S, Gevorgian M, Opland CK, Lu D, Connell W, Ruzzo EK, Lowe JK, Hadzic T, Hinz FI, Sabri S, Lowry WE, Gerstein MB, Plath K, Geschwind DH (2019). A single-cell transcriptomic atlas of human neocortical development during mid-gestation | Neuron 103(5):785-801 | [Original entry](https://doi.org/10.1016/j.neuron.2019.06.011) | — | — |
| (Ge et al., 2021, Science) | Ge X, Zhang K, Gribizis A, Hamodi AS, Sabino AM, Crair MC (2021). Retinal waves prime visual motion detection by simulating future optic flow | Science 373(6553):eabd0830 | [Original entry](https://doi.org/10.1126/science.abd0830) | — | — |
| (La Manno et al., 2021, Nature) | La Manno G, Siletti K, Furlan A, Gyllborg D, Vinsland E, Mossi Albiach A, Mattsson Langseth C, Khven I, Lederer AR, Dratva LM, Johnsson A, Nilsson M, Lönnerberg P, Linnarsson S (2021). Molecular architecture of the developing mouse brain | Nature 596(7870):92-96 | [Original entry](https://doi.org/10.1038/s41586-021-03775-x) | — | — |
| (Witvliet et al., 2021, Nature) | Witvliet D, Mulcahy B, Mitchell JK, Meirovitch Y, Berger DR, Wu Y, Liu Y, Koh WX, Parvathala R, Holmyard D, Schalek RL, Shavit N, Chisholm AD, Lichtman JW, Samuel ADT, Zhen M (2021). Connectomes across development reveal principles of brain maturation | Nature 596(7871):257-261 | [Original entry](https://doi.org/10.1038/s41586-021-03778-8) | — | — |
| (Matsumoto, 2025, Neurosci Res) | Matsumoto N (2025). Endogenously generated patterns of neural activity sculpt axon connectivity | Neurosci Res | [Original entry](https://doi.org/10.1016/j.neures.2025.05.003) | — | — |
