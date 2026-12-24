---
publish: true
type: concept
title: "AMPA Receptor"
axis: Research Objects and Scales
category: "Molecules and Neurotransmitters"
core: false
description: "The AMPA receptor is an ionotropic glutamate receptor composed of GluA1–GluA4 subunits and regulated by multiple classes of auxiliary proteins; it mediates most fast excitatory synaptic transmission in the central nervous system and contributes to synaptic plasticity through subunit composition, RNA processing, and membrane trafficking."
aliases:
  - AMPA receptor
  - AMPAR
  - AMPA-type glutamate receptor
  - α-amino-3-hydroxy-5-methyl-4-isoxazolepropionic acid receptor
tags:
  - Type/Concept
  - Layer/World
review_status: needs_review
agent: "GPT-6"
---

# AMPA Receptor

> **One-sentence definition:** The AMPA receptor (AMPA receptor, AMPAR) is a class of tetrameric ionotropic glutamate receptors directly activated by glutamate; the core pore is formed by GluA1–GluA4 subunits and often associates with auxiliary proteins such as TARPs and CNIHs. They mediate most millisecond-scale fast excitatory synaptic transmission in the central nervous system and influence synaptic strength and plasticity through receptor number, subunit composition, RNA editing, alternative splicing, and membrane trafficking. (Hollmann et al., 1989, Nature; Keinänen et al., 1990, Science; Sobolevsky et al., 2009, Nature; Zhao et al., 2016, Nature; Greger et al., 2017, Neuron; Hansen et al., 2021, Pharmacol Rev; Bowie et al., 2026, Nat Rev Neurosci)

## Quick Understanding

- **The physiological ligand is glutamate, not AMPA.** The name "AMPA receptor" derives from the selective action of the synthetic agonist AMPA on this class of receptors; during normal synaptic transmission they are activated mainly by glutamate released presynaptically. (Keinänen et al., 1990, Science; Hansen et al., 2021, Pharmacol Rev)
- **The receptor core consists of four pore-forming subunits.** Mammals have four major subunits, GluA1, GluA2, GluA3, and GluA4, encoded by `GRIA1`–`GRIA4`, respectively. Native receptors can form different subunit combinations, so AMPA receptor properties are not identical across neurons, developmental stages, and brain regions. (Keinänen et al., 1990, Science; Greger et al., 2017, Neuron; Hansen et al., 2021, Pharmacol Rev; Bowie et al., 2026, Nat Rev Neurosci)
- **GluA2 is especially critical for Ca²⁺ permeability.** ADAR2 editing at the Q/R site of GluA2 pre-mRNA produces GluA2 bearing an arginine; AMPA receptors containing this edited GluA2 generally have very low Ca²⁺ permeability, whereas receptors lacking edited GluA2 are more likely to have higher Ca²⁺ permeability and show characteristic current rectification. (Hollmann et al., 1991, Science; Hume et al., 1991, Science; Burnashev et al., 1992, Neuron; Higuchi et al., 1993, Cell; Higuchi et al., 2000, Nature; Hansen et al., 2021, Pharmacol Rev)
- **Receptor function is not determined solely by GluA1–GluA4.** `flip/flop` alternative splicing, R/G RNA editing, phosphorylation and other post-translational modifications, and auxiliary proteins such as TARPs, CNIHs, GSG1L, Shisa/CKAMP, and SynDIG can all alter receptor trafficking, localization, open probability, desensitization, recovery, and pharmacological properties. (Sommer et al., 1990, Science; Lomeli et al., 1994, Science; Chen et al., 2000, Nature; Kim et al., 2010, J Neurosci; Zhao et al., 2016, Nature; Greger et al., 2017, Neuron; Hansen et al., 2021, Pharmacol Rev; Fang & Gouaux, 2026, Sci Adv; Bowie et al., 2026, Nat Rev Neurosci)
- **Synaptic plasticity is closely tied to AMPA receptor number and position.** Many LTP experiments show that enhanced synaptic transmission is often accompanied by increased or stabilized synaptic AMPA receptors; but there is no single answer valid for all experimental conditions as to whether GluA1, the GluA1 C-terminus, or a particular trafficking route is strictly required. (Zamanillo et al., 1999, Science; Hayashi et al., 2000, Science; Lee et al., 2003, Cell; Granger et al., 2013, Nature; Penn et al., 2017, Nature; Zhou et al., 2018, Nat Neurosci; Gugustea & Jia, 2021, Neuropharmacology)
- **The AMPA receptor is also a clinical pharmacology target.** Perampanel, for example, is a noncompetitive AMPA receptor antagonist used in epilepsy treatment; this clinical efficacy supports the involvement of AMPA receptors in neuronal excitability, but cannot reduce a given disease to a single "overactive AMPA receptor." (European Medicines Agency)

## Concept Definition and Boundaries

1. **AMPA receptors belong to the ionotropic glutamate receptors (ionotropic glutamate receptor, iGluR), but are not equivalent to all glutamate receptors.**
   Ionotropic glutamate receptors also include NMDA receptors and kainate receptors; metabotropic glutamate receptors (mGluRs) also exist. These receptors differ in ligand recognition, channel kinetics, ion permeability, and synaptic function. (Hansen et al., 2021, Pharmacol Rev)

2. **"AMPA receptor subunits" and "AMPA receptor auxiliary subunits" must be distinguished.**
   GluA1–GluA4 form the ion channel core; proteins such as TARPs, CNIHs, GSG1L, Shisa/CKAMP, and SynDIG generally do not form the core pore but can markedly alter receptor assembly, surface expression, synaptic localization, gating, and pharmacology. (Chen et al., 2000, Nature; Kim et al., 2010, J Neurosci; Zhao et al., 2016, Nature; Greger et al., 2017, Neuron; Fang & Gouaux, 2026, Sci Adv; Bowie et al., 2026, Nat Rev Neurosci)

3. **Old and current nomenclature need to be mapped.**
   GluR-A/GluR1, GluR-B/GluR2, GluR-C/GluR3, and GluR-D/GluR4 in early literature correspond to the now-common GluA1, GluA2, GluA3, and GluA4. Be alert to naming differences when reading literature from the 1980s–2000s. (Hollmann et al., 1989, Nature; Keinänen et al., 1990, Science; Sommer et al., 1990, Science; Hollmann et al., 1991, Science; Hume et al., 1991, Science; Burnashev et al., 1992, Neuron; Higuchi et al., 1993, Cell; Lomeli et al., 1994, Science)

4. **"Containing GluA2" cannot simply be equated with "absolutely impermeable to Ca²⁺."**
   Permeability is governed mainly by the GluA2 Q/R editing state and receptor composition; Q/R editing of GluA2 is usually very high in mature healthy brain tissue, but experimental systems, developmental stages, disease states, and molecular manipulations can alter receptor composition or editing state. (Burnashev et al., 1992, Neuron; Higuchi et al., 1993, Cell; Higuchi et al., 2000, Nature; Hansen et al., 2021, Pharmacol Rev; Bowie et al., 2026, Nat Rev Neurosci)

5. **"Ca²⁺-permeable AMPA receptors (CP-AMPARs)" is a functional classification.**
   CP-AMPARs usually lack edited GluA2, often show higher Ca²⁺ permeability and rectification influenced by intracellular polyamines; but transcript expression levels of a single subunit are insufficient to determine the final permeability of functional receptors at a given synapse. (Hollmann et al., 1991, Science; Hume et al., 1991, Science; Burnashev et al., 1992, Neuron; Higuchi et al., 1993, Cell; Hansen et al., 2021, Pharmacol Rev)

6. **Synaptic and extrasynaptic AMPA receptors must be distinguished.**
   Receptors on the cell membrane can distribute dynamically among synaptic, perisynaptic, and more distant extrasynaptic regions. LTP studies indicate that lateral surface diffusion, synaptic positioning, and intracellular trafficking can all contribute to changes in receptor number. (Hayashi et al., 2000, Science; Granger et al., 2013, Nature; Penn et al., 2017, Nature)

7. **AMPA receptor involvement in LTP does not mean all learning and memory is implemented by the same AMPA receptor mechanism.**
   Different induction protocols, ages, brain regions, neuron types, and genetic manipulations yield different results; some early "essential mechanisms" were later revised or qualified by studies under other experimental conditions. (Zamanillo et al., 1999, Science; Hayashi et al., 2000, Science; Lee et al., 2003, Cell; Granger et al., 2013, Nature; Penn et al., 2017, Nature; Zhou et al., 2018, Nat Neurosci; Gugustea & Jia, 2021, Neuropharmacology)

## Structure and Mechanisms (where applicable)

### 1. Subunit composition and overall structure

The AMPA receptor core is usually composed of four GluA subunits. The four major subunits are:

| Subunit | Human gene | Common early name | Functionally prominent feature |
| --- | --- | --- | --- |
| GluA1 | `GRIA1` | GluR1 / GluR-A | Extensively studied in synaptic plasticity, phosphorylation, and activity-dependent trafficking |
| GluA2 | `GRIA2` | GluR2 / GluR-B | Q/R RNA editing; major impact on Ca²⁺ permeability and rectification |
| GluA3 | `GRIA3` | GluR3 / GluR-C | Often forms heteromers with GluA2 and others; contributes to basal excitatory transmission |
| GluA4 | `GRIA4` | GluR4 / GluR-D | More important during development and in some cell types; kinetics can differ from other subunits |

Each pore-forming subunit contains:

- **Amino-terminal domain (ATD)**
- **Ligand-binding domain (LBD)**
- **Transmembrane/pore domain (TMD)**, including the M1, M3, and M4 transmembrane helices and the M2 re-entrant loop forming the pore region
- **Intracellular C-terminal domain (CTD)**

The 2009 complete GluA2 crystal structure showed that AMPA receptors are tetramers with different local symmetry relationships at different structural levels; subsequent cryo-EM further resolved how the receptor binds auxiliary proteins such as TARPs. (Sobolevsky et al., 2009, Nature; Zhao et al., 2016, Nature; Hansen et al., 2021, Pharmacol Rev)

### 2. Activation, deactivation, and desensitization

[[TBF-BS/EN/02_Research Objects and Scales/Molecules and Neurotransmitters/Glutamate|Glutamate]] binding to the LBD induces a conformational change in the LBD and, through linker regions, affects pore structures such as M3, increasing the open probability of the ion channel. After glutamate removal, the receptor can deactivate rapidly; even while glutamate is still present, AMPA receptors can enter a desensitized state rapidly, so the time course of a transient synaptic current depends on multiple steps: activation, deactivation, desensitization, and recovery. (Greger et al., 2017, Neuron; Hansen et al., 2021, Pharmacol Rev)

AMPA receptors primarily conduct Na⁺ and K⁺; Ca²⁺ permeability depends strongly on subunit composition and GluA2 Q/R editing. (Hollmann et al., 1991, Science; Hume et al., 1991, Science; Burnashev et al., 1992, Neuron; Higuchi et al., 1993, Cell; Hansen et al., 2021, Pharmacol Rev)

### 3. GluA2 Q/R RNA editing and Ca²⁺ permeability

The Q/R site of GluA2 pre-mRNA can undergo **ADAR2 (adenosine deaminase acting on RNA 2)-mediated A-to-I RNA editing**, changing the encoded amino acid from glutamine (Q) to arginine (R). (Burnashev et al., 1992, Neuron; Higuchi et al., 1993, Cell; Higuchi et al., 2000, Nature)

Early expression systems and mutagenesis experiments showed:

- Subunit composition affects AMPA receptor Ca²⁺ permeability; (Hollmann et al., 1991, Science)
- Specific sites in the pore region are key determinants of Ca²⁺ permeability; (Hume et al., 1991, Science)
- Edited GluA2(R) has a strong influence on reducing divalent cation permeability in heteromeric receptors; (Burnashev et al., 1992, Neuron)
- ADAR2-deficient mice show a severe phenotype, which is substantially rescued by changing the GluA2 Q/R site in the genome to encode the edited form, indicating an important physiological role for this editing site. (Higuchi et al., 2000, Nature)

Therefore, when interpreting CP-AMPARs one should attend to:

1. Whether GluA2 is included;
2. The Q/R editing state of GluA2;
3. Subunit stoichiometry and cellular context;
4. Electrophysiological evidence of rectification and ion permeability.

### 4. `flip/flop` alternative splicing and R/G RNA editing

All four AMPA receptor subunits can display `flip` and `flop` alternative splice forms. Early studies showed that splice differences in this region alter receptor kinetics and pharmacological properties and exhibit cell-type- and brain-region-dependent expression patterns. (Sommer et al., 1990, Science)

In addition, subunits such as GluA2, GluA3, and GluA4 have **R/G RNA editing sites** near the `flip/flop` region. R/G editing alters the kinetics of recovery from desensitization and varies with development, subunit, and splice form. (Lomeli et al., 1994, Science)

Therefore, subunit names such as "GluA1" and "GluA2" alone are insufficient to fully describe a functional receptor; the same gene product can differ functionally due to RNA processing.

### 5. Auxiliary proteins

Native AMPA receptors usually form complexes with multiple transmembrane auxiliary proteins. Important families include:

- **TARP (transmembrane AMPA receptor regulatory protein)**, of which γ-2/stargazin is the classic member;
- **CNIH (cornichon homolog)**;
- **GSG1L**;
- **Shisa/CKAMP family**;
- **Some members of the SynDIG family**.

Studies of stargazin first clearly showed that auxiliary proteins can affect AMPA receptor cell-surface trafficking and synaptic localization separately. (Chen et al., 2000, Nature) Later studies showed that the stoichiometry between TARPs and AMPA receptors is not fixed across all cells and can alter receptor gating and pharmacological properties. (Kim et al., 2010, J Neurosci; Zhao et al., 2016, Nature; Greger et al., 2017, Neuron)

A 2026 cryo-EM study of native AMPA receptor complexes from mouse brain further showed that native complexes can contain different combinations of TARPs, CNIHs, and SynDIG4, indicating detectable heterogeneity in native receptor composition. (Fang & Gouaux, 2026, Sci Adv) This result comes from specific purification and imaging conditions and should be interpreted together with in situ quantification and studies across brain regions.

### 6. Synaptic trafficking and localization

The number of synaptic AMPA receptors is jointly influenced by multiple processes, including:

- ER assembly and quality control;
- Golgi and secretory pathway trafficking;
- Plasma membrane insertion;
- Lateral diffusion in the extrasynaptic membrane;
- Synaptic stabilization and anchoring;
- Endocytosis;
- Endosomal recycling or degradation;
- Subunit- and auxiliary-protein-specific phosphorylation and other post-translational modifications. (Lee et al., 2003, Cell; Greger et al., 2017, Neuron; Penn et al., 2017, Nature; Hansen et al., 2021, Pharmacol Rev; Bowie et al., 2026, Nat Rev Neurosci)

Together, these steps determine the number and properties of AMPA receptors available at a synapse at a given time.

### 7. AMPA receptors and LTP

Classical NMDA receptor-dependent LTP at hippocampal [[TBF-BS/EN/02_Research Objects and Scales/Brain Regions and Nuclei/CA3|CA3]]→[[TBF-BS/EN/02_Research Objects and Scales/Brain Regions and Nuclei/CA1|CA1]] synapses is often accompanied by increased synaptic AMPA receptor-mediated currents. Multiple experiments support the involvement of AMPA receptor trafficking and localization in this process, but interpretations of the "specific required molecule" have undergone several revisions:

- GluA1-deficient mice show marked impairment of some adult [[TBF-BS/EN/02_Research Objects and Scales/Brain Regions and Nuclei/CA1|CA1]] LTP, supporting an important role for GluA1. (Zamanillo et al., 1999, Science)
- Recombinant receptor experiments showed that LTP or [[TBF-BS/EN/02_Research Objects and Scales/Molecules and Neurotransmitters/CaMKII|CaMKII]] activation can increase the entry of GluA1-containing AMPA receptors into synapses, suggesting involvement of GluA1 C-terminal-related interactions. (Hayashi et al., 2000, Science)
- Knock-in mutations of GluA1 phosphorylation sites alter some forms of LTP/LTD and memory performance. (Lee et al., 2003, Cell)
- Single-cell molecular replacement experiments found that, under specific conditions, LTP does not strictly require the GluA1 C-terminus or a single AMPA subunit type, provided sufficient surface-expressible glutamate receptors are present. (Granger et al., 2013, Nature)
- Impeding lateral surface diffusion of AMPA receptors weakens hippocampal LTP and affects certain contextual learning tasks. (Penn et al., 2017, Nature)
- Genetic studies exchanging endogenous GluA1/GluA2 C-termini support important contributions of these intracellular domains to different forms of LTP/LTD. (Zhou et al., 2018, Nat Neurosci)
- A 2021 review synthesizing genetic models concluded that [[TBF-BS/EN/02_Research Objects and Scales/Brain Regions and Nuclei/CA1|CA1]] synapses have multiple forms of LTP/LTD triggered by different induction conditions, each with somewhat different dependencies on AMPA receptor subunits and domains. (Gugustea & Jia, 2021, Neuropharmacology)

Thus, the safer formulation is: **AMPA receptor number, subunit composition, surface mobility, and synaptic stabilization are important components of many LTP expression mechanisms, but there is no single "AMPA receptor LTP molecular step" proven necessary under all experimental conditions.**

### 8. Pharmacology

AMPA receptors can be modulated by various experimental agonists, competitive antagonists, noncompetitive antagonists, and allosteric modulators. Pharmacological results require attention to:

- Whether a compound distinguishes AMPA from kainate receptors;
- Whether it is affected by auxiliary proteins such as TARPs/CNIHs;
- Whether it is subunit- or state-dependent;
- Whether efficacy in recombinant receptors matches that in native receptors. (Greger et al., 2017, Neuron; Hansen et al., 2021, Pharmacol Rev)

Clinically, **perampanel** is a selective noncompetitive AMPA receptor antagonist approved for certain epilepsy indications. Regulatory documents also note that its precise antiepileptic mechanism in humans is not fully resolved. (European Medicines Agency)

## Key Studies and Reproducibility

| Study | Nature of evidence | Main contribution | Verification, limitations, and later revisions |
| --- | --- | --- | --- |
| Hollmann et al., 1989 (Hollmann et al., 1989, Nature) | Original functional cloning study | Early cloning and heterologous expression of a non-NMDA glutamate receptor subunit | Laid the molecular foundation; early pharmacological nomenclature was later refined by subunit-family and structural studies |
| Keinänen et al., 1990 (Keinänen et al., 1990, Science) | Original research | Identified a family of four AMPA-selective receptor subunits | The four-subunit framework was broadly supported by later genetic, structural, and pharmacological studies |
| Sommer et al., 1990 (Sommer et al., 1990, Science) | Original research | Discovered `flip/flop` alternative splicing and its kinetic effects | Later studies confirmed splicing effects, but magnitude depends on subunit, auxiliary proteins, and experimental conditions |
| Hollmann et al., 1991; Hume et al., 1991 (Hollmann et al., 1991, Science; Hume et al., 1991, Science) | Expression and mutagenesis experiments | Showed that subunit composition and pore sites determine Ca²⁺ permeability | Later GluA2 Q/R editing research clarified the key molecular basis |
| Burnashev et al., 1992; Higuchi et al., 1993 (Burnashev et al., 1992, Neuron; Higuchi et al., 1993, Cell) | Electrophysiology and RNA editing mechanism studies | Established the link between GluA2 Q/R editing and divalent ion permeability | Continuously supported by genetics, structure, and subsequent physiology |
| Lomeli et al., 1994 (Lomeli et al., 1994, Science) | Original research | Found that R/G RNA editing affects recovery kinetics | Showed that AMPA receptor function is also regulated by RNA processing beyond Q/R |
| Zamanillo et al., 1999 (Zamanillo et al., 1999, Science) | Whole-animal knockout | Some [[TBF-BS/EN/02_Research Objects and Scales/Brain Regions and Nuclei/CA1\|CA1]] LTP impaired in adult GluA1 deficiency | Spatial learning was not completely lost in parallel, suggesting LTP, compensation, and behavior are not one-to-one |
| Hayashi et al., 2000 (Hayashi et al., 2000, Science) | Recombinant receptors, slice electrophysiology | Supported LTP/[[TBF-BS/EN/02_Research Objects and Scales/Molecules and Neurotransmitters/CaMKII\|CaMKII]] promotion of GluA1-type receptor entry into synapses | Later molecular replacement and endogenous genetic models qualified "absolute requirement of the GluA1 C-terminus" |
| Higuchi et al., 2000 (Higuchi et al., 2000, Nature) | ADAR2 genetic model | GluA2 Q/R editing deficiency associated with a severe phenotype, rescued by genomic pre-edited form | Provides strong genetic evidence for the physiological importance of Q/R editing |
| Chen et al., 2000 (Chen et al., 2000, Nature) | Genetic, cellular, and synaptic localization study | Stargazin links AMPA receptor surface trafficking and synaptic localization | Later expanded to TARPs and other auxiliary protein families |
| Lee et al., 2003 (Lee et al., 2003, Cell) | Phosphorylation-site knock-in model | GluA1 phosphorylation sites participate in some LTP/LTD and memory | Later site dissection and different induction protocols showed condition-dependent roles |
| Sobolevsky et al., 2009 (Sobolevsky et al., 2009, Nature) | X-ray crystal structure | First structure of a complete AMPA-subtype receptor | Later cryo-EM added auxiliary subunits and multiple states under conditions closer to native complexes |
| Kim et al., 2010 (Kim et al., 2010, J Neurosci) | Stoichiometry study | Showed that TARP–AMPA receptor stoichiometry can vary | Later single-molecule and structural studies support heterogeneity of auxiliary protein composition |
| Granger et al., 2013 (Granger et al., 2013, Nature) | Single-cell molecular replacement | Under specific [[TBF-BS/EN/02_Research Objects and Scales/Brain Regions and Nuclei/CA1\|CA1]] conditions, LTP does not strictly require GluA1 C-terminus or a single subunit type | Apparent differences from some knockout/endogenous-mutation studies indicate experimental system and LTP type are critical |
| Zhao et al., 2016 (Zhao et al., 2016, Nature) | Cryo-EM | Resolved the GluA2–TARP γ2 complex structure | Provides a structural basis for TARP modulation of gating and the pore; recombinant complexes are not equivalent to all native complexes |
| Greger et al., 2017 (Greger et al., 2017, Neuron) | Comprehensive review | Integrated structural, subunit, auxiliary protein, RNA processing, and gating evidence | Suitable as a cross-level review; specific causal conclusions still require returning to original experiments |
| Penn et al., 2017 (Penn et al., 2017, Nature) | Receptor surface anchoring, slices, and behavior | Supported the importance of AMPA receptor lateral surface diffusion for some LTP and contextual learning | Does not mean all synapses and all LTP induction methods depend only on lateral diffusion |
| Zhou et al., 2018 (Zhou et al., 2018, Nat Neurosci) | Endogenous C-terminal exchange genetic model | Supported important roles of GluA1/GluA2 C-termini in different directions of synaptic plasticity | Differences from molecular replacement studies suggest endogenous expression context and experimental design can change conclusions |
| Hansen et al., 2021 (Hansen et al., 2021, Pharmacol Rev) | Authoritative comprehensive review | Systematically organized the structure, function, and pharmacology of ionotropic glutamate receptors | Useful for checking standard mechanisms and terminology, but does not replace disease- or brain-region-specific original research |
| Gugustea & Jia, 2021 (Gugustea & Jia, 2021, Neuropharmacology) | Review of genetic models | Summarized effects of various AMPA subunit genetic manipulations on [[TBF-BS/EN/02_Research Objects and Scales/Brain Regions and Nuclei/CA1\|CA1]] LTP/LTD | Emphasizes multiple forms of LTP/LTD; a single genetic result should not generalize to all plasticity |
| Fang & Gouaux, 2026 (Fang & Gouaux, 2026, Sci Adv) | Native complex cryo-EM | Resolved multiple TARP/CNIH/SynDIG4 combinations in mouse-brain-derived AMPA receptors | Recent structural evidence; precise proportions across brain regions and purification conditions require more study |
| Bowie et al., 2026 (Bowie et al., 2026, Nat Rev Neurosci) | Recent review | Integrated AMPA receptor assembly, RNA processing, auxiliary proteins, development, and synaptic diversity | Suitable as a current overview; specific mechanisms still need verification at the original-research level |
| EMA Fycompa product information, updated 2026 (European Medicines Agency) | Regulatory material | Confirmed perampanel's AMPA receptor antagonist pharmacology and clinical indications | Clinical efficacy alone cannot prove that a given epilepsy type is caused by a single AMPA receptor abnormality |

## Relatively Stable Current Understanding

1. **The AMPA receptor is one of the main receptors executing fast excitatory glutamatergic synaptic transmission in the mammalian CNS; the core receptor forms a tetramer of GluA1–GluA4 subunits.** (Keinänen et al., 1990, Science; Sobolevsky et al., 2009, Nature; Greger et al., 2017, Neuron; Hansen et al., 2021, Pharmacol Rev; Bowie et al., 2026, Nat Rev Neurosci)

2. **GluA2 Q/R RNA editing is an important molecular mechanism determining AMPA receptor Ca²⁺ permeability; ADAR2 editing of this site has clear physiological importance.** (Hollmann et al., 1991, Science; Hume et al., 1991, Science; Burnashev et al., 1992, Neuron; Higuchi et al., 1993, Cell; Higuchi et al., 2000, Nature; Hansen et al., 2021, Pharmacol Rev)

3. **AMPA receptor functional heterogeneity arises at multiple levels, not just the four subunits themselves: alternative splicing, RNA editing, post-translational modifications, subunit ratios, and auxiliary proteins all alter receptor properties.** (Sommer et al., 1990, Science; Lomeli et al., 1994, Science; Chen et al., 2000, Nature; Kim et al., 2010, J Neurosci; Zhao et al., 2016, Nature; Greger et al., 2017, Neuron; Hansen et al., 2021, Pharmacol Rev; Fang & Gouaux, 2026, Sci Adv; Bowie et al., 2026, Nat Rev Neurosci)

4. **Native AMPA receptors are usually in complexes containing auxiliary proteins; TARPs, CNIHs, and others can alter trafficking, synaptic localization, gating, and pharmacology.** (Chen et al., 2000, Nature; Kim et al., 2010, J Neurosci; Zhao et al., 2016, Nature; Greger et al., 2017, Neuron; Fang & Gouaux, 2026, Sci Adv; Bowie et al., 2026, Nat Rev Neurosci)

5. **Changing the number, subtype, or stability of synaptic AMPA receptors is an important component of many synaptic plasticity expression processes.** (Zamanillo et al., 1999, Science; Hayashi et al., 2000, Science; Lee et al., 2003, Cell; Granger et al., 2013, Nature; Penn et al., 2017, Nature; Zhou et al., 2018, Nat Neurosci; Gugustea & Jia, 2021, Neuropharmacology)

6. **The dependence of LTP on GluA1, the GluA1 C-terminus, specific phosphorylation sites, or specific trafficking routes is experimental-condition- and plasticity-type-dependent; it is currently inappropriate to write any one of these steps as a universally necessary condition for all LTP.** (Zamanillo et al., 1999, Science; Hayashi et al., 2000, Science; Lee et al., 2003, Cell; Granger et al., 2013, Nature; Penn et al., 2017, Nature; Zhou et al., 2018, Nat Neurosci; Gugustea & Jia, 2021, Neuropharmacology)

## Controversies and Boundaries of Inference

### 1. There is no single, universally applicable molecular version of the AMPA receptor mechanism of LTP

GluA1 knockout, recombinant receptor expression, phosphorylation-site knock-in, single-cell molecular replacement, endogenous C-terminal exchange, and receptor surface anchoring experiments give not entirely identical results regarding the necessity of GluA1, the C-terminus, and trafficking routes. (Zamanillo et al., 1999, Science; Hayashi et al., 2000, Science; Lee et al., 2003, Cell; Granger et al., 2013, Nature; Penn et al., 2017, Nature; Zhou et al., 2018, Nat Neurosci; Gugustea & Jia, 2021, Neuropharmacology)

These differences may relate to:

- Developmental compensation;
- Differences between whole-animal knockout and acute single-cell manipulations;
- Differences between recombinant and endogenous receptors;
- LTP induction protocols;
- Animal age;
- Recording time windows;
- Hippocampal slice conditions;
- Number of available surface receptors;
- Auxiliary protein and other synaptic protein background.

Therefore, the node should state "AMPA receptors participate in LTP" separately from "one specific AMPA molecular step is necessary for all LTP."

### 2. CP-AMPAR roles depend on brain region, development, and stimulation conditions

The molecular basis by which AMPA receptors lacking edited GluA2 have higher Ca²⁺ permeability is relatively stable, but whether a given learning task, disease, or LTP stage must recruit CP-AMPARs requires direct electrophysiological, pharmacological, and molecular evidence. One cannot automatically infer from "CP-AMPARs appear" that they are the sole cause of a disease or behavioral change. (Hollmann et al., 1991, Science; Hume et al., 1991, Science; Burnashev et al., 1992, Neuron; Higuchi et al., 1993, Cell; Hansen et al., 2021, Pharmacol Rev)

### 3. Recombinant systems and native receptor complexes cannot be fully equated

Receptor assembly and kinetics obtained in HEK cells, oocytes, or overexpressing neurons are important for determining molecular mechanisms; but native AMPA receptors in brain tissue are additionally constrained by subunit ratios, RNA processing, auxiliary proteins, the lipid environment, and synaptic localization. (Hollmann et al., 1989, Nature; Keinänen et al., 1990, Science; Sommer et al., 1990, Science; Hollmann et al., 1991, Science; Hume et al., 1991, Science; Burnashev et al., 1992, Neuron; Higuchi et al., 1993, Cell; Lomeli et al., 1994, Science; Kim et al., 2010, J Neurosci; Zhao et al., 2016, Nature; Fang & Gouaux, 2026, Sci Adv; Bowie et al., 2026, Nat Rev Neurosci)

### 4. Structural studies show "how it might work," but structure alone is not complete physiological causal evidence

Crystal structures and cryo-EM can localize ligands, the pore, auxiliary proteins, and conformational changes, but the proportion, duration, and functional consequences of a given structural state in a specific neuron still require electrophysiological, genetic, and imaging verification. (Sobolevsky et al., 2009, Nature; Zhao et al., 2016, Nature; Hansen et al., 2021, Pharmacol Rev; Fang & Gouaux, 2026, Sci Adv)

### 5. Auxiliary protein species and stoichiometry are heterogeneous

Early TARP studies already suggested that the number of auxiliary subunits can vary, and 2026 native receptor structures further showed multiple combinations of TARPs, CNIHs, SynDIG4, and others. (Kim et al., 2010, J Neurosci; Fang & Gouaux, 2026, Sci Adv) Current evidence does not support assuming that AMPA receptors in all brain regions share the same auxiliary protein composition.

### 6. "AMPA receptor abnormalities are associated with disease" does not mean a single cause

AMPA receptor research exists in epilepsy, ischemia, neurodevelopmental disorders, neurodegenerative disease, and psychiatric disorders, but may involve joint changes in receptor number, subunit composition, CP-AMPARs, auxiliary proteins, synaptic homeostasis, or the entire glutamate system. Disease nodes should build evidence chains separately and avoid deriving disease etiology directly from general AMPA receptor function. (Hansen et al., 2021, Pharmacol Rev; Bowie et al., 2026, Nat Rev Neurosci; European Medicines Agency)

### 7. Pharmacological effects cannot automatically be translated into endogenous physiological mechanisms

AMPA receptor antagonists can reduce excitatory transmission, and perampanel has clinical antiepileptic effects, but the overall impact of a drug on network activity cannot by itself determine the disease's starting point or the endogenous function of a given subunit. (Hansen et al., 2021, Pharmacol Rev; European Medicines Agency)

## Related Nodes

- [[TBF-BS/EN/02_Research Objects and Scales/Molecules and Neurotransmitters/Glutamate|Glutamate]]
- Ionotropic glutamate receptors
- NMDA receptor
- Kainate receptor
- GluA1
- GluA2
- GRIA1 / GRIA2 / GRIA3 / GRIA4
- ADAR2
- RNA editing
- Ca²⁺-permeable AMPA receptor (CP-AMPAR)
- TARP
- stargazin / CACNG2
- CNIH2 / CNIH3
- SynDIG4
- PSD-95
- [[TBF-BS/EN/02_Research Objects and Scales/Molecules and Neurotransmitters/CaMKII|CaMKII]]
- Long-term potentiation (LTP)
- Long-term depression (LTD)
- Synaptic plasticity
- Excitatory postsynaptic current (EPSC)
- perampanel

## Key Literature and Sources

**Editorial note:** In-text citations use the "author–year–journal abbreviation" format: parenthetical citations are written as `(Author et al., Year, Journal)`, and Chinese narrative citations as "Author et al. (Year, Journal)." Three or more authors use `et al.`, two authors use `&`, and a single author uses a single surname. The table below is sorted by publication year, and the "In-text citation" column gives the corresponding parenthetical form; original paper titles, journals, volumes/pages, DOIs, nature of evidence, and scope of support are preserved. Bibliographies and abstracts were checked against public sources and do not represent an independent recomputation of raw data for every paper; sources are current through October 2026, and items not independently replicated are not presented as established consensus.

| In-text citation | Authors, year, and paper title | Journal / volume/pages | DOI / permanent link | Nature of evidence | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Hollmann et al., 1989, Nature) | Hollmann M, O'Shea-Greenfield A, Rogers SW, Heinemann S. (1989). Cloning by functional expression of a member of the glutamate receptor family | Nature 342:643–648 | [Original source](https://doi.org/10.1038/342643a0) | Original research | Early functional cloning |
| (Keinänen et al., 1990, Science) | Keinänen K, Wisden W, Sommer B, et al. (1990). A family of AMPA-selective glutamate receptors | Science 249:556–560 | [Original source](https://doi.org/10.1126/science.2166337) | Original research | Four-subunit family, differential brain expression |
| (Sommer et al., 1990, Science) | Sommer B, Keinänen K, Verdoorn TA, et al. (1990). Flip and flop: a cell-specific functional switch in glutamate-operated channels of the CNS | Science 249:1580–1585 | [Original source](https://doi.org/10.1126/science.1699275) | Original research | `flip/flop` alternative splicing |
| (Hollmann et al., 1991, Science) | Hollmann M, Hartley M, Heinemann S. (1991). Ca2+ permeability of KA-AMPA--gated glutamate receptor channels depends on subunit composition | Science 252:851–853 | [Original source](https://doi.org/10.1126/science.1709304) | Original research | Subunit composition and Ca²⁺ permeability |
| (Hume et al., 1991, Science) | Hume RI, Dingledine R, Heinemann SF. (1991). Identification of a site in glutamate receptor subunits that controls calcium permeability | Science 253:1028–1031 | [Original source](https://doi.org/10.1126/science.1653450) | Original research | Pore-region Ca²⁺ permeability determinant |
| (Burnashev et al., 1992, Neuron) | Burnashev N, Monyer H, Seeburg PH, Sakmann B. (1992). Divalent ion permeability of AMPA receptor channels is dominated by the edited form of a single subunit | Neuron 8:189–198 | [Original source](https://doi.org/10.1016/0896-6273\(92\)90120-3) | Original research | GluA2 Q/R editing and divalent ion permeability |
| (Higuchi et al., 1993, Cell) | Higuchi M, Single FN, Köhler M, Sommer B, Sprengel R, Seeburg PH. (1993). RNA editing of AMPA receptor subunit GluR-B: a base-paired intron-exon structure determines position and efficiency | Cell 75:1361–1370 | [Original source](https://doi.org/10.1016/0092-8674\(93\)90622-W) | Original research | Q/R site RNA editing mechanism |
| (Lomeli et al., 1994, Science) | Lomeli H, Mosbacher J, Melcher T, et al. (1994). Control of kinetic properties of AMPA receptor channels by nuclear RNA editing | Science 266:1709–1713 | [Original source](https://doi.org/10.1126/science.7992055) | Original research | R/G RNA editing and recovery kinetics |
| (Zamanillo et al., 1999, Science) | Zamanillo D, Sprengel R, Hvalby O, et al. (1999). Importance of AMPA receptors for hippocampal synaptic plasticity but not for spatial learning | Science 284:1805–1811 | [Original source](https://doi.org/10.1126/science.284.5421.1805) | Original research | GluA1 deletion, [[TBF-BS/EN/02_Research Objects and Scales/Brain Regions and Nuclei/CA1\|CA1]] LTP, and behavioral boundaries |
| (Chen et al., 2000, Nature) | Chen L, Chetkovich DM, Petralia RS, et al. (2000). Stargazin regulates synaptic targeting of AMPA receptors by two distinct mechanisms | Nature 408:936–943 | [Original source](https://doi.org/10.1038/35050030) | Original research | TARP/stargazin, surface trafficking, and synaptic localization |
| (Hayashi et al., 2000, Science) | Hayashi Y, Shi SH, Esteban JA, Piccini A, Poncer JC, Malinow R. (2000). Driving AMPA receptors into synapses by LTP and [[TBF-BS/EN/02_Research Objects and Scales/Molecules and Neurotransmitters/CaMKII\|CaMKII]]: requirement for GluR1 and PDZ domain interaction | Science 287:2262–2267 | [Original source](https://doi.org/10.1126/science.287.5461.2262) | Original research | Activity-dependent synaptic trafficking |
| (Higuchi et al., 2000, Nature) | Higuchi M, Maas S, Single FN, et al. (2000). Point mutation in an AMPA receptor gene rescues lethality in mice deficient in the RNA-editing enzyme ADAR2 | Nature 406:78–81 | [Original source](https://doi.org/10.1038/35017558) | Original genetic research | Physiological importance of ADAR2 and GluA2 Q/R editing |
| (Lee et al., 2003, Cell) | Lee HK, Takamiya K, Han JS, et al. (2003). Phosphorylation of the AMPA receptor GluR1 subunit is required for synaptic plasticity and retention of spatial memory | Cell 112:631–643 | [Original source](https://doi.org/10.1016/S0092-8674\(03\)00122-3) | Original genetic research | GluA1 phosphorylation, LTP/LTD, and memory |
| (Sobolevsky et al., 2009, Nature) | Sobolevsky AI, Rosconi MP, Gouaux E. (2009). X-ray structure, symmetry and mechanism of an AMPA-subtype glutamate receptor | Nature 462:745–756 | [Original source](https://doi.org/10.1038/nature08624) | Original structural research | Complete GluA2 structure and overall architecture |
| (Kim et al., 2010, J Neurosci) | Kim KS, Yan D, Tomita S. (2010). Assembly and stoichiometry of the AMPA receptor and transmembrane AMPA receptor regulatory protein complex | J Neurosci 30:1064–1072 | [Original source](https://doi.org/10.1523/JNEUROSCI.3909-09.2010) | Original research | AMPAR–TARP stoichiometry |
| (Granger et al., 2013, Nature) | Granger AJ, Shi Y, Lu W, Cerpas M, Nicoll RA. (2013). LTP requires a reserve pool of glutamate receptors independent of subunit type | Nature 493:495–500 | [Original source](https://doi.org/10.1038/nature11775) | Original research | Qualification of the absolute-requirement model for the GluA1 C-terminus |
| (Zhao et al., 2016, Nature) | Zhao Y, Chen S, Yoshioka C, Baconguis I, Gouaux E. (2016). Architecture of fully occupied GluA2 AMPA receptor–TARP complex elucidated by cryo-EM | Nature 536:108–111 | [Original source](https://doi.org/10.1038/nature18961) | Original structural research | GluA2–TARP γ2 complex structure |
| (Greger et al., 2017, Neuron) | Greger IH, Watson JF, Cull-Candy SG. (2017). Structural and Functional Architecture of AMPA-Type [[TBF-BS/EN/02_Research Objects and Scales/Molecules and Neurotransmitters/Glutamate\|Glutamate]] Receptors and Their Auxiliary Proteins | Neuron 94:713–730 | [Original source](https://doi.org/10.1016/j.neuron.2017.04.009) | Comprehensive review | Structure, assembly, gating, and auxiliary proteins |
| (Penn et al., 2017, Nature) | Penn AC, Zhang CL, Georges F, et al. (2017). Hippocampal LTP and contextual learning require surface diffusion of AMPA receptors | Nature 549:384–388 | [Original source](https://doi.org/10.1038/nature23658) | Original research | Lateral surface diffusion, LTP, and behavior |
| (Zhou et al., 2018, Nat Neurosci) | Zhou Z, Liu A, Xia S, et al. (2018). The C-terminal tails of endogenous GluA1 and GluA2 differentially contribute to hippocampal synaptic plasticity and learning | Nat Neurosci 21:50–62 | [Original source](https://doi.org/10.1038/s41593-017-0030-z) | Original genetic research | Endogenous GluA1/GluA2 C-termini and LTP/LTD |
| (Gugustea & Jia, 2021, Neuropharmacology) | Gugustea R, Jia Z. (2021). Genetic manipulations of AMPA glutamate receptors in hippocampal synaptic plasticity | Neuropharmacology 194:108630 | [Original source](https://doi.org/10.1016/j.neuropharm.2021.108630) | Review | Genetic models, different forms of LTP/LTD |
| (Hansen et al., 2021, Pharmacol Rev) | Hansen KB, Wollmuth LP, Bowie D, et al. (2021). Structure, Function, and Pharmacology of [[TBF-BS/EN/02_Research Objects and Scales/Molecules and Neurotransmitters/Glutamate\|Glutamate]] Receptor Ion Channels | Pharmacol Rev 73:298–487 | [Original source](https://doi.org/10.1124/pharmrev.120.000131) | Authoritative comprehensive review | Standard iGluR structure, function, and pharmacology |
| (Bowie et al., 2026, Nat Rev Neurosci) | Bowie D, Wang X-T, Miguez-Cabello F, Perozzo AM. (2026). The AMPA receptor life cycle: assembly, regulation and synaptic diversity | Nat Rev Neurosci 27:551–570 | [Original source](https://doi.org/10.1038/s41583-026-01055-z) | Recent comprehensive review | Assembly, RNA processing, development, auxiliary proteins, and synaptic diversity |
| (Fang & Gouaux, 2026, Sci Adv) | Fang C, Gouaux E. (2026). Native AMPA receptor architecture reveals SynDIG4 engagement and auxiliary subunit heterogeneity | Sci Adv 12:eaee7973 | [Original source](https://doi.org/10.1126/sciadv.aee7973) | Recent original structural research | Native AMPAR auxiliary protein heterogeneity |
| (European Medicines Agency) | European Medicines Agency (publication year pending manual verification). Fycompa (perampanel): EPAR Product Information / Medicine Overview | product information updated 2026 | [Original source](https://www.ema.europa.eu/en/medicines/human/EPAR/fycompa) | Regulatory material | Perampanel pharmacology and approved uses |

### Source Verification and Evidence Coverage

This draft's literature coverage is organized into the following tiers:

- **Receptor discovery and subunit family:** (Hollmann et al., 1989, Nature; Keinänen et al., 1990, Science)
- **Alternative splicing and RNA editing:** (Sommer et al., 1990, Science; Burnashev et al., 1992, Neuron; Higuchi et al., 1993, Cell; Lomeli et al., 1994, Science; Higuchi et al., 2000, Nature)
- **Ion permeability and GluA2:** (Hollmann et al., 1991, Science; Hume et al., 1991, Science; Burnashev et al., 1992, Neuron; Higuchi et al., 1993, Cell; Higuchi et al., 2000, Nature; Hansen et al., 2021, Pharmacol Rev)
- **Complete receptor and auxiliary protein structures:** (Sobolevsky et al., 2009, Nature; Zhao et al., 2016, Nature; Greger et al., 2017, Neuron; Hansen et al., 2021, Pharmacol Rev; Fang & Gouaux, 2026, Sci Adv; Bowie et al., 2026, Nat Rev Neurosci)
- **Auxiliary proteins and native complexes:** (Chen et al., 2000, Nature; Kim et al., 2010, J Neurosci; Zhao et al., 2016, Nature; Greger et al., 2017, Neuron; Fang & Gouaux, 2026, Sci Adv; Bowie et al., 2026, Nat Rev Neurosci)
- **LTP, trafficking, and phosphorylation:** (Zamanillo et al., 1999, Science; Hayashi et al., 2000, Science; Lee et al., 2003, Cell; Granger et al., 2013, Nature; Penn et al., 2017, Nature; Zhou et al., 2018, Nat Neurosci; Gugustea & Jia, 2021, Neuropharmacology)
- **Comprehensive standards and pharmacology:** (Hansen et al., 2021, Pharmacol Rev; Bowie et al., 2026, Nat Rev Neurosci; European Medicines Agency)

### Evidence Boundaries

- **Relatively stable:** tetrameric core structure; the GluA1–GluA4 subunit family; the critical effect of GluA2 Q/R editing on Ca²⁺ permeability; auxiliary protein regulation of trafficking and gating; AMPA receptors as important receptors for fast excitatory synaptic transmission.
- **Need to be qualified by experimental conditions:** the necessity of GluA1, the GluA1 C-terminus, specific phosphorylation sites, CP-AMPARs, exocytosis, and lateral diffusion in given forms of LTP.
- **Still developing:** the precise combinations and proportions of auxiliary proteins in native AMPA receptors across brain regions; how structural heterogeneity of native complexes maps onto specific synaptic computations and behavior.
- **Cannot be inferred directly from this node:** that a psychiatric or neurological disease is caused by a single AMPA receptor abnormality; that a change in one receptor subunit is sufficient to explain complex behavior; that drug efficacy is equivalent to having identified the disease etiology.
