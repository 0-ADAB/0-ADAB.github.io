---
publish: true
type: method
title: "Positron Emission Tomography"
axis: Methods and Models
category: "Neural Activity Measurement"
core: false
description: "Positron emission tomography (PET) uses positron-emitting radionuclide-labeled tracers and coincidence detection to reconstruct the in vivo distribution of radioactivity, enabling the study of brain metabolism, perfusion, molecular binding, and related pathology; the specific physiological meaning depends on the tracer and the quantitative model."
aliases:
  - PET
  - Positron emission tomography
  - Positron emission tomographic imaging
  - Positron tomography
tags:
  - Type/Method
  - Layer/Observation
review_status: needs_review
agent: "GPT-6"
---

# Positron Emission Tomography

> **One-sentence introduction:** Positron emission tomography (PET) investigates brain glucose utilization, perfusion, receptor/transporter availability, synapse-related proteins, and some pathological deposits by administering a specific radioactive tracer to the subject, detecting the paired photons produced after positron annihilation, and reconstructing the tracer's distribution in the body over time and space; **what PET records directly is a radioactive signal, not neuronal firing itself.**

## Quick Understanding

PET can be thought of as an **imaging method that can observe where molecules in the body "go, how long they stay, and how much they bind."** The experimenter first selects a radioactive tracer with a clear physiological meaning, then uses a dedicated detector to record its spatial and temporal distribution in the brain. Different tracers answer different questions, so **"having done a PET scan" by itself does not say which neural process was measured** (Phelps et al., 1979, Ann Neurol; Innis et al., 2007, J Cereb Blood Flow Metab).

For example, \[¹⁸F]FDG is a glucose analog that enters via glucose transport and is phosphorylated intracellularly, so brain glucose utilization can be estimated under validated kinetic and physiological assumptions; however, the FDG signal is also influenced by neurons, glial cells, blood flow, blood glucose, and glucose transport, and is not an action-potential counter for individual neurons (Sokoloff et al., 1977, J Neurochem; Phelps et al., 1979, Ann Neurol; Barros et al., 2005, Trends Neurosci; Nehlig & Coles, 2007, Glia; Dienel, 2019, Physiol Rev).

Switching to \[¹¹C]PiB or some \[¹⁸F] amyloid tracer changes PET's main question from "glucose utilization" to "whether binding related to specific Aβ deposits exists and how it is distributed"; switching to a Tau tracer changes the object of study again to specific pathological Tau conformations and their associated binding; with a dopamine receptor ligand or an SV2A ligand, the measured object is different still (Wagner et al., 1983, Science; Klunk et al., 2004, Ann Neurol; Schöll et al., 2016, Neuron; Finnema et al., 2016, Sci Transl Med).

**Three layers of evidence for understanding PET:**

1. **Direct observation:** The detector records coincidence events, from which reconstruction yields the radioactivity concentration in each voxel and (for dynamic scans) time–activity curves.
2. **Model-based estimation:** Using the tracer's physiological mechanism, input function, reference region, or other assumptions, parameters such as cerebral glucose metabolic rate, distribution volume, binding potential, or net uptake rate are estimated.
3. **Cross-level interpretation:** Inferring disease pathology, receptor function, neurotransmitter activity, or cognitive symptoms from the parameters requires independent clinical, biochemical, pathological, or interventional evidence (Patlak et al., 1983, J Cereb Blood Flow Metab; Lammertsma & Hume, 1996, Neuroimage; Rabinovici et al., 2025, Alzheimers Dement).

## Principles and Operational Workflow

### 1. From Positron Decay to Images

PET uses radiopharmaceuticals containing positron-emitting nuclides. The nuclide decays by emitting a positron, which travels a finite distance before annihilating with an electron, producing a pair of **511 keV photons** traveling in nearly opposite directions. The detector infers the line of response of the photons from coincidence events within a certain time window, then reconstructs the activity distribution with corrections for attenuation, scatter, random coincidences, and system response; therefore an image voxel is not a direct photograph of a single annihilation event, nor the true precise coordinate of each radioactive molecule (Hoffman et al., 1979, J Comput Assist Tomogr; Phelps et al., 1979, Ann Neurol; National Research Council, 2007, NAP).

Different radionuclides have different physical half-lives. For example, ^18F is about 110 minutes and ^11C about 20 minutes; shorter half-lives may require nearby radiochemical supply and constrain scanning and repeated-dosing schedules. The nuclide half-life describes only physical decay and is not equal to the probe's biological clearance time in the brain (Cole et al., 2014, Curr Top Med Chem).

A simplified expression for the remaining radioactive activity over time is:

$$
A(t)=A_0\,2^{-t/T_{1/2}}
$$

where $T_{1/2}$ is the physical half-life of the nuclide; real PET brain-tissue time–activity curves additionally superimpose blood delivery, tissue uptake, binding, metabolism, washout, and reconstruction error, so **the radioactive decay formula cannot replace tracer kinetics** (Patlak et al., 1983, J Cereb Blood Flow Metab; Logan et al., 1990, J Cereb Blood Flow Metab).

### 2. Same PET, Different Tracers Answer Very Different Questions

| Tracer or Imaging Route | Main Measured Object / Readout | Typical Use | Important Interpretive Boundary |
| --- | --- | --- | --- |
| \[¹⁸F]FDG | Glucose transport, hexokinase phosphorylation, and the corresponding accumulation in tissue | Patterns of brain glucose utilization, assessment of some cognitive disorders and epilepsy | **Not a direct index of firing**; cellular source, blood glucose, sedation, drugs, and reference region affect the result (Phelps et al., 1979, Ann Neurol; Guedj et al., 2022, Eur J Nucl Med Mol Imaging) |
| \[¹⁵O]H₂O and other ^15O labeling schemes | Different physiological quantities such as perfusion and oxygen utilization, requiring specific tracer combinations and models | Studies of regional cerebral blood flow and the blood flow–metabolism relationship | Perfusion is not oxidative metabolism, still less FDG glucose utilization (Fox & Raichle, 1986, PNAS) |
| \[¹¹C]PiB / applicable ^18F-Aβ ligands | Brain binding associated with Aβ deposits recognizable by the tracer | Detection and study of AD-related Aβ pathology and specific clinical decisions | Aβ positivity alone does not explain all causes of cognitive symptoms, nor guarantee later dementia (Klunk et al., 2004, Ann Neurol; Clark et al., 2011, JAMA; Pike et al., 2007, Brain) |
| \[¹⁸F]flortaucipir, \[¹⁸F]MK-6240 and other Tau ligands | Binding to specific pathological Tau conformations and nonspecific/off-target retention | Studies of AD-related Tau burden and spatial distribution | Ligands differ in specificity and off-target distribution; one cannot look only at "hot spots" or simply compare SUVRs (Schöll et al., 2016, Neuron; Gogola et al., 2022, J Nucl Med) |
| \[¹¹C]raclopride and other receptor ligands | Ligand availability and competitive binding at specific receptor systems | [[TBF-BS/EN/02_Research Objects and Scales/Molecules and Neurotransmitters/Dopamine\|Dopamine]] receptor studies, drug occupancy, pharmacological challenge | Changes in binding may mix receptor availability, endogenous ligand competition, and other kinetic changes (Volkow et al., 1994, Synapse; Laruelle, 2000, J Cereb Blood Flow Metab) |
| \[¹¹C]UCB-J and other SV2A ligands | Binding related to the synaptic vesicle protein SV2A | Studies of in vivo synapse-related markers | The signal cannot be converted directly into an absolute synapse count without validation (Finnema et al., 2016, Sci Transl Med; Chen et al., 2018, JAMA Neurol) |
| \[¹¹C]PBR28 and other TSPO ligands | TSPO-related binding, which can be affected by genotype and various cell states | Studies of some neuroinflammation-related processes | **Not a microglia-specific "inflammation meter"**; some ligands require handling of genetic binding classes (Owen et al., 2012, J Cereb Blood Flow Metab) |

### 3. From Static Images to Dynamic Quantification: Why Mathematical Models Matter

Common PET analyses include at least the following:

- **Activity concentration:** The tissue radioactivity distribution in the image after the necessary instrument corrections; this is closer to the raw physical observation than "cellular activity."
- **Standardized uptake value (SUV):** When the conventions for administered dose, body mass, time, and decay correction are specified, the tissue activity concentration can be normalized by dividing by the corresponding injected activity / body mass. For example, under a consistent system of units:

$$
SUV(t)=\frac{C_{\mathrm{tissue}}(t)}
{A_{\mathrm{inj,corrected}}/m_{\mathrm{body}}}
$$

SUV is a convenient semi-quantitative index, not a universal receptor number or cerebral metabolic rate; different body-mass conventions, injection residue, scan timing, and quantitative corrections change the value (Lammertsma, 2017, J Nucl Med).

- **SUVR:** Under the same imaging conditions, a relative comparison is made using the ratio of activity (or consistently defined SUV) in the target region to that in a designated reference region. If the reference region is affected by pathology, age, or drugs, the target region's SUVR changes passively; nor can any single-time-point SUVR be assumed equal to a dynamic model's binding potential or distribution volume (Lammertsma, 2017, J Nucl Med; Klunk et al., 2015, Alzheimers Dement).
- **Patlak graphical analysis:** For tracers that meet near-irreversible uptake conditions and have a suitable input function and linear analysis window, the net influx constant $K_i$ is estimated. Some FDG studies additionally need to combine it with blood glucose and the lumped constant to estimate cerebral glucose metabolic rate; a single $K_i$ cannot be applied to all tracers (Patlak et al., 1983, J Cereb Blood Flow Metab; Phelps et al., 1979, Ann Neurol).
- **Logan graphical analysis and compartment models:** Usually applied to near-reversibly binding systems, these estimate the distribution volume $V_T$ using the input function and validated linearization assumptions, or obtain corresponding binding indices through applicable reference-tissue strategies (Logan et al., 1990, J Cereb Blood Flow Metab; Lammertsma & Hume, 1996, Neuroimage).
- **Binding potential (e.g., $BP_{ND}$):** A model parameter with a clearly defined denominator and reference state, conceptually related to available binding sites and affinity; **it is not an unconditional "absolute number of a receptor."** Preclinical pharmacology, free fraction, endogenous ligand competition, and disease effects can all alter its interpretation (Innis et al., 2007, J Cereb Blood Flow Metab).

### 4. Standardized Imaging Workflow

1. **First determine the tracer and scientific question:** FDG metabolism, Aβ, Tau, SV2A, D2 receptors, and TSPO answer different questions; only after defining the primary endpoint and intended use can one discuss instrumentation, ROIs, or thresholds (Innis et al., 2007, J Cereb Blood Flow Metab; Guedj et al., 2022, Eur J Nucl Med Mol Imaging).
2. **Check patient/subject background:** Record relevant symptoms, cognitive status, medications, glucose metabolism, pregnancy or lactation risk (where applicable), prior injections, and recent examinations; radiological examinations must be performed by qualified personnel under local regulations and a risk–benefit assessment (Tu et al., 2026, AJNR).
3. **Define the dosing and acquisition protocol:** Determine injection, uptake period, dynamic/static scanning, and safety requirements according to the applicable nuclide, product, instrument, and individual conditions; FDG brain imaging in particular requires control of blood glucose and a quiet state, and oncological FDG protocols cannot be cited as a direct substitute for brain imaging workflows (Guedj et al., 2022, Eur J Nucl Med Mol Imaging).
4. **Preserve raw events and quantitative conditions:** Record injected activity, injection time, residue, decay correction, device calibration, emission data, the source of CT/MR attenuation correction, and where necessary arterial input and metabolite correction (Logan et al., 1990, J Cereb Blood Flow Metab; Lammertsma, 2017, J Nucl Med).
5. **Reconstruction and image registration:** Correct for attenuation, scatter, random coincidences, detector efficiency, and motion; specify the reconstruction algorithm, resolution recovery, filtering, and MRI/CT registration. Small brain regions in particular require checking for partial-volume effects (Hoffman et al., 1979, J Comput Assist Tomogr; Rousset et al., 1998, J Nucl Med; Catana, 2015, Semin Nucl Med).
6. **Select the quantification mode and reference region:** Fix the target ROI, acquisition time window, reference tissue, SUV/SUVR or dynamic parameters, and whether partial-volume correction is applied; available plasma input and a valid reference region are different technical prerequisites (Lammertsma & Hume, 1996, Neuroimage; Innis et al., 2007, J Cereb Blood Flow Metab).
7. **Perform image reading and statistical review:** If the study involves amyloid Centiloid, retain the standardized mapping and version used; if it involves clinical use in cognitive disorders, interpret the results within the contexts permitted by the 2025 appropriateness criteria and 2026 practice parameters (Klunk et al., 2015, Alzheimers Dement; Rabinovici et al., 2025, Alzheimers Dement; Tu et al., 2026, AJNR).
8. **Save negative results and inferences awaiting confirmation:** These include reconstruction failures, head motion, unreliable ROI segmentation, reference-region pathology, off-target tracer binding, missing input functions, and so on; do not present only a single high-contrast color image.

## What It Can and Cannot Answer

### Directly Observable or Less Model-Dependent Content

- **Which voxels or brain regions show detectable radioactive retention for a given tracer:** Under specified scanning and correction conditions, the target distribution and its change over time can be described, but "having a signal" does not yet identify the target molecule, cell type, or cause (Klunk et al., 2004, Ann Neurol; Innis et al., 2007, J Cereb Blood Flow Metab).
- **Activity distribution, relative uptake, or designated endpoint changes under different experimental conditions:** such as SUV/SUVR based on prespecified ROIs, acquisition time windows, and reference regions, but the normalization used and sources of bias must be recorded (Lammertsma, 2017, J Nucl Med; Klunk et al., 2015, Alzheimers Dement).
- **The relationship between some tracer positivity and pathology validated by independent methods:** for example, comparisons of florbetapir-PET with postmortem Aβ, and of flortaucipir-PET with certain AD Tau pathology grades. These are molecular imaging–pathology evidence with defined conditions; one cannot skip over the scope of pathological sampling or the reading rules (Clark et al., 2011, JAMA; Fleisher et al., 2020, JAMA Neurol).

### Inferences That Require Explicit Model and Experimental Assumptions

- **Cerebral glucose metabolic rate (CMRglc):** FDG uptake and retention depend on transport and phosphorylation; quantitative CMRglc additionally requires blood glucose, an input function, and the lumped constant, among other conditions; the contributions of different cell types and the regulation of brain energy cannot be separated by FDG alone (Sokoloff et al., 1977, J Neurochem; Phelps et al., 1979, Ann Neurol; Dienel, 2019, Physiol Rev).
- **Cerebral blood flow and cerebral oxygen utilization:** Appropriate ^15O tracer schemes yield different indices of blood flow and oxygen metabolism; the two have been observed to uncouple under stimulation, so increased blood flow cannot be equated with a proportional increase in metabolism (Fox & Raichle, 1986, PNAS).
- **Receptor/transporter availability and drug occupancy:** $V_T$, $BP_{ND}$, or similar indices require a specific kinetic model and input or reference-region assumptions. Endogenous ligand competition can alter measurable binding without any change in protein number (Volkow et al., 1994, Synapse; Laruelle, 2000, J Cereb Blood Flow Metab; Innis et al., 2007, J Cereb Blood Flow Metab).
- **Synapse-related molecular indices:** SV2A PET measures SV2A-related ligand binding, which is meaningfully related to synaptic state in specific population studies, but pixel brightness alone cannot be converted into a synapse count per cubic millimeter nor used to localize each synapse (Finnema et al., 2016, Sci Transl Med; Chen et al., 2018, JAMA Neurol).
- **Individual disease mechanisms, cognitive prognosis, or whether a lesion is causally necessary:** Patterns of Aβ, Tau, and FDG can serve as clinical and research evidence, but cannot by themselves reconstruct all causes of a disease, nor can PET positivity be interpreted as meaning that every person will develop the same symptoms (Pike et al., 2007, Brain; Jack et al., 2024, Alzheimers Dement; Rabinovici et al., 2025, Alzheimers Dement).

### Conclusions That Cannot Be Claimed from a Single PET Scan

1. "FDG is low in a region, so the neurons there are not firing or have died."
2. "A single Aβ PET is positive, so the cognitive difficulty must be caused solely by AD; or a healthy person will inevitably develop dementia."
3. "Tau PET hot spots must all come from pathological Tau and cannot arise from off-target signals in the choroid plexus, meninges, striatum, etc."
4. "Receptor PET SUV is elevated, so the total number of receptor proteins has definitely increased."
5. "TSPO PET is elevated, indicating that microglia have been specifically identified and are definitely in some single inflammatory state."
6. "Without PET positivity, early, weak, low-affinity, or out-of-tracer-target pathology can be completely ruled out."
7. "A PET network pattern correlates with behavior, proving that the network is causally necessary for the behavior."
8. "The PET scan changed clinical management, so the scan has been proven to improve long-term clinical outcomes."

These confusions involve, respectively, physiological indices, tracer selectivity, statistical inference, pathological extrapolation, and clinical study design (Rabinovici et al., 2019, JAMA; Gogola et al., 2022, J Nucl Med; Rabinovici et al., 2025, Alzheimers Dement).

## Spatial and Temporal Scales and Applicable Subjects

| Dimension | Method Capability | Practical Boundary of Applicability |
| --- | --- | --- |
| Spatial | Radioactivity distribution maps at the level of brain regions or smaller structures, depending on system reconstruction; can be registered with MRI/CT | PET's effective resolution depends on positron range, detectors, reconstruction, and motion; **voxel size is not resolution**, and small structures have partial-volume errors (Hoffman et al., 1979, J Comput Assist Tomogr; Rousset et al., 1998, J Nucl Med) |
| Temporal | Dynamic scanning can build time–activity curves with frames at the minute scale or shorter, studying delivery, binding, and clearance over tens of minutes | Single-frame duration is not the true temporal resolution of neural events; limited by nuclide statistics, pharmacokinetics, and activity (Logan et al., 1990, J Cereb Blood Flow Metab; Lammertsma, 2017, J Nucl Med) |
| Molecular specificity | For validated tracers, can focus on metabolism, amyloid pathology, Tau, receptors, SV2A, or TSPO | Specificity is determined by chemical structure, target distribution, off-target binding, and metabolites; the PET platform itself has no uniform "molecular specificity" (Gogola et al., 2022, J Nucl Med; Owen et al., 2012, J Cereb Blood Flow Metab) |
| Populations | Can be used in healthy research subjects and adults with appropriate clinical indications; some pediatric examinations may be used after individualized justification | Requires review of radiation exposure, medications, glucose metabolism, pregnancy, and other risks; not a default screening item for the general healthy population (Tu et al., 2026, AJNR) |
| Biological scale | In vivo molecular or metabolic distribution across brain regions, combining relatively direct molecular tracing with non-invasive coverage | Not a technique for single synapses, single cells, or millisecond-scale neural firing (Nehlig & Coles, 2007, Glia; Finnema et al., 2016, Sci Transl Med) |
| Instrumentation and workflow | Standalone PET, PET/CT, PET/MRI, and various dynamic acquisition/reconstruction schemes | Combined MRI can improve registration or motion information but does not automatically make the physiological processes measured by PET and MR the same (Catana et al., 2008, PNAS; Catana, 2015, Semin Nucl Med) |
| Repeated / longitudinal studies | Cross-time-point comparisons can be made with appropriate risk–benefit and research ethics approval | Cumulative radiation exposure, tracer supply, device calibration, disease progression, and baseline changes must be considered (Guedj et al., 2022, Eur J Nucl Med Mol Imaging; Tu et al., 2026, AJNR) |

**No single value is provided for "PET spatial resolution fixed at X mm," "temporal resolution fixed at Y s," or "uniform effective dose Z mSv."** These quantities vary with scanner, nuclide, tracer, acquisition mode, radioactivity, body size, and reconstruction method. A specific experimental report should list measured system parameters and approved dose assessments rather than copying fixed numbers from popular-science sources.

## Quality Control and Typical Artifacts

### A. Scan Preparation: Blood Glucose, State, and Medication

Brain FDG-PET is affected by the subject's blood glucose, abnormal glucose metabolism, activity/stimulation during the post-injection uptake period, recent seizures, sedation, and medications. Hyperglycemia may alter the competition between FDG and glucose; ictal and interictal FDG changes are not necessarily in the same direction (Phelps et al., 1979, Ann Neurol; Guedj et al., 2022, Eur J Nucl Med Mol Imaging).

**Control:** Establish preparation procedures according to the nuclide and clinical indication, recording blood glucose, fasting/feeding, pre- and post-injection state, medications and quiet conditions, and recent clinical events. Guidelines describe recommendations and operational workflows; a particular glucose threshold should not be claimed unconditionally to apply to all subjects.

### B. Limited Resolution, Partial-Volume Effects (PVE), and Atrophy Artifacts

PET is affected by a finite point-spread function (PSF), so true signals from small nuclei, thin cortex, or atrophied regions may spread into neighboring tissue; high activity nearby can also "spill in" to low-activity regions. A low SUV in a brain region may include both genuine molecular/metabolic change and tissue thinning, registration, and segmentation errors (Hoffman et al., 1979, J Comput Assist Tomogr; Rousset et al., 1998, J Nucl Med).

Partial-volume correction (PVC) can reduce bias with reasonable MRI segmentation, a PSF model, and high-precision registration, but it can also amplify noise and anatomical segmentation errors. **"Having done PVC" does not mean the result is necessarily more accurate** (Rousset et al., 1998, J Nucl Med).

**Control:** Retain raw and corrected images/parameters, and report whether PVC was performed, the MRI/CT used, the segmentation tool, the model PSF, ROI definitions, and post-correction noise changes.

### C. Head Motion, PET/MRI Registration, and Reconstruction Corrections

During long acquisitions, head motion can misalign different time frames and cause local averaging or spurious asymmetry. Attenuation correction in PET/MRI is implemented differently from CT-based attenuation correction in PET/CT; errors in attenuation, scatter, random coincidences, reconstruction filtering, and hardware timing synchronization can all create systematic bias (Catana et al., 2008, PNAS; Catana, 2015, Semin Nucl Med).

**Control:** Assess inter-frame motion and the coordinate registration residual between MRI and PET; record the PET/CT or PET/MRI attenuation-correction implementation, reconstruction software, iterative parameters, and spatial smoothing.

### D. Dynamic Model Error and Unidentifiable Parameters

Patlak requires the target tracer to be in near-net-irreversible uptake over the chosen time window; Logan and compartment models also have applicable reversibility, input-function, and noise assumptions. If a linear slope is fitted over an inappropriate time interval, or metabolites enter brain tissue without being modeled, the estimates may be systematically biased (Patlak et al., 1983, J Cereb Blood Flow Metab; Logan et al., 1990, J Cereb Blood Flow Metab).

Reference-tissue models require a reasonably valid region with little or no specific binding and an appropriate kinetic relationship to the target tissue; if the so-called "reference region" is itself affected by disease, genetics, or drugs, the target-region parameters may be misestimated (Lammertsma & Hume, 1996, Neuroimage; Innis et al., 2007, J Cereb Blood Flow Metab).

**Control:** Prespecify model choice, time windows, plasma input and metabolite handling, reference region, parameter bounds, residual diagnostics, and sensitivity checks with alternative models. Report failed fits and reasons for exclusion; do not treat a number produced by software as "a directly measured parameter."

### E. SUV, SUVR, Centiloid, and Cross-Center Comparisons

The "standardization" of SUV depends on administered dose, body mass or another body-size index, acquisition time window, and whether decay correction is applied; SUVR further depends on the reference region. Amyloid Centiloid attempts to map Aβ results from multiple protocols and tracers onto a common numerical scale, but requires support from standard methods and a reliable conversion chain, and cannot eliminate individual pathological interpretation or all scanner differences (Klunk et al., 2015, Alzheimers Dement; Lammertsma, 2017, J Nucl Med).

**Control:** Clarify the definitions distinguishing raw SUV, SUVR, quantitative model parameters, and Centiloid; retain the reference region, conversion method, version, and sample conditions, and avoid direct comparison of incomparable values.

### F. Tracer Selectivity, Off-Target Binding, and Genetic Variation

Tau PET is a typical counterexample: in the same group of subjects, \[¹⁸F]flortaucipir and \[¹⁸F]MK-6240 may show similar patterns in Aβ/Tau-related regions, but the former shows varying degrees of off-target signal in parts of the choroid plexus and striatum, and the latter in parts of the meninges. **These hot spots do not automatically represent higher pathological Tau concentrations** (Gogola et al., 2022, J Nucl Med).

Genotype-related affinity differences for TSPO-PBR28 are another systematic confound; comparing case and control groups without controlling for binding class may mistake genetic differences for disease signals (Owen et al., 2012, J Cereb Blood Flow Metab).

**Control:** For each tracer, record appropriate evidence of target specificity, metabolites, and nonspecific binding; perform pharmacological blockade, pathological validation, or genotyping (where applicable); do not transfer the validation of one tracer to another.

### G. Data Interpretation, Statistical Units, and Reproducibility

Adjacent voxels in an image are not independent biological replicates, and repeated reconstructions of the same subject are not multiple patients. Exploratory analyses across brain regions, multiple reference regions, and multiple time windows require control of multiple comparisons and avoidance of post hoc selection of the most significant region. If a clinical case–control study first excluded complex comorbidities or difficult-to-diagnose cases, its results cannot automatically be generalized to the general population (Herholz et al., 2002, Neuroimage; Rabinovici et al., 2019, JAMA).

**Control:** Record the hierarchy of subjects, visits, scans, brain regions, and time frames; preserve prespecified primary endpoints, exclusion criteria, and negative results; carry out cross-site calibration, test–retest, or external-cohort validation.

### H. Radiation Exposure and Examination Appropriateness

PET involves ionizing radiation exposure, and PET/CT additionally requires consideration of the CT component; the actual dose depends on the drug, administered activity, scanning procedure, subject conditions, and number of repeats. Not all research questions can receive ethically sound answers through repeated dosing. Clinical use must satisfy justification, optimization, and local radiation-protection requirements, with particular care in special situations such as children, pregnancy, and lactation (Guedj et al., 2022, Eur J Nucl Med Mol Imaging; Tu et al., 2026, AJNR).

The 2025 Aβ/Tau PET appropriateness criteria and the 2026 brain PET/CT practice parameters emphasize specific symptoms, diagnostic uncertainty, interpretive value, and personnel/equipment quality; they are **not documents universally recommending PET screening for all cognitively normal individuals** (Rabinovici et al., 2025, Alzheimers Dement; Tu et al., 2026, AJNR).

### Minimum Verifiable Record Checklist

Raw detector / list-mode data (where available), reconstructed images and software versions, radioactive tracer type and production batch, injected and residual activity, injection and scan times, decay correction, acquisition time windows, blood glucose/subject state, input function and metabolite measurements (sometimes), PET/CT or PET/MRI attenuation correction, motion correction, anatomical registration, ROIs and reference regions, PVE/PVC, SUV/SUVR/kinetic parameters and fitting residuals, analysis version, sample hierarchy, and all quality-exclusion records. **"Supported by a DOI" does not replace verifying quality standards on local equipment and study objects.**

## Representative Experiments or Applications

### 1. The Deoxyglucose Method Lays the Foundation for Brain Metabolism Imaging

Sokoloff et al. established the quantitative theory and experimental procedure for local cerebral glucose utilization in animals using \[¹⁴C]deoxyglucose and autoradiography. Phelps et al. then applied FDG and PET to the measurement of local cerebral glucose metabolism in humans and validated kinetic parameters, becoming an important technical foundation for subsequent brain metabolism imaging (Sokoloff et al., 1977, J Neurochem; Phelps et al., 1979, Ann Neurol).

**Evidence type and boundary:** The former study was not human PET, while the latter was a human method-validation study; together they support estimation of local glucose utilization under specific models, not direct measurement of instantaneous neural firing.

### 2. Cerebral Blood Flow and Oxygen Metabolism Need Not Change in Proportion During Stimulation

Classic human experiments using ^15O-labeled PET compared changes in regional cerebral blood flow and oxygen metabolism during sensory stimulation, finding that stimulation-related increases in blood flow could differ markedly from those in oxygen metabolism. This is a key counterexample distinguishing perfusion, oxidative metabolism, and other indirect activity indices (Fox & Raichle, 1986, PNAS).

**Evidence type and boundary:** Original human physiological experiment; the ratios under specific stimulation conditions should not be applied directly to all brain regions, diseases, and PET tracers.

Early comparisons of resting and task-condition functional imaging also contributed to the proposal of the "default mode" framework of brain function; however, the spatial patterns identified in this way cannot be interpreted by PET alone as a causal flow through neural networks in a particular direction (Raichle et al., 2001, PNAS).

### 3. In Vivo Dopamine Receptor and Competitive Binding Studies

Early PET work showed that radiolabeled receptor ligands could be used to study the human dopamine system in vivo. A 1994 pharmacological-challenge experiment using \[¹¹C]raclopride observed binding changes related to competition with endogenous dopamine. Subsequent methodological reviews emphasize that such changes may still involve receptor availability and kinetic factors (Wagner et al., 1983, Science; Volkow et al., 1994, Synapse; Laruelle, 2000, J Cereb Blood Flow Metab).

**Evidence type and boundary:** Original receptor/pharmacological experiments plus critical model review; competitive binding changes cannot be taken directly as the "absolute concentration of synaptic dopamine," still less can a transmitter's causal role be determined from a single image.

### 4. AD-Related FDG-PET Population Metabolic Patterns

Minoshima et al. reported glucose metabolic changes in the posterior cingulate region in early AD; Herholz et al., using FDG-PET data from multiple centers, attempted standardized analysis to distinguish patients clinically diagnosed with AD from controls. This shows that population metabolic maps can reflect some reproducible clinically relevant spatial patterns (Minoshima et al., 1997, Ann Neurol; Herholz et al., 2002, Neuroimage).

**Evidence type and boundary:** Original clinical observations and cross-center algorithm validation; population accuracy and individual differential diagnosis remain different questions, and reduced metabolism does not mean neuronal death has been directly measured.

### 5. From PiB to Pathological Validation of Amyloid PET

Klunk et al. completed early validation in humans of PiB retention related to Aβ pathology; subsequent florbetapir-PET comparisons with postmortem pathology strengthened the validity of some tracers for identifying Aβ pathology. At the same time, Aβ signals can also be observed in non-demented individuals, indicating that Aβ positivity and clinical dementia do not correspond one-to-one (Klunk et al., 2004, Ann Neurol; Pike et al., 2007, Brain; Clark et al., 2011, JAMA).

**Evidence type and boundary:** First-in-human exploration, clinical observation, and PET–pathology comparison; Aβ positivity alone cannot justify a unique cause of symptoms or inevitable future disease.

### 6. Tau PET: From Clinical Phenotype Associations to Postmortem Comparison and Methodological Counterexamples

Schöll et al. and Ossenkoppele et al. described associations between Tau PET and age, clinical symptoms, and neuroanatomical distribution in population studies; Fleisher et al.'s flortaucipir PET–postmortem comparison provided further independent support for some AD pathology grades. In 2022 Gogola et al. directly compared two Tau tracers, showing different off-target binding patterns (Schöll et al., 2016, Neuron; Ossenkoppele et al., 2016, Brain; Fleisher et al., 2020, JAMA Neurol; Gogola et al., 2022, J Nucl Med).

**Evidence type and boundary:** Multiple sets of original observations, pathological comparisons, and within-subject tracer comparisons; they support condition-dependent pathological interpretation for specific Tau tracers and also limit the inference that "all brain radioactivity retention arises from Tau."

### 7. SV2A PET as a Synapse-Related Molecular Index

Finnema et al. validated the ability of \[¹¹C]UCB-J to assess SV2A-related binding in the living human brain; Chen et al. subsequently reported reduced binding in some brain regions in an AD case–control study. The studies demonstrate that PET can extend from metabolism and Aβ to observations at the level of synapse-related proteins (Finnema et al., 2016, Sci Transl Med; Chen et al., 2018, JAMA Neurol).

**Evidence type and boundary:** Original tracer validation and clinical case–control study. Although often called "synapse density PET," what can be estimated directly is still a specific ligand–SV2A binding parameter; converting it into an absolute synapse count or inferring causal causes of symptoms requires additional evidence.

### 8. An Example of Genetic Bias in TSPO-PET

Owen et al. found that TSPO polymorphism changes the binding affinity of PBR28, showing that even if the target's biological mechanism holds, genetic differences between individuals can substantially alter ligand PET readouts (Owen et al., 2012, J Cereb Blood Flow Metab).

**Evidence type and boundary:** Molecular mechanism and genetic binding validation; TSPO is not specific to a single immune cell type, nor equivalent to all immune or neuroinflammatory activity.

### 9. PET Quantification: Small-Structure Bias, Centiloid, and Cross-Platform Validation

Hoffman et al.'s early phantom experiments directly observed partial-volume effects; Rousset et al. proposed a correction framework; Klunk et al. established the Centiloid standardization method for Aβ PET; and Catana et al.'s PET/MRI work showed that molecular and MR information can be acquired simultaneously in a single system. These studies addressed different problems of physical resolution, quantitative comparison, and cross-modal fusion, respectively (Hoffman et al., 1979, J Comput Assist Tomogr; Rousset et al., 1998, J Nucl Med; Catana et al., 2008, PNAS; Klunk et al., 2015, Alzheimers Dement).

**Evidence type and boundary:** Phantom/model validation, multicenter standardization, and equipment feasibility studies; new algorithms/equipment can reduce certain biases but cannot guarantee that all pathological and clinical conclusions automatically become more accurate.

### 10. Clinical Use: From Diagnostic Aid to Management-Plan Change

The 2013 appropriateness criteria set out specific clinical use scenarios for Aβ PET. The IDEAS project later reported that Aβ PET results were associated with subsequent changes in management plans for patients with diagnostic uncertainty; however, the study was not a causal trial of long-term outcomes determined by random allocation. The 2025 updated Aβ/Tau PET appropriateness criteria incorporated new evidence and Tau PET, replacing the earlier Aβ-only criteria (Johnson et al., 2013, Alzheimers Dement; Rabinovici et al., 2019, JAMA; Rabinovici et al., 2025, Alzheimers Dement).

**Evidence type and boundary:** Older appropriateness consensus, clinical observational studies, and newer evidence/expert consensus; "affecting management" does not mean improvement in functional or survival outcomes for all patients has been proven by randomization.

### 11. Evolution of Clinical Practice Parameters, 2022–2026

The 2022 EANM guidelines for brain FDG-PET standardized patient preparation, technical quality, quantification, and interpretation. In 2024 the AD biological diagnosis and staging workgroup updated the biomarker framework; the 2025 Aβ/Tau PET appropriateness criteria focused on when imaging has the greatest clinical value; and the 2026 cross-society brain PET/CT practice parameters further covered personnel, equipment, workflow, and radiation safety for dementia-related PET imaging (Guedj et al., 2022, Eur J Nucl Med Mol Imaging; Jack et al., 2024, Alzheimers Dement; Rabinovici et al., 2025, Alzheimers Dement; Tu et al., 2026, AJNR).

**Evidence type and boundary:** Methodological guidelines and cross-society specifications, not original experiments with new radioactive tracers, still less clinical randomized evidence that "all examinations have the same diagnostic yield."

## Relationships with Other Methods

| Method | Complementary Relationship with PET | What Cannot Be Directly Equated |
| --- | --- | --- |
| Functional MRI (fMRI) | PET can describe tracer-related molecular/metabolic spatial processes; fMRI is often used for BOLD temporal changes and functional connectivity | BOLD, FDG glucose utilization, and Aβ/Tau binding are different signals; fMRI changes cannot be converted directly into receptor numbers (Fox & Raichle, 1986, PNAS) |
| Structural MRI | Provides information on atrophy, cortex, brain-region segmentation, and registration, helping to judge PVE | MRI cannot by itself confirm the molecular binding of a radioactive tracer, and registration does not automatically remove reverse physiological inference (Rousset et al., 1998, J Nucl Med) |
| PET/CT and PET/MRI | PET/CT is often used for attenuation correction and anatomical reference; PET/MRI can observe molecular and MR-related indices simultaneously or near-simultaneously | Hybrid equipment does not mean the two modalities measure the same physiological variable (Catana et al., 2008, PNAS; Tu et al., 2026, AJNR) |
| EEG / magnetoencephalography (MEG) | Better suited to studying fast electrical activity and rhythms, while PET is better suited to a variety of molecular tracing processes | The millisecond-scale electromagnetic dynamics of EEG/MEG and the radioactivity distribution of PET cannot be directly interchanged |
| Voltage clamp / patch clamp | Can provide cellular-scale mechanistic evidence on channels, membrane potential, and synaptic currents | A PET voxel's binding signal cannot be interpreted as a direct readout of one cell's transmembrane current |
| Calcium imaging | In suitable systems, can obtain Ca²⁺ dynamics in cell populations and locally | Calcium fluorescence, glucose uptake, and receptor PET are not the same physiological readout |
| SPECT | Can also use radiopharmaceuticals to study in vivo molecular/perfusion processes | The nuclides, detection physics, typical resolution, and quantification methods differ, and clinical applicability and equipment conditions must be compared separately |
| Pathology, CSF/plasma biomarkers | Can provide mutual corroboration of the validity of PET Aβ/Tau targets and of disease state (Clark et al., 2011, JAMA; Fleisher et al., 2020, JAMA Neurol) | Pathological sampling has spatial and postmortem-delay limitations; plasma/CSF is not equivalent to a three-dimensional PET image of the corresponding brain region |
| Pharmacological / competition experiments | Can validate the specificity of receptor tracer binding and the interpretation of dynamic competition (Volkow et al., 1994, Synapse; Laruelle, 2000, J Cereb Blood Flow Metab) | A change in binding alone cannot uniquely identify whether it is due to endogenous transmitter concentration, receptor availability, or internalization mechanisms |
| Longitudinal clinical and randomized intervention studies | Help examine the value of PET indices for diagnosis, treatment stratification, and long-term outcomes (Rabinovici et al., 2019, JAMA) | Correlation, changes in management plans, or changes in molecular burden do not automatically prove that a treatment strategy improves long-term health outcomes |

## Related Nodes

- **Neural activity measurement:** functional MRI, magnetoencephalography, electroencephalography, calcium imaging, voltage clamp, cerebral blood flow measurement, functional near-infrared spectroscopy.
- **PET techniques and quantification:** PET/CT, PET/MRI, radioactive tracers, coincidence detection, tissue time–activity curves, Patlak graphical analysis, Logan graphical analysis, SUV, SUVR, binding potential, Centiloid, partial-volume effects, reference-tissue models.
- **Research objects:** glucose metabolism, neuron–astrocyte metabolic coupling, β-amyloid, Tau protein, dopamine D2 receptor, SV2A, TSPO, synaptic density.
- **Applications and reasoning:** Alzheimer's disease, biomarkers, presurgical evaluation of epilepsy, drug target occupancy, neuroinflammation, reproducibility, clinical diagnostic evidence, and causal inference.

## References

**Formatting rules:** In-text citations use `(Author et al., Year, Journal abbreviation)`; for two authors both surnames are retained, and for a single author only one. The reference table is sorted by official publication year; each entry contains the full English title, volume/issue/pages, DOI or permanent source, evidence type, and core support / inferential limitation. Some studies have different online-first and official volume years; this note uses the **official volume year** as the in-text citation year. The 2013 Aβ PET appropriateness criteria are retained as historical material and explicitly noted as superseded by the 2025 version; the 2022 EANM FDG guidelines also have an erratum (DOI: 10.1007/s00259-022-05755-3).

| In-text Citation | Authors, Year, and Paper/Source Title | Journal, Volume/Issue, and Pages | DOI/Permanent Link | Source Type | Main Support and Limitations |
| --- | --- | --- | --- | --- | --- |
| (Sokoloff et al., 1977, J Neurochem) | Sokoloff L, Reivich M, Kennedy C, et al. (1977). The \[14C]deoxyglucose method for the measurement of local cerebral glucose utilization: theory, procedure, and normal values in the conscious and anesthetized albino rat. | J Neurochem 28(5):897–916 | [DOI/Original entry](https://doi.org/10.1111/j.1471-4159.1977.tb10649.x) | Original animal metabolism method | Established the quantitative model of deoxyglucose metabolism; used \[14C] autoradiography, not direct human PET. |
| (Hoffman et al., 1979, J Comput Assist Tomogr) | Hoffman EJ, Huang SC, Phelps ME. (1979). Quantitation in positron emission computed tomography: 1. Effect of object size. | J Comput Assist Tomogr 3(3):299–308 | [DOI/Original entry](https://doi.org/10.1097/00004728-197906000-00001) | Original phantom / measurement validation | Measured the effect of finite resolution on quantification of small objects; specific recovery coefficients vary with device, size, and reconstruction. |
| (Phelps et al., 1979, Ann Neurol) | Phelps ME, Huang SC, Hoffman EJ, Selin C, Sokoloff L, Kuhl DE. (1979). Tomographic measurement of local cerebral glucose metabolic rate in humans with (F-18)2-fluoro-2-deoxy-D-glucose: validation of method. | Ann Neurol 6(5):371–388 | [DOI/Original entry](https://doi.org/10.1002/ana.410060502) | Original human model / method validation | Established quantification of human FDG cerebral glucose metabolism; relies on model assumptions including arterial input, kinetic parameters, and the lumped constant. |
| (Patlak et al., 1983, J Cereb Blood Flow Metab) | Patlak CS, Blasberg RG, Fenstermacher JD. (1983). Graphical evaluation of blood-to-brain transfer constants from multiple-time uptake data. | J Cereb Blood Flow Metab 3(1):1–7 | [DOI/Original entry](https://doi.org/10.1038/jcbfm.1983.1) | Original graphical kinetic model | Near-irreversible net uptake over a certain interval can be estimated from the graphical slope Ki; not a universal algorithm for all reversible receptor tracers. |
| (Wagner et al., 1983, Science) | Wagner HN Jr, Burns HD, Dannals RF, et al. (1983). Imaging dopamine receptors in the human brain by positron tomography. | Science 221(4617):1264–1266 | [DOI/Original entry](https://doi.org/10.1126/science.6604315) | Original human receptor PET experiment | Early in vivo study of dopamine receptor-related tracers; local uptake does not equal directly counting all receptor proteins. |
| (Fox & Raichle, 1986, PNAS) | Fox PT, Raichle ME. (1986). Focal physiological uncoupling of cerebral blood flow and oxidative metabolism during somatosensory stimulation in human subjects. | Proc Natl Acad Sci USA 83(4):1140–1144 | [DOI/Original entry](https://doi.org/10.1073/pnas.83.4.1140) | Repeated human tracer physiology experiment | Compared stimulation-induced changes in cerebral blood flow and oxidative metabolism; supports that different physiological indices cannot be conflated into the same scale of neural activity. |
| (Logan et al., 1990, J Cereb Blood Flow Metab) | Logan J, Fowler JS, Volkow ND, et al. (1990). Graphical analysis of reversible radioligand binding from time-activity measurements applied to \[N-11C-methyl]-(-)-cocaine PET studies in human subjects. | J Cereb Blood Flow Metab 10(5):740–747 | [DOI/Original entry](https://doi.org/10.1038/jcbfm.1990.127) | Original reversible-ligand kinetic model | Provides Logan graphical distribution-volume estimates; limited by reversible equilibrium, input function, noise, and analysis time window. |
| (Volkow et al., 1994, Synapse) | Volkow ND, Wang GJ, Fowler JS, et al. (1994). Imaging endogenous dopamine competition with \[11C]raclopride in the human brain. | Synapse 16(4):255–262 | [DOI/Original entry](https://doi.org/10.1002/syn.890160402) | Original human pharmacological-challenge / PET study | Competitive binding changes provide dynamic clues about the dopamine system; the change is not a direct measurement of absolute synaptic dopamine concentration. |
| (Lammertsma & Hume, 1996, Neuroimage) | Lammertsma AA, Hume SP. (1996). Simplified reference tissue model for PET receptor studies. | Neuroimage 4(3):153–158 | [DOI/Original entry](https://doi.org/10.1006/nimg.1996.0066) | Original receptor kinetic method | The reference-tissue model can estimate binding potential without arterial input under applicable conditions; the reference region should nearly lack specific binding. |
| (Minoshima et al., 1997, Ann Neurol) | Minoshima S, Giordani B, Berent S, Frey KA, Foster NL, Kuhl DE. (1997). Metabolic reduction in the posterior cingulate cortex in very early Alzheimer's disease. | Ann Neurol 42(1):85–94 | [DOI/Original entry](https://doi.org/10.1002/ana.410420114) | Original clinical FDG-PET study | Observed early AD-related metabolic reduction in the posterior cingulate; the population pattern is not sufficient by itself for individual diagnosis. |
| (Rousset et al., 1998, J Nucl Med) | Rousset OG, Ma Y, Evans AC. (1998). Correction for partial volume effects in PET: principle and validation. | J Nucl Med 39(5):904–911 | [Permanent entry](https://pubmed.ncbi.nlm.nih.gov/9591599/) | Phantom / simulation validation | Proposed and validated MRI-segmentation-based partial-volume correction; registration and segmentation errors in real imaging can be amplified. |
| (Laruelle, 2000, J Cereb Blood Flow Metab) | Laruelle M. (2000). Imaging synaptic neurotransmission with in vivo binding competition techniques: a critical review. | J Cereb Blood Flow Metab 20(3):423–451 | [DOI/Original entry](https://doi.org/10.1097/00004647-200003000-00001) | Critical methodological review | Reviews evidence and counterexamples for neurotransmitter competitive-ligand PET; mechanisms such as receptor internalization may make simple competition explanations insufficient. |
| (Raichle et al., 2001, PNAS) | Raichle ME, MacLeod AM, Snyder AZ, Powers WJ, Gusnard DA, Shulman GL. (2001). A default mode of brain function. | Proc Natl Acad Sci USA 98(2):676–682 | [DOI/Original entry](https://doi.org/10.1073/pnas.98.2.676) | Cross-imaging study / theoretical synthesis | Resting-state versus task differences provide background for the default-mode concept; a particular PET metabolic map cannot be interpreted as a complete causal network. |
| (Herholz et al., 2002, Neuroimage) | Herholz K, Salmon E, Perani D, et al. (2002). Discrimination between Alzheimer dementia and controls by automated analysis of multicenter FDG PET. | Neuroimage 17(1):302–316 | [DOI/Original entry](https://doi.org/10.1006/nimg.2002.1208) | Multicenter case–control / algorithm evaluation | Standardized analysis revealed a hypometabolic pattern in the AD group; multicenter resolution and sample selection affect generalization across populations. |
| (Klunk et al., 2004, Ann Neurol) | Klunk WE, Engler H, Nordberg A, et al. (2004). Imaging brain amyloid in Alzheimer's disease with Pittsburgh Compound-B. | Ann Neurol 55(3):306–319 | [DOI/Original entry](https://doi.org/10.1002/ana.20009) | First original human amyloid PET study | Provided a direct in vivo study of PiB brain amyloid binding imaging; binding positivity alone does not explain symptoms or prognosis. |
| (Barros et al., 2005, Trends Neurosci) | Barros LF, Porras OH, Bittner CX. (2005). Why glucose transport in the brain matters for PET. | Trends Neurosci 28(3):117–119 | [DOI/Original entry](https://doi.org/10.1016/j.tins.2005.01.002) | Perspective / mechanistic hypothesis | Emphasizes the potential influence of brain glucose transport and glial cells; a contested mechanistic view that cannot be written as the fully established source. |
| (Innis et al., 2007, J Cereb Blood Flow Metab) | Innis RB, Cunningham VJ, Delforge J, et al. (2007). Consensus nomenclature for in vivo imaging of reversibly binding radioligands. | J Cereb Blood Flow Metab 27(9):1533–1539 | [DOI/Original entry](https://doi.org/10.1038/sj.jcbfm.9600493) | International methodological nomenclature consensus | Standardizes the naming and interpretive assumptions of parameters such as VT and BP\_ND; unified terminology does not mean physiological specificity has been proven for every tracer class. |
| (National Research Council, 2007, NAP) | National Research Council / Institute of Medicine. (2007). Advancing Nuclear Medicine Through Innovation. | National Academies Press, Washington, DC | [Permanent entry](https://nap.nationalacademies.org/catalog/11985/advancing-nuclear-medicine-through-innovation) | Authoritative scientific assessment report | Reviews PET coincidence detection, positron annihilation, and nuclear medicine infrastructure; explaining physical principles is not equivalent to efficacy research in brain disease. |
| (Nehlig & Coles, 2007, Glia) | Nehlig A, Coles JA. (2007). Cellular pathways of energy metabolism in the brain: is glucose used by neurons or astrocytes? | Glia 55(12):1238–1250 | [DOI/Original entry](https://doi.org/10.1002/glia.20376) | Review of cellular metabolic mechanisms | Emphasizes that FDG lacks the cellular resolution to distinguish glucose utilization by neurons from that by astrocytes. |
| (Pike et al., 2007, Brain) | Pike KE, Savage G, Villemagne VL, et al. (2007). Beta-amyloid imaging and memory in non-demented individuals: evidence for preclinical Alzheimer's disease. | Brain 130(11):2837–2844 | [DOI/Original entry](https://doi.org/10.1093/brain/awm238) | Observational study in non-demented individuals | Some individuals whose cognition does not meet dementia criteria also have Aβ deposits associated with memory differences; positivity cannot directly imply inevitable progression to dementia. |
| (Catana et al., 2008, PNAS) | Catana C, Procissi D, Wu Y, et al. (2008). Simultaneous in vivo positron emission tomography and magnetic resonance imaging. | Proc Natl Acad Sci USA 105(10):3705–3710 | [DOI/Original entry](https://doi.org/10.1073/pnas.0711622105) | Original technical demonstration of a PET/MRI system | Verified the technical possibility of acquiring PET and MR data simultaneously; system integration is not proof of consistency between blood-flow and molecular indices. |
| (Clark et al., 2011, JAMA) | Clark CM, Schneider JA, Bedell BJ, et al. (2011). Use of Florbetapir-PET for Imaging β-Amyloid Pathology. | JAMA 305(3):275–283 | [DOI/Original entry](https://doi.org/10.1001/jama.2010.2008) | Original PET–postmortem pathology comparison | Supports the association between florbetapir and pathological Aβ burden; sampling timing and pathology-burden criteria limit generalization. |
| (Owen et al., 2012, J Cereb Blood Flow Metab) | Owen DR, Yeo AJ, Gunn RN, et al. (2012). An 18-kDa translocator protein (TSPO) polymorphism explains differences in binding affinity of the PET radioligand PBR28. | J Cereb Blood Flow Metab 32(1):1–5 | [DOI/Original entry](https://doi.org/10.1038/jcbfm.2011.147) | Genetic polymorphism / ligand-binding validation | TSPO ligand affinity is affected by genotype; TSPO signals cannot in all cases be equated with specific immune-cell activity. |
| (Johnson et al., 2013, Alzheimers Dement) | Johnson KA, Minoshima S, Bohnen NI, et al. (2013). Appropriate use criteria for amyloid PET: a report of the Amyloid Imaging Task Force, the Society of Nuclear Medicine and Molecular Imaging, and the Alzheimer's Association. | Alzheimers Dement 9(1):e1–e16 | [DOI/Original entry](https://doi.org/10.1016/j.jalz.2013.01.002) | 2013 older clinical appropriateness consensus | Describes the recommended scenarios and evidence scope of the earlier version; superseded by the 2025 appropriateness criteria. |
| (Cole et al., 2014, Curr Top Med Chem) | Cole EL, Stewart MN, Littich R, Hoareau R, Scott PJH. (2014). Radiosyntheses using fluorine-18: the art and science of late stage fluorination. | Curr Top Med Chem 14(7):875–900 | [DOI/Original entry](https://doi.org/10.2174/1568026614666140202205035) | Radiochemistry technique review | Verifies physical half-lives of common PET nuclides and radiochemical supply constraints; provides no clinical diagnostic conclusions. |
| (Catana, 2015, Semin Nucl Med) | Catana C. (2015). Motion correction options in PET/MRI. | Semin Nucl Med 45(3):212–223 | [DOI/Original entry](https://doi.org/10.1053/j.semnuclmed.2015.01.001) | Review of PET motion-artifact methods | Analyzes the effect of head motion on PET/MR and PET reconstruction; motion correction has registration and implementation limits. |
| (Klunk et al., 2015, Alzheimers Dement) | Klunk WE, Koeppe RA, Price JC, et al. (2015). The Centiloid Project: standardizing quantitative amyloid plaque estimation by PET. | Alzheimers Dement 11(1):1–15.e4 | [DOI/Original entry](https://doi.org/10.1016/j.jalz.2014.07.003) | Multicenter quantitative standardization scheme | Centiloid helps standardize Aβ PET and enable cross-tracer mapping; it still depends on a calibration chain and cannot eliminate all scanner differences. |
| (Finnema et al., 2016, Sci Transl Med) | Finnema SJ, Nabulsi NB, Eid T, et al. (2016). Imaging synaptic density in the living human brain. | Sci Transl Med 8(348):348ra96 | [DOI/Original entry](https://doi.org/10.1126/scitranslmed.aaf6667) | Original translational study of an SV2A tracer | Demonstrates \[11C]UCB-J as an in vivo binding index related to the synaptic vesicle protein SV2A; synapses cannot be counted directly from a single image. |
| (Ossenkoppele et al., 2016, Brain) | Ossenkoppele R, Schonhaut DR, Schöll M, et al. (2016). Tau PET patterns mirror clinical and neuroanatomical variability in Alzheimer's disease. | Brain 139(5):1551–1567 | [DOI/Original entry](https://doi.org/10.1093/brain/aww027) | Independent clinical-phenotype–PET observational study | Tau PET patterns are associated with clinical phenotype differences; correlation and tracer physical limitations must be distinguished. |
| (Schöll et al., 2016, Neuron) | Schöll M, Lockhart SN, Schonhaut DR, et al. (2016). PET Imaging of Tau Deposition in the Aging Human Brain. | Neuron 89(5):971–982 | [DOI/Original entry](https://doi.org/10.1016/j.neuron.2016.01.028) | Original human Tau PET study | Shows Tau-related radioactivity distribution associated with age and cognitive status; cannot avoid off-target binding and pathological validation. |
| (Lammertsma, 2017, J Nucl Med) | Lammertsma AA. (2017). Forward to the Past: The Case for Quantitative PET Imaging. | J Nucl Med 58(7):1019–1024 | [DOI/Original entry](https://doi.org/10.2967/jnumed.116.188029) | Perspective/review on PET quantification methods | Argues for the respective applicability of dynamic quantification and simplified uptake ratios; SUV cannot be treated as a tracer kinetic parameter. |
| (Chen et al., 2018, JAMA Neurol) | Chen MK, Mecca AP, Naganawa M, et al. (2018). Assessing Synaptic Density in Alzheimer Disease With [[TBF-BS/EN/02_Research Objects and Scales/Subcellular Structures and Synapses/Synaptic Vesicle\|Synaptic Vesicle]] Glycoprotein 2A Positron Emission Tomographic Imaging. | JAMA Neurol 75(10):1215–1224 | [DOI/Original entry](https://doi.org/10.1001/jamaneurol.2018.1836) | Original clinical SV2A case–control study | Reduced UCB-J binding in some regions of the AD sample; an SV2A-related index, not a direct measurement of synapse number. |
| (Dienel, 2019, Physiol Rev) | Dienel GA. (2019). Brain Glucose Metabolism: Integration of Energetics with Function. | Physiol Rev 99(1):949–1045 | [DOI/Original entry](https://doi.org/10.1152/physrev.00062.2017) | Systems physiology review / competing models | Both neurons and glia participate in glucose metabolism, and the specific substrate-transport mechanisms are debated; FDG cannot distinguish cellular sources by itself. |
| (Rabinovici et al., 2019, JAMA) | Rabinovici GD, Gatsonis C, Apgar C, et al. (2019). Association of Amyloid Positron Emission Tomography With Subsequent Change in Clinical Management Among Medicare Beneficiaries With Mild Cognitive Impairment or Dementia. | JAMA 321(13):1286–1294 | [DOI/Original entry](https://doi.org/10.1001/jama.2019.2000) | IDEAS multicenter before–after observational study | Scan results were associated with subsequent changes in clinical management plans; the single-arm design cannot prove better long-term patient outcomes. |
| (Fleisher et al., 2020, JAMA Neurol) | Fleisher AS, Pontecorvo MJ, Devous MD Sr, et al. (2020). Positron Emission Tomography Imaging With \[18F]flortaucipir and Postmortem Assessment of Alzheimer Disease Neuropathologic Changes. | JAMA Neurol 77(7):829–839 | [DOI/Original entry](https://doi.org/10.1001/jamaneurol.2020.0528) | Tau PET–postmortem pathology validation | Supports identifying certain AD tau pathology grades in specific cases and under specific reading rules; there was a 2023 figure/table erratum, and extrapolation to early disease stages is limited. |
| (Gogola et al., 2022, J Nucl Med) | Gogola A, Minhas DS, Villemagne VL, et al. (2022). Direct Comparison of the Tau PET Tracers 18F-Flortaucipir and 18F-MK-6240 in Human Subjects. | J Nucl Med 63(1):108–116 | [DOI/Original entry](https://doi.org/10.2967/jnumed.120.254961) | Direct within-subject comparison of two Tau PET tracers | The two Tau tracers differ in off-target distribution in the choroid plexus, striatum, and meninges; the sample is limited. |
| (Guedj et al., 2022, Eur J Nucl Med Mol Imaging) | Guedj E, Varrone A, Boellaard R, et al. (2022). EANM procedure guidelines for brain PET imaging using \[18F]FDG, version 3. | Eur J Nucl Med Mol Imaging 49:632–651 | [DOI/Original entry](https://doi.org/10.1007/s00259-021-05603-w) | EANM brain FDG-PET practice guidelines | Recommendations for brain FDG acquisition, preparation, reconstruction, and reading; a separate erratum was published in 2022, and guidelines cannot be treated as disease causal research. |
| (Jack et al., 2024, Alzheimers Dement) | Jack CR Jr, Andrews JS, Beach TG, et al. (2024). Revised criteria for diagnosis and staging of Alzheimer's disease: Alzheimer's Association Workgroup. | Alzheimers Dement 20(8):5143–5169 | [DOI/Original entry](https://doi.org/10.1002/alz.13859) | Disease biomarker criteria / workgroup consensus | Sets out the biological definition and staging framework of AD; not an independent clinical instruction for treating each patient or interpreting a single PET scan. |
| (Rabinovici et al., 2025, Alzheimers Dement) | Rabinovici GD, Knopman DS, Arbizu J, et al. (2025). Updated appropriate use criteria for amyloid and tau PET: A report from the Alzheimer's Association and Society for Nuclear Medicine and Molecular Imaging Workgroup. | Alzheimers Dement 21(1):e14338 | [DOI/Original entry](https://doi.org/10.1002/alz.14338) | 2025 appropriateness criteria / literature review + expert consensus | Replaces the 2013 version and incorporates Tau PET; depends on clinical questions and the premise of possible management change, and does not advocate universal screening of asymptomatic individuals. |
| (Tu et al., 2026, AJNR) | Tu RK, Esposito G, Agarwal A, et al. (2026). ACR–ACNM–ASNR–SNMMI Practice Parameter for the Performance of Brain PET/CT Imaging in Dementia. | AJNR Am J Neuroradiol 47(2):269–280 | [DOI/Original entry](https://doi.org/10.3174/ajnr.A9105) | 2026 cross-society brain PET/CT practice parameter | Updates technical, personnel, indication, quality, and safety matters; a practice specification, not randomized efficacy validation for every tracer. |

### Evidence Stratification and Research Controversies

- **Fairly stable physical and technical foundation:** Positron-emitting nuclides, coincidence detection, and corrected reconstruction can yield the in vivo tracer-related radioactivity distribution; there is a modelable physical relationship between PET images and raw coincidence events (National Research Council, 2007, NAP; Hoffman et al., 1979, J Comput Assist Tomogr).

- **Fairly stable but explicitly model-dependent quantitative pathways:** FDG glucose utilization estimation, Patlak, Logan, reference-tissue models, and their parameter nomenclature all have theoretical and multiple experimental support; they are not "direct numerical values" independent of input functions, tracer kinetics, and reference-tissue conditions (Phelps et al., 1979, Ann Neurol; Patlak et al., 1983, J Cereb Blood Flow Metab; Innis et al., 2007, J Cereb Blood Flow Metab).

- **Biomarker interpretation supported by pathological comparison:** Some Aβ and Tau PET tracers have human PET–pathology comparisons; however, positive results alone cannot explain the cause of symptoms, future incidence, or treatment benefit, and off-target binding must be distinguished (Clark et al., 2011, JAMA; Fleisher et al., 2020, JAMA Neurol; Gogola et al., 2022, J Nucl Med).

- **FDG cellular source with competing explanations still open:** Both neurons and astrocytes participate in brain metabolism and in the energy supply related to neural activity; their relative contributions and the glucose–lactate metabolic pathway remain debated under different states; PET tissue voxels cannot resolve this controversy independently (Barros et al., 2005, Trends Neurosci; Nehlig & Coles, 2007, Glia; Dienel, 2019, Physiol Rev).

- **SV2A and TSPO are molecular proxy indices at different levels:** SV2A binding can reflect synapse-related proteins, while TSPO binding is affected by genotype and cell state; neither directly counts all synapses or all "inflammatory cells" (Owen et al., 2012, J Cereb Blood Flow Metab; Finnema et al., 2016, Sci Transl Med).

- **Guidelines and clinical-impact studies must be strictly distinguished:** The 2025 Aβ/Tau PET AUC and the 2026 brain PET/CT practice parameter are professional specifications; the IDEAS management changes are observational study results and cannot replace randomized causal tests of disease outcomes (Rabinovici et al., 2019, JAMA; Rabinovici et al., 2025, Alzheimers Dement; Tu et al., 2026, AJNR).

- [ ] Review the special interpretation of PET as a "neural activity measurement" category: it more accurately covers **molecular/metabolic and some indirect measurement of neural activity**, and not all PET tracers should be called neural activity measurements.

- [ ] Check the 2026 guideline against the official volume/issue; examine the erratum issued for the 2022 Guedj guideline (https://doi.org/10.1007/s00259-022-05755-3) and the figure/table erratum of the Fleisher 2020 paper.
