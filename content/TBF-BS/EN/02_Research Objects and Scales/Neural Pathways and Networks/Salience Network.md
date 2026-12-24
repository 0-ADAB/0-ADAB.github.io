---
publish: true
type: concept
title: "Salience Network"
axis: Research Objects and Scales
category: "Neural Pathways and Networks"
core: false
description: "The salience network (SN) is a large-scale functional network with the anterior insula and anterior/dorsal anterior cingulate–pregenual/midcingulate cortex as key nodes; it is involved in processing behaviorally relevant events, internal bodily states, and cognitive control demands, and may regulate the dynamic cooperation of other brain networks."
aliases:
  - "Salience Network"
  - "salience network"
  - "SN"
tags:
  - Type/Concept
  - Layer/World
review_status: needs_review
agent: "GPT-6"
---

# Salience Network

> **One-sentence definition:** The salience network (salience network, SN, also translated as "saliency network") is a large-scale **functional network** with the anterior insula/frontoinsular cortex (anterior insula/frontoinsula) and the dorsal anterior cingulate–anterior midcingulate region (dACC/aMCC) as important nodes. It is associated with evaluating the importance of internal and external stimuli for the current organism and goals, preparing appropriate responses, and regulating cooperation among other networks; it is not a fixed monosynaptic fiber bundle, nor the only switch controlling all attentional switching. (Seeley et al., 2007, J Neurosci; Menon & Uddin, 2010, Brain Struct Funct; Seeley, 2019, J Neurosci)

## Quick Understanding

Here "salience" does not mean particularly high image brightness, nor statistical "significance", but rather **how important an event is at the moment for behavior, bodily regulation, or goals** (salience). Suddenly hearing an alarm, noticing an abnormal heartbeat, discovering that a task rule has changed, or detecting a social signal that may affect you can all involve different forms of salience evaluation. These examples are meant to aid understanding, not to imply that the SN monopolizes every related neural operation. (Uddin, 2015, Nat Rev Neurosci; Seeley, 2019, J Neurosci)

The SN can be thought of as a distributed "priority and state-adjustment system":

1. **Read in cues:** combine external stimuli, emotional meaning, internal bodily interoception, and task context, rather than only detecting the brightest or loudest stimulus.
2. **Evaluate current importance:** linked to attention, motivation, expectation, and action demands.
3. **Adjust processing:** in some tasks it correlates with activity changes in the default mode network (DMN) and the frontoparietal/central executive control network (FPN/CEN); some experiments provide interventional evidence for this modulation. (Sridharan et al., 2008, PNAS; Menon et al., 2023, Nat Commun)

**Note: the three steps are only a conceptual explanation, not an already neuron-by-neuron verified fixed processing pipeline.** A frequently cited "triple network model" places the SN in a position of dynamic coordination between the DMN and executive control systems, but both the DMN and executive control network have their own complex subsystems and switching mechanisms; real networks are not three devices switching each other on and off with a single button. (Menon, 2011, Trends Cogn Sci; Cole et al., 2013, Nat Neurosci; Dixon et al., 2018, PNAS)

## Conceptual Definition and Boundaries

### 1. A "network" rather than a single brain region or fixed axonal pathway

The salience network is first identified by means of **resting-state functional connectivity** and **cross-task activation**: BOLD time series of different brain regions show statistical covariation, or change together under certain cognitive/emotional conditions. A classic 2007 study distinguished, from resting connectivity, a salience-processing network centered on nodes such as the frontoinsula and anterior cingulate, from a frontoparietal executive control network. (Seeley et al., 2007, J Neurosci)

Three levels of claims must be distinguished:

| Level | Measurable object | What can be inferred | What cannot be inferred directly |
| --- | --- | --- | --- |
| **Functional network membership** | Resting/task-state BOLD synchronization, independent components, functional parcellation | Different regions co-fluctuate under certain conditions and may belong to the same network | Direct axons between all nodes, or generation by only one cell type |
| **Temporal and directional models** | Event-response order, Granger causality, dynamic causal modeling (DCM) | Which direction better fits the data given the model and time-sampling assumptions | Monosynaptic communication direction, the sole causal mechanism of the whole network |
| **Intervention and lesion evidence** | Local optogenetics, brain lesions, stimulation and corresponding activity changes | The conditional role of the manipulated tissue in a specified experiment | Equal necessity across species, tasks, and individuals forever |

This evidence ladder matters because the same phrase "anterior insula drives the DMN" rests mainly on temporal order and directional statistics in early human fMRI studies, whereas actively applied neural perturbation exists only in rat anterior-insula optogenetic–fMRI studies. The two cannot be passed off as one another. (Sridharan et al., 2008, PNAS; Goulden et al., 2014, NeuroImage; Menon et al., 2023, Nat Commun)

### 2. Name conflicts between the salience network and adjacent networks

| Name | Common focus | Relation to SN and limitations |
| --- | --- | --- |
| **Salience network (SN)** | Evaluation of internal and external importance, anterior insula–anterior midcingulate coordination, inter-network modulation | Narrow definitions sometimes favor the more ventral frontoinsula; nodes differ across papers |
| **Cingulo-opercular network (cingulo-opercular network, CON/CO)** | Task-set maintenance, stable alertness and control | Merged with SN in some atlases, separated from the more ventral SN in some individual precision atlases |
| **Ventral attention network (ventral attention network, VAN)** | Attentional reorienting triggered by unexpected stimuli, often involving TPJ and ventral frontal cortex | Overlaps part of the anterior insula/opercular regions; not equal to the whole interoceptive–salience-processing system |
| **Frontoparietal control network (FPN) / central executive network (CEN)** | Flexible rules, working memory, and control resources | Interacts with SN, but itself contains task-dependent flexible hubs |
| **Default mode network (DMN)** | Multiple functions including episodic memory, self-relevance, and internal context integration | Can show different coupling/decoupling with SN; not all tasks are shut down by SN |

The naming boundaries in this table are not wordplay. Multi-task studies distinguish stable task control from flexible control; insula clustering found different functional connectivity in dorsal vs. ventral anterior insula; newer network taxonomy papers recommend anatomy-neutral terms such as "midcingulo-insular network (midcingulo-insular network, M-CIN)" to reduce confusion, but have not fully eliminated parcellation debates. (Dosenbach et al., 2007, PNAS; Deen et al., 2011, Cereb Cortex; Power et al., 2011, Neuron; Uddin et al., 2019, Brain Topogr)

**Do not write "SN = CON = VAN" or "they must be three completely non-overlapping networks" as settled conclusions.** Network granularity, atlases, and region definitions change this relationship; for example, classic group-level seven-network maps often label related regions as "ventral attention/salience", while individual high-density scans may subdivide neighboring nodes. (Yeo et al., 2011, J Neurophysiol; Gordon et al., 2017, Neuron; Uddin et al., 2019, Brain Topogr)

### 3. "Salience" that must not be conflated

- **Perceptual salience:** contrast, novelty, suddenness, etc. of a stimulus may attract attention.
- **Motivational/reward salience:** whether an event matters for reward, loss, or action outcomes.
- **Interoception and homeostatic needs:** heartbeat, pain, breathing, and bodily needs may change processing priority.
- **Task relevance:** even a non-novel stimulus may need prioritized processing if highly relevant to current goals.

These definitions overlap, but "able to attract the eye" is not fully equivalent to "important for the body or goals"; the interactions of SN with ventral attention, interoception, reward, and control networks are precisely a research direction for explaining different sources of salience. (Critchley et al., 2004, Nat Neurosci; Corbetta et al., 2008, Neuron; Barrett & Simmons, 2015, Nat Rev Neurosci)

## Structure and Mechanisms (Where Applicable)

### 1. Core nodes, intra-insular heterogeneity, and subcortical connections

| Region/system | Common role in research | Definition and evidence limitations |
| --- | --- | --- |
| **Anterior insula/frontoinsula (aINS/FIC)** | Integrates bodily, emotional, and behaviorally relevant cues, related to cross-region modulation | Dorsal and ventral anterior insula may belong to different networks; left and right hemispheres are not fully symmetric |
| **dACC / aMCC** | Action preparation, task demands, and activity related to salient events | Boundaries of "dorsal anterior cingulate" and "anterior midcingulate" differ across atlases; should not be assumed to only do error monitoring |
| **Adjacent opercular and frontal regions** | Task maintenance, cognitive control, and network junctions around the frontoinsula | Often cross the SN/CON boundary; precise ROIs must be reported |
| **[[TBF-BS/EN/02_Research Objects and Scales/Brain Regions and Nuclei/Amygdala\|Amygdala]], ventral striatum, and some thalamic/brainstem structures** | Emotion, motivation, and interoception-related information linked to broad homeostatic networks | Which regions count as "internal nodes" of SN varies with imaging network definition; cannot all be lumped into an undifferentiated fixed core |

Classic SN studies and reviews usually treat the anterior insula–anterior cingulate region as the key cortical nodes, while discussing connections of some limbic and subcortical structures. (Seeley et al., 2007, J Neurosci; Uddin, 2015, Nat Rev Neurosci; Seeley, 2019, J Neurosci)

**The insula is not a single-function "button".** A 2010 task meta-analysis showed that posterior vs. anterior insula relate differently to sensory, emotional, and cognitive tasks; a 2011 resting-connectivity clustering distinguished at least three connectivity patterns: posterior insula, dorsal anterior/mid insula, and ventral anterior insula. These are findings at the statistical-atlas level and do not mean every individual has three hard boundaries. (Kurth et al., 2010, Brain Struct Funct; Deen et al., 2011, Cereb Cortex)

Likewise, the classic result that "the right anterior insula is the leader" needs its qualifiers preserved. A 2008 auditory boundary, visual oddball, and resting fMRI study reported earlier activity and directional-model indicators in the right frontoinsula; one cannot claim from this that the left anterior insula has no related function, or that all salient events are controlled by a single right-side point. (Sridharan et al., 2008, PNAS; Menon & Uddin, 2010, Brain Struct Funct)

### 2. Interoception, homeostasis, and allostatic regulation

In experiments such as heartbeat detection, the anterior insula and anterior cingulate regions respond to interoceptive tasks; some anterior insula activity correlates with individuals' accuracy at judging their own heartbeat. This provides important evidence that "beyond external events, internal bodily states can also enter salience evaluation", but not all insula activity signifies bodily sensation. (Critchley et al., 2004, Nat Neurosci)

An influential theory holds that the brain does not only passively receive visceral signals but also generates predictions based on future bodily needs and thereby regulates physiological responses. Its relation to SN is worth discussing, but a unified cellular-level computation linking "predictive processing", "homeostatic regulation", and "network switching" is not a solved problem. (Barrett & Simmons, 2015, Nat Rev Neurosci; Seeley, 2019, J Neurosci)

A 2025 7 Tesla human fMRI study mapped cortical, thalamic, and brainstem regions in finer detail and found that several regions of the classic DMN and SN belong together to a broader **allostatic–interoceptive system**. This supports the idea that different networks can jointly carry body-regulation-related functions, but does not mean SN and DMN have "become the same network", still less that human functional connectivity directly confirms the non-human animal synapses being compared. (Zhang et al., 2025, Nat Neurosci)

### 3. Cross-network switching: from hypothesis to conditional interventional evidence

**Level 1: early directional models.** In auditory event segmentation and other tasks, anterior insula–anterior cingulate regions co-occur with increased executive-network activity and relatively decreased DMN activity; event time order and Granger causality analyses pointed to a possible modulatory role of the right anterior insula over other networks. This is pioneering directional evidence, but the study still rests on BOLD correlations and models; statistical "causal" cannot be translated directly into proven synaptic causality. (Sridharan et al., 2008, PNAS)

**Level 2: cross-dataset modeling.** In 2014, independent component analysis combined with dynamic causal modeling (DCM) recovered directional results consistent with SN modulation of DMN/CEN in two independent resting datasets, strengthening the cross-sample reproducibility of a **specific model pattern**. However, DCM directions are determined by preset candidate models, hemodynamic responses, and parameter estimation; "reproduced model preference" cannot be exchanged for "SN is the only switch in all tasks". (Goulden et al., 2014, NeuroImage)

**Level 3: lesion studies.** In patients with traumatic brain injury, the degree of SN damage was associated with impaired suppression/adjustment of the DMN during tasks, providing complementary evidence that "network integrity may be one prerequisite for interaction". But lesions are not precisely confined to a single SN cell population and may also affect white matter and other networks. (Jilka et al., 2014, J Neurosci)

**Level 4: direct manipulation.** In 2023, optogenetic stimulation of anterior insula neurons in male rats combined with fMRI found that, under specific conditions, anterior insula stimulation triggered widespread decreases in DMN-like network signals and some weakened connectivity. This has more direct perturbational causality than BOLD time order alone; however, what it proves is the **sufficiency of that stimulation in those animals, cells, and brain states**, not that the anterior insula is "always necessary" in natural human attentional switching. (Menon et al., 2023, Nat Commun)

**Important counterevidence boundary:** frontoparietal control network studies have likewise found flexible hubs adapted to task demands; different subsystems within control networks may respectively cooperate with DMN or attention networks. Thus SN having a coordinating role and other networks being able to adjust autonomously are not contradictory. (Cole et al., 2013, Nat Neurosci; Dixon et al., 2018, PNAS; Menon, 2023, Neuron)

### 4. Behavioral responses, cognitive control, and attention

Salience-network-related regions often respond to errors, unexpected outcomes, task-switching demands, or internal state changes. Part of cingulo-opercular activity fits relatively sustained task-set maintenance, while some anterior insula activity may be transient event responses. If a study averages these two timescales together, it is easy to mistakenly treat "maintenance" and "switching" as the same mechanism. (Dosenbach et al., 2007, PNAS; Nelson et al., 2010, Brain Struct Funct)

The spatial attentional reorienting studied by VAN can also be triggered by unexpected stimuli, but the typical TPJ–ventral frontal system differs from the frontoinsula–cingulate-centered SN in spatial organization and internal-state demands. They intersect but should not automatically refer to one another. (Corbetta et al., 2008, Neuron; Farrant & Uddin, 2015, Dev Cogn Neurosci; Uddin et al., 2019, Brain Topogr)

A 2025 study on creative thinking found that dynamic switching metrics among multiple large-scale networks were associated with individual creative performance. This suggests the dynamic relationships of SN/DMN/FPN can yield research value beyond traditional stimulus detection, but such individual correlations **cannot be interpreted as "directly enhancing SN will improve creativity"**. (Chen et al., 2025, Commun Biol)

### 5. Individual brain maps, subcortical nodes, and newer network-organization evidence

Across multiple precision scans of the same person, network boundaries can show high individual specificity. A group-averaged anterior insula ROI may straddle two adjacent networks, causing different studies to report the "same anterior insula" as having different functions. (Gordon et al., 2017, Neuron; Uddin et al., 2019, Brain Topogr)

A 2025 individualized fine functional-connectivity study found that the ventral striatum showed strong statistical coupling, across repeated scans, with a "salience network" encompassing the anterior insula, parts of medial cortex, and even part of dorsolateral prefrontal cortex. This result broadens common SN topology models but does not prove that the ventral striatum directly controls all these cortical nodes via one located axon. (Kosakowski et al., 2025, J Neurophysiol)

This also reminds readers: **DLPFC is not a unique component of the executive network in every paper.** The specific network label depends on individualized region location and boundaries; one traditional brain-region name should not be substituted for functional network parcellation. (Gordon et al., 2017, Neuron; Kosakowski et al., 2025, J Neurophysiol)

### 6. Neuropsychiatric disease, degeneration, and brain injury

**Neurodegenerative disease.** Large-scale networks can correspond to atrophy distributions of specific clinical syndromes; behavioral-variant frontotemporal dementia (bvFTD) and Alzheimer's disease show different group patterns in salience and default network connectivity abnormalities. They support research on network vulnerability but cannot turn one resting-connectivity strength into a definite individual diagnosis. (Seeley et al., 2009, Neuron; Zhou et al., 2010, Brain)

**Cross-disorder associations.** Structural imaging meta-analyses found shared gray-matter differences at nodes such as the anterior insula and dorsal cingulate across diagnoses; the triple-network model takes abnormal SN–DMN–executive-control interaction as a cross-disorder research framework. There are still research steps to verify between structural differences, functional connectivity abnormalities, and disease causality. (Menon, 2011, Trends Cogn Sci; Goodkind et al., 2015, JAMA Psychiatry)

**Newer evidence in mood disorders.** A 2025 study used 7T fMRI and spectral dynamic causal modeling to analyze basal forebrain interactions with SN/DMN and observed differences in model connectivity between depressed/anxious patients and controls. It provides imaging-model-level transdiagnostic clues, not proof that the basal forebrain "causes" SN abnormalities in a specific disease or that a given therapy must work. (Jamieson et al., 2025, Nat Ment Health)

**Traumatic brain injury.** The relationship between structural SN damage and difficulty suppressing the DMN during tasks adds a lesion constraint to the cross-network modulation hypothesis, but cannot exclude influences of other white-matter damage, behavioral state, and measurement conditions. (Jilka et al., 2014, J Neurosci)

### 7. Aging and development

Network segregation may differ between children and adults: a study focused on development of ventral and dorsal attention systems also observed that VAN and SN parcellation was less clear in childhood than in adulthood. This evidence is a cross-sectional group comparison and cannot be taken as showing that every individual follows exactly the same boundary changes from childhood to adulthood. (Farrant & Uddin, 2015, Dev Cogn Neurosci)

A 2026 analysis of two longitudinal aging datasets reported that the SN-A subnetwork involving the anterior insula and dACC shows age-related changes in structure–function coupling, related to declines in cognitive flexibility reflected by executive-switching tasks. This is closer to individual change than a one-off age-group comparison, but observational correlation cannot tell whether enhancing one coupling metric can improve behavioral performance in older adults. (Qian et al., 2026, PLoS Biol)

## Key Studies and Reproducibility

### Layered evidence chain: discovery, cross-method convergence, counterexamples

| Evidence stage | Representative studies | What it can support | Remaining limitations |
| --- | --- | --- | --- |
| **Functional network discovery** | (Seeley et al., 2007, J Neurosci; Dosenbach et al., 2007, PNAS) | [[TBF-BS/EN/02_Research Objects and Scales/Brain Regions and Nuclei/Insula\|Insula]]–cingulate vicinity and executive control systems can be distinguished in network analysis | Network names and boundaries cannot be simply one-to-one mapped |
| **Internal heterogeneity** | (Kurth et al., 2010, Brain Struct Funct; Deen et al., 2011, Cereb Cortex) | The insula has different task and connectivity patterns | Whole-insula signal cannot represent SN |
| **Switching-related and directional models** | (Sridharan et al., 2008, PNAS; Goulden et al., 2014, NeuroImage) | Multiple paradigms and independent datasets support SN's modulatory position | Granger/dynamic causal modeling constrained by model and hemodynamic conditions |
| **Clinical lesion constraints** | (Jilka et al., 2014, J Neurosci) | Degree of SN damage correlates with DMN modulation abnormalities | Lesion distributions cannot be randomly controlled; not neuron-level selective lesions |
| **Animal neural perturbation** | (Menon et al., 2023, Nat Commun) | Stimulating the anterior insula can change DMN-like network activity and connectivity | Limited to male rats and specific stimulation, brain states, and scanning conditions; does not prove universal human necessity |
| **Individualized network precision** | (Gordon et al., 2017, Neuron; Kosakowski et al., 2025, J Neurophysiol) | Individual brain maps can identify node boundaries missed by group averages | Small-sample precision scans cannot equal population normative maps |
| **Homeostatic and subcortical organization** | (Zhang et al., 2025, Nat Neurosci) | SN and DMN can jointly belong to a larger interoceptive–body-regulation system | Functional connectivity cannot directly confirm monosynaptic wiring of the whole human anatomical circuit |
| **Development, aging, and clinical extrapolation** | (Farrant & Uddin, 2015, Dev Cogn Neurosci; Qian et al., 2026, PLoS Biol; Jamieson et al., 2025, Nat Ment Health) | Network boundaries and coupling correlate with age, behavior, and disease state | Observational results insufficient to establish treatment or individual diagnostic mechanisms |

### Three different situations easily mistaken for "replication"

**The same statistical metric replicated in independent datasets:** the 2014 DCM study used two independent datasets to show that model directionality can appear across samples; this is more credible than a single-dataset result, but because it uses the same model logic, it cannot count as two physical causal experiments independent of analysis assumptions. (Goulden et al., 2014, NeuroImage)

**Different methods pointing to a related mechanism:** resting networks, lesions, optogenetic stimulation, and precision individual localization all support "the anterior insula interacts with other large networks"; this is **cross-method conceptual convergence**. Their behavioral tasks, measurement scales, definitions of intervention, and species differ, so they cannot be directly merged into a universal effect size. (Seeley et al., 2007, J Neurosci; Jilka et al., 2014, J Neurosci; Menon et al., 2023, Nat Commun)

**Apparent differences caused by methodological flaws:** head motion can produce systematic fMRI connectivity bias; global signal regression can affect anticorrelation strength and sign; different network parcellations and individual ROIs also change what "SN nodes" refers to. These factors can all make studies get different directions and values when there is no biological conflict. (Murphy et al., 2009, NeuroImage; Power et al., 2012, NeuroImage; Gordon et al., 2017, Neuron)

### Recommended reproducibility conditions to report

1. **Regions and atlases:** dorsal/ventral position of anterior/frontoinsular cortex, aMCC/dACC boundaries, whether SN is merged with CON/VAN, and whether group or individualized ROIs are used. (Deen et al., 2011, Cereb Cortex; Uddin et al., 2019, Brain Topogr)
2. **Behavioral state:** task vs. rest, how stimulus salience is controlled, whether exteroception and interoception are distinguished, alertness, and drug state. (Critchley et al., 2004, Nat Neurosci; Seeley, 2019, J Neurosci)
3. **Acquisition and denoising:** scan duration, head-motion thresholds, respiration/heart-rate handling, global signal regression, ROI spatial smoothing, and whether sensitivity analyses were done. (Murphy et al., 2009, NeuroImage; Power et al., 2012, NeuroImage)
4. **Direction and causality:** whether it is resting correlation, task temporal ordering, DCM/Granger direction, natural lesions, or optogenetics; statistical direction is not neural axon direction. (Sridharan et al., 2008, PNAS; Menon et al., 2023, Nat Commun)
5. **Sample and retest:** whether individual brain maps have enough measurement time, whether brain-behavior/clinical inferences have independent external samples; reliability of a single functional connection differs from identifiability of the whole network. (Noble et al., 2019, NeuroImage; Marek et al., 2022, Nature)
6. **Validation of new mechanisms:** the 2025 7T interoceptive map, ventral striatal individual connectivity, and 2026 longitudinal aging metrics should be checked against other atlases, cohorts, and conditions in future, to avoid treating recent results as established universal laws. (Zhang et al., 2025, Nat Neurosci; Kosakowski et al., 2025, J Neurophysiol; Qian et al., 2026, PLoS Biol)

At present there is no single, cross-species universal "SN replication rate" or "switching strength threshold" that can be computed directly from such heterogeneous studies. This node is a representative literature compilation with verification entry points, not a systematic review completed under a preregistered search protocol.

## Relatively Stable Current Understanding

1. **A large-scale functional network with the anterior insula and anterior/dorsal anterior cingulate–midcingulate as representative nodes can be identified in multiple types of fMRI analysis.** But network boundaries vary with atlas, individual, and resolution. (Seeley et al., 2007, J Neurosci; Power et al., 2011, Neuron; Gordon et al., 2017, Neuron)
2. **The related regions handle both external behavioral events and internal bodily states.** Different insular subregions have different connectivity; SN is not a general "detect novel stimuli" module. (Critchley et al., 2004, Nat Neurosci; Kurth et al., 2010, Brain Struct Funct; Uddin, 2015, Nat Rev Neurosci)
3. **SN's dynamic modulation of other large networks has multi-level support.** Human directional models, brain-lesion data, and animal optogenetic results complement one another, but cannot yield the conclusion that SN is the only necessary switch in all tasks. (Goulden et al., 2014, NeuroImage; Jilka et al., 2014, J Neurosci; Menon et al., 2023, Nat Commun)
4. **SN, cingulo-opercular, and ventral attention networks share regions but also have distinguishable topologies and functional tendencies.** Which insular nodes belong to which network is a matter of specific methodological definition. (Deen et al., 2011, Cereb Cortex; Uddin et al., 2019, Brain Topogr)
5. **SN is part of broader body-regulation, control, and motivation systems.** Some subcortical, interoception-related nodes cooperate with SN, but not all nodes can be regarded as belonging to the same anatomical bundle. (Kosakowski et al., 2025, J Neurophysiol; Zhang et al., 2025, Nat Neurosci)
6. **SN abnormalities in disease, aging, and behavioral differences deserve study, but no simple diagnostic or intervention rule applicable to all individuals exists.** Transdiagnostic, developmental, and longitudinal aging evidence must consider measurement and sample boundaries. (Goodkind et al., 2015, JAMA Psychiatry; Jamieson et al., 2025, Nat Ment Health; Qian et al., 2026, PLoS Biol)

## Controversies and Inference Boundaries

### 1. Is SN the only "switch" between the DMN and executive networks?

**It cannot be written that way.** Directional fMRI, DCM, lesion, and anterior-insula optogenetic studies support its modulatory role, but evidence usually points to certain nodes and experimental conditions and cannot exclude flexible control by other systems such as the frontoparietal control network. A network participating in state transitions does not logically entail that all state transitions are impossible without it. (Sridharan et al., 2008, PNAS; Cole et al., 2013, Nat Neurosci; Menon et al., 2023, Nat Commun)

### 2. Does anticorrelation between two networks mean direct neural inhibition of each other?

**No.** fMRI negative correlations are affected by global signal regression, head motion, data filtering, network boundaries, and behavioral state. Even if stable under rigorous preprocessing, negative correlation may still arise from common drive or polysynaptic network changes and cannot be drawn directly as "SN inhibitory axons → DMN". (Murphy et al., 2009, NeuroImage; Power et al., 2012, NeuroImage)

### 3. Can the "anterior insula" serve as a whole-brain single-point proxy for salience detection?

**No.** Posterior vs. anterior insula and dorsal vs. ventral anterior insula differ in task activation and functional connectivity; SN and CON junctions may be only a short distance apart. Using mean BOLD of the whole insula or a large spherical ROI may mix different networks. (Kurth et al., 2010, Brain Struct Funct; Deen et al., 2011, Cereb Cortex; Seeley, 2019, J Neurosci)

### 4. Are the "salience network" and "cingulo-opercular network" one or two?

**It depends on the study definition; there is no unified full equivalence formula.** Some atlases merge them or merge them partially, some precision atlases can separate dorsal control from more ventral body-related systems. The classification of large-scale functional networks is an operational object built for specific questions, not something decided by label names. (Dosenbach et al., 2007, PNAS; Gordon et al., 2017, Neuron; Uddin et al., 2019, Brain Topogr)

### 5. Does SN only work when "seeing external stimuli"?

**No.** Internal interoception, homeostatic needs, subjective distress, emotion, and action priorities all fall within relevant research scope. Newer 7T network evidence also shows SN and DMN can jointly participate in a broader interoceptive–allostatic system; this conflicts with the simple opposition that "DMN always handles the internal and SN always handles the external". (Critchley et al., 2004, Nat Neurosci; Barrett & Simmons, 2015, Nat Rev Neurosci; Zhang et al., 2025, Nat Neurosci)

### 6. Are SN connectivity changes a cause or a consequence of a disease?

Existing clinical evidence mostly comes from between-group imaging, lesion network distributions, structural meta-analyses, and dynamic connectivity models. Diseases can affect multiple systems; head motion, medication, disease course, symptom composition, and comorbidities also change network readouts. **Shared abnormalities across diagnoses do not mean a shared proven molecular/network etiology, still less that SN is an independent diagnostic marker.** (Seeley et al., 2009, Neuron; Goodkind et al., 2015, JAMA Psychiatry; Jamieson et al., 2025, Nat Ment Health)

### 7. Can SN activity be interpreted as an anxiety level or creativity score?

**It cannot be mapped one-to-one directly.** SN participates in many normal and clinical psychological processes and is not "the sicker, the more active". Creativity network-switching studies mainly give group-level associations, and interoception study results also depend on tasks and behavioral measures. (Critchley et al., 2004, Nat Neurosci; Chen et al., 2025, Commun Biol)

### 8. Can animal optogenetic results prove general mechanisms of human consciousness, attention, and mental illness?

Animal anterior-insula stimulation provides conditional causal evidence for cross-network modulation, but male rats differ from humans in network localization, cell populations, behavioral states, and observational means; human fMRI more often measures population activity rather than projection-specific firing. Cross-species and cross-task validation must proceed level by level. (Menon et al., 2023, Nat Commun; Uddin et al., 2019, Brain Topogr)

### 9. Can the recent 2025–2026 studies be written as consensus?

The 2025 individual ventral striatal connectivity, 7T whole-brain interoceptive map, clinical basal forebrain model, and 2026 longitudinal cognitive-aging study each expand the scientific interpretation of SN from different dimensions. But these are not multiple independent causal replications of the same behavioral mechanism; new conclusions need to wait for out-of-sample and out-of-task validation. (Kosakowski et al., 2025, J Neurophysiol; Zhang et al., 2025, Nat Neurosci; Jamieson et al., 2025, Nat Ment Health; Qian et al., 2026, PLoS Biol)

**Strong assertions not adopted in this node:** "the salience network can directly read thought content", "a salient event always shuts down the DMN", "SN/CON/VAN are completely identical in all atlases", "all cells of the anterior insula perform the same computation", "the stronger the SN the healthier or more creative", "SN functional connectivity can already serve as an individual diagnostic marker across diseases".

## Related Nodes

- **Brain-region and circuit candidates:** anterior insula, frontoinsular cortex, dorsal anterior cingulate cortex, anterior midcingulate cortex, opercular cortex, ventral striatum, amygdala, thalamus, basal forebrain, brainstem interoception-related nuclei.
- **Large-scale network candidates:** default mode network, central executive network, frontoparietal control network, cingulo-opercular network, ventral attention network, dorsal attention network, hippocampal-prefrontal pathway, thalamocortical circuit.
- **Phenomenon and function candidates:** salience detection, interoception, predictive processing, allostatic regulation, task-set maintenance, cognitive control, attentional reorienting, behavioral priority, network switching, psychological flexibility, cognitive aging.
- **Methods and evidence candidates:** resting-state functional MRI, dynamic causal modeling, Granger causality, brain-lesion network analysis, optogenetics, precision functional connectivity mapping of individuals, network parcellation, global signal regression, test-retest reliability of functional connectivity.

## Key Literature and Sources

The table uses the same **(author et al., year, journal abbreviation)** lookup keys as the main text: single authors by surname; two authors keep both surnames; three or more use _et al._ Each entry provides the English original title, journal volume/pages/article number, DOI, and the nature of evidence and inferable scope. "Main support and limitations" is editorial interpretation, not verbatim quotation from the originals.

| In-text citation | Author, year, and paper title | Journal, volume/pages / article number | DOI / permalink | Nature of source | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Critchley et al., 2004, Nat Neurosci) | Critchley, H. D.; Wiens, S.; Rotshtein, P.; et al. (2004). _Neural systems supporting interoceptive awareness_ | Nat Neurosci 7:189–195 | [10.1038/nn1176](https://doi.org/10.1038/nn1176) | Human fMRI, heartbeat perception experiment | Right anterior insula activity correlates with individual interoceptive accuracy; does not show the whole network only encodes heartbeat, nor is it a standalone causal intervention. |
| (Dosenbach et al., 2007, PNAS) | Dosenbach, N. U. F.; Fair, D. A.; Miezin, F. M.; et al. (2007). _Distinct brain networks for adaptive and stable task control in humans_ | PNAS 104(26):11073–11078 | [10.1073/pnas.0704320104](https://doi.org/10.1073/pnas.0704320104) | Multi-task fMRI and network classification | Distinguishes more stable task-set maintenance from more flexible control networks; partially overlaps with salience network naming/regional divisions. |
| (Seeley et al., 2007, J Neurosci) | Seeley, W. W.; Menon, V.; Schatzberg, A. F.; et al. (2007). _Dissociable Intrinsic Connectivity Networks for Salience Processing and Executive Control_ | J Neurosci 27(9):2349–2356 | [10.1523/jneurosci.5587-06.2007](https://doi.org/10.1523/jneurosci.5587-06.2007) | Resting-state fMRI original discovery | Distinguishes a salience-processing network centered on anterior insula and anterior cingulate from an executive control network; statistical coupling is not axonal connectivity. |
| (Corbetta et al., 2008, Neuron) | Corbetta, M.; Patel, G.; Shulman, G. L. (2008). _The reorienting system of the human brain: from environment to theory of mind_ | Neuron 58(3):306–324 | [10.1016/j.neuron.2008.04.017](https://doi.org/10.1016/j.neuron.2008.04.017) | Attentional reorienting review | Summarizes the right-lateralized TPJ–ventral frontal ventral attention system; overlaps with SN but cannot be equated directly. |
| (Sridharan et al., 2008, PNAS) | Sridharan, D.; Levitin, D. J.; Menon, V. (2008). _A critical role for the right fronto-insular cortex in switching between central-executive and default-mode networks_ | PNAS 105(34):12569–12574 | [10.1073/pnas.0800005105](https://doi.org/10.1073/pnas.0800005105) | Three groups of human fMRI; temporal order and Granger direction analysis | Right frontoinsula–anterior cingulate signals across tasks have directional model support; not optical stimulation, lesion, or synaptic-level causal evidence. |
| (Murphy et al., 2009, NeuroImage) | Murphy, K.; Birn, R. M.; Handwerker, D. A.; et al. (2009). _The impact of global signal regression on resting state correlations: Are anti-correlated networks introduced?_ | NeuroImage 44(3):893–905 | [10.1016/j.neuroimage.2008.09.036](https://doi.org/10.1016/j.neuroimage.2008.09.036) | Imaging preprocessing methodology | Global signal regression may introduce or amplify network anticorrelation; cannot assert from this that all anticorrelations are artifacts. |
| (Seeley et al., 2009, Neuron) | Seeley, W. W.; Crawford, R. K.; Zhou, J.; Miller, B. L.; Greicius, M. D. (2009). _Neurodegenerative diseases target large-scale human brain networks_ | Neuron 62(1):42–52 | [10.1016/j.neuron.2009.03.024](https://doi.org/10.1016/j.neuron.2009.03.024) | Clinical structural-network and lesion-distribution study | Different neurodegenerative syndromes correspond to different network atrophy distributions; observed distributions do not show network change is the sole cause. |
| (Kurth et al., 2010, Brain Struct Funct) | Kurth, F.; Zilles, K.; Fox, P. T.; Laird, A. R.; Eickhoff, S. B. (2010). _A link between the systems: functional differentiation and integration within the human insula revealed by meta-analysis_ | Brain Struct Funct 214(5–6):519–534 | [10.1007/s00429-010-0255-z](https://doi.org/10.1007/s00429-010-0255-z) | Task-activation coordinate meta-analysis | Different insula parts relate to sensory, emotional, and cognitive tasks; the insula is not a functionally homogeneous region. |
| (Menon & Uddin, 2010, Brain Struct Funct) | Menon, V.; Uddin, L. Q. (2010). _Saliency, switching, attention and control: a network model of insula function_ | Brain Struct Funct 214(5–6):655–667 | [10.1007/s00429-010-0262-0](https://doi.org/10.1007/s00429-010-0262-0) | Mechanistic framework review/hypothesis | Proposes a model in which the anterior insula participates in salience detection and cross-network resource allocation; a conceptual model is not causal validation of every link. |
| (Nelson et al., 2010, Brain Struct Funct) | Nelson, S. M.; Dosenbach, N. U. F.; Cohen, A. L.; et al. (2010). _Role of the anterior insula in task-level control and focal attention_ | Brain Struct Funct 214(5–6):669–680 | [10.1007/s00429-010-0260-2](https://doi.org/10.1007/s00429-010-0260-2) | Human task-network study/integration | Different anterior insula regions participate in task-level control and focal attention; local voxel activity should not all be interpreted as salience detection. |
| (Zhou et al., 2010, Brain) | Zhou, J.; Greicius, M. D.; Gennatas, E. D.; et al. (2010). _Divergent network connectivity changes in behavioural variant frontotemporal dementia and Alzheimer's disease_ | Brain 133(5):1352–1367 | [10.1093/brain/awq075](https://doi.org/10.1093/brain/awq075) | Neurodegenerative-disease case-control fMRI | bvFTD and Alzheimer's disease show different salience/default network abnormalities; connectivity metrics alone cannot diagnose an individual. |
| (Deen et al., 2011, Cereb Cortex) | Deen, B.; Pitskel, N. B.; Pelphrey, K. A. (2011). _Three Systems of Insular Functional Connectivity Identified with Cluster Analysis_ | Cereb Cortex 21(7):1498–1506 | [10.1093/cercor/bhq186](https://doi.org/10.1093/cercor/bhq186) | Resting-state insula connectivity clustering | Distinguishes different connectivity patterns of posterior insula, dorsal anterior/mid insula, and ventral anterior insula; algorithmic parcellation is not a unique cytoarchitectonic boundary. |
| (Menon, 2011, Trends Cogn Sci) | Menon, V. (2011). _Large-scale brain networks and psychopathology: a unifying triple network model_ | Trends Cogn Sci 15(10):483–506 | [10.1016/j.tics.2011.08.003](https://doi.org/10.1016/j.tics.2011.08.003) | Triple-network clinical mechanism hypothesis review | Organizes relationships of salience, default, and executive control networks across psychiatric disorders; a cross-disorder model is not a unified diagnostic marker. |
| (Power et al., 2011, Neuron) | Power, J. D.; Cohen, A. L.; Nelson, S. M.; et al. (2011). _Functional network organization of the human brain_ | Neuron 72(4):665–678 | [10.1016/j.neuron.2011.09.006](https://doi.org/10.1016/j.neuron.2011.09.006) | Group functional-network parcellation study | Identifies distinguishable intrinsic networks across the whole brain; naming and granularity affect salience/cingulo-opercular boundaries. |
| (Yeo et al., 2011, J Neurophysiol) | Yeo, B. T. T.; Krienen, F. M.; Sepulcre, J.; et al. (2011). _The organization of human cerebral cortex estimated by intrinsic functional connectivity_ | J Neurophysiol 106(3):1125–1165 | [10.1152/jn.00338.2011](https://doi.org/10.1152/jn.00338.2011) | Group 7/17-network atlas | Provides a widely used large-scale cortical parcellation; its "ventral attention/salience" label should not be unconditionally equated with SN in another atlas. |
| (Power et al., 2012, NeuroImage) | Power, J. D.; Barnes, K. A.; Snyder, A. Z.; et al. (2012). _Spurious but systematic correlations in functional connectivity MRI networks arise from subject motion_ | NeuroImage 59(3):2142–2154 | [10.1016/j.neuroimage.2011.10.018](https://doi.org/10.1016/j.neuroimage.2011.10.018) | Resting-state fMRI head-motion artifact study | Small head motions can systematically affect inter-regional coupling; motion control and sensitivity analyses must be reported. |
| (Cole et al., 2013, Nat Neurosci) | Cole, M. W.; Reynolds, J. R.; Power, J. D.; et al. (2013). _Multi-task connectivity reveals flexible hubs for adaptive task control_ | Nat Neurosci 16:1348–1355 | [10.1038/nn.3470](https://doi.org/10.1038/nn.3470) | Multi-task connectivity dynamics original study | The frontoparietal control network also has flexible hubs that reconfigure with tasks; limits the narrative that SN is the sole whole-brain switching switch. |
| (Goulden et al., 2014, NeuroImage) | Goulden, N.; Khusnulina, A.; Davis, N. J.; et al. (2014). _The salience network is responsible for switching between the default mode network and the central executive network: replication from DCM_ | NeuroImage 99:180–190 | [10.1016/j.neuroimage.2014.05.052](https://doi.org/10.1016/j.neuroimage.2014.05.052) | DCM/ICA analysis of two independent datasets | Model directionality reproduced across samples; still depends on DCM and hemodynamic-signal assumptions. |
| (Jilka et al., 2014, J Neurosci) | Jilka, S. R.; Scott, G.; Ham, T.; et al. (2014). _Damage to the Salience Network and Interactions with the [[TBF-BS/EN/02_Research Objects and Scales/Neural Pathways and Networks/Default Mode Network\|Default Mode Network]]_ | J Neurosci 34(33):10798–10807 | [10.1523/jneurosci.0518-14.2014](https://doi.org/10.1523/jneurosci.0518-14.2014) | Traumatic brain injury structural/functional imaging and behavior | Salience network damage is associated with DMN modulation difficulty; non-random lesions cannot isolate all intermediate mechanisms. |
| (Barrett & Simmons, 2015, Nat Rev Neurosci) | Barrett, L. F.; Simmons, W. K. (2015). _Interoceptive predictions in the brain_ | Nat Rev Neurosci 16:419–429 | [10.1038/nrn3950](https://doi.org/10.1038/nrn3950) | Interoceptive predictive-mechanism review | Prediction–visceral interaction can influence insula/cingulate systems; not experimental proof that SN alone predicts all behavior. |
| (Farrant & Uddin, 2015, Dev Cogn Neurosci) | Farrant, K.; Uddin, L. Q. (2015). _Asymmetric development of dorsal and ventral attention networks in the human brain_ | Dev Cogn Neurosci 12:165–174 | [10.1016/j.dcn.2015.02.001](https://doi.org/10.1016/j.dcn.2015.02.001) | Resting-network comparison in children and adults | Age-related differences in ventral attention/salience network segregation; cross-sectional comparison is not a longitudinal developmental trajectory. |
| (Goodkind et al., 2015, JAMA Psychiatry) | Goodkind, M.; Eickhoff, S. B.; Oathes, D. J.; et al. (2015). _Identification of a Common Neurobiological Substrate for Mental Illness_ | JAMA Psychiatry 72(4):305–315 | [10.1001/jamapsychiatry.2014.2206](https://doi.org/10.1001/jamapsychiatry.2014.2206) | Cross-diagnostic structural imaging meta-analysis | Convergence of cross-diagnostic gray-matter differences in anterior insula/dorsal cingulate and other regions; cannot directly prove SN dysfunction is a common cause. |
| (Uddin, 2015, Nat Rev Neurosci) | Uddin, L. Q. (2015). _Salience processing and insular cortical function and dysfunction_ | Nat Rev Neurosci 16:55–61 | [10.1038/nrn3857](https://doi.org/10.1038/nrn3857) | Salience network and insula review | Organizes links among salient events, attention, and clinical abnormalities; proposes integrated models and mechanistic candidates. |
| (Gordon et al., 2017, Neuron) | Gordon, E. M.; Laumann, T. O.; Gilmore, A. W.; et al. (2017). _Precision functional mapping of individual human brains_ | Neuron 95(4):791–807.e7 | [10.1016/j.neuron.2017.07.011](https://doi.org/10.1016/j.neuron.2017.07.011) | Precision functional localization of individuals with multiple scans | Average atlases may merge adjacent but distinct networks; individual location and data volume matter. |
| (Dixon et al., 2018, PNAS) | Dixon, M. L.; De La Vega, A.; Mills, C.; et al. (2018). _Heterogeneity within the frontoparietal control network and its relationship to the default and dorsal attention networks_ | PNAS 115(7):E1598–E1607 | [10.1073/pnas.1715766115](https://doi.org/10.1073/pnas.1715766115) | Frontoparietal network internal functional differentiation | Frontoparietal control subnetworks can couple differently with DMN/DAN; does not support a permanently fixed binary competition model. |
| (Noble et al., 2019, NeuroImage) | Noble, S.; Scheinost, D.; Constable, R. T. (2019). _A decade of test-retest reliability of functional connectivity: A systematic review and meta-analysis_ | NeuroImage 203:116157 | [10.1016/j.neuroimage.2019.116157](https://doi.org/10.1016/j.neuroimage.2019.116157) | Functional connectivity test-retest systematic review/meta-analysis | Individual connection stability is not uniformly high; reliable large-scale network topology does not mean reliable single-edge diagnosis. |
| (Seeley, 2019, J Neurosci) | Seeley, W. W. (2019). _The Salience Network: A Neural System for Perceiving and Responding to Homeostatic Demands_ | J Neurosci 39(50):9878–9882 | [10.1523/jneurosci.1138-17.2019](https://doi.org/10.1523/jneurosci.1138-17.2019) | Field review and theoretical exposition | Emphasizes bodily homeostatic demands and a more ventral frontoinsular SN definition; subnetwork naming is disputed across schools. |
| (Uddin et al., 2019, Brain Topogr) | Uddin, L. Q.; Yeo, B. T. T.; Spreng, R. N. (2019). _Towards a Universal Taxonomy of Macro-scale Functional Human Brain Networks_ | Brain Topogr 32(6):926–942 | [10.1007/s10548-019-00744-6](https://doi.org/10.1007/s10548-019-00744-6) | Network terminology and atlas theory review | Proposes more neutral taxonomy such as midcingulo-insular; relationships with SN, ventral attention, and cingulo-opercular networks should not be forced one-to-one. |
| (Marek et al., 2022, Nature) | Marek, S.; Tervo-Clemmens, B.; Calabro, F. J.; et al. (2022). _Reproducible brain-wide association studies require thousands of individuals_ | Nature 603:654–660 | [10.1038/s41586-022-04492-9](https://doi.org/10.1038/s41586-022-04492-9) | Large brain-behavior association retest study | Small-effect brain-behavior associations need adequate samples and independent validation; not an SN-specific disease threshold. |
| (Menon et al., 2023, Nat Commun) | Menon, V.; Cerri, D.; Lee, B.; et al. (2023). _Optogenetic stimulation of anterior insular cortex neurons in male rats reveals causal mechanisms underlying suppression of the default mode network by the salience network_ | Nat Commun 14:866 | [10.1038/s41467-023-36616-8](https://doi.org/10.1038/s41467-023-36616-8) | Male-rat anterior insula optogenetics with fMRI | Enhancing anterior insula activity can suppress some DMN signals and weaken functional connectivity; proves only the effect under that intervention, not a unique universal switch. |
| (Menon, 2023, Neuron) | Menon, V. (2023). _20 years of the default mode network: A review and synthesis_ | Neuron 111(16):2469–2487 | [10.1016/j.neuron.2023.04.023](https://doi.org/10.1016/j.neuron.2023.04.023) | DMN mechanism and cross-network interaction synthesis review | Places salience network involvement in DMN regulation in a broader cognitive framework; a review is not a new causal replication. |
| (Chen et al., 2025, Commun Biol) | Chen, Q.; Kenett, Y. N.; Cui, Z.; et al. (2025). _Dynamic switching between brain networks predicts creative ability_ | Commun Biol 8:54 | [10.1038/s42003-025-07470-9](https://doi.org/10.1038/s42003-025-07470-9) | Resting/dynamic network and creative-performance correlation | Dynamic network switching correlates with creative performance; does not prove raising SN activity necessarily improves creativity. |
| (Jamieson et al., 2025, Nat Ment Health) | Jamieson, A. J.; Steward, T.; Davey, C. G.; et al. (2025). _Altered basal forebrain regulation of intrinsic brain networks in depressive and anxiety disorders_ | Nat Ment Health 3:1202–1213 | [10.1038/s44220-025-00496-2](https://doi.org/10.1038/s44220-025-00496-2) | Clinical transdiagnostic 7T fMRI/spectral DCM | Model connectivity of basal forebrain with SN/DMN differs in patient groups; sample and model do not support individual diagnosis or a proven treatment target. |
| (Kosakowski et al., 2025, J Neurophysiol) | Kosakowski, H. L.; Du, J.; Tripathi, V.; Eldaief, M. C.; Buckner, R. L. (2025). _Ventral striatum is preferentially correlated with the salience network including regions in dorsolateral prefrontal cortex_ | J Neurophysiol 134(1):193–215 | [10.1152/jn.00477.2024](https://doi.org/10.1152/jn.00477.2024) | Individual high-density resting functional connectivity imaging | Ventral striatum correlates with a salience network including part of DLPFC; correlation does not prove cortico-striatal direction or efficacy. |
| (Zhang et al., 2025, Nat Neurosci) | Zhang, J.; Chen, D.; Deming, P.; et al. (2025). _Cortical and subcortical mapping of the human allostatic–interoceptive system using 7 Tesla fMRI_ | Nat Neurosci 28:2380–2391 | [10.1038/s41593-025-02087-x](https://doi.org/10.1038/s41593-025-02087-x) | 7T resting fMRI, cortical/brainstem network localization | Places SN and DMN in a larger interoceptive–predictive-regulation network; human functional coupling is not proof of direct anatomical connections in non-human animals. |
| (Qian et al., 2026, PLoS Biol) | Qian, X.; Yue, W. L.; Ng, K. K.; et al. (2026). _Altered salience network structure–function integration underlies the decline in cognitive flexibility during aging_ | PLoS Biol 24(4):e3003738 | [10.1371/journal.pbio.3003738](https://doi.org/10.1371/journal.pbio.3003738) | Two-dataset longitudinal aging structural/functional imaging | SN-A structure–function coupling changes correlate with declining cognitive flexibility; cannot prove from this that altering SN reverses age effects. |

- **Evidence hierarchy:** explicitly distinguish resting functional connectivity/parcellation, task activation, temporal directional modeling, lesion studies, projection/regional intervention, cross-study meta-analysis, and theoretical reviews. "Causal direction" from neuroimaging models does not automatically equal randomly applied neural intervention or direct anatomical evidence.
- **Bibliographic years:** use the official journal volume/year; e.g., the 2015 Uddin review was first published online in 2014, the 2025 Kosakowski et al. DOI contains `2024`, and Qian et al. 2026 was formally published in 2026. Years in the main text must not be changed based only on digits in a DOI.
- **Search boundary:** this table prioritizes original research and necessary reviews whose titles and DOIs can be confirmed via official journal publication pages, PubMed, or open full text. It is not a systematic review under a preregistered protocol or PRISMA, does not exhaust all SN literature, and has not checked every paper's appendices, data, and subsequent errata page by page.
- **Public-source verification date:** 2026-10-16.
