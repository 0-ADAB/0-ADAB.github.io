---
publish: true
type: method
title: 10–20 and 10–10 Electrode Placement Systems
description: A standardized method that defines EEG electrode positions and nomenclature based on cranial anatomical landmarks and specified proportional arcs along the scalp, supporting acquisition layouts, cross-recording alignment, and spatial model construction.
aliases:
- International 10–20 system
- International 10–10 system
- 10/20 system
- 10/10 system
review_status: needs_review
agent: GPT-6.2
---

# 10–20 and 10–10 Electrode Placement Systems

> **One-sentence introduction:** The 10–20 and 10–10 systems use cranial anatomical landmarks as references, determine electrode positions proportionally along specified measurement paths over the scalp, and name them with consistent alphanumeric rules, providing a spatial convention for scalp EEG acquisition and cross-experiment comparison (Seeck et al., 2017, Clin Neurophysiol; ACNS, 2016, Guideline 2).

## Quick understanding

This system addresses the questions of "where electrodes should be placed and how they should be named." It does not directly specify the amplifier's channel count, reference site, montage, sampling rate, or intracranial current-source locations. The 10–20 system is a basic set of positions; 10–10 adds intermediate positions to the original proportional grid; the denser 10–5 system extends it further. The same name across individuals indicates similar relative scalp positions, not identical three-dimensional coordinates or identical cortical regions.

Four levels must be strictly distinguished: standard position labels → an individual's actual scalp coordinates → potential-difference channels relative to a reference → brain sources estimated through a head model. No level automatically substitutes for the next (Jurcak et al., 2007, Neuroimage; Seeck et al., 2017, Clin Neurophysiol).

## Method goals and applicability conditions

It applies to scalp electrophysiological recording, including research EEG, routine clinical EEG, ERP, and scalp BCI. Inputs are the individual's cranial anatomical landmarks, scalp measurement tools, the required standard position set, and the device layout; outputs are positions with standard nomenclature and a record of the actual arrangement. If precise source localization is needed, measured three-dimensional electrode coordinates and an individual or explicitly labeled template head model should also be obtained.

| Object | Meaning | Object it should not be confused with |
| --- | --- | --- |
| Position system | Defines relative scalp geometry and labels | Actual electrode cap specifications |
| Electrode array | The physical contact points actually installed this time | All permitted standard positions |
| Channel | Potential difference recorded by the amplifier and data file | Number of physical electrodes |
| Montage | Arrangement and combination of potential-difference channels | The position system itself |
| Source space | Candidate intracranial current sources or regions | Scalp labels |

Clinical extended layouts and research dense layouts have different goals. In 2017, the IFCN recommended that standard clinical EEG use 25 electrodes including an inferior temporal chain; the 2023 joint IFCN/ILAE guideline recommends using this layout when feasible. This is not a channel count that every BCI must adopt (Seeck et al., 2017, Clin Neurophysiol; Peltola et al., 2023, Clin Neurophysiol).

## Basic principles

### 1. Anatomical landmarks and relative geometry

The four main landmarks are the nasion (Nz), the inion (Iz) determined by the external occipital protuberance region, and the left/right preauricular points (LPA/RPA). The preauricular points and occipital landmarks should be identified according to the applicable standard; earlobes, mastoid electrodes, or headphone positions should not be treated as the same landmarks. Scalp paths cross the head along specified anatomical directions rather than replacing arc length with straight-line spatial distance between two landmarks.

Let a specified scalp arc be $\mathbf r(u)$, with arc length

$$
L=\int_{u_0}^{u_1}\|\mathbf r'(u)\|\,du.
$$

The position at proportion $p$ is determined by the point satisfying

$$
\int_{u_0}^{u_p}\|\mathbf r'(u)\|\,du=pL.
$$

$p$ is dimensionless; $L$ and local arc lengths may use cm or mm. The integral here is only a mathematical expression of the standard proportional measurement; it does not require experiments to use continuous curve fitting. The shortest geodesic between any two points cannot replace the measurement path specified by the standard.

**Midline anteroposterior arc**: measured from Nz to Iz along the midline over the vertex; the midline 10–20 positions are as follows. Fpz and Oz can serve as localization references, but this does not imply that the traditional 19 recording positions necessarily include both.

| Landmark/position | Cumulative arc-length proportion |
| --- | ---: |
| Nz | 0% |
| Fpz | 10% |
| Fz | 30% |
| Cz | 50% |
| Pz | 70% |
| Oz | 90% |
| Iz | 100% |

**Coronal arc**: from the left preauricular point across the vertex to the right preauricular point, the same basic intervals of 10%, 20%, 20%, 20%, 20%, 10% determine T7, C3, Cz, C4, T8, and other positions; Cz should be coordinated with the midpoint of the midline anteroposterior arc. Lateral positions also require the specified head circumference and other connecting arcs, rather than merely averaging interpolations on a plane. The complete specific measurement paths should follow the original IFCN standard figures and ACNS position rules (Seeck et al., 2017, Clin Neurophysiol; ACNS, 2016, Guideline 2).

For example, if a midline arc length is 36 cm, 10% is 3.6 cm, Fz lies at a cumulative 10.8 cm, and Cz at 18 cm; this is only a geometric example, not a fixed centimeter value for an adult standard head circumference or standard positions.

### 2. Nomenclature system and extension logic

| Letter prefix | Scalp region usually indicated |
| --- | --- |
| Fp | Frontopolar |
| AF / F | Anterior frontal intermediate / frontal |
| FC / C / CP | Frontocentral / central / centroparietal |
| FT / T / TP | Frontotemporal / temporal / temporoparietal |
| P / PO / O | Parietal / parieto-occipital / occipital |
| z | Midline suffix (not a brain-region prefix) |

Odd-number suffixes denote the subject's left side, and even numbers the right. Within the corresponding position series, a larger number usually indicates farther from the midline, but its full meaning should be understood through the combinatorial naming rules rather than simple Cartesian coordinates. C denotes the central region, not an independent lobe; by nomenclature, P7/P8 belong to the P series but lie over the posterior temporal scalp and cannot simply be interpreted as parietal electrodes. The old names T3/T4 correspond to T7/T8, and T5/T6 to P7/P8 (ACNS, 2016, Guideline 2).

| System | Basic features | Counting basis |
| --- | --- | --- |
| 10–20 | 10%/20% intervals along specified arcs | 19 conventional basic scalp recording positions; references, ground, and localization landmarks counted separately |
| 10–10 | Adds intermediate positions to the original grid and extends positions inferiorly | The original extended definition has 74 electrode positions; other implementations use different counting bases |
| 10–5 | Finer combinatorial spatial grid | Oostenveld and Praamstra proposed about 345 positions; Jurcak et al. computationally evaluated 329 scalp landmark positions; the two numbers do not use the same inclusion set |
| Equidistant or geodesic arrays | Independently designed geometry to make spacing more uniform | Similar channel counts alone do not make them complete 10–10 or 10–5 systems |

Sources: (Oostenveld & Praamstra, 2001, Clin Neurophysiol; Jurcak et al., 2007, Neuroimage). Different total position counts depend on the inferior boundary, landmarks, and the subset actually used; a 64-channel device cannot be directly defined as covering all 10–10 positions.

The conventional 19 basic scalp positions (modern names):
Fp1, Fp2; F7, F3, Fz, F4, F8; T7, C3, Cz, C4, T8; P7, P3, Pz, P4, P8; O1, O2. Ear or mastoid positions such as A1/A2 and M1/M2 must be interpreted according to the specific device and standard; they should not be conflated as the same physical location or as a necessary reference site.

### 3. IFCN 25-electrode clinical extension

The 2017 IFCN standard array explicitly adds F9, T9, P9 and F10, T10, P10. Its purpose is to improve coverage by the conventional basic array of the inferior temporal region, especially activity related to temporal lobe epilepsy.

| New position | Standard geometric relationship |
| --- | --- |
| T9/T10 | At the specified 10% position below the corresponding T7/T8 |
| F9/F10 | 20% specified anterior to T9/T10 or 10% specified below F7/F8 |
| P9/P10 | 20% specified posterior to T9/T10 or 10% specified below P7/P8 |

Percentages refer to standard measurement paths, not a local distance from some electrode multiplied by a percentage. For detailed paths see (Seeck et al., 2017, Clin Neurophysiol). The 2023 joint clinical guideline cites this scheme and notes that adding inferior temporal electrodes helps detect ictal and interictal discharges (Peltola et al., 2023, Clin Neurophysiol, §3.2.1). This clinical evidence does not mean that adding inferior temporal electrodes necessarily benefits motor imagery, P300, or SSVEP BCI.

### 4. Position density and potential-difference spatial sampling

Scalp EEG is a finite sampling of a continuous spatial potential field. With a common reference, $x_i(t)=\phi(\mathbf r_i,t)-\phi_{\rm ref}(t)$. Offline montages can be combined by a matrix $A$ as $\mathbf y=A\mathbf x$; for example, the bipolar montage C3–Cz is the difference between two potentials, not an independent measurement located at the midpoint between the two contact points. The full treatment of referencing and grounding is maintained by a separate node.

If a local scalp region is approximated as one-dimensional regular sampling and the signal is spatially band-limited, spacing $d$ corresponds to a theoretical Nyquist spatial frequency $1/(2d)$ (cycles/mm). Actual 10–20/10–10 layouts are curved and not strictly equidistant sampling grids; volume conduction through the skull and tissues also limits the effective spatial spectrum. Increasing the number of positions only raises potential sampling capacity; spacing cannot be directly treated as source-localization error or actual resolution.

Standard positions have statistical correspondences with individual brain regions. Jurcak et al. used structural MRI from 17 people to construct a virtual measurement algorithm and evaluated the effective spatial resolution of relative scalp localization. These results concern interindividual geometric differences, not errors during actual wearing, and do not imply a unique correspondence between a single scalp point and an underlying neural source (Jurcak et al., 2007, Neuroimage).

## Implementation workflow and key parameters

### Placement workflow

1. Select the coverage and position set according to the task; record the specific electrode cap version, layout, reference, and ground configuration.
2. Identify Nz, Iz, LPA, and RPA, measure the midline and coronal arcs, and coordinate the position of Cz.
3. Complete the specified head circumference and lateral arc measurements, and determine the remaining positions according to the standard position diagram. Extended 10–10 points are measured according to the corresponding standard grid, not arbitrarily interpolated by straight-line coordinates on a photograph.
4. Install the cap or individual electrodes, and check the head midline, left–right symmetry, and anteroposterior positions. Recheck after fixation to prevent slippage during installation.
5. Check actual channel labels, reference and ground, contact status, bad channels, and bridging. For precise spatial studies, obtain measured electrode positions rather than storing only standard names.
6. Save standard names, original device labels, and their correspondence; if labels are changed later, maintain a traceable mapping.

This is a high-level workflow for standard placement and does not replace the original standard's complete measurement diagrams and professional training.

| Parameter | Recording requirements |
| --- | --- |
| Cranial landmarks | Specific definitions, operator, measurement date |
| Scalp arc lengths | mm/cm, path, repeated measurements and proportions |
| Array | Actual installed positions and channel order, missing or custom positions |
| Coordinates | Template or measured; device, units, and coordinate system |
| Reference/ground | Physical location, online reference, and digital re-referencing |
| Impedance | Measurement frequency, method, thresholds, and device conditions |
| Acquisition | Sampling rate, hardware bandwidth, event synchronization; not automatically determined by the position system |

Peltola et al.'s joint clinical guideline §3.2.2 recommends impedance below 5 kΩ, with below 10 kΩ acceptable. This is a conditional recommendation for routine and sleep clinical EEG, not a hard limit for all dry-electrode, high-input-impedance, or active-electrode BCI. Impedance imbalance may reduce actual common-mode rejection, and abnormally low impedance may indicate electrode bridging (Peltola et al., 2023, Clin Neurophysiol).

### Data alignment and cross-system mapping

Two devices cannot be aligned merely by array index. Common positions should be linked by explicit standardized labels while preserving original names; custom positions require coordinates or manufacturer layout descriptions and must not be arbitrarily renamed to the nearest standard label. When performing spatial interpolation, the interpolation algorithm, original electrode coverage, and which channels are estimated rather than measured should be stated. Interpolation does not increase the number of independent observations.

The BIDS EEG specification distinguishes channel descriptions from electrode coordinates; `_channels.tsv`, `_electrodes.tsv`, and `_coordsystem.json` can be used to store actual data and coordinate units. If template coordinates are used, their source must be recorded; they cannot be labeled as individual digitized coordinates (BIDS, EEG Specification).

## Performance evaluation and quality control

### 1. Position reproducibility and error decomposition

It is recommended to distinguish the following evaluation levels:

| Evaluation object | Metric | Limitation |
| --- | --- | --- |
| Landmark identification | Differences in repeated landmark identification across operators | Does not reflect all cap placement deviations |
| Proportional measurement | Residuals of arc length and cumulative proportion | Cannot replace three-dimensional position error |
| Repeated placement | Measured three-dimensional coordinate distances in different sessions on the same person | Reflects repeatability, not accuracy against a true value |
| Positional accuracy | Comparison with an independent measurement reference | The reference itself has uncertainty |
| Head model | Registration error, lead field, and source-estimation sensitivity | Electrode count cannot substitute for model validation |
| BCI | Decoding accuracy, latency, calibration, and wearing burden under the same conditions | Task metrics are not equivalent to positional precision |

If two measurements of position $i$ in the same coordinate system are $\mathbf r_i^{(1)},\mathbf r_i^{(2)}$, one can report $e_i=\|\mathbf r_i^{(1)}-\mathbf r_i^{(2)}\|_2$ and

$$
RMSE=\sqrt{\frac1N\sum_i e_i^2}.
$$

Units are mm or cm; the median, quantiles, extreme positions, and exclusion rules should also be reported so that averages do not mask local deviations. If global rigid-body alignment is performed first, it should be stated whether the resulting residuals remove overall electrode-cap slippage. Repeatability, error against truth, and registration residuals from different studies cannot be directly compared.

### 2. Independent checks of labels, space, and signal quality

Correct labels do not guarantee that the cap's actual positions are correct; accurate coordinates do not guarantee good electrode contact. Position diagrams, channel order, left–right landmarks, and events should be checked, along with bad channels, saturation, power-line interference, motion artifacts, and bridging between adjacent electrodes. Abnormally high similarity between electrodes may come from a conductive bridge or from genuine shared activity; a correlation coefficient alone cannot confirm a short circuit.

No unified millimeter-level tolerance applies to all BCI tasks. Source imaging, local spatial filtering, and classification using only a few channels differ in sensitivity to position error; evidence on specific coordinate errors is maintained by the "[[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Brain Signal Acquisition and Localization/Electrode Localization and Image Registration|Electrode Localization and Image Registration]]" node.

## Relationship to brain–computer interfaces

Standard labels give task design, cross-device channel correspondence, and algorithm reuse an explicit entry point. Motor-related rhythm analyses often focus on C3, Cz, C4 and their neighborhoods; visually evoked tasks focus on posterior positions; ERP may select distributed positions according to task design. These are functional hypotheses in acquisition design, not a claim that a given label directly records activity unique to a particular brain region.

The benefit of adding channels should be compared within the same participants, sessions, and data splits. Predefined subsets of different positions can be selected from original high-density data to train sensor-space or source-space models separately; selecting electrodes based on test-set performance leads to overly optimistic results. Actual wearing time, cost, contact stability, online data rate, and cross-session generalization should also be included in evaluation. The current standard literature itself does not prove that any channel count universally gives the highest BCI performance.

## Representative studies and reproduction information

### 1. Original extension of the position system

(Oostenveld & Praamstra, 2001, Clin Neurophysiol) proposed a 5% system reaching about 345 positions on the basis of 74 extended international 10–20 positions. The official abstract and publication information were verified; the complete naming of individual rows and the inclusion rules for the lowest row require checking the original figures and tables, and no unverified position table is constructed in this node.

### 2. Virtual measurement and individual differences

(Jurcak et al., 2007, Neuroimage) implemented virtual 10–20, 10–10, and 10–5 measurements using structural MRI from 17 healthy participants and evaluated the population-level effective spatial resolution of 329 10–5 landmark positions. The official abstract and publisher-accessible content were verified; full-text position-error data that could be checked table by table were not obtained, so no unified error range is given. Virtual scalp measurements must be distinguished from real operators' placement errors.

### 3. IFCN clinical coverage and joint guideline

(Seeck et al., 2017, Clin Neurophysiol) and (Peltola et al., 2023, Clin Neurophysiol) support the 25-electrode clinical layout. Official abstracts and searchable full text were verified for inferior temporal positions, clinical recommendations, and impedance conditions. Cohort-specific detection rates and statistical definitions in the original inferior temporal epilepsy detection studies were not fully verified, so values not individually confirmed are not cited here.

### 4. Public EEG motor and motor-imagery data

(PhysioNet, 2009, EEGMMIDB) contains EEG data acquired by the [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/BCI2000|BCI2000]] system from 109 volunteers, with more than 1500 recordings, 64 channels, 160 Hz, EDF+, arranged on a subset of 10–10 positions. In principle, each participant has two baseline recordings and 12 task recordings; tasks include actual movement and motor imagery, and event-code meanings change with the run number. For example, T1/T2 have different meanings in left/right hand tasks and in both-fists/both-feet tasks and cannot be treated directly as the same labels across all runs.

Official data: <https://physionet.org/content/eegmmidb/1.0.0/>. Reproduction requires checking channel naming order, run types, original annotations, and each participant's usable data, while retaining cross-participant splits. The data have not been downloaded and rerun, nor have individual anomalous recordings been checked file by file. These data support the use of standard labels for large-scale BCI data organization; they are not a controlled trial of the optimality of 64 channels.

## Applicability limits and failure conditions

- Relative arc lengths cannot eliminate individual differences in head shape, sulci and gyri, and tissue geometry.
- Template coordinates and actual worn positions are not the same object; the importance of individual head models and actual positions varies by task.
- Electrode coverage is limited, adjacent positions are not independent, and volume conduction through the skull limits sensor-space interpretation.
- Standard nomenclature is independent of recording reference, hardware parameters, and the optimal BCI task configuration.
- Clinical benefits of the inferior temporal extension cannot be directly generalized to performance gains in other tasks.

To be verified: all extended positions and counting details in the original standards' complete figures; multicenter empirical studies of real repeated-placement error; and BCI comparisons across array densities under matched conditions. This node provides no unverified unified error or performance ranking.

## Related nodes

Electrode localization and image registration (actual coordinates and individual anatomy); EEG source localization (head model and lead field); neural recording reference and grounding strategies (measurement channels and reference). Actual archive names and wikilink targets have not been verified, so plain text is retained for now.

## References

| In-text citation | Author/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Seeck et al., 2017, Clin Neurophysiol) | Seeck M et al. The standardized EEG electrode array of the IFCN | 128:2070–2077 | <https://doi.org/10.1016/j.clinph.2017.06.254> | Professional guideline | Abstract and searchable full text; 25 electrodes, inferior temporal positions, and placement; figures not verified one by one |
| (ACNS, 2016, Guideline 2) | American Clinical Neurophysiology Society. Guideline 2: Guidelines for Standard Electrode Position Nomenclature | 2016 | <https://doi.org/10.1097/WNP.0000000000000316> | Professional guideline | Searchable full text; combinatorial naming and inferior temporal positions |
| (Peltola et al., 2023, Clin Neurophysiol) | Peltola ME et al. Routine and sleep EEG: Minimum recording standards of the IFCN and ILAE | 147:108–120 | <https://doi.org/10.1016/j.clinph.2023.01.002> | Joint guideline | Searchable full text §3.2.1; §3.2.2 based on verification records already obtained by an earlier node; clinical recommendation |
| (Oostenveld & Praamstra, 2001, Clin Neurophysiol) | Oostenveld R, Praamstra P. The five percent electrode system for high-resolution EEG and ERP measurements | 112:713–719 | <https://pubmed.ncbi.nlm.nih.gov/11275545/> | Original method study | Abstract; 74 and about 345 positions; figures not verified one by one |
| (Jurcak et al., 2007, Neuroimage) | Jurcak V, Tsuzuki D, Dan I. 10/20, 10/10, and 10/5 systems revisited: their validity as relative head-surface-based positioning systems | 34:1600–1611 | <https://doi.org/10.1016/j.neuroimage.2006.09.024> | Original research | Abstract and searchable full text; 17-person MRI and 329 landmarks, not real placement error |
| (BIDS, EEG Specification) | Brain Imaging Data Structure contributors. [[TBF-BS/EN/03_Methods and Models/Neural Activity Measurement/Electroencephalography\|Electroencephalography]] | Online specification, verified 2026-12-08 | <https://bids-specification.readthedocs.io/en/stable/modality-specific-files/electroencephalography.html> | Official data specification | Electrode coordinates, units, and channel metadata; version not locked |
| (PhysioNet, 2009, EEGMMIDB) | Schalk G. EEG Motor Movement/Imagery Dataset | v1.0.0 | <https://doi.org/10.13026/C28G6P> | Public data | Official data description, acquisition parameters, runs, and tasks; not downloaded and rerun |
