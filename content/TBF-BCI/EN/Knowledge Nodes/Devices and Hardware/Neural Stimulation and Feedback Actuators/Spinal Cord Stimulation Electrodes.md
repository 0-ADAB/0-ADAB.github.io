---
publish: true
type: hardware
title: "Spinal Cord Stimulation Electrodes"
description: "Implanted electrode contacts, leads, and array structures for spinal cord electrical stimulation, covering epidural coupling, spatial recruitment, electrochemical and mechanical properties, brain–spine interface evidence, and long-term safety limits."
aliases:
- Spinal cord stimulation electrode
- SCS lead
- Epidural spinal stimulation electrode
- 硬膜外脊髓刺激电极
review_status: needs_review
agent: GPT-6.2
---

# Spinal Cord Stimulation Electrodes

> **One-sentence introduction:** A spinal cord stimulation electrode is neural-interface hardware that couples current output from a stimulator to tissue surrounding the spinal cord; common implanted implementations use epidural multi-contact leads or paddle arrays for spinal neuromodulation, pain treatment, and motor-function restoration research (Capogrosso et al., 2013, J. Neurosci.; Rowald et al., 2022, Nat. Med.).

## Quick understanding

A spinal cord stimulation electrode does not necessarily insert into the spinal cord parenchyma. Conventional implanted epidural electrical stimulation (EES) places electrodes in the epidural space, using the electric field formed by current in surrounding tissue to affect excitable neural structures. Multiple contacts can provide different spatial stimulation configurations.

Commercial spinal cord stimulation systems for chronic pain management and research spinal stimulation systems targeting motor-function restoration can differ in target structures, contact layout, temporal control, and clinical evaluation goals. In motor-recovery research, stimulation can influence spinal motor-related circuits by recruiting sensory afferent fibers; a brain–spine interface further links cortical signal decoding results to stimulation output. The electrode itself does not recognize motor intent nor alone restore walking (Capogrosso et al., 2013, J. Neurosci.; Rowald et al., 2022, Nat. Med.; Lorach et al., 2023, Nature).

## Device definition and function

This node focuses on implanted spinal stimulation leads and electrode arrays, especially epidural electrodes. Percutaneous non-implanted stimulation and intraparenchymal spinal stimulation are mentioned only to clarify boundaries and are not treated as unified specifications of the same device class.

| Object | Function and boundary |
| --- | --- |
| Electrode contact | An exposed conductor that forms an electrical interface with tissue fluid or another conductive medium. |
| Stimulation lead | Contains contacts, internal conductors, insulation, and connection structures, and can deliver stimulation through multiple contacts. |
| Percutaneous lead | A slender implanted lead, typically with contacts arranged along its length; "percutaneous" describes the implantation route, not a surface electrode. |
| Paddle lead | Arranges contacts on a wider support structure and may have multi-column geometric layouts. |
| Extension lead and anchoring components | Provide necessary connection and mechanical fixation; have different responsibilities from electrode contacts. |
| Implantable pulse generator (IPG) | Provides stimulation waveforms, power, channel selection, and control. |
| Transcutaneous spinal cord stimulation (tSCS) electrode | Lies on the skin surface; current must propagate through surface tissue, with interfaces and dosing conditions different from implanted leads. |
| Intraspinal microstimulation (ISMS) electrode | Lies within the spinal cord parenchyma, with a degree of tissue invasion and local charge-injection conditions different from epidural electrodes. |

Sources: (Medtronic, accessed 2026, Specify Surgical Lead; Medtronic, accessed 2026, Vectris Percutaneous Lead; Capogrosso et al., 2013, J. Neurosci.; Cogan, 2008, Annu. Rev. Biomed. Eng.). This article does not include all electrodes for dorsal root ganglion stimulation, peripheral nerve stimulation, or epidural recording systems in the same knowledge object.

## Physical structure and working principles

### Structure of implanted electrode leads

| Component | Function and engineering significance |
| --- | --- |
| Exposed conductive contact | Forms the electrode–tissue interface and transfers stimulation charge; shape, material, and area affect interface behavior. |
| Contact support substrate | Maintains contact geometry and mechanical shape; may use suitable materials such as flexible polymers. |
| Internal conductor | Connects contacts to the stimulator or control circuitry within the array. |
| Insulation and encapsulation | Confines conductive regions and isolates other components; long-term integrity must be evaluated. |
| Connector and lead terminal | Establishes electrical and mechanical interfaces with the pulse generator or extension lead. |
| Anchoring and strain-relief structures | Maintain lead position and reduce specific mechanical loads. |
| Active selection electronics (in certain research designs) | Change contact connections via switches or multiplexers within the array, potentially reducing reliance on a long lead for each contact. |

Sources: (Medtronic, accessed 2026, Specify Surgical Lead; Medtronic, accessed 2026, Vectris Percutaneous Lead; Parker et al., 2025, J. Neural Eng.).

Common implanted neural electrode contacts can use materials such as platinum or platinum–iridium, and actual leads may also contain polymers such as silicone rubber as well as other metals and insulating materials. Material selection and connection design must be evaluated together with the biocompatibility, mechanical reliability, and electrochemical conditions of the whole implanted system. The same material name cannot be used to infer that different commercial models have the same allowable stimulation range (Cogan, 2008, Annu. Rev. Biomed. Eng.; Lee et al., 2022, J. Pain Res.).

### Percutaneous leads and paddle arrays

| Structure | Characteristics and evaluation boundary |
| --- | --- |
| Single-column percutaneous lead | Often arranges multiple contacts along the long axis; different current paths can be formed by combining contacts. |
| Multi-lead combination | Relative positions of multiple leads affect the spatial field distribution; position stability of each lead must be considered. |
| Multi-column paddle array | Arranges contacts on a wider support structure, providing lateral and longitudinal spatial configurations. |
| Research array targeting the dorsal roots | Designs geometry according to specific anatomical and motor-related neural structures; not equivalent to general pain-stimulation electrodes. |
| High-density active array | Increases addressable contacts and integrates control electronics within the array, while introducing packaging, power, and fault-management requirements. |

Sources: (Medtronic, accessed 2026, Specify Surgical Lead; Medtronic, accessed 2026, Vectris Percutaneous Lead; Rowald et al., 2022, Nat. Med.; Parker et al., 2025, J. Neural Eng.).

Paddle leads typically require a different surgical implantation route than percutaneous leads. The two differ in tissue-space occupancy, fixation, migration risk, and available contact layouts, but structural category alone cannot determine which device has a lower complication risk in all scenarios. This node does not provide implantation procedures.

### Tissue electric field and spatial coupling

Under the low-frequency quasi-static, linear ohmic conduction approximation, tissue potential and current density can be described by the following relations:

$$
\mathbf E=-\nabla V,\qquad \mathbf J=\boldsymbol{\sigma}\mathbf E
$$

$\mathbf E$ is the electric field (V/m), $V$ is the potential (V), $\mathbf J$ is the current density (A/m²), and $\boldsymbol{\sigma}$ is conductivity (S/m), which can be simplified to a scalar in isotropic tissue. The corresponding conductive region with no internal current source satisfies:

$$
\nabla\cdot\mathbf J=0
$$

These relations describe current distribution under a given tissue model and boundary conditions and do not directly describe neural membrane excitation. Cerebrospinal fluid, dura, fat, and other tissues around epidural electrodes have different electrical properties, and spinal white matter can also be anisotropic. Therefore contact geometry, tissue thickness, relative distances, and return configuration all affect the computed field distribution (Capogrosso et al., 2013, J. Neurosci.).

Model electric fields, fiber activation thresholds, and actual muscle responses are different quantities. The geometric distance between electrode contacts cannot be directly interpreted as stimulation spatial resolution; a single contact can also affect multiple neural structures.

### Contact configuration and neural structure recruitment

A multi-contact stimulation system can change which contacts serve stimulation and return functions and, where the device supports it, change the output allocation of each contact. Different configurations form different spatial current distributions, but the number of independently addressable contacts does not necessarily equal the number of independent current sources or simultaneous stimulation channels.

Capogrosso et al. (2013) combined a finite-element electric-field model with a spinal cord neural model constrained by anatomy and biophysics, with experimental validation. The results support that, under their study conditions, epidural stimulation influences spinal sensorimotor circuits via synaptic actions through recruitment of myelinated sensory afferent fibers. This evidence does not mean all spinal stimulation schemes activate only the same fiber class, nor can lumbosacral motor-related mechanisms be fully generalized to pain modulation.

Rowald et al. (2022) developed specialized electrode arrays and activity-dependent stimulation programs targeting the anatomical distribution of leg- and trunk-related dorsal roots. This study shows that contact design should be considered together with target neural structures and functional tasks, rather than simply increasing contact count to guarantee selectivity.

### Electrode electrochemistry and charge transfer

Charge transfer at a single contact can be expressed as the integral of the actual current:

$$
Q_i=\int_{t_1}^{t_2}I_i(t)\,dt
$$

$Q_i$ is the charge transferred by a specified contact over a specified time interval (C), and $I_i(t)$ is the actual current at that contact (A). If the average charge density is expressed in terms of the geometric exposed area $A_i$ (m²):

$$
\bar q_i=\frac{Q_i}{A_i}
$$

Its unit is C/m². This is an area-averaged quantity and does not represent local current density at edges or current density deep in brain tissue. Geometric area should be distinguished from electrochemically effective area, and charge storage capacity should be distinguished from reversible charge injection capacity under specific stimulation conditions. Charge storage obtained by slow electrochemical measurement cannot be directly taken as allowable charge for pulse stimulation.

Electrode polarization and tissue damage risk are related to material, waveform, local potential, and the actual interface; even a charge-balanced waveform cannot by itself guarantee safety under arbitrary stimulation conditions (Cogan, 2008, Annu. Rev. Biomed. Eng.). This node does not provide human stimulation doses or implanted electrode configuration plans.

### Array density and active multiplexing

Traditional passive leads generally require conductors to connect the corresponding contacts to the stimulator. Increasing the number of contacts increases the burden of connections, leads, and packaging. The HD64 research array of Parker et al. (2025) integrated active multiplexing electronics into the paddle electrode body to reduce the number of long-lead connections and support flexible contact selection.

Active multiplexing adds evaluation items such as circuit connection states, packaging hermeticity, and long-term electronic reliability. Total contact count, programmable contact count, number of connecting conductors, and simultaneous independent output capability must still be recorded separately; the HD64 name cannot be used to infer 64 independent stimulation channels (Parker et al., 2025, J. Neural Eng.).

## Key technical specifications and performance

### Metric system

| Parameter or metric | Unit/expression | Verification conditions and significance |
| --- | --- | --- |
| Contact count and array layout | count, rows/columns, geometry diagram | Distinguish physical contacts, selectable contacts, and independent output channels. |
| Contact material and exposed area | material, mm² | Model data required; do not infer contact area from housing width. |
| Contact length, spacing, and coverage length | mm | Distinguish edge-to-edge spacing from center-to-center distance and state the manufacturer's definition. |
| Paddle width and thickness | mm | Affects mechanical space occupancy and layout; not equal to stimulation coverage. |
| Lead length and connection specifications | cm, interface model | Verify IPG, extension lead, and system compatibility. |
| Electrode impedance and its variation | Ω | Measurement frequency, reference configuration, load, and implanted state must be stated. |
| Electrode polarization and charge injection | V, C/cm² | Material, waveform, reference electrode, and test conditions must be specified. |
| Insulation integrity | insulation resistance, leakage, etc. | Wet-state, aging, and fault-test conditions must be specified. |
| Bending, stretching, and fatigue performance | force, displacement, cycle count, etc. | Evaluate according to specific mechanical structure and test protocol. |
| Position stability | mm, migration incidence | Distinguish radiographic migration from migration with symptoms or loss of efficacy. |
| Spatial selectivity | physiological response, model metrics, etc. | Varies with neural structures, stimulation configuration, and individual anatomy. |
| MRI applicability | safety labels and conditions | Belongs to the whole implanted combination and scanning conditions, not a single-contact performance. |

Sources: (Capogrosso et al., 2013, J. Neurosci.; Cogan, 2008, Annu. Rev. Biomed. Eng.; Parker et al., 2025, J. Neural Eng.; West et al., 2023, Neuromodulation; Medtronic, accessed 2026, Specify Surgical Lead).

### Commercial example 1: Medtronic Vectris SureScan percutaneous lead

The following table records only two different permanent implant lead kits listed on the official U.S. page. The manufacturer webpage version identifier is UC202410230EN-NEW053511: 2024-06; actual indications and connection conditions should be checked against the corresponding device's official manual.

| Parameter or metric | Value/range and unit | Model and test conditions | Nature of value | Source |
| --- | --- | --- | --- | --- |
| Contact count | 8 | 977A160, 1 × 8 subcompact | Manufacturer specification | (Medtronic, accessed 2026, Vectris Percutaneous Lead) |
| Contact length | 3.0 mm | 977A160 | Manufacturer specification | Ibid. |
| Contact spacing | 1.5 mm | 977A160, official table calls it spacing | Manufacturer specification | Ibid. |
| Lead length | 60 cm | 977A160 | Manufacturer specification | Ibid. |
| Contact count | 8 | 977A260, 1 × 8 compact | Manufacturer specification | Ibid. |
| Contact length | 3.0 mm | 977A260 | Manufacturer specification | Ibid. |
| Contact spacing | 4.0 mm | 977A260, official table calls it spacing | Manufacturer specification | Ibid. |
| Lead length | 60 cm | 977A260 | Manufacturer specification | Ibid. |

The page does not further define in the table what geometrical measurement "spacing" refers to, so the manufacturer's original term is retained and center-to-center distance or total array coverage is not calculated here. The above parameters belong to two independent models and do not constitute a freely adjustable contact-spacing specification.

### Commercial example 2: Medtronic Specify SureScan paddle lead

The following table comes from the official U.S. page UC202410229EN-NEW053517: 2024-06. Both types have 16 contacts but different geometric layouts.

| Parameter or metric | Value/range and unit | Model and test conditions | Nature of value | Source |
| --- | --- | --- | --- | --- |
| Contact layout | 2 × 8, 16 contacts total | 977C265, Specify 2 × 8 | Manufacturer specification | (Medtronic, accessed 2026, Specify Surgical Lead) |
| Paddle structure width | 7.6 mm | 977C265 | Manufacturer specification | Ibid. |
| Paddle structure thickness | 1.9 mm | 977C265 | Manufacturer specification | Ibid. |
| Lead length | 65 cm | 977C265 | Manufacturer specification | Ibid. |
| Contact layout | 5-6-5, 16 contacts total | 977C165, Specify 5-6-5 | Manufacturer specification | Ibid. |
| Paddle structure width | 10.0 mm | 977C165 | Manufacturer specification | Ibid. |
| Paddle structure thickness | 2.0 mm | 977C165 | Manufacturer specification | Ibid. |
| Lead length | 65 cm | 977C165 | Manufacturer specification | Ibid. |

The official page describes the product as a lead used with a neurostimulator to manage chronic pain. What is verified here is the commercial structure and manufacturer description, not its regulatory approval for motor restoration, nor can the Specify 5-6-5 product-family name reported only in the Lorach et al. (2023) study be directly identified as order number 977C165 in this table.

These two official pages do not fully report contact material, exposed area, pulse charge-injection range, fatigue life, or electrode impedance testing for each model. Therefore this node does not supply these unverified quantitative data.

### Research example: high-density active paddle array HD64

| Parameter or metric | Value/range and unit | Model and test conditions | Nature of value | Source |
| --- | --- | --- | --- | --- |
| Programmable electrode array | 60 electrodes | HD64 research prototype, as described in the abstract | Research configuration | (Parker et al., 2025, J. Neural Eng.) |
| Multiplexing structure | Active electronics integrated into paddle electrode | Same research prototype | Research structure | Ibid. |
| Array substrate structure | Three silicone-rubber layers, two metal layers | Paper full-text search snippet | Research structure | Ibid. |
| Total substrate thickness | 400 µm | Refers to the stacked substrate above, not the whole electrode thickness including electronic packaging | Paper-reported specification | Ibid. |
| Chronic animal evaluation duration | 15 months | Sheep lumbosacral spinal cord epidural recording and stimulation evaluation | Research condition | Ibid. |
| Device failure observation | Original study reported no device-related failures during the observation period | Under that animal study condition | Research observation | Ibid. |

The abstract reports 60 programmable electrodes; the prototype name HD64 cannot be used to infer 64 independent stimulation electrodes or channels. A long-term animal study is not equivalent to approval for long-term human use; this node has not verified all animal samples, bench-test values, or complete biocompatibility test reports, and does not provide unreported lifetime probabilities or certification conclusions.

## Interfaces and conditions of use

- **Anatomical and tissue interface:** The relative anatomical position of epidural electrodes, tissue spacing, and nerve-root distribution affect current coupling. Vertebral level, spinal cord segment, and target nerve root are not location descriptions that can be interchanged without conditions (Capogrosso et al., 2013, J. Neurosci.; Rowald et al., 2022, Nat. Med.).
- **Electrical interface:** Verify contact mapping, lead connectors, IPG output mode, and device-specified compatible combinations; identical contact counts alone do not establish connectability.
- **Mechanical interface:** The lead and its fixation structure must meet the corresponding implant space and long-term mechanical load conditions. Migration, fracture, and other structural states must be evaluated independently of stimulation-output software (West et al., 2023, Neuromodulation).
- **Electrochemical interface:** Evaluate together with specific contact material, electrode potential, and pulse conditions; normal static impedance does not exclude all electrode damage or local tissue risk (Cogan, 2008, Annu. Rev. Biomed. Eng.).
- **Digital control interface:** A brain–spine interface must specify the relationship between external control and implanted stimulation programs and consider communication failure, abnormal output, and actual stimulation timing; not all chronic pain stimulators have the open-control capability required for research (Lorach et al., 2023, Nature).
- **Joint-recording interface:** Simultaneous neural recording, electromyography, or evoked-potential studies need to consider stimulation artifacts, time alignment, and recording recovery.
- **Medical use and follow-up:** Implantation and stimulation settings must be determined by the appropriate professional team based on the actual device, current regulatory labels, imaging, and individual assessment. Maintenance and follow-up need to consider electrode position, system status, and actual therapeutic response.
- **MRI and other medical devices:** All components, combinations, and scanning conditions of the actual implanted system must be verified; "MRI" or "SureScan" in a product name does not mean MRI is possible under any condition (Medtronic, accessed 2026, Specify Surgical Lead; Medtronic, accessed 2026, Vectris Percutaneous Lead).

## Relation to brain–computer interfaces

### The output end of a brain–spine interface

A brain–spine interface (BSI) links cortical neural recordings to spinal stimulation control so that the user's motor intent participates in modulating spinal stimulation. The spinal cord stimulation electrode is the neural actuation end, responsible for coupling pulse-generator output to spinal-related structures. Unlike robot joint actuators that generate external mechanical force, it participates in movement production through the body's residual sensorimotor pathways (Lorach et al., 2023, Nature).

Lorach et al. (2023) established a brain–spine interface in one participant with spinal cord injury, mapping cortical signals to analog modulation of an epidural stimulation program. The study used a 16-contact Specify 5-6-5 paddle electrode to deliver current to target dorsal root entry zones. This study supports the concept of functional motor control combining brain recording, decoding, and spinal stimulation, not that the commercial electrode alone produces brain-controlled function.

### Distinction between motor assistance and neural recovery

Gaining motor ability during stimulation-on and closed-loop control is evidence of functional assistance while the system is running. Motor improvement with stimulation off after training is a neural-function outcome requiring independent measurement. These two types of results cannot substitute for one another, nor can either be interpreted as proof that spinal cord tissue damage has been cured.

The activity-dependent stimulation in Rowald et al. (2022) does not necessarily use brain-signal decoding as control input. Ordinary epidural stimulation, spinal stimulation controlled by motion sensors, and direct brain–spine interfaces should be defined separately. Identical or similar epidural electrodes do not mean the complete system is the same kind of BCI.

## Performance validation and research evidence

### Neural recruitment mechanism: computational models and experiments

Capogrosso et al. (2013) combined a three-dimensional finite-element model, a biophysical model of spinal sensorimotor circuits, and experiments to study the neural recruitment mechanism of epidural stimulation. The study supports that, under their lumbosacral study conditions, stimulation first recruits myelinated sensory afferent fibers and influences motor-related circuits via synaptic actions.

This evidence provides a mechanistic basis for the relation between electrode spatial layout and neural activation, rather than a quantitative prediction for all human electrode positions or output configurations. Model parameters and animal experiments in the original study cannot be directly applied to individual humans. This node verified the abstract and open full-text search snippets and did not check all model parameters and experimental curves one by one.

### Novel arrays targeting motor-related dorsal roots

Rowald et al. (2022) used a computational framework to guide new paddle-electrode contact layouts and corresponding implantation positioning and developed activity-dependent stimulation programs. The study included three individuals with complete sensorimotor paralysis and was an ongoing clinical study (NCT02936453). The abstract reports that, with the study system and activity-specific programs, the three participants could perform activities such as standing, walking, cycling, swimming, and trunk control within one day; subsequent neurorehabilitation training promoted realization of these abilities in community settings.

The above results involve the entire stimulation and rehabilitation regimen, not a standalone randomized controlled result for electrode geometry. Small sample size, specific functional tasks, assistance conditions, and the research setting limit extrapolation; it cannot be interpreted that all patients can walk independently or recover normal function. This article verified the PubMed abstract and journal search snippets and did not fully obtain all individual results, assistance conditions, contact dimensions, and long-term safety data.

### Brain–spine interface human study

| Metric | Study conditions and results | Source |
| --- | --- | --- |
| Participant | 1 participant paralyzed after spinal cord injury | (Lorach et al., 2023, Nature) |
| Spinal stimulation electrode | Specify 5-6-5, 16-contact paddle array | Ibid., system-structure full-text snippet |
| Control method | Direct link established between cortical signal decoding and epidural stimulation program modulation | Ibid. |
| Functional tasks | Standing, walking, stair ascent/descent, and complex-terrain-related movement | Ibid., abstract |
| Stability observation | System reliability maintained for about one year, including an at-home independent-use phase | Ibid., abstract |

The study reports training-related neural-function improvement, but this node has not verified all functional measurement values under no-stimulation conditions and therefore does not supply them. The one-year stability here is a case observation of the complete brain–spine interface, not a general rated lifetime, complication rate, or independent clinical efficacy proof for this spinal electrode.

### Chronic animal study of a high-density array

Parker et al. (2025) integrated contact-selection electronics and hermetic packaging into the HD64 active array and conducted biocompatibility and packaging-related reliability tests. The paper reports that during about 15 months of chronic implantation evaluation in the sheep lumbosacral region, the array maintained expected operation and no device-related failures were observed. The original study also recorded stimulation-related lower-limb muscle responses and local field potentials.

This work supports the engineering feasibility of integrating relatively high-density contacts and active electronics into an implanted spinal interface. Long-term animal observation is not equivalent to long-term human reliability, nor can it prove that similar arrays all achieve the same performance. This article verified the bibliography, abstract, and related full-text search snippets of the formally published version; complete raw test data were not obtained.

### Systematic review and meta-analysis of electrode migration

West et al. (2023) aggregated prospective studies and randomized clinical trials on lead migration after spinal cord stimulator implantation.

| Metric | Value/range and conditions | Source |
| --- | --- | --- |
| Number of included studies | 53 | (West et al., 2023, Neuromodulation) |
| Total implanted patients | 2,932 | Ibid. |
| Pooled estimate of overall migration incidence | 9.97%, 95% CI 7.62%–12.59% | Ibid., random-effects proportion meta-analysis |
| Studies reporting clinical significance of migration | 24; the migrations reported in these studies were all clinically significant | Ibid. |
| Proportion of migrations requiring revision or removal | 96%; limited to migration events reported in the above 24 studies | Ibid. |

Included studies did not clearly report the incidence of asymptomatic migration, and not all performed routine follow-up imaging, so the pooled estimate is closer to migrations that could be clinically detected. The denominator of 96% is the migration events reported in the specific studies, not all implanted patients. These data mainly serve to understand lead reliability risk after existing clinical SCS implantation and cannot be directly regarded as the migration incidence of motor-recovery-specific arrays or brain–spine interfaces.

## Safety, reliability, and applicability limitations

| Risk or limitation | Mechanism and evidence boundary |
| --- | --- |
| Lead migration | Can change the spatial relation between electrode and target neural structures and alter stimulation effect; meta-analysis evidence supports its clinical importance. |
| Lead fracture, connection, or insulation failure | Can affect circuit continuity and actual stimulation output; check by system model. |
| Infection and implantation-site problems | Are implant-device-related risks and may require medical treatment. |
| Hematoma, dura-related injury, and neural injury | Can involve serious surgical complications; require evaluation by a professional team. |
| Unintended stimulation | Electrode position, tissue state, or output abnormality can cause undesired sensory and motor responses. |
| Electrochemical and chronic tissue-interface changes | Electrode polarization, material, and tissue reaction can affect long-term stability; cannot be judged by initial impedance. |
| Packaging and active-electronics failure | Especially important for arrays with integrated electronics; zero failures in animal observation cannot prove unlimited life. |
| MRI and electromagnetic environments | Implanted leads can generate induced voltage and heating; verify the complete device combination and applicable scanning conditions. |
| Individual anatomy and functional status | Spinal cord injury level, preserved neural pathways, and other diseases affect motor-recovery research outcomes. |

Sources: (Medtronic, accessed 2026, Specify Surgical Lead; Medtronic, accessed 2026, Vectris Percutaneous Lead; West et al., 2023, Neuromodulation; Lee et al., 2022, J. Pain Res.; Cogan, 2008, Annu. Rev. Biomed. Eng.; Parker et al., 2025, J. Neural Eng.).

### Implant-system standards and scope of application

ISO 14708-3:2017 applies to active implantable medical devices within its defined scope used for electrical stimulation of the central or peripheral nervous system. The official page notes that this version was confirmed on review in 2026; the described tests are type tests used to evaluate device behavior and are not equivalent to routine piece-by-piece inspection of manufactured products (ISO, 2017, ISO 14708-3).

A spinal cord stimulation electrode, stimulator, extension lead, packaging, and other implanted components form a complete system. A standalone lead specification, a public standard abstract, or a single animal test cannot by itself determine that the complete combination meets all safety and performance requirements. This node has not obtained the full standard text or complete qualification test reports for the specific models above, so it does not provide general stimulation current, local charge density, mechanical safety limits, or MRI scanning settings.

Public descriptions of commercial pain-treatment products should be clearly distinguished from the intended use in motor-function restoration research. Regulatory status for specific regions, indications, and versions on sale still requires verification of the corresponding formal regulatory records; this node does not infer from research papers or manufacturer product pages that motor-restoration indications have been approved.

## References

| In-text citation | Author/organization, year, and title | Journal/release information | DOI/stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Capogrosso et al., 2013, J. Neurosci.) | Marco Capogrosso et al. A Computational Model for Epidural Electrical Stimulation of Spinal [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Brain Regions and Functional Organization/Sensorimotor Circuits\|Sensorimotor Circuits]] | Journal of Neuroscience 33(49), 19326–19340 | [DOI](https://doi.org/10.1523/JNEUROSCI.1688-13.2013) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC6618777/) | Original modeling and experimental study; abstract and full-text search snippets verified | Epidural current distribution, sensory afferent recruitment; not individualized human dosing evidence. |
| (Cogan, 2008, Annu. Rev. Biomed. Eng.) | Stuart F. Cogan. Neural stimulation and recording electrodes | Annual Review of Biomedical Engineering 10, 275–309 | [PubMed](https://pubmed.ncbi.nlm.nih.gov/18429704/) | Professional review; public abstract search snippet verified | Electrode materials, electrochemical potentials, and reversible charge injection; full text not obtained. |
| (Rowald et al., 2022, Nat. Med.) | Andreas Rowald, Salif Komi, Robin Demesmaeker et al. Activity-dependent spinal cord neuromodulation rapidly restores trunk and leg motor functions after complete paralysis | Nature Medicine 28, 260–271 | [DOI](https://doi.org/10.1038/s41591-021-01663-5) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/35132264/) | Original clinical study; abstract and publisher search snippets verified | Novel dorsal-root-targeting array, three-person functional study; complete individual parameters not obtained. |
| (Lorach et al., 2023, Nature) | Henri Lorach, Andrea Galvez, Valeria Spagnolo et al. Walking naturally after spinal cord injury using a brain–spine interface | Nature 618, 126–133 | [DOI](https://doi.org/10.1038/s41586-023-06094-5) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/37225984/) | Original human BSI study; abstract search content and system-structure full-text snippets verified | 16-contact Specify 5-6-5, brain-controlled stimulation, and one-year observation; single-case evidence. |
| (Medtronic, accessed 2026, Vectris Percutaneous Lead) | Medtronic. Vectris SureScan percutaneous lead | Official U.S. technical webpage, page version UC202410230EN-NEW053511: 2024-06; accessed 2026-12-08 | [Official specs](https://www.medtronic.com/en-us/healthcare-professionals/products/neurological/spinal-cord-stimulation/mri-leads/vectris-surescan-surgical-lead.html) | Official manufacturer material; ordering information and safety instructions verified | 977A160 and 977A260 model specifications; not independent testing or motor-restoration approval. |
| (Medtronic, accessed 2026, Specify Surgical Lead) | Medtronic. Specify SureScan surgical lead | Official U.S. technical webpage, page version UC202410229EN-NEW053517: 2024-06; accessed 2026-12-08 | [Official specs](https://www.medtronic.com/en-us/healthcare-professionals/products/neurological/spinal-cord-stimulation/mri-leads/specify-surescan-surgical-lead.html) | Official manufacturer material; ordering information and safety instructions verified | 977C265 and 977C165 structures; not independent validation or BSI-specific indication proof. |
| (Parker et al., 2025, J. Neural Eng.) | Samuel R. Parker et al. An active electronic, high-density epidural paddle array for chronic spinal cord neuromodulation | Journal of Neural Engineering 22(2), 026023 | [DOI](https://doi.org/10.1088/1741-2552/adba8b) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC11920892/) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/40104941/) | Original engineering and animal study; abstract, bibliography, and full-text search snippets verified | HD64 active array, programmable contacts, and 15-month animal observation; not long-term human safety validation. |
| (West et al., 2023, Neuromodulation) | Tyler West et al. Incidence of Lead Migration With Loss of Efficacy or Paresthesia Coverage After Spinal Cord Stimulator Implantation: [[TBF-BS/EN/04_Evidence and Reasoning/Research Design/Systematic Review\|Systematic Review]] and Proportional [[TBF-BS/EN/04_Evidence and Reasoning/Research Design/Meta-Analysis\|Meta-Analysis]] of Prospective Studies and Randomized Clinical Trials | Neuromodulation 26(5), 917–927 | [PubMed](https://pubmed.ncbi.nlm.nih.gov/37204361/) | Systematic review and meta-analysis; complete abstract verified | 53 studies, 2,932 patients, and migration incidence; asymptomatic migration cannot be estimated. |
| (Lee et al., 2022, J. Pain Res.) | Jennifer M. Lee et al. [[TBF-BS/EN/05_Applications and Translation/Treatment and Neuromodulation/Spinal Cord Stimulation\|Spinal Cord Stimulation]] in Special Populations: Best Practices from the American Society of Pain and Neuroscience to Improve Safety and Efficacy | Journal of Pain Research 15, 3263–3273 | [DOI](https://doi.org/10.2147/JPR.S372921) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/36304486/) | Professional review and practice recommendations; bibliography and full-text search snippets verified | Special populations, material reactions, infection, and related risks; not an individual use guide. |
| (ISO, 2017, ISO 14708-3) | International Organization for Standardization. Implants for surgery — Active implantable medical devices — Part 3: Implantable neurostimulators | ISO 14708-3:2017, 2nd edition; official page notes 2026 review confirmation | [Official scope](https://www.iso.org/standard/60539.html) | Formal standard; public scope and version status verified | Active implantable neurostimulators and type-test scope; full text not obtained. |
