---
publish: true
aliases:
  - Electrocorticography grid electrode
  - ECoG grid
  - Subdural strip electrode
  - Cortical grid and strip electrodes
  - 硬膜下网格电极
  - 皮层脑电条带
title: ECoG Grids and Strip Electrodes
description: Grid and strip electrodes used for cortical surface EEG recording, clinical functional localization, and specific stimulation applications, covering anatomical location, contact geometry, signal interfaces, models and regulatory scope, human BCI evidence, and clinical risks.
created: 2026-12-19T06:26:15.268Z
---

# ECoG Grids and Strip Electrodes

> **One-sentence introduction:** ECoG grid and strip electrodes are intracranial surface neural interfaces that integrate multiple conductive contacts on a sheet-like or strip-like support structure. They can record electrocorticography (ECoG), and some models are also used for cortical functional localization and stimulation under specified conditions (Branco et al., 2023, Eur. J. Neurosci.; FDA, 2020, K191186).

## Quick Understanding

Grid electrodes typically provide multiple sampling locations across the cortical surface in a two-dimensional matrix, while strip electrodes typically cover a more elongated region in a single-column or narrow-strip configuration. Both obtain neural signals from the potential difference between a recording contact and a reference, and do not require the multiple penetrating microwires of a classic Utah array. Conventional clinical subdural grids and strips can be used for invasive evaluation of drug-resistant epilepsy and intraoperative functional localization; specific research grids and strips are also used in motor, speech, and long-term communication brain–computer interfaces.

"Surface recording" describes the functional relationship between the electrode and brain tissue and does not mean noninvasive. Grids and strips must be matched to actual intracranial anatomy and tissue-safety conditions; epidural versus subdural structures, short-term clinical monitoring versus long-term BCI research, must not be conflated (Branco et al., 2023, Eur. J. Neurosci.; Arya et al., 2013, Epilepsia).

## Device Definition and Function

| Object | Function and boundary |
| --- | --- |
| Grid electrode | Samples a region with a two-dimensional contact layout; actual shapes can be rectangular, split, or other structures. |
| Strip electrode | Arranges contacts along a more elongated structure, usually a single column, but can also have different branches and tail forms. |
| Subdural ECoG | Electrodes located below the dura, near the brain surface. |
| Epidural ECoG | Electrodes located outside the dura; the dura and other media alter potential coupling. |
| High-density ECoG | Uses denser center spacing and generally smaller contacts than conventional grids; there is no unified specification determined by channel count alone. |
| μECoG | Places greater emphasis on micro-contacts, local spatial sampling, and thin-film/multiplexing techniques; density and electronics metrics should be maintained independently. |
| SEEG depth electrode | Provides multiple deep contacts along a probe inserted into the brain, distinct from surface grids. |
| Stimulator, amplifier, and acquisition system | Provide external stimulation, measurement, digitization, and data-processing functions; cannot be replaced by the electrode structure itself. |

Source: (Branco et al., 2023, Eur. J. Neurosci.; Volkova et al., 2019, Front. Neuroinform.; Ad-Tech, consulted 2026, Subdural Electrodes).

This node centers on conventional surface grids and strips and their high-density clinical research variants. There is technological continuity between μECoG and ordinary high-density ECoG, but this node does not repeat transistor designs of micro active matrices; materials and mechanical techniques for stretchable electrodes are also maintained in adjacent nodes.

### Geometry Selection for Grids and Strips

| Layout category | Engineering significance | Limitation |
| --- | --- | --- |
| Rectangular grid | Provides two-dimensional spatial sampling, supporting local activity distribution and localization. | Actual conformity is constrained by brain-surface curvature, blood vessels, and structures. |
| Single-column strip | Samples continuously along one direction; interconnects can be concentrated in a narrow region. | Lateral coverage is limited and cannot be equated with a two-dimensional grid. |
| Multiple strips or split grid | Supports coverage of multiple elongated regions or irregular geometries. | Position, reference, and channel relationships of each branch must be preserved. |
| Double-sided electrode | Provides contact surfaces to tissue on both sides in specific designs. | Double-sided electrodes do not mean all models support independent double-sided recording. |
| High-density grid | Increases spatial observation within a limited area. | Lead count, impedance, data, and clinical conformity requirements increase. |

Source: (Ad-Tech, consulted 2026, Subdural Electrodes; FDA, 2020, K191186; Branco et al., 2023, Eur. J. Neurosci.). Layout selection is an actual clinical and research decision and cannot replace surgical planning with a geometry table.

## Physical Structures and Operating Principles

### Multicontact Sheet Structure

| Component | Engineering responsibility |
| --- | --- |
| Conductive disc or other forms of electrode contacts | Provide an electrochemical interface with the cortex or adjacent tissue medium. |
| Flexible insulating carrier | Fix relative contact positions, insulate interconnects, and accommodate a range of curvature. |
| Contact window | Preserves exposed conductive area in contact with tissue. |
| Leads and thin-film interconnects | Route electrical signals of each contact to the connection end. |
| Tail and strain relief | Connect to external or implanted electronics and provide a degree of mechanical transition. |
| Contact markers and connectors | Facilitate identification of channels, numbering, and device matching. |
| Reference and auxiliary interfaces | Define the potential measurement reference or provide additional observations; specific configurations vary by system. |

The Ad-Tech K191186 regulatory summary describes contacts sandwiched between silicone elastomer layers, with contact materials of platinum/iridium or stainless steel. Product pages use the simplified terms platinum or stainless steel; the specific alloy composition of a given model cannot be determined from the web description alone. Research high-density grids may also use thin-film structures; this node does not assume all grids have the same total thickness, insulating material, and contact exposure area (Ad-Tech, consulted 2026, Subdural Electrodes; FDA, 2020, K191186).

### ECoG Signal Origin

What ECoG directly measures is the extracellular voltage of the electrode relative to a reference. Signals arise from multiple neural current sources conducted through tissue and body fluid, and can often reveal slow potential shifts, rhythmic oscillations, event-related responses, and broadband activity. Because electrodes are relatively close to the brain surface, some skull- and scalp-related spatial smoothing and attenuation can be reduced, but tissue volume conduction, superposition of different neural sources, and reference dependence remain.

In a continuous model of a homogeneous, linear, quasistatic conducting medium, if the current source density is $s(\mathbf r,t)$, the potential relationship can be described by:

$$
\nabla\cdot(\sigma\nabla\phi)=-s
$$

where $\sigma$ is conductivity (S/m), $\phi$ is electric potential (V), and $s$ is the volume current source density (A/m³) defined according to sign convention. This equation requires given boundaries and source distribution; the multilayer structure, anisotropy, and complex geometry of real brain tissue cannot be described by a constant conductivity alone. Inferring intracranial source locations from surface potentials is an inverse problem requiring additional assumptions, and the tissue directly beneath an electrode need not be the only signal source.

Electrodes at different locations may observe the same neural activity together. High amplitude or high-frequency band power need not equal an increased number of local neurons at a given electrode. Conventional ECoG is mainly used for population electrical activity and should not be treated as a standard single-neuron spike array (Volkova et al., 2019, Front. Neuroinform.).

### Contact Size, Pitch, and Coverage

For a circular exposed site with actual exposed diameter $d$, the ideal geometric area is:

$$
A=\frac{\pi d^2}{4}
$$

$d$ and $A$ use corresponding length and area units. This area is not equal to the electrochemically effective area. Manufacturers may list metal disc diameter, insulating window diameter, and overall contact outer diameter separately; these three must not be mixed.

For a uniform regular grid with $m$ rows and $n$ columns and center spacing $p_x,p_y$ in the two directions, the first-to-last site center spans are $(m-1)p_x$ and $(n-1)p_y$ respectively (defined by coordinate direction). For example, an ideal 8×8, 10 mm center-pitch grid has a center span of 70×70 mm, excluding contact radius, edges, and tail structures. Actual brain-surface curvature makes distances in a two-dimensional unfolded diagram differ from path distances along the tissue surface.

Reducing contact area and spacing can change spatial averaging and sampling density, but increases engineering pressure on routing and local impedance. Branco et al. (2023) characterized traditional clinical electrodes with 10 mm spacing and approximately 2–5 mm exposed diameter, and classified some smaller-contact designs with spacing no greater than 4 mm as high-density grids. This classification comes from a review context and is not a mandatory threshold for all manufacturers or studies.

### Epidural versus Subdural Recording

Epidural recording retains the dura as a partial tissue-isolation interface; subdural recording places electrodes closer to the brain surface. Actual signal differences are affected by dural thickness and electrical properties, cerebrospinal fluid, contact, brain region, and frequency band. Electrode size, task, and reference configurations also differ across studies.

Branco et al. (2023) treated signal quality and complications as important dimensions for comparing the two locations. Recording location alone cannot establish that one approach is always better or safer in all cases; selection must combine intended use, complete structure, and long-term evidence. In particular, event rates from short-term subdural monitoring cannot be directly transferred to chronic epidural BCI.

### Electrode Interface and Measurement Reference

The electrode–tissue interface has frequency-dependent impedance. Impedance changes can arise from surface state, tissue contact, connection damage, leakage, and reference changes. Conventional macroelectrodes and micro-contacts have different areas and interface characteristics, and all recording frequency bands should not be evaluated solely by a single 1 kHz impedance.

Let the recordings of two contacts relative to a common reference be $v_i=\phi_i-v_r$ and $v_j=\phi_j-v_r$. If measurements are synchronous and share the same reference, under ideal conditions the bipolar difference is:

$$
v_{ij}=v_i-v_j=\phi_i-\phi_j
$$

where each voltage is in V. Bipolar differencing changes the spatial measurement meaning of the signal, may remove a portion of common signal, and may also weaken genuine widespread activity. A common-average reference depends on the composition of included channels and data quality. Spectra, coherence, and amplitudes under different references cannot be compared unconditionally.

The electrode itself does not provide gain, sampling rate, or digital filtering. The input impedance, input-referred noise, dynamic range, common-mode rejection, and synchronization of the complete acquisition system determine the truly observable signal. Stimulation artifacts can overload the amplifier, and subsequent digital processing cannot automatically recover neural information lost during overload.

### Distinct Boundaries of Recording and Cortical Stimulation

Clinical functional localization can combine electrical stimulation and physiological responses to establish relationships between specific regions and functions. Whether a recording electrode can be used for stimulation depends on product labeling, contact material, exposed area, output device, and intended use. Recording good signals does not mean continuous stimulation is permissible.

Electrode electrical continuity, voltage response during stimulation, and tissue risk are different metrics. The regulatory comparison table for Ad-Tech K191186 explicitly limits stimulation to uses supporting brain functional localization and states it is not for continuous stimulation; the permission for this temporary electrode cannot be generalized to long-term therapeutic neuromodulation (FDA, 2020, K191186).

## Key Technical Specifications and Performance

### Metric System

| Parameter or metric | Unit / expression | Verification conditions |
| --- | --- | --- |
| Contact count and arrangement | count, rows/columns, shape | Distinguish actual electrodes from missing grid positions. |
| Contact size and window | mm, mm² | Distinguish metal outer diameter from exposed recording area. |
| Center spacing and coverage | mm, cm² | Distinguish center span, carrier area, and actual brain-region coverage. |
| Carrier material and thickness | material, mm | Record complete structure and tissue-contact material. |
| Impedance and interconnect resistance | Ω | Separate electrode interface from lead resistance; specify frequency and medium. |
| Insulation and crosstalk | Ω, A, dB, etc. | Specify test paths, state, and frequency. |
| Electrode numbering and connector | model, mapping | Verify reference and matched equipment. |
| Recording bandwidth and sampling | Hz, S/s | Belongs to complete acquisition-chain configuration. |
| Implant duration | d, months, years | Distinguish regulatory applicable duration from research observation time. |
| Safety and functional events | count, proportion, follow-up | Distinguish surgery-, tissue-, electrode-, and connection-related events. |

### Conventional Ad-Tech Subdural Electrode Product Family

| Parameter or metric | Value / range and unit | Model and test conditions | Nature of value | Source |
| --- | --- | --- | --- | --- |
| Grid contact size | 4 mm | Official conventional grid product description | Manufacturer nominal | Ad-Tech, consulted 2026, Subdural Electrodes |
| Grid pitch | 10 mm | Conventional product family | Manufacturer nominal | Ibid. |
| Conventional strip width | 8 mm | Official strip product description | Manufacturer nominal | Ibid. |
| Narrow-body strip width | 6 mm | Narrow-Body variant | Manufacturer nominal | Ibid. |
| Conventional strip pitch | 10 mm | Official strip product description | Manufacturer nominal | Ibid. |
| Contact material | Platinum/iridium or stainless steel | K191186 technical comparison table | Regulatory material | FDA, 2020, K191186 |
| Carrier body surface area | no more than 138 cm² | K191186 covered product family, not a single contact | Regulatory material | Ibid. |
| Conditions of use | sterile, single use; temporary, less than 30 days | K191186 scope | Regulatory material | Ibid. |

The manufacturer page also lists contoured grids, double-sided interhemispheric electrodes, split grids, and various tail configurations. Clear fields of the product family are recorded here; the 4 mm nominal contact is not automatically defined as exposed diameter, nor is it inferred that all grids have the same contact count. The webpage describes long-term monitoring as up to 29 days, consistent with the regulatory document's less-than-30-day wording; neither is a chronic BCI authorization.

### Research High-Density Grids and Strips

| Parameter or metric | Value / range and unit | Model and test conditions | Nature of value | Source |
| --- | --- | --- | --- | --- |
| Electrode count and layout | 128, 16×8 | Moses et al. speech BCI custom PMT grid | Human study configuration | Moses et al., 2021, N. Engl. J. Med. |
| Center spacing | 4 mm | Same grid | Human study geometry | Ibid. |
| Dimensions | 67×35×0.51 mm | Same grid | Human study geometry | Ibid. |
| Electrode count | 253 | Metzger et al. custom PMT grid | Human study configuration | Metzger et al., 2023, Nature |
| Center spacing | 3 mm | Same grid | Human study geometry | Ibid. |
| Exposed recording contact diameter | 1 mm | Same grid | Human study geometry | Ibid. |
| Contact outer diameter | 2 mm | Same grid | Human study geometry | Ibid. |
| Strip count and contact count | 4 strips, 4 contacts each | Vansteensel et al. ALS study, Resume II | Human study configuration | Vansteensel et al., 2016, N. Engl. J. Med. |
| Strip contact and spacing | 4 mm, 10 mm | Same study | Human study geometry | Ibid. |
| Strips connected to implanted recorder | 2 strips | 2 others kept as backup | Human study configuration | Ibid. |

PMT custom research arrays do not belong to the Ad-Tech product family above. Resume II was originally designed for spinal cord stimulation and was used in this specific study for cortical surface recording; it cannot be inferred from this that all spinal cord stimulation electrodes are approved for cortical BCI. The number of implanted strips, the paths connected to the recorder, and the contacts actually used for decoding are all different.

## Interfaces and Conditions of Use

- Anatomical and tissue interface: Preserve epidural/subdural position, actual brain region, and contact orientation. Recording location should be based on corresponding imaging and professional localization evidence, not only on a planar template.
- Electrical interface: Verify electrode model, numbering, actual connections, reference, and matched acquisition system; identical contact sizes do not mean connection compatibility.
- Recording and stimulation interfaces: Distinguish the data-acquisition chain from the output stimulation chain; preserve actual indications, operating state, and artifact information.
- Mechanical interface: Record the relationship among grid, strip, tail, and external connection structures, attending to relative motion, local load, and connection reliability.
- Spatial and data interface: Preserve channel coordinates, recording time, sampling rate, filtering, bad channels, reference, and localization error; reconstructions under different references cannot be merged unconditionally.
- Safety and maintenance: Verify sterility, permitted duration of use, matched equipment, and MRI compatibility against the approved label. Single-use or short-term electrodes must not be repurposed as long-term devices.
- Clinical and research validation: Use under appropriate ethical and regulatory conditions; this node does not provide surgical localization, implantation, explantation, wiring, or stimulation parameter procedures.

## Relationship to Brain–Computer Interfaces

Cortical surface grids and strips provide observations of population electrical activity related to movement, speech, sensation, and so on, and are suitable for establishing mappings between brain states and external functions. They have different spatial sampling characteristics from penetrating arrays: macroelectrodes emphasize population activity and regional coverage, while penetrating electrodes can record more local extracellular spikes directly. The relative merits of the two architectures must be judged in light of specific goals, hardware, neural signals, and system evidence.

| Scenario | Electrode role | Evaluation boundary |
| --- | --- | --- |
| Epilepsy-related monitoring | Observe activity in different cortical regions. | Clinical localization and risk require professional judgment and are not equivalent to BCI. |
| Functional localization | Record responses related to movement, language, or sensation; some models support specified stimulation. | Localization results and safety depend on complete clinical conditions. |
| Motor BCI | Provide movement-related rhythms and broadband activity. | Online control, generalization, and long-term stability must be verified. |
| Speech BCI | Capture speech-related cortical activity. | Distinguish phonemes, words, sentences, real-time speed, and error rate. |
| Long-term communication BCI | Serve as the implanted signal readout end. | Must be evaluated together with power supply, telemetry, packaging, and usage burden. |

Source: (Volkova et al., 2019, Front. Neuroinform.; Moses et al., 2021, N. Engl. J. Med.; Metzger et al., 2023, Nature; Vansteensel et al., 2016, N. Engl. J. Med.).

The clinical localization use of macro grids does not mean they have validated all requirements for a long-term neural prosthesis. Communication performance is determined not only by electrode density but also by signal location, disease state, training, models, language priors, and task-evaluation conditions.

## Performance Validation and Research Evidence

### 128-Channel Speech Neuroprosthesis

Moses et al. (2021) conducted a long-term speech BCI study in a participant with anarthria and severe paralysis after brainstem stroke, using a 128-contact surface grid with a percutaneous connection device combined with neural decoding and a language model. Under a 50-word vocabulary condition, a median real-time sentence decoding rate of 15.2 words/min and a median word error rate of 25.6% were reported; the study lasted 81 weeks.

This study is single-case feasibility evidence for a specific population, not a universal output rate for a 128-contact grid. Word error rate includes insertion, deletion, and substitution errors and cannot be directly interchanged with single-word classification accuracy. Its percutaneous interface is also not equivalent to a fully implanted wireless system (Moses et al., 2021, N. Engl. J. Med.).

### 253-Channel Multimodal Speech Neuroprosthesis

Metzger et al. (2023) used a 253-contact, 3 mm center-pitch grid in another single participant, supporting text, voice, and facial avatar output. The formal abstract reported a median text decoding rate of about 78 words/min and a median word error rate of 25%. The system included a trained decoding model and corresponding output modules, rather than electrodes directly producing text or speech.

Divide 78 words/min by the aforementioned 15.2 words/min and attribute it to increased channel count is inappropriate: participants, task vocabularies, training, and algorithms differ, and it is not a randomized controlled hardware comparison within the same patient (Metzger et al., 2023, Nature).

### Fully Implanted Strip Communication Study

Vansteensel et al. (2016) used subdural strips with subcutaneous recording and telemetry equipment to form a fully implanted BCI, achieving independent spelling control in a participant with advanced ALS, reported at about 2 letters/min at 28 weeks. The study shows that a small number of surface contacts may also support specific brain-control communication tasks, but it cannot be inferred that low-density strips are generally superior or inferior to high-density grids.

The strip prototype, actual connection choices, and external receiving accessories are all part of the complete system. The study does not establish a general cortical indication for Resume II, whose original purpose was spinal cord stimulation (Vansteensel et al., 2016, N. Engl. J. Med.).

### Systematic Review of Clinical Subdural Grid Monitoring Risks

Arya et al. (2013) conducted a systematic review and meta-analysis of relevant studies published up to July 2012, including 21 studies and 2,542 patients.

| Parameter or metric | Value / range and unit | Model and test conditions | Nature of value | Source |
| --- | --- | --- | --- | --- |
| Neurological infection | 2.3%, 95% CI 1.5–3.1% | Subdural grid invasive monitoring studies | Pooled prevalence | Arya et al., 2013, Epilepsia |
| Superficial infection | 3.0%, 95% CI 1.9–4.1% | Same | Pooled prevalence | Ibid. |
| Intracranial hemorrhage | 4.0%, 95% CI 3.2–4.8% | Same | Pooled prevalence | Ibid. |
| Elevated intracranial pressure | 2.4%, 95% CI 1.5–3.3% | Same | Pooled prevalence | Ibid. |
| Requiring additional surgical treatment | up to 3.5% | Same, as stated in abstract | Study summary value | Ibid. |

These data come from extraoperative invasive monitoring in epilepsy patients from an earlier period; they are not individual risk predictions for any current model in 2026, nor complication rates for long-term fully implanted ECoG, epidural devices, or micro grids. Different events may occur in the same patient and are not additive to a total risk. The paper reported an association between a larger number of electrodes and increased adverse events, but a universal safe contact count cannot be set directly from this.

### Bench and Regulatory Evidence

The K191186 technical summary lists performance validation such as electrical path resistance, dimensions, stimulation effects, and shelf life, and reports passing results under its specified conditions. Shelf life mainly concerns pre-use function and the sterile barrier, not implant lifespan; passing electrical bench tests does not mean arbitrary additional device combinations or long-term human use are safe (FDA, 2020, K191186).

## Safety, Reliability, and Limitations of Use

| Risk or limitation | Evaluation boundary |
| --- | --- |
| Infection, hemorrhage, and intracranial pressure changes | Related to clinical procedure, tissue, coverage area, and duration of use. |
| Local mechanical load and displacement | Can affect tissue and signal quality; a flexible carrier does not guarantee freedom from pressure risk. |
| Insulation and lead failure | Can produce open circuits, leakage, crosstalk, or unintended electrical paths. |
| Reference changes and artifacts | Can affect interpretation and decoding of neural activity. |
| Stimulation-related risks | Requires verification of applicable conditions for contacts and matched stimulator; continuous stimulation must not be assumed permissible. |
| External connection and infection interface | Risks differ among short-term clinical external leads, percutaneous bases, and fully implanted devices. |
| MRI and other environmental compatibility | Must be verified against the specific complete device combination and label. |
| Long-term extrapolation | Clinical temporary monitoring authorization and single-case long-term BCI studies do not mean all grids are authorized for chronic use. |

On January 25, 2020, the FDA made a 510(k) substantial equivalence decision for the subdural electrodes listed in Ad-Tech K191186, with a scope of temporary (less than 30 days) brain surface recording, monitoring, and specified stimulation. The indications on the 3rd PDF page, the contraindications and use comparison on the 8th page, and the technical characteristics on the 9th page were image-verified. This product family is not for continuous stimulation; it cannot serve as evidence for long-term therapeutic stimulation, home use, or long-term BCI indications. Current IFUs and independent long-term failure data for all specific models were not obtained; clinical use should follow the actual product label and professional requirements (FDA, 2020, K191186).

## References

| In-text citation | Author / institution, year, and title | Journal / release information | DOI / stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| Branco et al., 2023, Eur. J. Neurosci. | Mariana P. Branco et al. Nine decades of electrocorticography: A comparison between epidural and subdural recordings | European Journal of Neuroscience, 2023 | [DOI](https://doi.org/10.1111/ejn.15941) | Review; abstract and body excerpts | Epidural/subdural, conventional geometry, and high-density classification. |
| Volkova et al., 2019, Front. Neuroinform. | Ksenia Volkova et al. Decoding Movement From Electrocorticographic Activity: A Review | Frontiers in Neuroinformatics 13, 74 | [DOI](https://doi.org/10.3389/fninf.2019.00074) | Review; body excerpts | ECoG geometry, recording, and motor BCI background. |
| Ad-Tech, consulted 2026, Subdural Electrodes | Ad-Tech Medical. Subdural Electrodes | Official product page, consulted 2026-12-08 | [Official site](https://adtechmedical.com/subdural-electrodes) | Manufacturer materials | Geometry and variants of grid and strip product families; IFUs for all models not obtained. |
| FDA, 2020, K191186 | FDA. Ad-Tech Subdural Electrodes, K191186 | 2020-01-25; indications and technical comparison | [FDA original](https://www.accessdata.fda.gov/cdrh_docs/pdf19/K191186.pdf) · [Database](https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K191186) | Regulatory original; PDF pages image-verified | Materials, short-term use, non-continuous stimulation, bench, and shelf life. |
| Moses et al., 2021, N. Engl. J. Med. | David A. Moses et al. Neuroprosthesis for Decoding Speech in a Paralyzed Person with Anarthria | New England Journal of Medicine, 2021 | [DOI](https://doi.org/10.1056/NEJMoa2027540) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/34260835/) | Human original study; abstract and device body | 128 contacts, single-case real-time speech decoding. |
| Metzger et al., 2023, Nature | Sean L. Metzger et al. A high-performance neuroprosthesis for speech decoding and avatar control | Nature 620, 1037–1046 | [DOI](https://doi.org/10.1038/s41586-023-06443-4) | Human original study; abstract and device body | 253 contacts and multimodal speech decoding, not a randomized hardware comparison. |
| Vansteensel et al., 2016, N. Engl. J. Med. | Mariska J. Vansteensel et al. Fully Implanted Brain–Computer Interface in a Locked-In Patient with ALS | New England Journal of Medicine 375, 2060–2066 | [DOI](https://doi.org/10.1056/NEJMoa1608085) · [Full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC5326682/) | Single-case human study; abstract and body | Resume II strips and fully implanted communication architecture, not a cortical indication for the original model. |
| Arya et al., 2013, Epilepsia | Ravindra Arya et al. Adverse events related to extraoperative invasive EEG monitoring with subdural grid electrodes: a systematic review and meta-analysis | Epilepsia 54(5), 828–839 | [DOI](https://doi.org/10.1111/epi.12073) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/23294329/) | Systematic review and meta-analysis; abstract | 21 studies, 2,542 patients, historical clinical monitoring risks. |
