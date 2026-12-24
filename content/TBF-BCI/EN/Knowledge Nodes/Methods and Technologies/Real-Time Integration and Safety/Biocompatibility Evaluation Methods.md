---
publish: true
type: method
title: Biocompatibility Evaluation Methods
description: Based on the intended use of a medical device, human exposure, and lifecycle risks, this method integrates material and chemical characterization, toxicological risk, and evidence from in vitro and local implantation responses to evaluate the biological safety of neural interface devices and its relationship to long-term function.
aliases:
- Biocompatibility evaluation
- Biological evaluation of medical devices
- Biological safety assessment
- ISO 10993
- Biological evaluation of neural interfaces
review_status: needs_review
agent: GPT-6.2
---

# Biocompatibility Evaluation Methods

> **In a sentence:** [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Measurement Physics and Materials/Biocompatibility|Biocompatibility]] evaluation is a method used within risk management to select and integrate appropriate evidence on biological safety according to the final medical device composition, mode and duration of contact, chemical exposure, and tissue–device interactions, rather than a set of fixed tests that can establish safety for all conditions of use (ISO, 10993-1:2025; FDA, 2023, ISO 10993-1 Guidance).

## Quick Understanding

[[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Measurement Physics and Materials/Biocompatibility|Biocompatibility]] is not an absolute property of a material apart from its use. When the same material is made into a scalp electrode, an endovascular electrode, a cortical surface array, or a chronically implanted intracortical microelectrode, the contacted tissue, duration of exposure, actual surface, chemical release, mechanical effects, and tissue responses may all differ.

The focus of biological evaluation is to identify potential biological hazards from the intended use and device lifecycle, integrate material, chemical, toxicological, in vitro, nonclinical, and clinical evidence, and determine whether unresolved biological risks remain. It is not equivalent to merely performing the three tests for cytotoxicity, sensitization, and irritation, nor does it mean that every device must complete every test in the ISO 10993 series.

Neural interfaces particularly require distinguishing among:

- **Material and chemical safety:** Material composition, impurities, processing residues, extractables, leachables, and degradation products.
- **Local tissue safety:** Implantation trauma, inflammation, glial responses, fibrous encapsulation, and changes in tissue structure.
- **Electrophysiology and function:** Recording stability, neural function, stimulation responses, and actual BCI performance.
- **Clinical safety:** Adverse events experienced by participants, long-term exposure, and individual functional consequences.

These four categories of evidence complement one another, but a passing result in one cannot substitute for the others. The absence of marked cytotoxicity in a material does not guarantee that chronic neural tissue will be uninjured; the ability to record signals still does not guarantee that the surrounding tissue is healthy.

## Method Objectives and Applicability

This method applies to neural recording and stimulation devices that directly or indirectly contact the human body, including scalp electrodes and contact accessories, ECoG surface arrays, SEEG depth contacts, intracortical microelectrodes, endovascular interfaces, implantable housings, and associated leads. Non-contact electronic components also require appropriate risk evaluation if their internal constituents could contact the human body under reasonably foreseeable conditions.

| Neural interface type | Contact and exposure considerations | Examples of biological risks |
| --- | --- | --- |
| Intact-skin EEG | Materials actually contacting the skin, conductive media, repeated application | Irritation, sensitization, materials and residues |
| Cortical surface array | Meninges or brain surface, device pressure, and implantation duration | Local tissue response, material release, mechanical effects |
| SEEG / intracortical electrodes | Brain parenchyma and tissues contacted along the insertion path | Insertion injury, chronic inflammation, neuronal and vascular changes |
| Endovascular interface | Blood and vessel-associated tissues | Coagulation, thrombosis, blood cell and vascular responses |
| Active implant housing and leads | Tissues actually contacted, encapsulation integrity, and long-term changes | Leaching, degradation, particles, fibrous encapsulation |
| Electrical stimulation devices | The material and tissue contacts described above, plus actual stimulation exposure | Electrochemical, thermal, and neural stimulation risks beyond material risks |

This table provides examples of risk identification in BCI scenarios; it is not a statutory classification of contact categories or a mandatory testing matrix. Contact category, duration, and endpoints to be evaluated must be determined on the basis of the formally applicable standards and the device's intended use. The scope of ISO 10993-1:2025 includes direct and indirect contact, lifecycle changes, and tissue–device interactions; infectious agent risk is not the entirety of the biological evaluation specified in that document, and sterilization, infection, and endotoxins must be managed separately under applicable specialized requirements (ISO, 10993-1:2025).

This article does not provide protocols for human implantation, animal surgery, tissue harvesting, reagent dosing, or clinical stimulation. Research in animals, humans, and laboratories requires the relevant approvals and a capable professional team. This article is a framework for reviewing knowledge and evidence, not a biological safety evaluation report or a device registration determination.

## Basic Principles

### 1. Risk-Driven Biological Evaluation

Following the device lifecycle as the main thread, biological risks can be organized as:

**Device composition and state → human exposure and contact → biological hazards and interactions → possible biological effects → risk evaluation and control → residual risk and updating.**

The sixth edition of ISO 10993-1:2025 places biological safety evaluation within the ISO 14971 risk management process and covers device constituents and tissue–device interactions (including physical effects). Its official scope also addresses device changes from design and development through first use and retirement/cessation of use. An updated standard does not amount to a mandatory requirement to repeat all tests for every existing device (ISO, 10993-1:2025; FDA, Recognition 2-313).

A distinction must be made among a hazard (potential source of harm), exposure, and actual risk. The presence of a hazard from a constituent does not mean that any trace exposure will necessarily cause clinical harm; nor does the absence of observed adverse effects in a device test mean that there is no risk under every mode of contact. Risk conclusions depend on composition, actual exposure, time, local tissue sensitivity, differences among users, and uncertainty.

### 2. Final Device, Manufacturing Process, and Equivalence

A material's trade name or a manufacturer's data sheet can only serve as a starting point. The final device may contain alloys, coatings, adhesives, insulation layers, polymers, welding or encapsulation residues, conductive media, and manufacturing aids. Surface cleaning, processing, sterilization, storage, and actual use can alter composition and release behavior.

An evaluation must specify whether the test article is:

- An intact device in its final sterilized and appropriately conditioned state.
- An equivalent sample with clear representativeness and scientific justification.
- A separate material coupon used to answer a specific material question.
- A device after actual use or aging, used to answer questions about risks that change over time.

When relying on evidence from an existing material or similar device, similarity must be justified with respect to contact site and duration, formulation, supplier and lot, manufacturing and sterilization, surface properties, actual release, and intended use. "Medical grade," "previously used for implantation," or having the same chemical name are not reliable by themselves as sufficient evidence of equivalence.

### 3. Chemical Characterization and Exposure

ISO 10993-18:2020 and its 2022 amendment provide a framework for chemical characterization of medical device materials; ISO 10993-12:2021 and its 2025 amendment address sample preparation and reference materials (ISO, 10993-18:2020+A1:2022; ISO, 10993-12:2021+A1:2025).

The following must be distinguished:

| Term | Meaning |
| --- | --- |
| Constituents | Device materials and their components, possibly including impurities, additives, or processing residues |
| Extractables | Chemical substances that may enter a medium from a device under specified extraction conditions |
| Leachables | Substances that may be released under actual or representative conditions of use |
| Degradation products | New substances or structural changes produced in a device through chemical, mechanical, electrochemical, or other processes |
| Particles | Particles generated by shedding, wear, etc.; size and morphology may also need evaluation in addition to mass |

Extraction conditions, analytical methods, and detection capability determine the chemical evidence that can be obtained. Extraction results cannot be treated, without qualification, as the actual daily in vivo release; exaggerated extraction can help reveal potential constituents but may alter the material or produce products that do not represent normal use. Conversely, mild extraction may fail to capture certain delayed releases. The suitability of the method must be justified according to the analytical purpose.

Typical analytical techniques include GC-MS (for volatile or semivolatile organic compounds, etc.), LC-MS (for suitable nonvolatile or polar organic compounds, etc.), ICP-MS (for elemental analysis), and appropriate spectroscopy and material characterization. No single analytical instrument should be assumed capable of identifying all organic compounds, inorganic substances, or particles. Blank results, limits of detection, limits of quantification, recovery, calibration, identification confidence, unknowns, and analytical coverage must be documented.

### 4. Exposure and Toxicological Risk

ISO 10993-17:2023 and its 2025 amendment address toxicological risk assessment of medical device constituents and rely on appropriate chemical characterization and exposure information (ISO, 10993-17:2023+A1:2025). Chemical analytical thresholds, toxicological risk thresholds, and actual clinical safety conclusions are distinct concepts.

Suppose a substance has an actual released mass $m_i$ over a specified time interval and an independently confirmed fraction of systemic exposure $F_i$, with body weight $M$ and averaging time $\Delta t$. Then, for teaching purposes, the systemically averaged dose is expressed as

$$
E_i=\frac{F_i m_i}{M\Delta t}.
$$

If $m_i$ is in μg, $M$ in kg, and $\Delta t$ in day, the unit is μg/(kg·day). This is only an example of normalization by mass and time; an actual toxicological evaluation must consider route of exposure, release profile, local tissue concentration, accumulation, absorption and pharmacokinetics, multiple chemicals, sensitive populations, and so on. For intracerebral devices, high local exposure may not be adequately represented by a systemically averaged dose; this formula must not be used to calculate a permitted exposure for a human implant on one's own.

When a reliable toxicological reference value $T_i$ is available for the same chemical, route of exposure, duration, and population, a certain type of risk evaluation may use the dimensionless ratio $T_i/E_i$ to represent the relative magnitude of the reference value and the estimated exposure. Its applicability, derivation of the reference value, uncertainties, and decision rules must follow formal methods and expert evaluation. A ratio greater than 1 cannot be taken as a uniform safety criterion for all substances, all endpoints, and all implantation risks.

The analytical evaluation threshold (AET) is used in the relevant chemical analysis framework to determine the level of analytical signal that must be further reported or identified, and it involves exposure assumptions, sample preparation, detection, and uncertainty. The AET is not a risk-free threshold for all biological effects of a device, nor does it imply that every mixture below the threshold is nontoxic. The 2022 amendment to ISO 10993-18 explicitly addresses the determination of uncertainty factors. The full text of the standard was not obtained for this review, so its calculation details and default values are not transcribed here.

### 5. In Vitro Cytotoxicity

In vitro cytotoxicity tests examine cell viability, morphology, or other injury-related effects induced by a device or relevant prepared sample in a specified cell system (ISO, 10993-5:2009). Different tests may use direct contact, extracts, or other suitable approaches, and their exposure implications must not be conflated. Experiments should include appropriate controls, replicates, test validity criteria, and evaluation of sample interference.

For an absorbance or other indicator related to cell metabolism or viability, under conditions of measurement linearity, background correction, and valid controls, relative viability can be illustrated as:

$$
V_{\rm rel}=100\frac{A_{\rm sample}-A_{\rm blank}}
{A_{\rm control}-A_{\rm blank}}\%.
$$

$A$ is the reading for that measurement method; if different samples have their own color, fluorescence, or chemical interference, appropriate background handling and independent validation should be used. This equation is a common normalization approach and does not imply that all ISO 10993-5 methods use the same reading or decision rules. Because the full official test standard was not obtained, this article does not transcribe uniform cytotoxicity thresholds, extraction conditions, or operational parameters.

Measurements of cell viability cannot directly evaluate chronic inflammation, sensitization, thrombosis, local neuronal loss, or long-term clinical function. The absence of marked cytotoxicity in a short-term in vitro test supports conclusions only for that test system and exposure condition.

### 6. Irritation, Sensitization, and Other Biological Endpoints

Material irritation refers to local tissue irritation-related responses under specified conditions and is not the same as electrical stimulation. Skin sensitization is associated with the immune system's development of a specific response and is also distinct from general tissue irritation. ISO 10993-10:2021 addresses skin sensitization, and ISO 10993-23:2021 and its 2025 amendment address irritation testing (ISO, 10993-10:2021; ISO, 10993-23:2021+A1:2025).

Other endpoints, such as systemic toxicity, hemocompatibility, genotoxicity, carcinogenicity, and reproductive and developmental toxicity, should be selected according to actual risk, exposure, and chemical evaluation. Evidence for different endpoints may come from existing data, chemical and toxicological assessments, and necessary tests; one cannot assume that every medical device requires all animal tests, nor can passing a cytotoxicity test be used as grounds to waive all other endpoints.

### 7. Neural Tissue–Device Interactions

After intracortical microelectrode implantation, there may be initial tissue and vascular injury, a local immune response, glial cell responses, changes in the extracellular environment, and long-term mechanical effects. Relative motion between the implant and brain tissue, the method of fixation, geometry, and material stiffness can influence local responses. In a study of silicon microelectrodes in the rat cortex, Biran et al. found a persistent ED1 immune response around chronically implanted devices, accompanied by a decrease in nearby nerve fibers and neuronal cell bodies; later work comparing skull-fixed and untethered arrays suggested that mechanical connection conditions can alter local responses (Biran et al., 2005, Exp Neurol; Biran et al., 2007, J Biomed Mater Res A).

Glial responses cannot be understood merely as a passive insulating layer. Salatino et al. discussed the role of glial cells in structural and functional changes in neural networks, emphasizing the complexity of the tissue response to neural interfaces (Salatino et al., 2017, Nat Biomed Eng). Tissue responses and recording performance may be related, but a single staining intensity or impedance change is insufficient to establish a specific causal mechanism.

| Research observation | Possible interpretation | Caveats |
| --- | --- | --- |
| GFAP-related signal | Associated with astrocytic responses | Not a direct measure of all inflammation or total glial cell number |
| ED1/CD68 and related signals | Associated with activated phagocytes, myeloid cell states, etc. | A single marker cannot distinguish all cellular origins and states |
| Neuronal markers such as NeuN | Reflect the corresponding neuronal marker and its distribution | Interpretation is affected by expression changes, tissue injury, and counting methods |
| Vascular or barrier-related markers | Vascular changes, barrier status, etc. | Require suitable markers, independent controls, and observation time |
| Fibrosis or encapsulation | Responses at a specific tissue interface | Different brain, nerve, and peripheral tissue structures are not interchangeable |
| Changes in electrode material and structure | Corrosion, delamination, cracking, wear, etc. | Material degradation does not equate to the degree of actual tissue toxicity |

The formal method for local implantation testing is ISO 10993-6:2026. Its official abstract states that the standard is intended for evaluating local effects after implantation in nonclinical studies, not for directly determining mechanical loading or functional performance (ISO, 10993-6:2026). Histological evaluation and actual BCI functional validation therefore need to be designed separately.

### 8. Spatial Quantification, Controls, and Longitudinal Evaluation

Tissue responses often exhibit spatial gradients. Regions can be defined by their distance from the implantation track or interface, and corresponding marker signals, cell densities, or tissue structure can be compared. An illustrative neuronal density is:

$$
\rho_j=\frac{N_j}{A_j}
$$

where $N_j$ is a two-dimensional count conforming to predefined rules and $A_j$ is the corresponding effective area (for example, mm²). This is a two-dimensional density; it cannot be interpreted directly as the number of cells per mm³ without appropriate stereological or three-dimensional counting methods. Section thickness, orientation, tissue shrinkage, reconstruction of the implantation track, and exclusion of abnormal regions all affect the results.

The hierarchical relationships among animals or humans, devices, contact points, sections, and ROIs should be retained. Different sections and electrodes from the same individual are correlated and cannot be treated as completely independent biological samples. Controls may include an existing device matched to the risk question, a material reference, a nonstimulated implantation condition, or another approved design; one must not assume that unimplanted tissue differs from every implantation condition solely by the material under test.

Longitudinal evaluation must distinguish implantation time, stimulation exposure, actual recording use, and tissue endpoints. For long-term human devices from which histology cannot be obtained, material, functional, adverse-event, and imaging evidence may complement one another, but cannot fill every gap in the tissue ground truth.

## Implementation Workflow and Key Parameters

### 1. Matrix of International Standard Versions

The following is based on the official ISO catalogue and FDA recognition records retrieved as of 2026-12-08; it lists verified principal documents or versions, not the complete ISO 10993 series. Amendments, drafts, publication status as international standards, and recognition status in different jurisdictions must be kept distinct.

| Document | Verified version | Main subject of evaluation |
| --- | --- | --- |
| ISO 10993-1 | 2025-11, sixth edition | Principles of biological safety evaluation within risk management |
| ISO 10993-3 | 2026-08, new edition | Evaluation of genotoxicity, carcinogenicity, and reproductive and developmental toxicity |
| ISO 10993-4 | 2017+Amd 1:2025 | Selection of tests for interactions with blood; a new draft is separately recorded |
| ISO 10993-5 | 2009 | In vitro cytotoxicity tests |
| ISO 10993-6 | 2026-04, fourth edition | Local effects after implantation; the 2016 international edition has been withdrawn |
| ISO 10993-9 | 2019 | Framework for identification and quantification of potential degradation products |
| ISO 10993-10 | 2021 | Skin sensitization |
| ISO 10993-11 | 2017 | Systemic toxicity; a draft revision is also recorded |
| ISO 10993-12 | 2021+Amd 1:2025 | Sample preparation and reference materials |
| ISO 10993-17 | 2023+Amd 1:2025 | Toxicological risk assessment of device constituents |
| ISO 10993-18 | 2020+Amd 1:2022 | Chemical characterization within risk management |
| ISO 10993-23 | 2021+Amd 1:2025 | Irritation tests |

Sources: (ISO, 10993-1:2025; ISO, 10993-3:2026; ISO, 10993-5:2009; ISO, 10993-6:2026; ISO, 10993-10:2021; ISO, 10993-12:2021+A1:2025; ISO, 10993-17:2023+A1:2025; ISO, 10993-18:2020+A1:2022; ISO, 10993-23:2021+A1:2025; ISO, TC194 Catalogue). The specific scopes and versions of Parts 4, 9, and 11 are also shown in the ISO/TC 194 catalogue and the corresponding standards pages.

ISO 10993-3:2026 was published on 2026-08-06, replacing the historical 2014 edition and related technical reports; ISO 10993-6:2026 was published in 2026-04, and the ISO catalogue marks the 2016 edition as withdrawn while also showing subsequent revision activity. Revision projects or DIS drafts must not be described as the next official edition already in force. An update to an international version does not mean that the United States, China, and other jurisdictions simultaneously require the same version.

### 2. Scope of FDA Recognition and Transition Period

FDA Recognition No. 2-313 grants partial recognition of ISO 10993-1:2025, with a recognition date of 2026-05-25. The official record lists the following exceptions:

- The specific statement regarding consumer products in 6.5.11.3 is outside the scope of recognition.
- The biological risk estimation provisions in 6.9 are outside the scope of recognition.
- For certain prolonged-contact devices, the newly added genotoxicity evaluation requirements may differ from the endpoint table in FDA's 2023 guidance, as indicated in the official record, which recommends early communication.

The record makes clear that FDA will accept declarations of conformity to the older ISO 10993-1:2018 (Recognition No. 2-258) in support of premarket submissions until July 1, 2029, and will no longer accept declarations under that recognition number after the transition period. This transition relates to FDA's specific declaration-of-conformity policy; it is not a globally harmonized effective date, nor does it establish that any product automatically conforms to either the older or the newer edition (FDA, Recognition 2-313).

FDA's formal 2023 guidance on ISO 10993-1 remains independently applicable; the official release page for the 2024 document _Chemical Analysis for [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Measurement Physics and Materials/Biocompatibility|Biocompatibility]] Assessment of Medical Devices_ designates it as a draft, so it cannot be treated as a formally implemented final requirement (FDA, 2023, ISO 10993-1 Guidance; FDA, 2024, Chemical Analysis Draft). The authorized full texts of the standards and a clause-by-clause verification of the complete guidance were not obtained for this review; specific mandatory test parameters are therefore not given, nor is the current FDA recognition status of every substandard exhausted.

### 3. China's GB/T 16886 Series

The following versions and titles were verified in the public catalogue of national standards:

| Standard | Subject |
| --- | --- |
| GB/T 16886.1-2022 | Evaluation and testing within a risk management process |
| GB/T 16886.6-2022 | Tests for local effects after implantation |
| GB/T 16886.18-2022 | Chemical characterization of medical device materials within a risk management process |

Sources: (SAMR, GB/T 16886.1-2022; SAMR, GB/T 16886.6-2022; SAMR, GB/T 16886.18-2022). These are verified entries in China's standards catalogue and do not represent the complete requirements for product registration. The authorized full texts, degree of adoption, and clause-by-clause differences from the new 2025/2026 ISO editions were not examined; they cannot automatically be regarded as equivalent to or fully interchangeable with the new editions.

### 4. Biological Evaluation Plan and Organization of Evidence

It is recommended that an evaluation plan (biological evaluation plan, BEP) be established around the actual device and risk questions, and that a biological evaluation report (BER) be produced once sufficient evidence has been obtained. The following are engineering and evidence-organization recommendations and are not claimed to be the verbatim document format prescribed by the standards.

1. Define the product's intended use, mode of contact, exposure duration, reasonably foreseeable use, and device lifecycle.
2. Establish an inventory of the final device composition, materials, and manufacturing processes, and compile existing material, chemical, and biological data.
3. Identify hazards related to chemical and tissue interactions and assess whether existing evidence matches the actual device and contact conditions.
4. For unresolved risks, justify the required chemical, toxicological, in vitro, implantation, and other tests; avoid unjustified duplicate animal testing.
5. Document predefined evaluation endpoints, applicable standards, test configurations, representativeness, and acceptance criteria.
6. Integrate biological evidence, uncertainty, and residual risk; where necessary, implement design or process improvements and reevaluate.
7. Conduct an impact analysis of changes in materials, processes, sterilization, packaging, device structure, and actual use; not every change automatically requires repeating all tests, nor can it be assumed that evaluation is unnecessary.

### 5. Sample and Parameter Management

| Category | Information to keep |
| --- | --- |
| Device | Model, full composition, material suppliers and lots, surface, exposure site |
| Contact | Direct/indirect contact, tissue type, duration and repeated use |
| Manufacturing | Processes, cleaning, sterilization, residues, storage, final state |
| Chemistry | Extraction purpose, media and conditions, area/mass relationship, analytical methods and uncertainty |
| In vitro | Test system, controls, sample representativeness, replicates, measurements, and validity |
| Implantation | Approved study design, device state, observation period, tissue markers, and evaluation |
| Statistics | Individual and sample hierarchy, predefined endpoints, missingness, censoring, analysis version |
| Evidence | Standard version, applicability, original report, deviations, risks, and review |

For neural stimulation devices, the additional risks of the material implantation itself and actual stimulation exposure must be evaluated within approved studies and risk analyses. A test of unstimulated materials cannot serve as all the evidence for stimulation safety, nor should one conduct human electrical stimulation independently in order to demonstrate compatibility.

## Performance Evaluation and Quality Control

### 1. Tiered Evidence and Acceptance Logic

| Evaluation level | Observable results | Main limitations |
| --- | --- | --- |
| Chemical analysis | Identification of constituents, concentrations, unknowns, detection capability | Not detected does not equal absent; extraction does not equal actual exposure |
| Toxicology | Exposure estimates, reference data, applicability, and uncertainty | Systemically averaged exposure does not adequately describe local risk |
| In vitro | Cell viability or morphology, test validity | A single cell system does not represent all biological endpoints |
| Local implantation | Inflammation, cellular responses, tissue structure, and controls | Animal species, location, and duration limit extrapolation |
| Material durability | Surface, degradation, and long-term actual function | Physical durability does not equal tissue safety |
| Clinical | Adverse events, function, and follow-up | Small samples cannot rule out rare risks |

The test objective, predefined criteria, actual observations, and deviations must be explicit for each endpoint. Insufficient evidence or failure to evaluate is not a pass; a "not applicable" determination requires a risk and scientific justification, not merely crossing an item off a checklist. Reports should retain contrary or unfavorable evidence and avoid selecting only results that support device safety.

### 2. Quality of Chemical Analysis

Sample identity, analytical batch, blanks, calibration and instrument capability, recovery, and confidence in chemical identification are the basis for traceability. The limit of detection (LOD) and limit of quantification (LOQ) differ: a value below the LOQ does not mean zero release. Relevant limitations should be reported for unknown compounds, response differences, matrix interference, and possible material changes.

If the measured extracted mass $m=cV$ is calculated from the extract concentration $c$ and extract volume $V$, units must be consistent, and blank, dilution, recovery, and related processing must be handled appropriately. This result is valid only for the corresponding extraction conditions and cannot be used as a patient's daily dose without qualification. Cumulative exposure from multiple components and multiple devices should be examined according to actual use and reasonable assumptions, without arbitrarily double-counting the same source.

### 3. Quality of Histological and Functional Evidence

Tissue evaluation requires predefined spatial localization, effective area, image-acquisition conditions, scoring or counting methods, and blinding. For continuous variables, within-individual and between-individual variation should be reported rather than only a pooled standard deviation across many ROIs. If material, fixation method, and implantation geometry vary simultaneously, it must be explained whether their contributions can be separated.

For neural function, impedance, active channels, SNR, neuronal activity, and evoked sensations during stimulation should be recorded concurrently or in a corresponding manner, but these metrics do not have a simple one-to-one relationship with histology. Even with material degradation of an electrode, a reasonably good signal may persist; conversely, an electrode that appears intact may show reduced function because of tissue, connection, or electronic problems.

### 4. Change Management, Reproducibility, and Risk Closure

After changes in material supplier, cleaning, sterilization, surface treatment, encapsulation, or actual implantation conditions, it should be assessed whether previous biological evidence remains representative. Changes may require reanalysis of chemical release, material surfaces, local tissue, or functional evidence; old conclusions cannot be carried forward solely because the product model number is unchanged.

Risk questions, evidence, test results, unresolved items, and design changes should be linked in a traceable manner. For formal evaluation reports, it is recommended to specify reviewers' areas of expertise and responsibilities and the basis for their conclusions, and to document uncertainty and residual risk. This node contains no material inventory or test reports for any actual product and does not constitute a biocompatibility determination for any device.

## Relationship to Brain–Computer Interfaces

The long-term success of BCIs depends on the joint stability of tissue, materials, and electronics. Intracortically recorded neuronal signals may be affected by local inflammation, tissue micromotion, and electrode degradation; the risks of ECoG and SEEG also vary with contact location, geometry, and duration of use; endovascular interfaces must give particular attention to interactions with blood and blood vessels, and local brain-tissue implantation evidence cannot substitute for hemocompatibility.

Encapsulation hermeticity, material biological safety, actual electrical stimulation safety, and neural function must be verified separately. A hermetic housing may still carry biological risks from externally contacting materials; a material with low cytotoxicity may lack sufficient water-vapor barrier capability. HIL can investigate the effect of material or electrode functional abnormalities on control, but it cannot provide evidence of actual histological or chemical risk.

## Representative Studies and Reproduction Information

### 1. Brain Tissue Responses and Mechanical Fixation Conditions

(Biran et al., 2005, Exp Neurol) In a study of chronically implanted silicon microelectrode arrays in the adult rat cortex, the authors reported a persistent ED1 immune response around the implants, accompanied by decreased density of adjacent nerve fibers and neuronal cell bodies. The authors proposed that chronic inflammation and neuronal loss may be related to recording failure. This mechanistic interpretation does not mean that all failures are caused by it, and the extent of neuronal loss in humans cannot be directly estimated from it.

(Biran et al., 2007, J Biomed Mater Res A) compared silicon microelectrode arrays fixed to the skull with untethered arrays; the abstract reports differences in tissue responses within 1–4 weeks and, under relevant conditions, observed ED1/GFAP changes and reductions in neuronal markers. Its value lies in indicating that device geometry and mechanical connection can influence tissue responses, rather than proving that all flexible devices are necessarily biocompatible. The official abstracts of both papers were verified; animal numbers, specific counts, statistics, and reanalysis were not checked figure by figure.

### 2. Mechanistic Review of the Role of Glial Cells

(Salatino et al., 2017, Nat Biomed Eng) treats glial cells as an active component capable of influencing neural networks and implantation outcomes, rather than merely a passive barrier near the electrode. The official PubMed abstract and DOI were verified (a separate publication correction was recorded in 2019); the primary studies cited in the review were not individually verified and are not used as independent human clinical safety data.

### 3. Physical Degradation and Functional Evidence for Long-Term Human Microelectrodes

(Bjånes et al., 2025, Acta Biomater) examined chronically used intracortical microelectrodes in three participants with tetraplegia, analyzing 980 microelectrodes with implantation durations ranging from 956 to 2130 days. The significance section of the original article further distinguishes ten implanted arrays from one control array; across the eleven arrays in total, the material groupings were eight platinum (Pt) arrays and three sputtered iridium oxide (SIROF) arrays.

The study used scanning electron microscopy (SEM) to quantify physical electrode degradation and correlated it with recording quality, noise, impedance, and stimulation function before explantation. The abstract reports that although SIROF electrodes had more visible physical degradation, their likelihood of recording neural activity was approximately twice that of Pt on the SNR metric; in the study's SIROF data, 1 kHz impedance was significantly correlated with several material-degradation and functional metrics.

These results indicate that material state, actual neural interface function, and tissue safety do not have a simple one-to-one relationship. The 980 electrodes are not 980 independent participants, nor can differences between the two materials be attributed unconditionally to the materials themselves; array, location, clinical center, participant, and other factors require full examination. The paper's abstract does not provide evidence that can directly substitute for human histological ground truth, nor does it prove that stimulation is risk-free.

The complete abstract, publication information, and DOI on the official PubMed page were verified for this review; a public manuscript entry is available at <https://pmc.ncbi.nlm.nih.gov/articles/PMC12282554/>. Statistical models, control assignments, correlation coefficients, and each material-degradation category were not checked figure by figure, and the authors' analysis was not re-executed. This abstract comparison must not be used directly to establish product material safety rankings.

### 4. Boundaries for Reproducing Standards and Regulatory Sources

The main catalogue entries for the ISO 10993 series, the complete public HTML entry for FDA Recognition 2-313, and the corresponding Chinese catalogue entries were verified. The release pages for FDA's formal 2023 biocompatibility guidance and its 2024 chemical analysis draft were verified; their PDF texts were not read page by page. Authorized full texts of standards, formal test parameters, endpoint matrices, and the jurisdictions in which a product applies must be obtained when an evaluation is actually conducted. The risk and quality framework presented here is a methodological synthesis, not a test reproduction or conformity report for any physical device.

## Applicability Limits and Failure Conditions

- [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Measurement Physics and Materials/Biocompatibility|Biocompatibility]] depends on the final device, contact, and lifecycle; it cannot be replaced by a single material name or certification.
- Cytotoxicity, chemical characterization, local implantation responses, hemocompatibility, and systemic toxicity cannot substitute for one another.
- Extraction conditions, detection limits, unknowns, local exposure, and degradation can limit toxicological interpretation.
- Animal tissue responses, human material degradation, and changes in neural function are different forms of evidence; they cannot automatically establish long-term efficacy or absence of injury in humans.
- The international versions of standards, drafts, jurisdictional scope of recognition, and transition periods differ; outdated endpoint matrices must not be used without verification, nor should a new edition be applied arbitrarily.
- Risks such as those associated with implantation, sterilization, infection, electrical safety, and stimulation require corresponding independent evidence.
- Without the formal clauses, final device configuration, and professional test reports, no claim may be made that a device meets biocompatibility requirements.

To be supplemented: the biological evaluation plan for the target BCI, final material and manufacturing information, applicable formal standards in full and their recognition in each jurisdiction, raw chemical and toxicological risk data, longitudinal histological and functional controls, and actual clinical follow-up. No physical, animal, or human testing was conducted, and no unverified compliance conclusions, safety limits, or evaluation conclusions are provided.

## Related Nodes

Encapsulation and hermeticity testing of implantable devices; intracortical extracellular electrical recording; intracortical microstimulation (ICMS); electrocorticography (ECoG); endovascular neural electrical recording; electrical stimulation safety testing; electromagnetic compatibility and electrical safety testing. The actual knowledge-base filing locations and wikilink targets were not verified.

## 关键文献与资料

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| (ISO, 10993-1:2025) | ISO. Biological evaluation of medical devices — Part 1: Requirements and general principles for the evaluation of biological safety within a risk management process | Sixth edition, 2025-11 | <https://www.iso.org/standard/10993-1> | International standard | Official catalogue and FDA public scope; full clauses not obtained |
| (ISO, 10993-3:2026) | ISO. Biological evaluation of medical devices — Part 3: Evaluation of genotoxicity, carcinogenicity, reproductive toxicity and developmental toxicity | Published 2026-08-06 | <https://www.iso.org/standard/10993-3> | International standard | Official catalogue; new edition published, not the 2014 edition or a draft |
| (ISO, 10993-5:2009) | ISO. Biological evaluation of medical devices — Part 5: Tests for in vitro cytotoxicity | 2009 | <https://www.iso.org/standard/10993-5> | International standard | Official scope; specific test criteria not verified |
| (ISO, 10993-6:2026) | ISO. Biological evaluation of medical devices — Part 6: Tests for local effects after implantation | Fourth edition, 2026-04 | <https://www.iso.org/standard/83976.html> | International standard | Official catalogue and abstract; 2016 edition withdrawn; local responses, not mechanical/functional tests |
| (ISO, 10993-10:2021) | ISO. Biological evaluation of medical devices — Part 10: Tests for skin sensitization | 2021 | <https://www.iso.org/standard/75279.html> | International standard | Official catalogue; scope of skin sensitization |
| (ISO, 10993-12:2021+A1:2025) | ISO. Biological evaluation of medical devices — Part 12: Sample preparation and reference materials | 2021 and 2025 amendments | <https://www.iso.org/standard/10993-12>; <https://www.iso.org/standard/88205.html> | International standard | Official catalogue; sample preparation and reference materials |
| (ISO, 10993-17:2023+A1:2025) | ISO. Biological evaluation of medical devices — Part 17: Toxicological risk assessment of medical device constituents | 2023 and 2025 amendments | <https://www.iso.org/standard/10993-17>; <https://www.iso.org/standard/88201.html> | International standard | Official scope and amendment record; full calculations and criteria not obtained |
| (ISO, 10993-18:2020+A1:2022) | ISO. Biological evaluation of medical devices — Part 18: Chemical characterization of medical device materials within a risk management process | 2020 and 2022 amendments | <https://www.iso.org/standard/10993-18>; <https://committee.iso.org/standard/82241.html> | International standard | Official catalogue; chemical characterization and uncertainty-factor amendment |
| (ISO, 10993-23:2021+A1:2025) | ISO. Biological evaluation of medical devices — Part 23: Tests for irritation | 2021 and 2025 amendments | <https://www.iso.org/standard/10993-23> | International standard | Official catalogue and amendment; irritation is not electrical stimulation |
| (ISO, TC194 Catalogue) | ISO/TC 194. Biological and clinical evaluation of medical devices — Catalogue | Retrieved 2026-12-08 | <https://www.iso.org/committee/54508/x/catalogue/> | Official standards catalogue | Versions and drafts of other substandards; full clauses not obtained |
| (FDA, Recognition 2-313) | FDA. Recognized Consensus Standards: ISO 10993-1 Sixth edition 2025-11 | Recognized 2026-05-25; page updated 2026-09-28 | <https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfstandards/detail.cfm?standard__identification_no=47116> | Regulatory recognition record | Complete public HTML; partial-recognition exceptions, genotoxicity notice, and 2029-07-01 transition |
| (FDA, 2023, ISO 10993-1 Guidance) | FDA. Use of International Standard ISO 10993-1, Biological evaluation of medical devices — Part 1: Evaluation and testing within a risk management process | Final guidance, 2023-09 | <https://www.fda.gov/regulatory-information/search-fda-guidance-documents/use-international-standard-iso-10993-1-biological-evaluation-medical-devices-part-1-evaluation-and> | Regulatory guidance | Official release page; risk-based evaluation, PDF not verified page by page |
| (FDA, 2024, Chemical Analysis Draft) | FDA. Chemical Analysis for [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Measurement Physics and Materials/Biocompatibility\|Biocompatibility]] Assessment of Medical Devices | Draft, 2024-09 | <https://www.fda.gov/regulatory-information/search-fda-guidance-documents/chemical-analysis-biocompatibility-assessment-medical-devices> | Regulatory draft | Official page explicitly labels it Draft; cannot be treated as a formally implemented requirement |
| (SAMR, GB/T 16886.1-2022) | National standard. Biological evaluation of medical devices — Part 1: Evaluation and testing within a risk management process | GB/T 16886.1-2022 | <https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=1650E4742A3734023A1E10CF0BCA0AE0> | Chinese national standard | Official catalogue; full text and clause-by-clause differences from the new ISO edition not obtained |
| (SAMR, GB/T 16886.6-2022) | National standard. Biological evaluation of medical devices — Part 6: Tests for local effects after implantation | GB/T 16886.6-2022 | <https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=5A2811BAA7074D4D9DC6C2EB8F5A2518> | Chinese national standard | Official catalogue; full text not obtained |
| (SAMR, GB/T 16886.18-2022) | National standard. Biological evaluation of medical devices — Part 18: Chemical characterization of medical device materials within a risk management process | GB/T 16886.18-2022 | <https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=5C2ED3BD981AFDD5F98638B4C195EC6A> | Chinese national standard | Official catalogue; full text not obtained |
| (Biran et al., 2005, Exp Neurol) | Biran R, Martin DC, Tresco PA. Neuronal cell loss accompanies the brain tissue response to chronically implanted silicon microelectrode arrays | 2005-09 | <https://pubmed.ncbi.nlm.nih.gov/16045910/> | Primary animal mechanistic study | Official abstract; ED1 response and nearby neuronal loss in rats, not reanalyzed |
| (Biran et al., 2007, J Biomed Mater Res A) | Biran R, Martin DC, Tresco PA. The brain tissue response to implanted silicon microelectrode arrays is increased when the device is tethered to the skull | 2007-07 | <https://pubmed.ncbi.nlm.nih.gov/17266019/> | Primary animal study | Official abstract; tethered versus untethered conditions, 1–4-week observations, not reanalyzed |
| (Salatino et al., 2017, Nat Biomed Eng) | Salatino JW et al. Glial responses to implanted electrodes in the brain | 1:862–877 | <https://doi.org/10.1038/s41551-017-0154-1> | Mechanistic review | Official abstract; active role of glial cells, not independent clinical evidence |
| (Bjånes et al., 2025, Acta Biomater) | Bjånes DA et al. Quantifying physical degradation alongside recording and stimulation performance of 980 intracortical microelectrodes chronically implanted in three humans for 956-2130 days | 198:188–206 | <https://doi.org/10.1016/j.actbio.2025.02.030> | Primary human device material/function study | <https://pubmed.ncbi.nlm.nih.gov/40037510/> Complete abstract; three humans, ten implanted arrays plus one control, 980 electrodes; not a direct tissue-safety conclusion |
