---
publish: true
type: question
title: What Are the Molecular Brakes on Critical Period Plasticity
axis: Scientific Questions
category: Development, Aging, and Disease Mechanisms
core: false
description: A systematic review of the molecular brakes (perineuronal nets, myelin/Nogo receptor, PirB, Lynx1) that actively suppress adult plasticity in the closure of the critical period for ocular dominance plasticity in primary visual cortex, and an assessment of their evidence strength and boundary of generalization.
aliases:
  - Molecular mechanisms of critical period closure
  - Molecular brakes on the reopening of adult plasticity
  - Brake mechanisms of critical period plasticity
tags:
  - Type/Scientific Question
  - Layer/World
review_status: needs_review
objects:
  - primary visual cortex
  - PV interneurons
  - perineuronal nets
  - myelin
scales:
  - molecular
  - synaptic
  - cellular
  - circuit
methods:
  - monocular deprivation
  - gene knockout and knockin
  - pharmacological intervention
  - single-unit electrophysiological recording
related_concepts: []
related_claims: []
related_evidence: []
knowledge_status: partially answered
agent: "DeepSeek-V4.1-Flash"
---

# What Are the Molecular Brakes on Critical Period Plasticity

> **Core question:** In the mammalian primary visual cortex (V1), ocular dominance plasticity (ODP) is highly sensitive to monocular deprivation (MD) during the postnatal critical period and declines markedly after the critical period ends. This question examines: which molecular mechanisms **actively suppress** experience-dependent plasticity in adult cortex after critical period closure — the so-called "molecular brakes" — and whether removing these mechanisms can reopen adult plasticity.

## Why Does It Matter?

Early visual experience shapes cortical circuits through the critical period; abnormal input (such as strabismus or congenital cataracts) causes persistent reductions in visual acuity within the critical period, namely amblyopia. Amblyopia has a population prevalence of about 2–4%, and recovery in adulthood is limited (Morishita et al., 2010, Science).

Its research significance is that if the decline in adult plasticity is not a "loss of capacity" but rather suppression by active brake mechanisms, then removing these brakes could reopen plasticity in adulthood. This provides a mechanistic entry point for amblyopia treatment, functional rehabilitation after adult stroke, intervention in neurodevelopmental disorders, and the biological basis of "lifelong learning" (Bavelier et al., 2010, J Neurosci; Takesian & Hensch, 2013, Prog Brain Res).

## Question Scope and Operational Definitions

**In scope:** Using ocular dominance plasticity in primary visual cortex as a model, this question examines inhibitory molecular/structural factors that appear after critical period closure and can be experimentally removed to restore plasticity. Core objects include: perineuronal nets (PNN) and chondroitin sulfate proteoglycans (CSPGs), myelin and the Nogo receptor (NgR), paired immunoglobulin-like receptor B (PirB), and Lynx1 (an endogenous regulator of nicotinic acetylcholine receptors).

**Out of scope:** The trigger mechanisms that "open" the critical period — such as maturation of parvalbumin-positive (PV+) interneurons, Otx2 transport, and brain-derived neurotrophic factor ([[TBF-BS/EN/02_Research Objects and Scales/Molecules and Neurotransmitters/BDNF|BDNF]]) — although closely related to the brakes, belong to "triggering" rather than "braking"; nor does this cover general synaptic plasticity in adulthood (long-term potentiation/depression, LTP/LTD) or learning and memory mechanisms in non-sensory systems.

**Operational definition:** Here "brake" is defined as a factor that is expressed or assembled at higher levels after critical period closure and whose gene knockout or pharmacological/enzymatic removal restores ODP or visual function recovery in adult animals (Bavelier et al., 2010, J Neurosci; Takesian & Hensch, 2013, Prog Brain Res). This definition makes "brake" testable: the prediction is "remove the factor → adult plasticity reappears."

## Main Hypotheses and Competing Explanations

### Hypothesis 1: Structural Brakes Hypothesis

The limits on adult plasticity come from physical structures that inhibit neurite outgrowth and synaptic rearrangement. Main evidence:

- **PNN/CSPG**: predicts that ODP reappears after PNN removal in adults. Pizzorusso et al. (2002, Science) degraded CSPGs in adult rat visual cortex with chondroitinase-ABC (ChABC), after which monocular deprivation again induced an ocular dominance shift toward the non-deprived eye; PNN formation coincides in time with the end of the critical period and is delayed by dark rearing.
- **Myelin/NgR**: predicts that blocking NgR signaling extends plasticity into adulthood. McGee et al. (2005, Science) observed in NgR-knockout mice that plasticity during the critical period (P20–32) was normal, but juvenile-level plasticity persisted at P45 and P120, indicating that myelin-derived Nogo, MAG, and OMgp consolidate the circuits established during the critical period through NgR signaling.
- **PirB**: Syken et al. (2006, Science) found that PirB (a major histocompatibility complex class I, MHC-I, receptor) forms a complex with the phosphatases Shp-1/Shp-2, and that mice with loss of PirB function show stronger plasticity at all ages.

### Hypothesis 2: Functional Brakes Hypothesis

The brakes act on the excitation–inhibition (E/I) balance or on neuromodulatory systems rather than on physical structures:

- **Lynx1**: Morishita et al. (2010, Science) found through a transcriptomic screen that Lynx1 is upregulated after the critical period; its protein binds to and inhibits nicotinic acetylcholine receptors (nAChR). Knocking out Lynx1 or enhancing cholinergic signaling (e.g., with acetylcholinesterase inhibitors) restores plasticity and visual function in adult mice.

### Competing Explanations and Analysis

- **"Trigger" and "brake" are a relative distinction, not mutually exclusive mechanisms**: The E/I balance is both a trigger for opening the critical period (the GAD65-knockout evidence of Hensch et al. 1998) (Hensch et al., 1998, Science; Hensch, 2005, Nat Rev Neurosci), and its mature, inhibition-biased state in adulthood can itself be regarded as a functional brake. Takesian & Hensch (2013, Prog Brain Res) explicitly list "E/I balance as the trigger" and "molecular brakes limiting adult plasticity" as two parallel concepts.
- **Uncertainty remains about the nature of critical period closure**: Levelt & Hübener (2012, Annu Rev Neurosci) note that the evidence is strong for the role of inhibitory circuit maturation in "opening" the critical period, but weak for "what ends the critical period" — that is, the relative contributions of multiple brake factors, whether they are functionally redundant, and whether they act synergistically remain unclear. "Molecular brakes" should therefore be understood as a multi-factor, possibly redundant group of mechanisms rather than a single molecule.

## Key Experiments and Study Designs

1. **ChABC degradation of PNN (Pizzorusso et al. 2002, rats)**: ChABC was injected into adult visual cortex to degrade CSPGs, followed by monocular deprivation and electrophysiological recording of the ocular dominance shift. This experiment demonstrated that "mature extracellular matrix suppresses experience-dependent plasticity" (Pizzorusso et al., 2002, Science). Methodological caveats: sample size, injection extent, and degree of CSPG degradation need to be controlled; the outcome was mainly the electrophysiological ocular dominance index.
2. **NgR knockout (McGee et al. 2005, mice)**: NgR−/− mice showed normal plasticity during the critical period (P20–32) but remained sensitive to monocular deprivation after the critical period (P45, P120), supporting the conclusion that "NgR signaling consolidates circuits and limits adult plasticity" (McGee et al., 2005, Science).
3. **PirB mutation (Syken et al. 2006, mice)**: Mice with loss of PirB function showed stronger ocular dominance plasticity at all ages; PirB protein was associated with synapses and formed a complex with the phosphatases Shp-1/Shp-2 (Syken et al., 2006, Science).
4. **Lynx1 knockout (Morishita et al. 2010, mice)**: A transcriptomic comparison screened for molecules upregulated after the critical period and identified Lynx1; knockout restored early, amblyopia-like visual function in adult mice, and acetylcholinesterase inhibitors mimicked the effect (Morishita et al., 2010, Science).
5. **Trigger-side control (Hensch et al. 1998, GAD65 knockout, mice)**: Mice lacking the synaptic [[TBF-BS/EN/02_Research Objects and Scales/Molecules and Neurotransmitters/GABA|GABA]]-synthesis enzyme GAD65 did not respond to monocular deprivation, and enhancing [[TBF-BS/EN/02_Research Objects and Scales/Molecules and Neurotransmitters/GABA|GABA]] transmission with benzodiazepines rescued the response — used to delineate the distinction between "trigger (opening)" and "brake (closing)" (Hensch et al., 1998, Science).

**Methodological biases and limitations**: Almost all of the above experiments are based on the ocular dominance plasticity model and monocular deprivation paradigm in rodent (rat/mouse) V1; outcome measures are mostly the electrophysiological ocular dominance index, with some studies adding behavioral visual acuity measurements. Gene knockouts are mostly constitutive, leaving developmental compensation and "non-cell-autonomous effects" as alternative explanations; extrapolation to humans and to other sensory systems requires caution.

## Current Best-Supported Answer

- **Relatively firm conclusion**: The decline in adult visual cortical plasticity is maintained, at least in part, by active "brake" mechanisms rather than by a simple loss of plastic capacity. Confirmed brake factors include: PNN/CSPG (structural), myelin–Nogo/NgR signaling (structural), PirB (immune-related receptor, structural/synaptic), and Lynx1 (cholinergic modulation, functional). Removing these factors can reopen ODP or promote visual function recovery in adult rodents (Pizzorusso et al., 2002, Science; McGee et al., 2005, Science; Syken et al., 2006, Science; Morishita et al., 2010, Science).
- **Qualification on evidence strength**: This is a multi-factor, possibly redundant group of mechanisms, not a single "brake molecule"; the necessity and sufficiency of each factor, their interactions, and the corresponding mechanisms in humans are not yet well established (Bavelier et al., 2010, J Neurosci; Takesian & Hensch, 2013, Prog Brain Res).
- **No exaggeration of causality**: The existing evidence is mainly intervention/correlation evidence of the form "remove brake → plasticity recovers," and mostly comes from constitutive gene knockouts and enzymatic interventions; developmental compensation and non-cell-autonomous effects must be considered as alternative explanations. "Brake" is a conceptual framework for interpreting these results, not a fully mechanistically resolved fact.

## Evidence Quality and Reproducibility

- **Cross-method corroboration**: The PNN effect is corroborated by distinct means — enzymatic degradation (ChABC) (Pizzorusso et al., 2002, Science) and Crtl1/link protein gene knockout (Carulli et al. 2010, see Bavelier et al. 2010, Table 1) (Bavelier et al., 2010, J Neurosci); the NgR pathway has several lines of evidence, including NgR knockout, Nogo-A/B knockout, and dominant-negative NgR (Bavelier et al., 2010, J Neurosci); Lynx1 is supported by both gene knockout and cholinesterase inhibition (Morishita et al., 2010, Science).
- **Negative results and uncertainties**: Single-factor removal is often insufficient to fully restore adult plasticity (suggesting redundancy); Levelt & Hübener (2012, Annu Rev Neurosci) emphasize that the evidence for "what ends the critical period" is insufficient; human translational evidence is "largely uncharted" (Bavelier et al., 2010, J Neurosci).
- **Evidence hierarchy**: Original intervention experiments (Science/Cell studies) form the core of the causal evidence, while reviews (Hensch 2005; Bavelier 2010; Takesian & Hensch 2013) provide the mechanistic framework. These conclusions rest mainly on rodent models, and the boundary for cross-species extrapolation is not yet closed. For how to assess this kind of evidence strength, see [[TBF-BS/EN/04_Evidence and Reasoning/Evidence Quality/Reproducibility|Reproducibility]].

## Open Questions

1. Are the various brake factors functionally redundant, how do they cooperate, and is there a hierarchy or temporal order among them?
2. The precise cell types and signaling pathways through which each brake acts (e.g., exactly how PNN restricts synaptic rearrangement; the ligands and downstream effectors of PirB) are not yet fully elucidated.
3. The correspondence and translatability of these mechanisms to human amblyopia, other sensory systems, and critical periods in non-sensory systems.
4. The safety and efficacy of non-invasive brake removal (drugs, environmental enrichment, behavioral training, action video games, etc.) and its reproducibility in clinical populations.

## Related Nodes

- Publicly linkable: [[TBF-BS/EN/04_Evidence and Reasoning/Evidence Quality/Reproducibility|Reproducibility]]
- Candidate related nodes (already in the vault, not yet public): primary visual cortex, PV interneurons, [[TBF-BS/EN/02_Research Objects and Scales/Molecules and Neurotransmitters/GABA|GABA]], [[TBF-BS/EN/02_Research Objects and Scales/Molecules and Neurotransmitters/GABA|GABA]]\_A receptor, [[TBF-BS/EN/02_Research Objects and Scales/Molecules and Neurotransmitters/BDNF|BDNF]], myelin, oligodendrocytes, homeostatic plasticity, inhibitory synaptic plasticity, long-term potentiation, gene knockout and knockin, pharmacological intervention, single-cell RNA sequencing, extrapolation from animal models to humans, necessity and sufficiency

## Key References and Resources

**Editorial note:** In-text citations follow the "author–year–journal abbreviation" format: parenthetical citations are written `(Author et al., Year, Journal)` and narrative citations are written "Author et al. (Year, Journal)." Use `et al.` for three or more authors, `&` for two authors, and the surname alone for a single author. The table below is sorted by publication year; the "In-text Citation" column gives the corresponding parenthetical form. Original paper titles, journals, volume/pages, DOIs, evidence type, and scope of support are all retained. References and abstracts were checked against public sources; this does not mean the original data were independently recomputed paper by paper. The material is current through October 2026; items not independently replicated one by one are not presented as established consensus.

| In-text Citation | Authors, Year, and Paper Title | Journal / Volume:Pages | DOI / Permanent Link | Evidence Type | Main Support and Limitations |
| --- | --- | --- | --- | --- | --- |
| (Hensch et al., 1998, Science) | Hensch TK, Fagiolini M, Mataga N, Stryker MP, Baekkeskov S, Kash SF (1998). Local [[TBF-BS/EN/02_Research Objects and Scales/Molecules and Neurotransmitters/GABA\|GABA]] circuit control of experience-dependent plasticity in developing visual cortex | Science 282(5393):1504-1508 | [Original text](https://doi.org/10.1126/science.282.5393.1504) | — | — |
| (Pizzorusso et al., 2002, Science) | Pizzorusso T, Medini P, Berardi N, Chierzi S, Fawcett JW, Maffei L (2002). Reactivation of ocular dominance plasticity in the adult visual cortex | Science 298(5596):1248-1251 | [Original text](https://doi.org/10.1126/science.1072699) | — | — |
| (Hensch, 2005, Nat Rev Neurosci) | Hensch TK (2005). Critical period plasticity in local cortical circuits | Nat Rev Neurosci 6(11):877-888 | [Original text](https://doi.org/10.1038/nrn1787) | — | — |
| (McGee et al., 2005, Science) | McGee AW, Yang Y, Fischer QS, Daw NW, Strittmatter SM (2005). Experience-driven plasticity of visual cortex limited by myelin and Nogo receptor | Science 309(5744):2222-2226 | [Original text](https://doi.org/10.1126/science.1114362) | — | — |
| (Syken et al., 2006, Science) | Syken J, GrandPre T, Kanold PO, Shatz CJ (2006). PirB restricts ocular-dominance plasticity in visual cortex | Science 313(5794):1795-1800 | [Original text](https://doi.org/10.1126/science.1128232) | — | — |
| (Sugiyama et al., 2008, Cell) | Sugiyama S, Di Nardo AA, Aizawa S, Matsuo I, Volovitch M, Prochiantz A, Hensch TK (2008). Experience-dependent transfer of Otx2 homeoprotein into the visual cortex activates postnatal plasticity | Cell 134(3):508-520 | [Original text](https://doi.org/10.1016/j.cell.2008.05.054) | — | — |
| (Bavelier et al., 2010, J Neurosci) | Bavelier D, Levi DM, Li RW, Dan Y, Hensch TK (2010). Removing brakes on adult brain plasticity: from molecular to behavioral interventions | J Neurosci 30(45):14964-14971 | [Original text](https://doi.org/10.1523/JNEUROSCI.4812-10.2010) | — | — |
| (Morishita et al., 2010, Science) | Morishita H, Miwa JM, Heintz N, Hensch TK (2010). Lynx1, a cholinergic brake, limits plasticity in adult visual cortex | Science 330(6008):1238-1240 | [Original text](https://doi.org/10.1126/science.1195320) | — | — |
| (Levelt & Hübener, 2012, Annu Rev Neurosci) | Levelt CN, Hübener M (2012). Critical-period plasticity in the visual cortex | Annu Rev Neurosci | [Original text](https://doi.org/10.1146/annurev-neuro-061010-113813) | — | — |
| (Takesian & Hensch, 2013, Prog Brain Res) | Takesian AE, Hensch TK (2013). Balancing plasticity/stability across brain development | Prog Brain Res | [Original text](https://doi.org/10.1016/B978-0-444-63327-9.00001-1) | — | — |
