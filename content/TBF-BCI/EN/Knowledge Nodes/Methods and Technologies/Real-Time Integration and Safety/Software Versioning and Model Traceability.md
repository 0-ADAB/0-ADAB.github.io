---
publish: true
type: method
title: Software Versioning and Model Traceability
description: Through version identifiers, build and data lineage, model registration, runtime configuration, event logs, and controlled change, trace actual brain–computer interface outputs back to the software, model, input data, and validation evidence in use at the time.
aliases:
- Software version traceability
- Model provenance
- Model versioning
- Software configuration management
- BCI model lineage and version management
review_status: needs_review
agent: GPT-6.2
---

# Software Versioning and Model Traceability

> **One-sentence summary:** Software versioning and model traceability is the method of establishing verifiable links among software builds, training data, models, runtime configuration, deployment, and actual decisions, so that neural interface outputs can be traced back to the corresponding implementation, data-processing history, and change evidence (IEC, 62304:2006+A1:2015; W3C, 2013, PROV; FDA, 2023, Device Software Functions).

## Quick understanding

In a brain–computer interface (BCI), two decoders with the same name may have different weights; the same set of weights may also produce completely different outputs because of changes in channel order, referencing scheme, filtering, normalization, or control mapping. Therefore, "we used model X" and "we recorded the software version number" are both insufficient to reproduce an actual run.

What really needs to be preserved is **the complete evidence chain from raw recordings to features, training, model construction, deployment, runtime state, and final output**. When an erroneous output or model drift occurs, it should be possible to answer: which version of the software, which model, which input data, what calibration state, in which time period, and under which device configuration produced this result; whether it underwent the corresponding validation; and whether anything changed during operation.

Version management answers "which version"; provenance answers "where it came from"; integrity verification answers "whether the content matches the reference"; audit records answer "when, by whom, and why a change occurred"; reproduction testing answers "whether the result can be reconstructed under the stated conditions." The five support one another and cannot substitute for one another.

## Method goals and applicable conditions

This node applies to research BCIs, continuous signal processing, conventional statistical decoders, machine learning and deep learning models, real-time adaptive models, and closed-loop control software. Medical device use also requires management according to the applicable jurisdiction, software classification, risk, and quality system. Using a version control tool does not by itself mean compliance with IEC 62304, clinical trial requirements, or regulatory approval.

| Object | What can be traced | Question to answer |
| --- | --- | --- |
| Source code and build | Commits, dependencies, toolchain, compiled artifacts | Which build actually ran |
| Raw data | Datasets, sessions, acquisition configuration, labels | Which data were used for training and testing |
| Derived data | Preprocessing, features, splits, and generation process | How input features were obtained from raw recordings |
| Model | Architecture, weights, calibration, input/output contract | Which model was used for the actual decision |
| Deployment | Combination of software, model, device, and configuration | Whether that combination was validated |
| Online state | Time, version, updates, filtering, and adaptation state | How an output was produced at a given moment |
| Risk and validation | Requirements, risks, use cases, results, approvals | Whether evidence corresponding to the current version exists |

This node provides a research and engineering information-management framework; all examples are fictitious or abstract identifiers and do not contain real subject data, clinical control parameters, or production device credentials. For stimulation and other high-risk devices, version switching, model updates, and rollback must follow approved change and risk-control procedures; the examples in this node must not be used directly for clinical deployment.

## Basic principles

### 1. Software versions, model versions, and runtime instances are different entities

A readable version number usually indicates only some naming or release convention. For example, `v2.1.0` does not automatically identify a specific compilation result, nor does it prove that source files, dependencies, and the build environment were unchanged. Distinguish:

| Identifier | Meaning | Main limitation |
| --- | --- | --- |
| release/version | Human-readable release number | A tag of the same name can be incorrectly reused |
| commit ID | A particular commit in the source repository | Does not cover uncommitted files, external dependencies, or the actual compiled artifact |
| build ID | Identity of a particular build or release artifact | Must be linked to build inputs and evidence |
| artifact digest | Digest computed over the bytes of a specified file | Does not prove the software is correct, the source is trustworthy, or it is clinically valid |
| model ID | A specific model artifact and its contract | Weights alone are insufficient to define a complete decoder |
| deployment ID | Actual software–model–device–configuration combination | Cannot reflect later state unless runtime changes are recorded |
| run/session ID | A single run or study session | Not automatically linked to the artifact actually loaded |
| state revision | Identity of an online update or state snapshot | The order of occurrence and validity time should also be stored |

It is recommended that every release and training artifact have an unambiguous identity, and that the loaded artifact be recorded in actual startup and runtime logs, rather than only noting the version the developer intended to use.

### 2. Content digests and integrity

For a byte sequence $b$ of a file, a cryptographic hash function can be used to form a content digest

$$
d=H(b).
$$

For example, SHA-256 outputs 256 bit (usually represented as 64 hexadecimal characters). A digest binds a record to specific content: once the same file is modified, it will usually yield a different digest. But the digest itself does not prove that the file comes from a trusted publisher, nor that it has no security vulnerabilities or that the training data are unbiased.

Expected digests should be associated with a controlled release manifest, and identity verification, access control, and integrity protection managed according to risk and information-security requirements. Verifying a digest is meaningful only against a trusted reference. If both the file and the reference manifest can be modified without authorization, their agreement still cannot establish trustworthiness. The NIST SSDF provides a framework of secure software development lifecycle practices that can assist in designing build and release integrity (NIST, 2022, SP 800-218).

Multi-file models usually include architecture, weights, input feature definitions, preprocessing, and runtime environment together. It is recommended to store component digests and a manifest digest separately; the manifest encoding and serialization should be specified to avoid unnecessary digest mismatches caused by changes in file order, whitespace, or encoding. Archival digests must not be treated as a means of privacy anonymization, especially for low-entropy identifiers that can be guessed by dictionary attack.

### 3. Data and model lineage: entities, activities, and responsible agents

The W3C PROV framework provides entities, activities, agents, and their relations for describing how information is generated (W3C, 2013, PROV). Mapped to BCI:

- Entities: raw EEG/iEEG data, label files, feature data, training splits, software builds, model weights, deployment configuration, and run records.
- Activities: acquisition, re-referencing, filtering, segmentation, feature extraction, training, evaluation, calibration, release, and online update.
- Responsible agents: operators, reviewers, automated build systems, training jobs, or other controlled agents.

Lineage can be represented as a directed graph:

$$
G=(V,E).
$$

$V$ is the set of record nodes such as entities, activities, and agents; $E$ denotes use, generation, derivation, and responsibility relations. The generating activity of a derived entity should point to the actual inputs and the versions used, not merely to a mutable directory. Feedback and iterative training can be split into different entity versions over time so that each state-generation relation is clear; the "current model" during iteration must not be kept as a single file that is always overwritten, making history untraceable.

W3C PROV is only a general representation framework and does not require medical software to adopt a particular database or specific serialization format. Research records may be implemented with JSON, a relational database, or another controlled system, but equivalent queryable relations should be preserved.

### 4. BCI data lineage and metadata

The BIDS 1.10.1 dataset description specification provides the dataset name, BIDS version, and provenance information such as `GeneratedBy` and `SourceDatasets` through `dataset_description.json`. For derivative datasets, generation-process information must be retained according to the derivative dataset requirements of that version (BIDS, v1.10.1, Dataset Description).

BCI still needs to supplement the runtime elements that generic BIDS metadata do not cover:

| Data source | Suggested tracking content |
| --- | --- |
| Acquisition | Controlled subject ID, session, acquisition device/firmware, sampling, reference, and channel order |
| Spatial | Actual electrode positions, coordinate system, transform version, bad channels, and re-localization |
| Events and labels | Event source, actual/cued times, manual revisions, annotator, and version |
| Preprocessing | Filtering, referencing, resampling, normalization, masking, and causality |
| Features | Feature order, units, frequency bands, window length, output dtype, and missing-data policy |
| Training/test | Dataset version, subject/session/trial splits, exclusion rules |
| Derived results | Generating activity, input digests, algorithm, parameters, software, and output digest |

Raw data should be stored in a controlled manner and must not be overwritten by derived data. If data are subject to authorization or privacy restrictions, accessible version identifiers and provenance records should be kept in a controlled environment; the complete data need not be made public. Data corrections require creating a new version that states its relationship to the old version and the impact; already reported experiments must not be "corrected" by modifying the original labels without leaving a record.

### 5. A model is a combination of weights and an input/output contract

For a linear decoder, let the feature vector be $\mathbf z$, the model matrix $W$, and the bias $\mathbf b$:

$$
\hat{\mathbf y}=W\mathbf z+\mathbf b.
$$

If the raw signal is first standardized using the training-period mean $\mu$ and scale $\sigma$, so that $\mathbf z=(\mathbf x-\boldsymbol\mu)/\boldsymbol\sigma$, then $W,\mathbf b,\boldsymbol\mu,\boldsymbol\sigma$ jointly determine the actual output. Even with identical weights, the output will change if the input order is wrong, units change, or standardization parameters differ.

Let the channel/feature permutation matrix be $P$; an incorrect permutation causes the model to receive $P\mathbf z$, and the output difference under the same model is

$$
\Delta\hat{\mathbf y}=W(P-I)\mathbf z.
$$

This shows that matching array dimensions does not mean matching semantics. For BCI, channel ordering, feature bands, time windows, referencing scheme, valid-data criteria, and missing-channel handling must all form part of the input contract. The output contract includes class correspondence, units, control mapping, coordinate orientation, and state semantics.

Deep learning models should additionally record model structure, operator implementations, precision, inference framework, dependencies, training strategy, and model file format. Model quantization or inference conversion may produce numerical differences and should generate independent artifact identities and comparative validation; the same model digest must not be reused to represent different execution artifacts.

### 6. Reproducibility and numerical consistency

Distinguish at least three goals:

| Reproduction level | What is checked |
| --- | --- |
| Artifact consistency | File digests match the archive |
| Run consistency | Outputs match, or are within a predefined tolerance, under fixed input, initial state, and execution environment |
| Scientific conclusion reproduction | Conclusions, statistics, and functional performance are supported under independent runs or data |

Fixing a random seed does not necessarily make outputs bit-identical across all hardware, parallel algorithms, and third-party dependencies. Training results may be affected by nondeterministic operators, parallel summation order, drivers, floating-point precision, and software versions. Random seeds, determinism settings, hardware, and dependencies should be recorded, and it should be stated explicitly whether what was achieved is bit-identical agreement, agreement within numerical tolerance, or reproduction of results in a statistical sense.

For two continuous outputs obtained from a fixed input, one can compute

$$
e_{\max}=\max_i|\hat y_i-y_i^{\rm ref}|,\quad
RMSE=\sqrt{\frac1N\sum_i(\hat y_i-y_i^{\rm ref})^2}.
$$

Both have the same units as the output. Tolerances must be determined in advance according to use, and version differences must not be masked by arbitrarily widening the tolerance. Classification decisions also require checking output changes near decision boundaries; a very small floating-point difference may change a discrete decision. Numerical validation and behavioral validation therefore need to be performed together.

### 7. Online state and adaptive models

A real-time neural interface is not determined only by a static model. Let

$$
u_k=\pi_{\theta_k,c_k}(z_k,h_k),
$$

where $\theta_k$ is the model weights, $c_k$ is the runtime configuration, $h_k$ is the filtering, state estimation, normalization, or other internal state, and $z_k$ is the feature available at that time. Even if $\theta_k$ is unchanged, changes in $h_k$ or $c_k$ may lead to different outputs.

Online adaptation can be abstracted as

$$
(\theta_{k+1},h_{k+1})=U(\theta_k,h_k,z_k,\ell_k,q_k),
$$

where $\ell_k$ denotes the calibration label or proxy available at the time and $q_k$ is the quality state. This expression shows that the evolution of model and state depends on inputs and temporal order; it is not the automatic update algorithm of any clinical system.

The actual update time, input data, parent version, update code and state, post-update identity, and validation status should be stored. If storing the complete state per sample is too costly, and if risk and reproduction requirements permit, reconstruction may rely on validated state snapshots, incremental events, and complete inputs; it must be tested that replay actually restores the state, rather than merely assuming recoverability.

Jarosiewicz et al.'s human self-calibration BCI study shows that neural nonstationarity can be mitigated through software adaptation; this also means that "the model version at session start" is insufficient to represent the entire session (Jarosiewicz et al., 2015, Sci Transl Med). Training a subsequent model using retrospectively inferred targets must not be misdescribed as that model having been used for past decisions.

## Implementation workflow and key parameters

### 1. Lifecycle and release baseline

The official scope of IEC 62304:2006+A1:2015 covers medical device software lifecycle processes; the FDA 2023 software submission guidance addresses the documentation needed for safety and effectiveness evaluation of software functions that are medical devices. ISO 14971:2019 provides the risk management process (IEC, 62304:2006+A1:2015; FDA, 2023, Device Software Functions; ISO, 14971:2019). This node organizes methods only on the basis of official catalogs and guidance publication pages, and does not paraphrase clause by clause the standards or guidance texts that were not obtained.

It is recommended to establish the following traceable release baseline:

1. Specify intended use, software functions, data contracts, risks, and validation requirements.
2. Fix source commits and external dependencies; store the build environment, logs, artifacts, and digests.
3. Fix raw data and derived data versions; store training/validation/test splits and the generation process.
4. Store model artifacts, input/output contracts, evaluation reports, and applicable conditions.
5. Link software, model, device firmware, and runtime configuration, and complete independent validation under matched conditions.
6. Record approval and release, verify the identity actually loaded, and preserve changes and anomalies during operation.
7. For updates and rollbacks, perform impact analysis, risk assessment, regression testing, and evidence archiving.

The research phase may use a lightweight implementation, but this must not be an excuse to omit the key information that determines experimental reproducibility. Medical products need to complete the corresponding processes according to the applicable quality system and regulations, rather than directly applying a research checklist as proof of compliance.

### 2. Versioned manifest example

The following YAML is only a data-structure example for a fictitious research session; identifiers use placeholders, and it is not a real configuration or deployable control file of any existing device.

```yaml
run_id: example_run_001
session_id: example_session_01
software:
  release: example_release
  commit: recorded_commit_id
  build_digest: recorded_build_digest
  dependency_lock_digest: recorded_lock_digest
device:
  device_config_id: recorded_device_configuration
  firmware_id: recorded_firmware_version
model:
  model_id: recorded_model_id
  artifact_digest: recorded_model_digest
  parent_model_id: recorded_parent_or_null
  training_dataset_id: recorded_dataset_revision
  split_id: recorded_split_manifest
  feature_contract_id: recorded_feature_contract
  preprocessing_id: recorded_preprocessing_revision
runtime:
  calibration_id: recorded_calibration_id
  configuration_digest: recorded_config_digest
  clock_epoch_id: recorded_clock_epoch
  initial_state_id: recorded_initial_state
verification:
  requirements_baseline_id: recorded_requirements
  test_report_id: recorded_validation_report
  release_decision_id: recorded_review
```

The actual manifest should also specify the compatibility relationship between software and device interfaces. All identities in the manifest must be generated or verified by the real system and must not merely be filled with manually guessed values. Model weights, feature contracts, and test reports should be associated with unambiguous artifact identities; for controlled data, patient personal information should not be embedded directly in the manifest.

### 3. Training and evaluation data isolation

The IMDRF 2025 GMLP (Good Machine Learning Practice) guiding principles emphasize appropriate independence of training and test sets, matching the intended population and use, and monitoring model performance after deployment (IMDRF, 2025, GMLP). In BCI, the following leakage especially must be prevented:

- Overlapping time windows from the same trial entering training and testing separately.
- Data from the same subject used both for training and for evaluating generalization to supposedly unseen subjects.
- Normalization, bad-channel detection, or band selection computed on the full session before splitting off the test set.
- Repeatedly selecting models on the test set while still calling that set an independent test.
- Using future behavior or labels to correct already-reported online outputs.

The training split manifest should include group, session, trial, and time period, and should specify the attribution of overlapping windows, repeated sentences, data augmentation, and derived samples. Derived samples generated from the same raw sample may also cause cross-split leakage; independence cannot be judged merely by different file names.

### 4. Model cards and risk-related documentation

Mitchell et al. proposed model cards to improve transparency about the intended use, evaluation conditions, and limitations of trained models (Mitchell et al., 2019, FAT\*). When applying this to BCI, it is recommended to record at least the model's purpose, target population or study participants, input modalities, training data and splits, intended and out-of-scope conditions, task metrics, cross-session results, failure conditions, update method, and validation reports. A model card is a readable explanatory document, not an automatically generated audit log, and cannot replace the software lifecycle or clinical validation.

For stimulation or other outputs with actual risk, control mappings and risk-control validation must additionally be stored; reporting only classification performance in a model card is not appropriate.

### 5. Software bill of materials (SBOM) and supply chain

An SBOM describes software components and related versions and helps identify dependencies and the scope of vulnerability impact. Dependency lock files, SBOMs, actual build artifacts, and model lineage are different records: a lock file expresses intended dependencies, an SBOM describes the component inventory, build artifact digests characterize the actual files, and training lineage records how the model was generated. Missing any one of these may impair traceability.

NIST SSDF v1.1 provides a framework of secure software development practices; the FDA February 2026 cybersecurity guidance provides recommendations for the design, labeling, and premarket submission documentation of devices with cybersecurity risk (NIST, 2022, SP 800-218; FDA, 2026, Cybersecurity Guidance). The FDA official cybersecurity resources page also describes recommendations regarding SBOMs in submission documentation (FDA, Cybersecurity Resources). This round did not verify the body of the 2026 guidance page by page, and does not claim that all research BCIs must deliver SBOMs in the same format.

Development dependencies and the components actually running on the device should be distinguished, and third-party versions, sources, known limitations, and update impact retained. After a vulnerability is found, updating only the software dependency while ignoring its impact on model inference, timing, and risk control is not acceptable; nor is automatically ignoring security risk in order to preserve the reproducibility of an old model.

### 6. Change and rollback

The FDA August 2025 formal PCCP (predetermined change control plan) guidance provides recommendations for regulatory submissions concerning AI-enabled device software functions (FDA, 2025, PCCP Guidance). Its purpose is to manage changes within a specified plan under the applicable regulatory framework; it is not a blanket pass allowing all model changes to proceed without review or to be automatically authorized.

For research and product versions, the reason for change, affected software/model/data/configuration, risk analysis, expected performance change, validation and approval, actual deployment time, and rollback compatibility should be stored. Model updates must not be decoupled from preprocessing, state initialization, or feature contracts. For devices with clinical risk, the actual authority and admission for deployment and rollback must be determined by an approved control process.

When the scope of an update exceeds the existing validation conditions, it should be flagged as a new validation question. A higher offline accuracy of a new model alone does not justify inferring that it can be deployed safely, nor is rollback equivalent to simply copying the old weight file.

## Performance evaluation and quality control

### 1. Traceability coverage

For a predefined set of $N$ requirements or run records that need to be traced, one can define

$$
C_{\rm trace}=\frac{N_{\rm complete}}{N}.
$$

"Complete" must be predefined, including presence of required fields, resolvable references, consistent versions and digests, and corresponding validation reports. This ratio describes only coverage of the given checklist; it does not prove scientific validity or acceptable risk; missing evidence for one critical safety requirement cannot be offset by a large number of otherwise complete records.

It is recommended to report separately: the proportion of resolvable lineage, version/digest consistency, the proportion of deployment identities that can be confirmed, requirement–risk–test trace coverage, and the proportion of anomalous events that can be traced back.

### 2. End-to-end reproduction testing

| Test | Verification objective |
| --- | --- |
| Artifact verification | Source code, model, configuration, and build correspond to the controlled manifest |
| Data lineage query | Locate the specific data version, split, preprocessing, and labels from the model |
| Fixed-input replay | Output matches the reference under the same causal input and initial state |
| Online state reconstruction | Restore calibration and updates in order to reproduce key decisions |
| Configuration compatibility | Channels, units, feature order, model, and device interfaces match |
| Risk regression | Relevant functions and abnormal behavior still meet approved requirements after change |

Replay should distinguish data available at the time from data completed retrospectively; the latter may be used for root-cause analysis but cannot be called a reproduction of the original online behavior. For BCIs involving feedback, simply replaying records cannot reconstruct how the user would have adapted after another model was actually deployed, so independent functional validation under real feedback conditions is also required.

### 3. Auditing, privacy, and anomaly handling

Logs should contain monotonic time or a validated clock mapping, session, artifact identity, event order, and actual execution information. Timestamp jumps or restarts should record the identity of the time segment, to avoid mistaking discontinuous time for a continuous sequence. Audit records must have appropriate permissions and integrity protection; logs involving subject privacy require restricted access, reasonable retention periods, and compliance with ethics and applicable regulations. Identifiable information or secret credentials must not be retained indefinitely and indiscriminately in the name of completeness.

When evidence is missing, digests do not match, versions are unknown, or records cannot be reconstructed, this should be flagged as insufficient evidence and the investigation results retained. A manually backfilled version label must not substitute for unrecoverable facts about the actual run.

## Relationship to brain–computer interfaces

Software and model traceability determines whether BCI research can be reused, compared, and reviewed across experiments. EEG studies require precise tracing of reference, channels, and time windows; intracortical BCIs require tracing of unit or threshold-crossing definitions and cross-day calibration; language BCIs also require tracing of language models, vocabularies, and error-correction strategies; and stimulation closed loops require storing the versions of the model, actual execution, risk control, and abnormal states together.

If the weights and feature contract actually loaded cannot be determined for a high-performance model, errors cannot be reliably attributed or iterative results compared. Conversely, complete traceability records do not mean that model performance has been validated. Version management, closed-loop online debugging, fault detection and degraded-mode control, and clock synchronization verification need to jointly form the system evidence chain.

## Representative studies and reproduction information

### 1. W3C PROV and BIDS

(W3C, 2013, PROV) provides an exchangeable provenance description system that supports representation of entities, activities, and responsible agents. The official overview page was verified; it is not claimed that BCI must adopt all of its serialization formats.

(BIDS, v1.10.1, Dataset Description) provides a version-pinned dataset description specification, in which GeneratedBy and SourceDatasets can express the provenance of derived data. The versioned web page was verified; the BIDS validator was not actually run, and the evolving BEP028 draft was not treated as a mandatory specification of that version.

### 2. Model reporting and human self-calibration

(Mitchell et al., 2019, FAT\*) proposed the model card transparency reporting framework; the research focus is mainly human-centered machine learning applications, and it can serve as a reference for BCI model reporting structure rather than as medical device regulation.

(Jarosiewicz et al., 2015, Sci Transl Med) demonstrated in point-and-click communication by participants with tetraplegia that automatic calibration mitigates nonstationarity, with the abstract reporting self-paced typing over hours to days. The official abstract and manuscript search snippets were verified; per-session data, models, or update logs were not downloaded, and it is not claimed that the study can be fully replayed. This study supports the importance of online state history; it is not a direct controlled trial of version-traceability software.

### 3. Formal standards and current regulatory materials

The official publication records of the IEC 62304 base edition and 2015 amendment, ISO 14971:2019, the FDA 2023 software documentation guidance, the IMDRF 2025 GMLP, the FDA August 2025 formal PCCP guidance, and the February 2026 cybersecurity guidance were all verified. The FDA 2025 PCCP must not be conflated with the earlier 2024 publication record or the early-2025 explanatory sessions as the same version. Paid standards and the body of the guidance were not obtained or verified page by page, and no determination of regulatory applicability for a target device was made.

## Applicable limitations and failure conditions

- Git commits, release numbers, file digests, and model weights cannot independently define a complete runtime instance.
- Consistency between data metadata and digests does not guarantee that the data are correct, the model unbiased, or the software free of risk.
- If online state is unrecorded, inputs are missing, or non-reproducible external services are used, the original decision may not be recoverable.
- Random seeds, dependency locking, and containers cannot automatically guarantee bit-for-bit reproduction.
- Retrospective replay cannot replace independent experiments under real feedback conditions.
- Model cards, SBOMs, and PCCPs cannot replace actual risk assessment, clinical validation, or regulatory approval.
- Privacy protection and access-control requirements may restrict data disclosure; the controlled access conditions needed for reproducibility should be specified.

To be supplemented: the actual data structures of the target knowledge base and experimental system, version naming conventions, software risk classification and formal standard clauses, change control and regulatory requirements in applicable jurisdictions, and independent replay and fault-tracing benchmarks. The checklists and metrics in this node are an engineering synthesis; no real BCI software release or model deployment was carried out.

## Related nodes

[[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Real-Time Integration and Safety/Closed-Loop Online Debugging|Closed-Loop Online Debugging]]; [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Real-Time Integration and Safety/Fault Detection and Degraded-Mode Control|Fault Detection and Degraded-Mode Control]]; [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Real-Time Integration and Safety/Latency Measurement and Clock Synchronization Verification|Latency Measurement and Clock Synchronization Verification]]; [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Neural Writing and Feedback Technologies/Stimulation and Recording Timing Coordination|Stimulation and Recording Timing Coordination]]; Neural Recording Reference and Grounding Strategy. The actual knowledge base archive paths and bidirectional links have not yet been verified.

## References

| In-text citation | Author/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (IEC, 62304:2006+A1:2015)|IEC. Medical device software — Software life cycle processes|2006 and 2015 amendment|<https://webstore.iec.ch/en/publication/6792>|International standard|Official catalog, amendment, and validity status; complete clauses not obtained |
| (ISO, 14971:2019)|ISO. Medical devices — Application of risk management to medical devices|2019|<https://www.iso.org/standard/14971>|International standard|Official scope; risk management process |
| (W3C, 2013, PROV)|W3C. PROV-Overview: An Overview of the PROV Family of Documents|2013|<https://www.w3.org/TR/prov-overview/>|Open technical specification overview|Official overview; provenance information framework, not medical regulation |
| (BIDS, v1.10.1, Dataset Description)|BIDS contributors. Dataset description|1.10.1|<https://bids-specification.readthedocs.io/en/v1.10.1/modality-agnostic-files/dataset-description.html>|Data specification|Versioned official web page; GeneratedBy and SourceDatasets, validator not run |
| (NIST, 2022, SP 800-218)|NIST. Secure Software Development Framework (SSDF) Version 1.1: Recommendations for Mitigating the Risk of Software Vulnerabilities|2022-02|<https://csrc.nist.gov/pubs/sp/800/218/final>|Software security technical framework|Official publication page and scope; not a BCI-specific standard |
| (Mitchell et al., 2019, FAT\*)|Mitchell M et al. Model Cards for Model Reporting|ACM FAT\* 2019|<https://doi.org/10.1145/3287560.3287596>|Primary methods research|Publisher abstract and author affiliation records; transparency reporting framework |
| (Jarosiewicz et al., 2015, Sci Transl Med)|Jarosiewicz B et al. Virtual typing by people with tetraplegia using a self-calibrating intracortical brain-computer interface|2015-11-11|<https://pubmed.ncbi.nlm.nih.gov/26560357/>|Primary human BCI research|Abstract and PMC <https://pmc.ncbi.nlm.nih.gov/articles/PMC4765319/> search snippets; self-calibration |
| (FDA, 2023, Device Software Functions)|FDA. Content of Premarket Submissions for Device Software Functions|2023-06|<https://www.fda.gov/regulatory-information/search-fda-guidance-documents/content-premarket-submissions-device-software-functions>|Regulatory guidance|Official publication page and scope, not verified page by page |
| (IMDRF, 2025, GMLP)|IMDRF. Good machine learning practice for medical device development: Guiding principles|2025-01|<https://www.imdrf.org/documents/good-machine-learning-practice-medical-device-development-guiding-principles>|International regulatory guiding principles|Official publication and FDA/GOV.UK official descriptions; independent datasets and lifecycle principles |
| (FDA, 2025, PCCP Guidance)|FDA. Marketing Submission Recommendations for a Predetermined Change Control Plan for Artificial Intelligence-Enabled Device Software Functions|2025-08|<https://www.fda.gov/regulatory-information/search-fda-guidance-documents/marketing-submission-recommendations-predetermined-change-control-plan-artificial-intelligence>|Regulatory guidance|Official formal publication page, specific change-review clauses to be verified |
| (FDA, 2026, Cybersecurity Guidance)|FDA. Cybersecurity in Medical Devices: Quality Management System Considerations and Content of Premarket Submissions|2026-02|<https://www.fda.gov/regulatory-information/search-fda-guidance-documents/cybersecurity-medical-devices-quality-management-system-considerations-and-content-premarket>|Regulatory guidance|Official publication page; design, labeling, and submission documentation scope, not verified page by page |
| (FDA, Cybersecurity Resources)|FDA. Cybersecurity Resources for Medical Device Manufacturers: Guidance, Resources, and FAQs|Online page, retrieved 2026-12-08|<https://www.fda.gov/medical-devices/medical-device-cybersecurity/cybersecurity-resources-medical-device-manufacturers-guidance-resources-and-faqs>|Regulatory explanation|Official FAQ search results; SBOM-related submission recommendations |
