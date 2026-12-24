---
publish: true
type: method
title: Electrode Localization and Image Registration
description: Measure or identify electrode positions from images, align them with anatomical images through explicit coordinate transformations, and evaluate the uncertainty of localization, registration, brain-shift correction, and regional labeling.
aliases:
- Electrode localization
- Electrode localization and image coregistration
- Electrode digitization
- Electrode coregistration
review_status: needs_review
agent: GPT-6.2
---

# Electrode Localization and Image Registration

> **One-sentence introduction:** Electrode localization and image registration obtain electrode positions by physical digitization or by identification from post-implantation images, transform them into an individual anatomical coordinate system, and, where necessary, correct for implantation-related tissue deformation, thereby providing the basis for brain source models and for the spatial interpretation of intracranial recordings (Clausner et al., 2017, Front Neurosci; Dykstra et al., 2012, Neuroimage).

## Quick understanding

Electrode localization resolves where an electrode actually lies; image registration resolves how positions in different spaces correspond to one another; and anatomical labeling infers, from coordinates and a tissue atlas, which region an electrode belongs to. The three have different errors. Scalp EEG usually digitizes the electrodes and the head surface first and then aligns them with a structural MRI; intracranial EEG usually identifies the metal contacts on a post-implantation CT and registers them to a preoperative MRI. ECoG grids may additionally require correction because of displacement of the brain surface. Even if the skull in the CT and the MRI is aligned perfectly, the post-surgical deformed brain tissue is not necessarily congruent with the preoperative brain surface (Dykstra et al., 2012, Neuroimage).

## Method objectives and applicable conditions

This node covers position measurement, registration, coordinate maintenance, and anatomical interpretation for scalp EEG, ECoG, and SEEG; EEG source localization, standard scalp electrode placement, and clinical implantation surgical planning are covered by separate nodes. This method does not infer electrode positions directly from neural potentials, and it does not provide navigation or surgical implementation plans.

| Object | Input | Output |
| --- | --- | --- |
| Scalp localization | Head-surface landmarks, measured electrodes, digitized head surface, MRI | Measured electrode coordinates and the head→MRI transformation |
| Intracranial localization | Post-implantation CT, preoperative MRI, arrays and labels | Contact positions in the individual anatomical space |
| Brain-shift correction | Original CT contacts, preoperative surface, array geometry | Corrected positions carrying deformation-model assumptions |
| Standard-space mapping | Individual MRI, template, spatial transformation | Template coordinates and regional assignment |
| Quality control | Independent landmarks, phantom ground truth, surgical images, or repeated measurements | Residuals, independently validated error, and uncertainty |

When no individual MRI is available, using a template or standard positions yields only a surrogate spatial estimate, and one should not claim that individual anatomical localization has been completed. Nor can the region to which an intracranial contact belongs be determined from the channel name alone.

## Basic principles

### 1. Coordinate systems and spatial units

The same physical point has different coordinates in different coordinate systems. The coordinate origin, axis directions, handedness, units, and the corresponding image must be recorded. Common spaces include the digitizer device space, head anatomical coordinates, CT/MRI voxel indices, image physical space, FreeSurfer surface coordinates, and standard template space.

| Space | Characteristics |
| --- | --- |
| Digitizer device | Defined by the camera, probe, tracker, or scanner; the origin is not necessarily on the head |
| head | Constructed from head landmarks and software conventions; head coordinate axis definitions may differ between software packages |
| voxel | Index into the image array, in voxels rather than mm |
| scanner/world | Physical coordinates defined by the image header; the axis directions must be verified |
| surface RAS | Space associated with surface reconstruction such as FreeSurfer; it must not be treated directly as scanner RAS |
| Standard space | For example a specified version of the MNI template, embodying assumptions about the individual-to-template spatial mapping |

MNE source-localization tutorials emphasize explicit transformation between head, MRI, and device coordinates (MNE-Python, Source Alignment). BIDS iEEG requires that the coordinate system and units be stated explicitly and that the association with the images used for localization be stored (BIDS, v1.6.0, iEEG Specification).

Let the voxel index be $\mathbf i=(i,j,k)^\mathsf T$ and the image affine matrix be $V$; then

$$
\begin{bmatrix}\mathbf x\\1\end{bmatrix}=
V\begin{bmatrix}\mathbf i\\1\end{bmatrix}.
$$

$V$ may encode voxel scale, axis directions, rotation, translation, and similar relations; the actual image header and the software coordinate conventions must be used, and one must not simply multiply by the voxel size. After image resampling the array indices may change, so the affine of the new image must be retained. For example, with 0.5×0.5×2 mm voxels, moving one index along the third axis corresponds to 2 mm, not 0.5 mm. This example illustrates anisotropy and does not represent all CT parameters.

### 2. Rigid, similarity, affine, and non-rigid transformations

| Model | Mathematical expression | Applicable conditions and limitations |
| --- | --- | --- |
| Rigid | $\mathbf y=R\mathbf x+\mathbf t$ | Rotation and translation, preserving distances; alignment of the head surface or skull of the same person with consistent units |
| Similarity | $\mathbf y=sR\mathbf x+\mathbf t$ | Adds a uniform scale; cases requiring independent scale calibration, such as photogrammetric reconstruction without a scale bar |
| Affine | $\mathbf y=B\mathbf x+\mathbf t$ | May include shear and non-uniform scaling; measured individual geometry should not be changed without justification |
| Non-rigid | $\mathbf y=\mathbf x+\mathbf u(\mathbf x)$ | Local tissue deformation or cross-subject template registration; requires regularization and verification of anatomical correspondence |

In a rigid transformation $R^\mathsf TR=I$ and $\det R=1$, and $\mathbf t$ is in the same units as the coordinates. Allowing $\det R=-1$ introduces a mirror image, and left–right flips must be guarded against. Using a homogeneous matrix

$$
T_{B\leftarrow A}=
\begin{bmatrix}R&\mathbf t\\0&1\end{bmatrix}
$$

to represent the transformation from A to B. If one then transforms to C, the order is

$$
T_{C\leftarrow A}=T_{C\leftarrow B}T_{B\leftarrow A}.
$$

The inverse transformation is

$$
T_{A\leftarrow B}=
\begin{bmatrix}R^\mathsf T&-R^\mathsf T\mathbf t\\0&1\end{bmatrix}.
$$

This is the column-vector, active coordinate-mapping convention; actual APIs may use a different direction or the backward mapping of image resampling, and this must be checked against the documentation. The forward transformation applied to point coordinates must not be confused with the backward sampling map of a resampling routine.

### 3. Fiducial registration and the SVD solution

Given $N$ pairs of corresponding points $(\mathbf a_i,\mathbf b_i)$, one can solve

$$
\min_{R,\mathbf t}\sum_i w_i\|R\mathbf a_i+\mathbf t-\mathbf b_i\|^2,
\qquad R\in SO(3).
$$

$w_i$ are non-negative weights; in the equal-weight case, after centering let $H=\sum_i(\mathbf a_i-\bar{\mathbf a})(\mathbf b_i-\bar{\mathbf b})^\mathsf T$, whose SVD is $H=U\Sigma V^\mathsf T$, then

$$
R=V\operatorname{diag}(1,1,\det(VU^\mathsf T))U^\mathsf T,\qquad
\mathbf t=\bar{\mathbf b}-R\bar{\mathbf a}.
$$

The formulas are the mathematical arrangement of point-correspondence rigid least squares. At least enough non-collinear, geometrically well-distributed corresponding points are needed; the error of only three fiducials may affect positions far from the fiducials. The reflection correction ensures a true rotation. If the point weights are unequal, the corresponding weighted centroids and cross-covariance should be used, and the equal-weight expressions must not be applied directly.

Fiducial fitting provides an initialization and does not guarantee the accuracy of the whole head surface or of independent target positions. Fitzpatrick et al. explicitly distinguish the fiducial registration residual from the error at independent target positions (Fitzpatrick et al., 1998, IEEE TMI).

### 4. Surface registration and ICP

Iterative closest point (ICP) repeatedly finds correspondences between source points and the target surface and then updates the transformation to reduce the residual. A simplified point-to-point objective:

$$
\min_{R,\mathbf t}\sum_i
\|R\mathbf a_i+\mathbf t-\mathbf b_{c(i)}\|^2.
$$

$c(i)$ denotes the current closest correspondence; the point-to-plane variant uses the residual projected onto the surface normal. ICP is easily affected by initialization, local optima, non-overlapping regions, hair, cap thickness, and soft-tissue changes. For scalp digitization, stable anatomical surfaces should be checked first, and cap-surface height should not be taken as ground truth for the bare scalp. Where necessary, obvious outliers should be excluded, the exclusion rule recorded, and the original point cloud retained. A small residual can still coexist with tangential misalignment along the head surface.

MNE tutorials provide fiducial alignment, head-surface point fitting, and alignment visualization; Clausner et al. used a stable facial surface to align a photogrammetric reconstruction model with the MRI (MNE-Python, Source Alignment; Clausner et al., 2017, Front Neurosci).

### 5. CT–MRI multimodal registration

CT can show metal contacts relatively clearly, while MRI, especially structural T1 images, can depict brain tissue and the cortical surface. The intensities of the two modalities have different meanings, and the gray-level difference between corresponding voxels cannot simply be minimized. Mutual information is one common multimodal similarity measure:

$$
I(X;Y)=\sum_{x,y}p(x,y)\log
\frac{p(x,y)}{p(x)p(y)}.
$$

$X,Y$ are random variables for the image intensities after spatial alignment, and $p$ is the joint and marginal probability estimate. Mutual information reflects statistical dependence and does not require CT and MRI intensities to be equal. Practical registration also involves sampling, histogram estimation, the overlap range, masks, the optimizer, and multi-scale strategies; one must not assume that a maximum of mutual information necessarily yields the correct anatomical mapping. Dykstra et al. used mutual-information automatic registration together with visual checking (Dykstra et al., 2012, Neuroimage).

If a contact has voxel index $\mathbf i_{CT}$ in the original CT and the physical-coordinate transformation from CT to MRI is $T$, then

$$
\tilde{\mathbf x}_{MRI}=T V_{CT}\tilde{\mathbf i}_{CT}.
$$

To express it as an MRI voxel index, one must further multiply by $V_{MRI}^{-1}$. The definition of the registration-matrix direction in the actual software should be verified; the original CT and the registered CT must be stored separately.

### 6. Metal contact identification and labeling

High-density metal regions in the CT can be used to determine contacts by manual selection, connected-component segmentation, local centroids, and geometric constraints. Example: for the candidate voxel set $\Omega$ of a given contact, compute the physical-space centroid with non-negative weights

$$
\hat{\mathbf r}=
\frac{\sum_{j\in\Omega}w_j\mathbf r_j}{\sum_{j\in\Omega}w_j}.
$$

The weights may be defined by segmentation rules or by intensity; metal artifacts, saturation, high-density bone tissue, and overlap between adjacent contacts can make the centroid deviate from the true center. Different CT kernels, resolutions, and thresholds may affect the result, and no uniform HU threshold is specified. For SEEG the axis, contact order, and device spacing must be checked; for ECoG the grid topology, corner points, and missing or folded regions must be checked. The center of a contact and the physical sampling extent of a bipolar recording channel must not be conflated.

The official MNE GUI supports identifying contacts in combined CT/MRI coordinates and saving their positions (MNE-Python, v1.2.2, Intracranial Contacts).

### 7. Brain shift and cortical surface projection

After subdural grid implantation, the preoperative and postoperative cortical geometry may differ because of tissue deformation. Rigid registration of the skull alone cannot eliminate brain shift. For contacts confirmed to lie on the brain surface, cortical surface projection or deformation correction can be performed under the assumption that the array topology is preserved.

A simple closest-point projection is

$$
\hat{\mathbf r}_i=\arg\min_{\mathbf s\in S}\|\mathbf s-\mathbf r_i^{CT}\|^2,
$$

where $S$ is the chosen preoperative cortical or envelope surface. This method may project a contact onto the wrong sulcus or an adjacent gyrus and may break the array spacing. A more constrained class of objectives can be written as

$$
\min_{\{\mathbf s_i\in S\}}
\sum_i\|\mathbf s_i-\mathbf r_i^{CT}\|^2+
\lambda\sum_{(i,j)\in E}
(\|\mathbf s_i-\mathbf s_j\|-d_{ij})^2.
$$

$E$ is the known adjacency relation, $d_{ij}$ is the reference spacing, and $\lambda$ is a trade-off parameter. This expression is a simplified formulation used to explain the joint constraints of surface position and array geometry, not the complete algorithm of the Dykstra or iELVis software. Different methods may use local normals, a brain-surface envelope, or further deformation models.

Deep SEEG contacts should not be treated with the cortical surface projection rules used for ECoG. Deep points may still be affected by local deformation, registration, and metal artifacts; whether to correct must rest on independent evidence, and one must not assume by default that deep recordings are entirely free of brain shift (Dykstra et al., 2012, Neuroimage; Groppe et al., 2017, J Neurosci Methods).

### 8. Individual anatomical labeling and standard space

Individual coordinates can be labeled by brain-tissue segmentation or a cortical atlas. When a contact lies in the gray–white matter, in a sulcus, or near a regional boundary, a hard nearest-region assignment may be unstable. It is advisable to store the contact coordinates, the distance to the target surface, the nearby tissue, and candidate labels; if a radius neighborhood or a probabilistic atlas is used, the radius, atlas version, and weights must be stated.

ECoG cortical points can be mapped to a population template by spherical registration of the cortical surface; deep contacts can use an appropriate volumetric transformation. Individual-to-template mapping mainly serves group comparison, and template points should not be reinterpreted as precise individual physical positions. The version of the MNI template must not be omitted either. iELVis supports individual localization, cortical-region labeling, and cross-participant spatial mapping (Groppe et al., 2017, J Neurosci Methods).

## Implementation workflow and key parameters

### Scalp EEG

| Step | Main operations |
| --- | --- |
| Acquire geometry | Record standard labels, head landmarks, and actual 3D electrode positions, using electromagnetic/ultrasound digitization, optical tracking, photogrammetry, structured light, or MRI-visible markers |
| Head-surface reconstruction | Extract the scalp surface from the individual MRI; retain the segmentation version and the original affine |
| Initial registration | Determine corresponding landmarks, check orientation, units, and outliers |
| Refinement | Use ICP or another registration according to the data; check the head surface and stable facial regions |
| Storage | Original coordinates, head→MRI transformation, transformed coordinates, and registration visualization |

### Intracranial EEG

| Step | Main operations |
| --- | --- |
| Image input | State the dates, orientation, voxel size, and image state of the preoperative MRI and the post-implantation CT |
| Registration | Store the mutual-information or actual similarity objective, the rigid/affine settings, the mask, and the optimizer configuration |
| Localization | Identify contact centers and check the electrode axis, labels, geometry, and original CT |
| Correction | Evaluate brain shift for applicable surface arrays; keep original CT registration points and corrected points separate |
| Labeling | Use individual segmentation, surfaces, or atlases; record contacts that cannot be determined |
| Group analysis | Map to standard space as the task requires, retaining individual coordinates and the transformation chain |

The speed, accuracy, and sensitivity to head motion of different digitization methods differ; there is no single best method that holds without validation. For multi-session EEG, if the electrode cap is re-applied, the old coordinates must not be assumed to still represent the current positions. Image registration and data channels must be matched through stable labels.

## Performance evaluation and quality control

### 1. Error definitions and propagation

Three basic errors are distinguished (Fitzpatrick et al., 1998, IEEE TMI):

- Fiducial localization error (FLE): the deviation of the measured landmark position from its true position.
- Fiducial registration error (FRE): the RMS distance between the corresponding fiducials used for fitting after transformation.
- Target registration error (TRE): the difference in corresponding position, after registration, of target points not used for fitting.

$$
FRE=\sqrt{\frac1N\sum_{i=1}^N\|T\mathbf a_i-\mathbf b_i\|^2}.
$$

A small FRE does not guarantee a small TRE; the spatial distribution of the targets relative to the fiducials and the fiducial localization error affect the TRE. Without independent targets, the fitting residual cannot be taken as the true registration accuracy.

For a small rotation perturbation $\delta\boldsymbol\theta$ (rad) and translation perturbation $\delta\mathbf t$, the first-order position error is approximately

$$
\delta\mathbf r\approx \delta\boldsymbol\theta\times R\mathbf r+\delta\mathbf t+R\delta\mathbf r_{\rm digit}.
$$

$\delta\mathbf r_{\rm digit}$ is the digitization error. This expression shows that points far from the center of rotation may be affected by a larger rotational error; in practice the individual error terms may be correlated, and they should not be combined as a sum of squares without qualification. Non-rigid errors such as brain shift must be evaluated separately.

### 2. Quantitative evidence: photogrammetry and fiducial registration

Clausner et al. used a 3D-printed adult head phantom with a 68-electrode cap and took high-precision scan data as the reference, obtaining the following results (Clausner et al., 2017, Front Neurosci, Methods/Results, Fig. 6):

| Quantity | Result |
| --- | --- |
| Mean closest distance from the photogrammetric reconstruction mesh to the reference | 0.90 mm; median 0.52 mm; SD 1.00 mm |
| Mean difference between photogrammetric electrode positions and the reference | 1.3 mm (SD 0.6) |
| Mean position difference over three electromagnetic digitization measurements | 7.8 mm (individual means 7.6, 8.0, 7.8 mm) |
| Facial-surface registration error after a simulated spatial transformation | 0.78 mm (SD 0.24) |
| Fiducial registration error after a simulated spatial transformation | 6.14 mm (SD 0.65) |

One must distinguish the reconstruction-surface error, the final electrode-position error, and the registration error of an artificially applied transformation. These are results from a static phantom and a specific photogrammetric configuration and do not represent the general accuracy under real head motion, hair, and all digitization devices. In particular, the approximately 0.8 mm registration error in the abstract must not be rewritten as the measured electrode accuracy for any subject.

### 3. Brain shift and independent validation

(Dykstra et al., 2012, Neuroimage) reported a median pial surface displacement of 3.04 mm in five patients, reaching a maximum of 1.38 cm (13.8 mm). This figure describes implantation-related surface displacement, not the residual error of a localization algorithm; it suffices to show that soft-tissue deformation still needs to be assessed after rigid registration to the skull.

(Hermes et al., 2010, J Neurosci Methods) compared automated localization results with intraoperative photographs and reported a median electrode-center difference of 2.6 mm in 6 subjects. The photographs themselves involve uncertainty about the visible extent and the 2D/3D correspondence, and they cannot serve as error-free 3D ground truth for all contacts.

One should report the displacement distribution between original CT points and corrected points, changes in array geometry, contacts that could not be localized, independently validated positions, and the results of visual inspection. A distance to the projected brain surface near zero only shows that the constraint is satisfied and does not prove that the projected position is correct.

### 4. Quality-control checklist

| Stage | Independent checks |
| --- | --- |
| Input | Image and data identity, acquisition date, voxel size, units, orientation |
| Point localization | Label order, missing points, duplicate points, actual geometry, and image artifacts |
| Registration | Multi-view overlay, fiducial residuals, independent targets, transformation direction and invertibility |
| Tissue deformation | Original positions, corrected positions, surface choice, and amount of array deformation |
| Anatomical labeling | Individual tissue, boundary uncertainty, and atlas version |
| Archiving | Raw data, transformation chain, software versions, manual revisions, and processing logs |

## Relation to brain–computer interfaces

Scalp electrode positions are used to construct the EEG forward lead field; if the actual positions deviate, source-space estimation, spatial filtering, and regional decoding may change. One can perturb electrode positions within the range of independent measurement error, recompute the forward matrix and the inverse solution, and evaluate changes in source position or decoding performance. Electrode coordinate error cannot be used to predict all source-localization error directly.

Intracranial contact localization is used to interpret the anatomical attribution of ECoG/SEEG recordings, to aggregate regions across patients, and to select functional channels. Localization itself does not prove that the brain region near a contact is the sole neural source of the task; signal mixing between contacts, the reference, and clinical coverage bias must still be considered. For ROI-based BCIs, if labels or decoding results are used to select regions, a prespecified anatomical prior should be distinguished from data-driven selection, and selection of regions on test data must be prevented.

## Representative studies and reproduction information

- **janus3D**: (Clausner et al., 2017, Front Neurosci) The fully accessible text includes comparisons of phantom, localization, and registration errors. The authors open-source tool entry point is <https://janus3d.github.io/janus3D_toolbox/>; it was not actually run.
- **Dykstra surface registration**: (Dykstra et al., 2012, Neuroimage) Preoperative MRI/postoperative CT and individual cortical surface correction, providing evidence on brain shift and cross-patient surface mapping. Abstract and searchable full text verified; the complete optimization parameters await further checking.
- **iELVis**: (Groppe et al., 2017, J Neurosci Methods) An open-source MATLAB toolchain using image segmentation, registration, contact identification, and brain-shift correction. The formal abstract was verified; the per-contact error of the original validation has not yet been checked, and the millimeter-level accuracy in the abstract is not written as a fixed value.
- **MNE-Python**: The Source alignment tutorial demonstrates coordinate systems and visualization, and the v1.2.2 intracranial localization tutorial demonstrates CT–MRI alignment and GUI identification. <https://mne.tools/1.2/auto_tutorials/clinical/10_ieeg_localize.html>. The tutorial code was not executed.
- **BIDS metadata**: (BIDS, v1.6.0, iEEG Specification) Uses `_electrodes.tsv` and `_coordsystem.json` to store positions and units, distinguishing electrodes from channels. Keeps separate records for the original, corrected, and template spaces, without overwriting the original positions.

## Applicability limits and failure conditions

Misidentification of fiducials, motion, scale errors, flipped coordinate axes, wrong matrix direction, image segmentation errors, metal artifacts, local optima of automatic registration, brain shift, and standard-space mapping errors can all lead to incorrect localization. Substituting an individual template cannot restore unmeasured individual anatomy; projecting all intracranial electrodes onto the surface is incorrect handling. Fine atlas labels do not equal fine localization accuracy.

To be supplemented: independent ground-truth studies of different digitization devices in vivo across multiple operators and sessions, benchmarks for automated identification of deep contacts, same-data comparisons of different surface brain-shift correction algorithms, and independent quantitative effects of error on BCI decoding. The software was not independently executed and the literature data were not recomputed, so no unconditional millimeter-level tolerance is set.

## Related nodes

10–20 and 10–10 electrode placement systems (standard labels); EEG source localization (forward and inverse models); cortical EEG recording techniques (ECoG); stereotactic EEG recording (SEEG). The actual filing and backlinks in the knowledge base were not checked, so for now the association is by topic text only.

## References

| In-text citation | Author/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Clausner et al., 2017, Front Neurosci)|Clausner T et al. Photogrammetry-Based Head Digitization for Rapid and Accurate Localization of EEG Electrodes and MEG Fiducial Markers Using a Single Digital SLR Camera|11:264|<https://doi.org/10.3389/fnins.2017.00264>|Original methodological study|Methods, Results, and Fig. 6 accessible; static phantom and multiple error definitions |
| (Fitzpatrick et al., 1998, IEEE TMI)|Fitzpatrick JM, West JB, Maurer CR Jr. Predicting error in rigid-body point-based registration|17:694–702|<https://pubmed.ncbi.nlm.nih.gov/9874293/>|Original methodological study|Abstract; the distinction between FRE and TRE, complete analytical error formulas not verified |
| (Dykstra et al., 2012, Neuroimage)|Dykstra AR et al. Individualized localization and cortical surface-based registration of intracranial electrodes|59:3563–3570|<https://doi.org/10.1016/j.neuroimage.2011.11.046>|Original methodological study|Abstract and searchable PMC full text; mutual information, brain shift, and surface mapping |
| (Hermes et al., 2010, J Neurosci Methods)|Hermes D et al. Automated electrocorticographic electrode localization on individually rendered brain surfaces|2010|<https://pubmed.ncbi.nlm.nih.gov/19836416/>|Original study|Abstract; photographic validation, 6 subjects and median difference 2.6 mm |
| (Groppe et al., 2017, J Neurosci Methods)|Groppe DM et al. iELVis: An open source MATLAB toolbox for localizing and visualizing human intracranial electrode data|2017|<https://pubmed.ncbi.nlm.nih.gov/28192130/>|Method and software study|Abstract; tool pipeline, brain shift, and atlas mapping |
| (MNE-Python, Source Alignment)|MNE-Python contributors. Source alignment and coordinate frames|Online official tutorial, verified on 2026-12-08|<https://mne.tools/stable/auto_tutorials/forward/20_source_alignment.html>|Official technical documentation|Coordinates and alignment visualization, version updated with stable, code not executed |
| (MNE-Python, v1.2.2, Intracranial Contacts)|MNE-Python contributors. Locating intracranial electrode contacts|v1.2.2|<https://mne.tools/1.2/auto_tutorials/clinical/10_ieeg_localize.html>|Official tutorial|CT/MRI registration and contact identification; not run |
| (BIDS, v1.6.0, iEEG Specification)|Brain Imaging Data Structure contributors. Intracranial [[TBF-BS/EN/03_Methods and Models/Neural Activity Measurement/Electroencephalography\|Electroencephalography]]|v1.6.0|<https://bids-specification.readthedocs.io/en/v1.6.0/04-modality-specific-files/04-intracranial-electroencephalography.html>|Official data specification|Coordinates, units, processing metadata |
