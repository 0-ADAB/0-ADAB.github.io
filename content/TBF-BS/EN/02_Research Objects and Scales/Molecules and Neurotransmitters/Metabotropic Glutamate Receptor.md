---
publish: true
type: concept
title: "Metabotropic Glutamate Receptor"
axis: Research Objects and Scales
category: "Molecules and Neurotransmitters"
core: false
description: "Metabotropic glutamate receptors are eight class C G-protein-coupled receptors activated by glutamate, regulating synaptic transmission, neuronal excitability, and plasticity through subtype-specific intracellular signaling."
aliases:
  - mGlu receptor
  - mGluR
  - mGluRs
  - metabotropic glutamate receptors
tags:
  - Type/Concept
  - Layer/World
review_status: needs_review
agent: "GPT-6"
---

# Metabotropic Glutamate Receptor

> **One-sentence definition:** Metabotropic glutamate receptors (metabotropic glutamate receptors, mGlu receptors/mGluRs) are a group of **class C G-protein-coupled receptors (GPCRs)** that sense glutamate and regulate cell function through G proteins and related signaling networks; they mainly change the conditions under which neural signals are transmitted, rather than themselves forming fast ion-conducting channels like AMPA receptors. (Acher et al., 2025, IUPHAR/BPS Guide to Pharmacology; Gregory & Goudet, 2021, Pharmacol Rev; Reiner & Levitz, 2018, Neuron)

## Quick Understanding

At the same glutamatergic synapse, **ionotropic glutamate receptors** (such as AMPA and NMDA) often directly mediate faster synaptic currents; **metabotropic glutamate receptors** instead change ion channels, transmitter release, protein synthesis, or receptor trafficking through G proteins, second messengers, and effector proteins. Their effects are often slower and longer-lasting, but the exact time course and electrophysiological outcome depend on subtype, cellular location, stimulation pattern, and measurement readout; one cannot say mGlu necessarily produces only "chronic inhibition." (Niswender & Conn, 2010, Annu Rev Pharmacol Toxicol; Reiner & Levitz, 2018, Neuron)

According to IUPHAR/BPS nomenclature and pharmacological classification, mammalian classic mGlu receptors comprise **8 subtypes in 3 groups**: (Acher et al., 2025, IUPHAR/BPS Guide to Pharmacology; Gregory & Goudet, 2021, Pharmacol Rev)

| Group | Receptors | Main classic coupling | Typical function for understanding (not an exclusive rule) |
| --- | --- | --- | --- |
| **Group I** | mGlu1, mGlu5 | Gq/11 → PLCβ → IP₃/DAG, Ca²⁺/PKC, etc. | Often postsynaptic, participating in regulation of excitability and plasticity |
| **Group II** | mGlu2, mGlu3 | Gi/o → commonly adenylyl cyclase inhibition, cAMP changes | Often presynaptic regulation of release; postsynaptic and glia-related signaling also observed |
| **Group III** | mGlu4, mGlu6, mGlu7, mGlu8 | Usually Gi/o (mGlu6 retinal signaling notably depends on Go) | Most subtypes regulate presynaptic transmission; **mGlu6 is an important special case in retinal ON bipolar cells** |

**Remember three boundaries:** (1) whether a receptor is pre- or postsynaptic is not absolutely divided by group; (2) Gi/o coupling does not mean a net decrease in output in every neural circuit; (3) "glutamate is an excitatory neurotransmitter" does not mean every receptor activated by glutamate causes depolarization. (Gregory & Goudet, 2021, Pharmacol Rev; Ferraguti & Shigemoto, 2006, Cell Tissue Res; Shigemoto et al., 1997, J Neurosci; Martín et al., 2010, J Biol Chem)

## Conceptual Definition and Boundaries

1. **The object of study is a receptor family, not the transmitter molecule.** [[TBF-BS/EN/02_Research Objects and Scales/Molecules and Neurotransmitters/Glutamate|Glutamate]] is the endogenous ligand; mGlu1–mGlu8 are membrane-protein receptors. The corresponding human genes are usually written **GRM1–GRM8**; older literature may write mGluR1, mGluR5, etc., while newer pharmacological sources often write mGlu1, mGlu5. (Acher et al., 2025, IUPHAR/BPS Guide to Pharmacology; Gregory & Goudet, 2021, Pharmacol Rev)
2. **Strictly distinguished from ionotropic receptors.** AMPA/NMDA/kainate receptors (iGluRs) have ion-channel properties; mGluRs are GPCRs and do not directly form glutamate-gated cation pores. The two can influence each other through synaptic proteins and signaling cascades, especially in long-term plasticity, and must not be conflated. (Reiner & Levitz, 2018, Neuron; Snyder et al., 2001, Nat Neurosci; Waung et al., 2008, Neuron)
3. **Subtype classification does not equal absolute specificity of pharmacological tools.** Some orthosteric agonists act at multiple subtypes; allosteric modulators (PAM/NAM) usually bind sites distinct from glutamate, but selectivity, probe dependence, receptor reserve, and signaling bias must be tested experimentally case by case. (Gregory & Goudet, 2021, Pharmacol Rev; Niswender & Conn, 2010, Annu Rev Pharmacol Toxicol; Rook et al., 2015, Neuron)
4. **The research scope is mainly the mammalian nervous system.** Expression has also been reported in other cells/tissues; cultured-cell signals, rodent brain slices, and patient clinical measures should not be treated as results at the same level. (Ferraguti & Shigemoto, 2006, Cell Tissue Res; Nicoletti et al., 2011, Neuropharmacology)

## Structure and Mechanism (where applicable)

### 1. Receptor structure and activation

- The typical mGlu receptor structure contains a large extracellular **Venus flytrap (VFT, bilobed "flytrap"-like) ligand-binding domain**, a cysteine-rich connecting region (CRD), and a **seven-transmembrane domain (7TM)**. Classic structural studies confirmed that it operates as a dimer; upon glutamate binding, the VFT, CRD, and transmembrane domains undergo coupled conformational changes that recruit intracellular transducing proteins. (Kunishima et al., 2000, Nature; Doré et al., 2014, Nature; Koehl et al., 2019, Nature)
- Cryo-EM results from different systems such as mGlu2, mGlu4, and mGlu5 show that **the two subunits within a dimer can adopt an asymmetric division of labor during activation and G-protein binding**; this does not mean that the same subunit always works on the same side in all receptors at all times. (Lin et al., 2021, Nature; Seven et al., 2021, Nature; Kumar et al., 2024, Nature)
- Evidence for homodimers is strong, and **heterodimers also have experimental evidence at the single-molecule, functional, and structural levels**, e.g. mGlu2–mGlu3 and mGlu2–mGlu7; but the expression level, stoichiometric proportion, and physiological necessity of a given heteromeric combination in native brain regions still require direct verification and cannot be inferred from paired binding in transfected or purified samples as universal coexistence in vivo. (Levitz et al., 2016, Neuron; Du et al., 2021, Nature; Latorraca et al., 2025, Nat Chem Biol)
- Studies in 2024–2025 combining nanodisc structures, single-molecule fluorescence, and molecular dynamics support a **multi-stage, dynamic activation pathway**: agonist binding, inter-domain coupling, allosteric ligand stabilization of particular conformations, and final transducer binding can occur in separable steps; one static structure cannot represent the full activation dynamics. (Kumar et al., 2024, Nature; Latorraca et al., 2025, Nat Chem Biol)

### 2. Intracellular signaling and synaptic location

- **Group I (mGlu1/5):** The classic pathway is Gq/11–PLCβ–IP₃/DAG, which can connect to Ca²⁺, PKC, MAPK, protein synthesis, and ion-channel modulation. Studies of mGlu1 in cerebellar Purkinje cells and mGlu5 in hippocampus provide brain-region-specific examples, but cannot be taken as evidence that the two are functionally interchangeable. (Gregory & Goudet, 2021, Pharmacol Rev; Niswender & Conn, 2010, Annu Rev Pharmacol Toxicol; Aiba et al., 1994, Cell; Lüscher & Huber, 2010, Neuron)
- **Groups II/III:** Typical Gi/o signaling often regulates adenylyl cyclase and presynaptic Ca²⁺ channels, affecting release probability; but the direction of action depends on whether the terminal is excitatory or inhibitory, local feedback circuits, and stimulation history. Studies of isolated cortical nerve endings also found that under certain sustained drug treatments **mGlu7 can participate in promoting glutamate release**, suggesting it is not "universally inhibitory." (Gregory & Goudet, 2021, Pharmacol Rev; Niswender & Conn, 2010, Annu Rev Pharmacol Toxicol; Shigemoto et al., 1997, J Neurosci; Martín et al., 2010, J Biol Chem)
- **Nanoscale spatial organization:** Immuno-EM studies in hippocampus localized mGlu7 to parts of the presynaptic active zone; subsequent super-resolution and single-molecule tracking showed that mGlu2 and mGlu7 differ in surface position and mobility on the presynaptic membrane. This spatial organization relates to receptor sensitivity to synaptic glutamate peaks, but the relevant simulations still depend on model parameters. (Shigemoto et al., 1996, Nature; Shigemoto et al., 1997, J Neurosci; Bodzęta et al., 2022, Mol Biol Cell)
- **Visual exception (mGlu6):** In darkness, glutamate released by photoreceptors activates mGlu6 on ON bipolar cells, contributing via Go to closure of TRPM1 channels; light reduces glutamate release, and relief of this signal favors depolarization of ON bipolar cells. mGlu6 knockout impairs the mouse ON response; the related ion-channel mechanism and the 2026 mGlu6 structural results are complementary, but verify different experimental levels. (Masu et al., 1995, Cell; Xu et al., 2016, Sci Rep; Lee et al., 2026, Nat Commun)

### 3. Pharmacological intervention: orthosteric and allosteric

- **Orthosteric** agonists/antagonists target the glutamate-binding region; **positive allosteric modulators (PAMs)** and **negative allosteric modulators (NAMs)** usually act at other sites. A PAM does not necessarily only enhance endogenous ligand action under all experimental conditions; some compounds also have intrinsic agonist activity, probe dependence, or pathway bias. (Gregory & Goudet, 2021, Pharmacol Rev; Doré et al., 2014, Nature; Rook et al., 2015, Neuron)
- The transmembrane structure of mGlu5 and the activation structures of mGlu2/4 provide a basis for designing allosteric drugs; but "a bindable site exists" and "there is clinical efficacy or safety" are completely different evidence levels. (Doré et al., 2014, Nature; Lin et al., 2021, Nature; Rook et al., 2015, Neuron; Kos et al., 2024, ACS Pharmacol Transl Sci)
- **β-arrestin-related regulation is becoming an independent research topic.** Structural and biophysical studies from 2025–2026 on mGlu3, mGlu5, mGlu7, and mGlu8 show different numbers, positions, and receptor conformations of arrestin binding; some structures used tail replacement, stabilizing proteins, or overexpression. The more appropriate formulation is therefore "multiple subtype- and construct-dependent binding models exist," rather than assigning one common desensitization posture to all mGlu receptors. (Wen et al., 2025, Nat Chem Biol; Lin et al., 2026, Nat Commun; Marx et al., 2026, Nat Commun)

### 4. Links with synaptic plasticity and AMPA receptors

- In some **hippocampal group I mGlu receptor-dependent LTD (long-term depression)** models, local protein translation after receptor activation, increased Arc/Arg3.1, and changes in AMPA receptor surface number/internalization kinetics form an experimentally intervenable evidence chain. (Huber et al., 2000, Science; Snyder et al., 2001, Nat Neurosci; Waung et al., 2008, Neuron)
- mGlu1 at cerebellar parallel-fiber–Purkinje-cell synapses participates in LTD and motor learning, but that circuit mechanism cannot be copied directly to hippocampus; likewise, **not all mGluR-LTD depends on new protein synthesis**: animal age, brain region, and Fmr1 deletion status all change this dependence. (Aiba et al., 1994, Cell; Lüscher & Huber, 2010, Neuron; Huber et al., 2002, PNAS)

## Key Studies and Reproducibility

| Research chain | Original observation / method | Cross-method support or important inconsistency | Cautious conclusion that can be drawn |
| --- | --- | --- | --- |
| **Receptor discovery and classification** | Two early cloning groups in 1991, family subtype expansion in 1992 (Masu et al., 1991, Nature; Houamed et al., 1991, Science; Tanabe et al., 1992, Neuron) | Pharmacological and sequence classification compiled by independent reviews and IUPHAR standards (Acher et al., 2025, IUPHAR/BPS Guide to Pharmacology; Gregory & Goudet, 2021, Pharmacol Rev; Conn & Pin, 1997, Annu Rev Pharmacol Toxicol) | The eight-subtype/three-group framework is reliably usable nomenclature |
| **Extracellular-to-intracellular activation** | mGlu1 extracellular structure and mGlu5 transmembrane structure (Kunishima et al., 2000, Nature; Doré et al., 2014, Nature) | Full-length structures, mGlu2/4–Gi structures, and stepwise kinetics studies complement each other (Koehl et al., 2019, Nature; Lin et al., 2021, Nature; Seven et al., 2021, Nature; Kumar et al., 2024, Nature; Latorraca et al., 2025, Nat Chem Biol) | Dimer conformational change is associated with G-protein activation; details vary by subtype/conditions |
| **Heterodimers** | Single-molecule counting, conformational and artificial-tethering studies (Levitz et al., 2016, Neuron) | mGlu2–mGlu7 structural and functional data (Du et al., 2021, Nature) | Heterodimerization can hold in experimental systems; the general proportion in native circuits is uncertain |
| **Subtype location and feedback** | Immuno-EM / brain-region pathway lesions (Shigemoto et al., 1996, Nature; Shigemoto et al., 1997, J Neurosci) | Super-resolution, single-molecule tracking, and model computation (Bodzęta et al., 2022, Mol Biol Cell); mGlu7 release-promoting counterexample (Martín et al., 2010, J Biol Chem) | The sign of modulation depends on receptor location, stimulation conditions, and cell type |
| **Retinal ON signaling** | mGlu6 knockout (Masu et al., 1995, Cell) | Go/TRPM1 physiology and biochemistry (Xu et al., 2016, Sci Rep), 2026 mGlu6 structure (Lee et al., 2026, Nat Commun) | mGlu6 has a necessary role in the studied mouse ON pathway; molecular-step evidence is progressively strengthening |
| **Hippocampal LTD and AMPAR** | Slice physiology, new protein synthesis, and receptor trafficking (Huber et al., 2000, Science; Snyder et al., 2001, Nat Neurosci) | Arc mechanistic intervention (Waung et al., 2008, Neuron); review notes inconsistency across animal ages and Fmr1 models (Lüscher & Huber, 2010, Neuron; Huber et al., 2002, PNAS) | Specific LTD models can depend on translation and AMPAR internalization; cannot be written as a brain-wide universal law |
| **Fragile X translation** | Enhanced LTD in Fmr1 mice and genetic rescue by reducing mGlu5 expression (Huber et al., 2002, PNAS; Dölen et al., 2007, Neuron) | Two mavoglurant human randomized trials both missed primary endpoints (Berry-Kravis et al., 2016, Sci Transl Med) | Animal mechanisms support a therapeutic hypothesis, but the preset human symptom endpoints were not confirmed |
| **Schizophrenia translation** | Early phase II trial of an mGlu2/3 agonist showed a positive signal (Patil et al., 2007, Nat Med) | Later placebo-controlled trials in different settings showed no add-on advantage for negative symptoms (Stauffer et al., 2013, Schizophr Res) | Clinical efficacy depends on the specific drug, patient population, and protocol; should not be claimed as validated |
| **Arrestin binding modes** | Structures and functions of mGlu3, mGlu5/7, mGlu8 (Wen et al., 2025, Nat Chem Biol; Lin et al., 2026, Nat Commun; Marx et al., 2026, Nat Commun) | Different subtypes show inactive-like/active-like binding states and different geometries; engineered samples limit in-situ inference | New studies support multiple binding routes, not yet reducible to one family-wide model |

**Evidence-level note:** Mutual corroboration of "structure/coupling" by multiple techniques is not independent replication of "a certain drug is effective in a population." Prespecified endpoints of randomized clinical trials take precedence over post-hoc subgroup interpretations; reviews help form frameworks but cannot replace primary data for specific outcomes. (Gregory & Goudet, 2021, Pharmacol Rev; Lüscher & Huber, 2010, Neuron; Berry-Kravis et al., 2016, Sci Transl Med; Stauffer et al., 2013, Schizophr Res)

## Relatively Stable Understanding at Present

1. **mGlu1–mGlu8 are eight classic subtypes in three groups I/II/III; they are class C GPCRs, not ionotropic glutamate channels.** (Acher et al., 2025, IUPHAR/BPS Guide to Pharmacology; Gregory & Goudet, 2021, Pharmacol Rev; Tanabe et al., 1992, Neuron)
2. **Receptors operate as dimers, and ligand binding together with extracellular–transmembrane domain changes participates in signal activation.** Crystal, cryo-EM, single-molecule, and functional data from different teams jointly support this basic framework. (Kunishima et al., 2000, Nature; Levitz et al., 2016, Neuron; Koehl et al., 2019, Nature; Lin et al., 2021, Nature; Seven et al., 2021, Nature)
3. **Classic G-protein preferences follow group patterns, but physiological function depends on cell location and specific effector pathways.** Group I commonly uses Gq/11, groups II/III usually Gi/o; the Go–TRPM1 action of mGlu6 is an important concrete example. (Gregory & Goudet, 2021, Pharmacol Rev; Ferraguti & Shigemoto, 2006, Cell Tissue Res; Shigemoto et al., 1997, J Neurosci; Masu et al., 1995, Cell; Xu et al., 2016, Sci Rep)
4. **mGlu receptors can participate in synaptic plasticity and glutamate-receptor trafficking.** For example, mGlu1 is linked to cerebellar LTD, and group I mGlu to some hippocampal LTD/AMPAR internalization; effects cannot be generalized unconditionally across brain regions. (Aiba et al., 1994, Cell; Huber et al., 2000, Science; Snyder et al., 2001, Nat Neurosci; Waung et al., 2008, Neuron; Lüscher & Huber, 2010, Neuron)
5. **Structural and animal-pharmacology results have not automatically translated into clinical therapies.** The mGluR theory of fragile X is a mechanistic hypothesis awaiting clinical testing (Bear et al., 2004, Trends Neurosci); the two mavoglurant randomized trials missed primary endpoints; mGlu2/3-related schizophrenia research also has protocol-dependent inconsistent clinical results. (Berry-Kravis et al., 2016, Sci Transl Med; Patil et al., 2007, Nat Med; Stauffer et al., 2013, Schizophr Res; Kos et al., 2024, ACS Pharmacol Transl Sci)

## Controversies and Boundaries of Inference

- **"Groups II/III are all inhibitory receptors" is an oversimplification.** This is a convenient shorthand derived from typical Gi/o coupling or presynaptic feedback; mGlu7 can be located at GABAergic terminals and affect disinhibition, and isolated nerve endings can show release promotion under specific conditions. (Shigemoto et al., 1996, Nature; Shigemoto et al., 1997, J Neurosci; Martín et al., 2010, J Biol Chem)
- **"All mGluR-LTD depends on new protein translation" does not hold.** The classic hippocampal findings have strong within-model evidence, but age, brain region, Fmr1 background, and even the drug-activation mode can change the mechanism; cell type, synaptic pathway, stimulation protocol, LTD readout, and pharmacological specificity must be specified. (Huber et al., 2000, Science; Waung et al., 2008, Neuron; Lüscher & Huber, 2010, Neuron; Huber et al., 2002, PNAS)
- **"mGlu2/3 heterodimers are widespread in healthy human brain tissue" is under-evidenced.** Conformational, single-molecule, and structural evidence supports the formation and cooperativity of particular combinations, but cannot give the compositional proportion of all brain regions without in-situ quantitation. (Levitz et al., 2016, Neuron; Du et al., 2021, Nature; Latorraca et al., 2025, Nat Chem Biol)
- **"Arrestin binds only the active state / only the inactive state" cannot summarize the whole family either.** In 2025–2026 different subtypes showed different binding geometries and conformations, and some structures were obtained from truncated receptors, tail replacement, or artificial stabilization; endogenous-expression cells and functional validation are needed to supplement this. (Wen et al., 2025, Nat Chem Biol; Lin et al., 2026, Nat Commun; Marx et al., 2026, Nat Commun)
- **Experimental-system boundaries:** Cryo-EM provides structural evidence of enriched or stabilized states; cAMP/IP₁/BRET reporter systems reflect specific signaling outputs; immunolocalization is affected by antibodies, tissue preservation, and species; gene knockout may involve developmental compensation; PAM/NAM pharmacological conclusions should report concentration, endogenous ligand, and selectivity. These lines of evidence cannot substitute for one another. (Gregory & Goudet, 2021, Pharmacol Rev; Levitz et al., 2016, Neuron; Lin et al., 2021, Nature; Bodzęta et al., 2022, Mol Biol Cell; Rook et al., 2015, Neuron)
- **Disease translation is the main point of divergence.** (Huber et al., 2002, PNAS; Bear et al., 2004, Trends Neurosci; Dölen et al., 2007, Neuron) provide mouse mechanisms and therapeutic concepts, while (Berry-Kravis et al., 2016, Sci Transl Med) did not confirm the prespecified clinical primary endpoints; (Patil et al., 2007, Nat Med) and (Stauffer et al., 2013, Schizophr Res) studied different protocols and different endpoints, so they should not be described as direct replications of identical trials, and no single trial can by itself declare the whole target family ineffective.
- **Boundaries of the 2026 new studies:** The mGlu6 structure (Lee et al., 2026, Nat Commun) and mGlu5/7, mGlu8 arrestin studies (Lin et al., 2026, Nat Commun; Marx et al., 2026, Nat Commun) provide new mechanistic constraints, but their publication is recent and they should not be presented as having years of independent cross-lab replication or clinical validation.

## Related Nodes

- **Directly adjacent concepts:** glutamate, ionotropic glutamate receptors, AMPA receptor, NMDA receptor, G-protein-coupled receptor, Gq/11, Gi/o, PLC–IP₃–DAG signaling pathway, β-arrestin.
- **Subtypes/anatomy:** mGlu1, mGlu2, mGlu3, mGlu4, mGlu5, mGlu6, mGlu7, mGlu8, cerebellar Purkinje cell, hippocampal [[TBF-BS/EN/02_Research Objects and Scales/Brain Regions and Nuclei/CA1|CA1]], retinal ON bipolar cell, TRPM1.
- **Functions and research paths:** presynaptic inhibition, synaptic plasticity, long-term depression (LTD), local dendritic translation, Arc/Arg3.1, AMPA receptor internalization, in-situ receptor imaging, cryo-EM.
- **Translation and evidence:** fragile X syndrome, FMR1/FMRP, schizophrenia, allosteric modulators, randomized controlled trial, failed/unconfirmed clinical translation.
- **Manual wikilink check suggestion:** In particular, confirm whether existing nodes use "metabotropic glutamate receptor," "mGluR," or "mGlu receptor" as different canonical names, and coordinate naming with the earlier AMPA receptor node; do not generate a link until its existence is confirmed.

## Key Literature and Sources

**Editorial note:** In-text citations use the "author–year–journal abbreviation" form throughout: parenthetical citations are written `(Author et al., Year, Journal)` and narrative Chinese citations were written as "author et al. (Year, Journal)." Three or more authors use `et al.`, two authors use `&`, and a single author uses the single surname. The table below is grouped by original topic and sorted by publication year within each group; the "In-text citation" column gives the corresponding parenthetical form; original paper titles, journals, volumes/pages, DOIs, evidence nature, and support scope are all retained. Bibliographies and abstracts were checked against public sources and do not represent an independent recalculation of the original data for every paper; sources are current through October 2026.

### A. Nomenclature, fundamentals, and comprehensive reviews

| In-text citation | Authors, year, and paper title | Journal / volume:pages | DOI / permanent entry | Evidence nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Houamed et al., 1991, Science) | Houamed KM, et al. (1991). Cloning, expression, and gene structure of a G protein-coupled glutamate receptor from rat brain | Science 252:1318–1321 | [Original entry](https://doi.org/10.1126/science.1656524) | — | — |
| (Masu et al., 1991, Nature) | Masu M, et al. (1991). Sequence and expression of a metabotropic glutamate receptor | Nature 349:760–765 | [Original entry](https://doi.org/10.1038/349760a0) | — | — |
| (Tanabe et al., 1992, Neuron) | Tanabe Y, et al. (1992). A family of metabotropic glutamate receptors | Neuron 8:169–179 | [Original entry](https://doi.org/10.1016/0896-6273\(92\)90118-W) | — | — |
| (Conn & Pin, 1997, Annu Rev Pharmacol Toxicol) | Conn PJ, Pin JP (1997). Pharmacology and functions of metabotropic glutamate receptors | Annu Rev Pharmacol Toxicol 37:205–237 | [Original entry](https://doi.org/10.1146/annurev.pharmtox.37.1.205) | — | — |
| (Ferraguti & Shigemoto, 2006, Cell Tissue Res) | Ferraguti F, Shigemoto R (2006). Metabotropic glutamate receptors | Cell Tissue Res 326:483–504 | [Original entry](https://doi.org/10.1007/s00441-006-0266-5) | — | — |
| (Niswender & Conn, 2010, Annu Rev Pharmacol Toxicol) | Niswender CM, Conn PJ (2010). Metabotropic [[TBF-BS/EN/02_Research Objects and Scales/Molecules and Neurotransmitters/Glutamate\|Glutamate]] Receptors: Physiology, Pharmacology, and Disease | Annu Rev Pharmacol Toxicol 50:295–322 | [Original entry](https://doi.org/10.1146/annurev.pharmtox.011008.145533) | — | — |
| (Nicoletti et al., 2011, Neuropharmacology) | Nicoletti F, et al. (2011). Metabotropic glutamate receptors: from the workbench to the bedside | Neuropharmacology 60:1017–1041 | [Original entry](https://doi.org/10.1016/j.neuropharm.2010.10.022) | — | — |
| (Reiner & Levitz, 2018, Neuron) | Reiner A, Levitz J (2018). Glutamatergic Signaling in the Central Nervous System: Ionotropic and Metabotropic Receptors in Concert | Neuron 98:1080–1098 | [Original entry](https://doi.org/10.1016/j.neuron.2018.05.018) | — | — |
| (Gregory & Goudet, 2021, Pharmacol Rev) | Gregory KJ, Goudet C (2021). International Union of Basic and Clinical Pharmacology. CXI. Pharmacology, Signaling, and Physiology of Metabotropic [[TBF-BS/EN/02_Research Objects and Scales/Molecules and Neurotransmitters/Glutamate\|Glutamate]] Receptors | Pharmacol Rev 73:521–569 | [Original entry](https://doi.org/10.1124/pr.119.019133) | — | — |
| (Acher et al., 2025, IUPHAR/BPS Guide to Pharmacology) | Acher F, et al. (2025). Metabotropic glutamate receptors in GtoPdb v.2025.3 | IUPHAR/BPS Guide to Pharmacology | [Original entry](https://doi.org/10.2218/gtopdb/F40/2025.3) | — | — |

### B. Structure, dimers, transducers, and newest studies

| In-text citation | Authors, year, and paper title | Journal / volume:pages | DOI / permanent entry | Evidence nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Kunishima et al., 2000, Nature) | Kunishima N, et al. (2000). Structural basis of glutamate recognition by a dimeric metabotropic glutamate receptor | Nature 407:971–977 | [Original entry](https://doi.org/10.1038/35039564) | — | — |
| (Doré et al., 2014, Nature) | Doré AS, et al. (2014). Structure of class C GPCR metabotropic glutamate receptor 5 transmembrane domain | Nature 511:557–562 | [Original entry](https://doi.org/10.1038/nature13396) | — | — |
| (Levitz et al., 2016, Neuron) | Levitz J, et al. (2016). Mechanism of Assembly and Cooperativity of Homomeric and Heteromeric Metabotropic [[TBF-BS/EN/02_Research Objects and Scales/Molecules and Neurotransmitters/Glutamate\|Glutamate]] Receptors | Neuron 92:143–159 | [Original entry](https://doi.org/10.1016/j.neuron.2016.08.036) | — | — |
| (Koehl et al., 2019, Nature) | Koehl A, et al. (2019). Structural insights into the activation of metabotropic glutamate receptors | Nature 566:79–84 | [Original entry](https://doi.org/10.1038/s41586-019-0881-4) | — | — |
| (Du et al., 2021, Nature) | Du J, et al. (2021). Structures of human mGlu2 and mGlu7 homo- and heterodimers | Nature 594:589–593 | [Original entry](https://doi.org/10.1038/s41586-021-03641-w) | — | — |
| (Lin et al., 2021, Nature) | Lin S, et al. (2021). Structures of Gi-bound metabotropic glutamate receptors mGlu2 and mGlu4 | Nature 594:583–588 | [Original entry](https://doi.org/10.1038/s41586-021-03495-2) | — | — |
| (Seven et al., 2021, Nature) | Seven AB, et al. (2021). G-protein activation by a metabotropic glutamate receptor | Nature 595:450–454 | [Original entry](https://doi.org/10.1038/s41586-021-03680-3) | — | — |
| (Kumar et al., 2024, Nature) | Kumar KK, et al. (2024). Step-wise activation of a metabotropic glutamate receptor | Nature 629:951–956 | [Original entry](https://doi.org/10.1038/s41586-024-07327-x) | — | — |
| (Latorraca et al., 2025, Nat Chem Biol) | Latorraca NR, et al. (2025). Domain coupling in activation of a family C GPCR | Nat Chem Biol 21:1433–1443 | [Original entry](https://doi.org/10.1038/s41589-025-01895-3) | — | — |
| (Wen et al., 2025, Nat Chem Biol) | Wen T, et al. (2025). Molecular basis of β-arrestin coupling to the metabotropic glutamate receptor mGlu3 | Nat Chem Biol 21:1262–1269 | [Original entry](https://doi.org/10.1038/s41589-025-01858-8) | — | — |
| (Lee et al., 2026, Nat Commun) | Lee SY, et al. (2026). CryoEM structure of mGlu6 captures receptor activation prior to G protein coupling | Nat Commun 17:3681 | [Original entry](https://doi.org/10.1038/s41467-026-70436-w) | — | — |
| (Lin et al., 2026, Nat Commun) | Lin S, et al. (2026). Subtype-dependent arrestin engagement of the metabotropic glutamate receptors | Nat Commun 17:6302 | [Original entry](https://doi.org/10.1038/s41467-026-72728-7) | — | — |
| (Marx et al., 2026, Nat Commun) | Marx DC, et al. (2026). Structural basis of active state coupling of metabotropic glutamate receptor 8 to beta-arrestins | Nat Commun 17:9652 | [Original entry](https://doi.org/10.1038/s41467-026-77556-3) | — | — |

### C. Subcellular localization, visual pathway, and neural circuits

| In-text citation | Authors, year, and paper title | Journal / volume:pages | DOI / permanent entry | Evidence nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Aiba et al., 1994, Cell) | Aiba A, et al. (1994). Deficient cerebellar long-term depression and impaired motor learning in mGluR1 mutant mice | Cell 79:377–388 | [Original entry](https://doi.org/10.1016/0092-8674\(94\)90205-4) | — | — |
| (Masu et al., 1995, Cell) | Masu M, et al. (1995). Specific deficit of the ON response in visual transmission by targeted disruption of the mGluR6 gene | Cell 80:757–765 | [Original entry](https://doi.org/10.1016/0092-8674\(95\)90354-2) | — | — |
| (Shigemoto et al., 1996, Nature) | Shigemoto R, et al. (1996). Target-cell-specific concentration of a metabotropic glutamate receptor in the presynaptic active zone | Nature 381:523–525 | [Original entry](https://doi.org/10.1038/381523a0) | — | — |
| (Shigemoto et al., 1997, J Neurosci) | Shigemoto R, et al. (1997). Differential presynaptic localization of metabotropic glutamate receptor subtypes in the rat hippocampus | J Neurosci 17:7503–7522 | [Original entry](https://doi.org/10.1523/JNEUROSCI.17-19-07503.1997) | — | — |
| (Xu et al., 2016, Sci Rep) | Xu Y, et al. (2016). The TRPM1 channel in ON-bipolar cells is gated by both the α and the βγ subunits of the G-protein Go | Sci Rep 6:20940 | [Original entry](https://doi.org/10.1038/srep20940) | — | — |
| (Bodzęta et al., 2022, Mol Biol Cell) | Bodzęta A, et al. (2022). Subsynaptic mobility of presynaptic mGluR types is differentially regulated by intra- and extracellular interactions | Mol Biol Cell 33:ar66 | [Original entry](https://doi.org/10.1091/mbc.E21-10-0484) | — | — |

### D. Synaptic plasticity and AMPA receptor trafficking

| In-text citation | Authors, year, and paper title | Journal / volume:pages | DOI / permanent entry | Evidence nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Huber et al., 2000, Science) | Huber KM, Kayser MS, Bear MF (2000). Role for rapid dendritic protein synthesis in hippocampal mGluR-dependent long-term depression | Science 288:1254–1257 | [Original entry](https://doi.org/10.1126/science.288.5469.1254) | — | — |
| (Snyder et al., 2001, Nat Neurosci) | Snyder EM, et al. (2001). Internalization of ionotropic glutamate receptors in response to mGluR activation | Nat Neurosci 4:1079–1085 | [Original entry](https://doi.org/10.1038/nn746) | — | — |
| (Waung et al., 2008, Neuron) | Waung MW, et al. (2008). Rapid translation of Arc/Arg3.1 selectively mediates mGluR-dependent LTD through persistent increases in AMPAR endocytosis rate | Neuron 59:84–97 | [Original entry](https://doi.org/10.1016/j.neuron.2008.05.014) | — | — |
| (Lüscher & Huber, 2010, Neuron) | Lüscher C, Huber KM (2010). Group 1 mGluR-dependent synaptic long-term depression: mechanisms and implications for circuitry and disease | Neuron 65:445–459 | [Original entry](https://doi.org/10.1016/j.neuron.2010.01.016) | — | — |

### E. Fragile X, schizophrenia, and negative clinical results

| In-text citation | Authors, year, and paper title | Journal / volume:pages | DOI / permanent entry | Evidence nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Huber et al., 2002, PNAS) | Huber KM, et al. (2002). Altered synaptic plasticity in a mouse model of fragile X mental retardation | PNAS 99:7746–7750 | [Original entry](https://doi.org/10.1073/pnas.122205699) | — | — |
| (Bear et al., 2004, Trends Neurosci) | Bear MF, Huber KM, Warren ST (2004). The mGluR theory of fragile X mental retardation | Trends Neurosci 27:370–377 | [Original entry](https://doi.org/10.1016/j.tins.2004.04.009) | — | — |
| (Dölen et al., 2007, Neuron) | Dölen G, et al. (2007). Correction of fragile X syndrome in mice | Neuron 56:955–962 | [Original entry](https://doi.org/10.1016/j.neuron.2007.12.001) | — | — |
| (Patil et al., 2007, Nat Med) | Patil ST, et al. (2007). Activation of mGlu2/3 receptors as a new approach to treat schizophrenia: a randomized Phase 2 clinical trial | Nat Med 13:1102–1107 | [Original entry](https://doi.org/10.1038/nm1632) | — | — |
| (Stauffer et al., 2013, Schizophr Res) | Stauffer VL, et al. (2013). Pomaglumetad methionil: no significant difference as an adjunctive treatment for patients with prominent negative symptoms of schizophrenia compared to placebo | Schizophr Res 150:434–441 | [Original entry](https://doi.org/10.1016/j.schres.2013.08.020) | — | — |
| (Berry-Kravis et al., 2016, Sci Transl Med) | Berry-Kravis E, et al. (2016). Mavoglurant in fragile X syndrome: Results of two randomized, double-blind, placebo-controlled trials | Sci Transl Med 8:321ra5 | [Original entry](https://doi.org/10.1126/scitranslmed.aab4109) | — | — |

### F. Allosteric modulation and contrasting mechanism observations

| In-text citation | Authors, year, and paper title | Journal / volume:pages | DOI / permanent entry | Evidence nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Martín et al., 2010, J Biol Chem) | Martín R, et al. (2010). The metabotropic glutamate receptor mGlu7 activates phospholipase C, translocates munc-13-1 protein, and potentiates glutamate release at cerebrocortical nerve terminals | J Biol Chem 285:17907–17917 | [Original entry](https://doi.org/10.1074/jbc.M109.080838) | — | — |
| (Rook et al., 2015, Neuron) | Rook JM, et al. (2015). Biased mGlu5 positive allosteric modulators provide in vivo efficacy without potentiating mGlu5 modulation of NMDAR currents | Neuron 86:1029–1040 | [Original entry](https://doi.org/10.1016/j.neuron.2015.03.063) | — | — |
| (Kos et al., 2024, ACS Pharmacol Transl Sci) | Kos JA, et al. (2024). Pharmacology, Signaling and Therapeutic Potential of Metabotropic Glutamate Receptor 5 Negative Allosteric Modulators | ACS Pharmacol Transl Sci 7:3671–3690 | [Original entry](https://doi.org/10.1021/acsptsci.4c00213) | — | — |

- **Evidence and scope:** The literature includes original mechanism studies, complementary methodological evidence, society/pharmacological standards, and explicit negative clinical results. Structural or rodent studies must not be labeled as human therapeutic consensus.
