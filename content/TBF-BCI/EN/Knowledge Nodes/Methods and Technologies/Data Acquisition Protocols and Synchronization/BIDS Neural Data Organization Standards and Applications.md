---
publish: true
type: method
title: BIDS Neural Data Organization Standards and Applications
description: Explains the rules for organizing neural data under BIDS 1.11.2—directories, naming, metadata, events, and multimodal organization—as well as raw data, derivative data, validation, conversion, and reproducible BCI workflows.
aliases:
- Brain Imaging Data Structure
- BIDS
- EEG-BIDS
- iEEG-BIDS
- MEG-BIDS
- NIRS-BIDS
- Brain Imaging Data Structure
review_status: needs_review
agent: GPT-6.2
---

# BIDS Neural Data Organization Standards and Applications

> **In one sentence:** Brain Imaging Data Structure (BIDS) is a community-maintained data organization specification that makes neuroimaging and electrophysiological experimental data easier to find, interpret, validate, and reuse by unifying directories, file naming, data formats, and machine-readable metadata; it is not a single signal binary format, nor can it replace validation of signal quality, synchronization, and scientific validity (Gorgolewski et al., 2016, Sci Data; Poldrack et al., 2024, Imaging Neurosci).

## Quick Understanding

Different laboratories may save EEG, motor imagery cues, channel locations, and experimental parameters under their own file names. Even when researchers obtain the signal files, they may not be able to tell which event corresponds to left-hand imagery, which channel is bad, or what the sampling rate and reference are. BIDS establishes common organization and description rules for these objects, enabling analysis software to locate data by participant, session, task, modality, and run, and to read the associated metadata.

For example, `sub-01_ses-02_task-mi_run-01_eeg.vhdr` denotes the entry file of an EEG recording for a particular participant, session, and task; associated JSON and TSV files can describe acquisition parameters, channels, and events, respectively. Signals may still be stored in established formats permitted by the specification, such as BrainVision or EDF, rather than having to be converted into a proprietary binary encoding called BIDS.

The BIDS Validator can check many structural and metadata issues, but even a successful validation cannot prove that event clocks are aligned, labels are correct, artifacts have been adequately handled, or that decoding evaluation is free of data leakage.

## Method Objectives and Applicability Conditions

### 1. Specification Version Adopted in This Node

This node takes **1.11.2**, as shown on the official BIDS stable page at the time of retrieval on 2026-12-08, as the basis for its rules. The formal specification, BIDS Extension Proposals (BEPs), historical extension papers, and the support scope of specific tools must be distinguished. Historical papers can explain the reasons a certain data structure took shape, but the actual required fields, available entities, and file formats are governed by the formal specification of the target version. For long-term datasets, the version should be pinned rather than automatically using whatever version the stable link points to each time.

The table of contents of the BIDS 1.11.2 formal specification already lists modalities such as EEG, iEEG, MEG, NIRS, Motion, and EMG, as well as rules for general events, auxiliary physiological recordings, and derivative data (BIDS, 1.11.2, Common principles; BIDS, 1.11.2, EMG).

### 2. Inputs, Outputs, and Scope of Applicability

Inputs include the actual acquisition files, device and experimental metadata, event logs, channel dictionaries, electrode/sensor locations, synchronization materials, participant and session information, and applicable consent, sharing permissions, and data licenses. Outputs are a BIDS dataset of the specified version, validation results, data conversions, and provenance records; derivative data, features, and decoding models are organized separately.

| Object | Primary responsibility | Must not be confused with |
| --- | --- | --- |
| BIDS specification | File organization, names, formats, fields, and associations | Does not prescribe all decoding algorithms |
| Signal carrier format | Actually encodes samples, events, or device data | EDF, BrainVision, SNIRF, NWB, etc. are not equivalent formats |
| BIDS Validator | Checks whether an implementation conforms to the supported rules | Cannot guarantee scientific correctness or adequate privacy |
| MNE-BIDS | Interface for reading, writing, and converting electrophysiological data | Software support scope is not the entire specification |
| BIDS Derivatives | Defines organization and provenance for the derivative data it covers | Arbitrary model/feature files are not automatically standard derivative types |
| Data repository | Storage, access, versioning, release, and permissions | BIDS compliance does not imply permission for public release |

(Gorgolewski et al., 2016, Sci Data; Appelhoff et al., 2019, J Open Source Softw; BIDS, 1.11.2, Derivatives)

BIDS can be applied to private data management by individuals or institutions and does not require that all data be made public. Human neural recordings and behavioral data may involve sensitive information, and sharing must comply with the original consent, ethics, and institutional policies. One cannot infer from compliance with the directory specification that arbitrary patient data may be reused.

### 3. BCI-Specific Knowledge Boundaries

In addition to neural waveforms, BCI data may also contain stimulus codes, proxy labels of intent, movement trajectories, non-control states, decoder confidence, model versions, and actual control outputs. Some of these objects already have a formal BIDS expression path, while others may not yet have standardized derivative types or dedicated fields. One may add defined columns to permitted tables, store traceable project metadata, or organize objects not covered by the specification separately with explicit documentation; one must not invent a suffix and then claim it has been accepted into BIDS.

## Basic Principles

### 1. Data Hierarchy, Entities, and File Names

A BIDS dataset consists of a root directory and participant directories; where applicable, a participant directory contains `ses-<label>` and is then organized by data type (datatype). A file name is composed of order-constrained `key-value` entities, a suffix, and an extension. The entities actually available depend on the data type and file type; not all common entities may be arbitrarily added to every name.

| Common element | Semantics | BCI example |
| --- | --- | --- |
| `sub-` | Participant identifier | `sub-01` |
| `ses-` | Session identifier | `ses-02` |
| `task-` | Task identifier | `task-mi` |
| `run-` | Repeated-run index | `run-01` |
| `acq-` | Acquisition protocol label | Distinguishes acquisition configurations in permitted file types |
| `recording-` | Recording stream label | Distinguishes streams of auxiliary physiological recordings |
| `tracksys-` | Motion tracking system label | `tracksys-imu` |
| suffix | File object type | `eeg`, `events`, `channels` |
| extension | Actual file encoding | `.vhdr`, `.tsv`, `.json` |

The permitted characters, order, and conditions for entity labels and indices must be checked against the Entities and Entity table of the target version. Do not use task names with spaces, underscores, or free text in place of valid entity values; a human-readable description of the task may be placed in appropriate metadata.

Participant identity mapping should not directly use names, national ID numbers, or original clinical identifiers. `ses` and `run` are structured labels and do not automatically imply a particular time interval; researchers should define their actual experimental meaning in the documentation. `ses-01` for different participants need not correspond to the same day, and file names cannot replace the actual acquisition order or study design (BIDS, 1.11.2, Common principles).

### 2. REQUIRED, RECOMMENDED, OPTIONAL, and Additional Fields

The specification assigns requirement levels per file, entity, or field. REQUIRED is content that must be provided under the corresponding applicable conditions; RECOMMENDED means it should be provided whenever possible; OPTIONAL means the specification permits but does not require it. Some items become REQUIRED only when specific conditions hold. For example, when an electrodes coordinate TSV is provided for EEG, an applicable coordinate system JSON must be present at the same time. One cannot assert that a file itself is required in all datasets merely because a column within it is marked REQUIRED; both file-level and field-level provisions must be checked.

Likewise, permitting additional columns does not mean that standard reserved columns may be interpreted arbitrarily. Project-specific custom data should clearly define descriptions, units, categorical levels, and the meaning of missing values, using the mechanisms provided by the specification wherever possible rather than filling device parameters into semantically unrelated fields. Missing values should be handled according to the `n/a` and other provisions permitted for the corresponding file; unknown values should not be written as 0, nor should device parameters be fabricated (BIDS, 1.11.2, Common principles; BIDS, 1.11.2, EEG).

### 3. Raw Data, Source Data, and Derivative Data

The BIDS Common principles distinguish levels of data generation and processing. Original device exports (source data) may be kept in permitted locations, and the necessary format conversions then performed to construct BIDS raw data; preprocessing or analysis results whose meaning differs from that of acquisition should be managed as derivative data. Source files and traceable information about the conversion should be retained; filtering, artifact removal, re-referencing, or model outputs should not be recorded by overwriting raw files.

For example, converting a vendor acquisition format to a BIDS-permitted BrainVision encoding, while preserving the original measurements and metadata as far as possible, counts as organizing raw data; the signal after ICA artifact removal, computed covariances, and predicted labels are downstream processing results. A particular raw conversion may inevitably introduce changes in encoding precision, so conversion fidelity must be verified. The boundary between raw and derivative cannot be defined by file-name suffixes alone (BIDS, 1.11.2, Common principles; BIDS, 1.11.2, Derivatives).

### 4. JSON, TSV, and the Inheritance Principle

JSON is used for structured key–value metadata; TSV is used for tables of participants, events, channels, locations, and so on. Column names, order, units, data types, capitalization, missing values, and the presence or absence of a header must all be checked against the specification. Some compressed time-series TSV.GZ files use the JSON `Columns` field to define column names instead of a TSV header, so the rules for ordinary event TSVs cannot be applied indiscriminately to physiological time series.

The BIDS Inheritance Principle allows applicable metadata files to reside at a higher level and provide a common description for multiple data files that match the entity conditions. More specific applicable metadata may supply or override the corresponding keys; inheritance is not arbitrary concatenation across all file types, nor is simply choosing the nearest file in the path the only rule. It must be judged according to the entity subset, level, data type, and specification conditions.

For example, task metadata shared by all MI recordings may be placed in an applicable file at the root level; if the actual sampling rate or hardware configuration differs for a particular run, this should be stated explicitly in a more specific applicable sidecar, so as to avoid inheriting an incorrect global default to a different device. Changing a higher-level file may affect multiple recordings, so the resolved effective metadata must be validated rather than merely examining the JSON files on disk one by one (BIDS, 1.11.2, Common principles).

### 5. Dataset-Level Root Descriptions

`dataset_description.json` is an important entry point for dataset identity. `Name` and `BIDSVersion` are REQUIRED; `DatasetType`, authors, license, version, citation, and other fields should be set according to the actual situation, and arbitrary licenses from examples must not be copied to real human data.

The following is a JSON example for demonstration only and does not represent real project metadata:

```json
{
  "Name": "Example MI EEG dataset",
  "BIDSVersion": "1.11.2",
  "DatasetType": "raw"
}
```

`participants.tsv` can record participant identifiers and the necessary attributes permitted for sharing; if corresponding additional columns are provided, their meaning and units should be described according to the specification. The `README` explains the experimental background, data organization, device limitations, synchronization strategy, and usage instructions; licenses, citations, and change logs should be provided according to the specification and actual project policies. A version-number declaration cannot replace actual verification of the rules (BIDS, 1.11.2, Dataset description).

### 6. Event Times, Trial Labels, and Semantics

`*_events.tsv` records experimental events and their times. The 1.11.2 Events chapter specifies `onset` and `duration` as the first two columns, in seconds. `onset` is relative to the first stored data point of the corresponding task data file; negative values may indicate events occurring before the recording began. `duration` is non-negative, and 0 may indicate a near-instantaneous event; unknown or unavailable values are handled as `n/a` as permitted by the specification. `trial_type`, `response_time`, `HED`, and so on are optional columns, and other columns may be added according to the rules. Accompanying descriptions should be provided for `trial_type` and custom columns.

The following is an illustrative event table for a hypothetical MI experiment; the values and event definitions are not from a real acquisition:

```tsv
onset	duration	trial_type	trial_id
0.000	2.000	rest	1
2.000	4.000	cue_left	1
6.000	2.000	rest	2
8.000	4.000	cue_right	2
```

Its `events.json` could describe:

```json
{
  "trial_type": {
    "Description": "Experimental event category",
    "Levels": {
      "rest": "Rest interval",
      "cue_left": "Instruction to imagine left-hand movement",
      "cue_right": "Instruction to imagine right-hand movement"
    }
  },
  "trial_id": {
    "Description": "Identifier linking events belonging to the same experimental trial"
  }
}
```

The cues here are experimental conditions, not the user's true intent measured directly. Actual movements, error feedback, decoding predictions, and target cues should be recorded with distinct semantics, avoiding collapsing them into a single label.

If the common reference time of the first stored sample is $t_0$ and the synchronized physical event time is $t_e$, then

$$
\mathrm{onset}=t_e-t_0.
$$

Under regular sampling with no gaps, the continuous sample coordinate of an event is $q=f_s\cdot\mathrm{onset}$. If the nearest index $n=\operatorname{round}(q)$ is taken, the rounding method and timing error should be recorded; a negative onset does not correspond to a valid sample index in the file. The event table retains values in seconds, and physical timing should not be discarded because of index rounding. If the recording contains discontinuities, dropped samples, or a varying sampling rate, this linear formula cannot be applied directly.

BIDS recommends that time numbers be recorded at a precision appropriate to the experiment; the official Events example states that 1000 Hz EEG should provide at least three decimal places, but the number of decimal places cannot prove the hardware synchronization precision of events (BIDS, 1.11.2, Events).

### 7. EEG-BIDS: File Formats and Acquisition Metadata

The 1.11.2 EEG chapter permits EDF (`.edf`), BrainVision (`.vhdr/.vmrk/.eeg`), EEGLAB (`.set` with optional `.fdt`), and BioSemi BDF (`.bdf`); EDF or BrainVision is recommended. BrainVision is a group of mutually referencing files, so conversion or movement must ensure that the references in the header and marker files remain consistent; one cannot claim the data are complete merely by copying `.vhdr` (BIDS, 1.11.2, EEG).

Key EEG JSON fields include `EEGReference`, `SamplingFrequency`, `PowerLineFrequency`, and `SoftwareFilters` (all explicitly listed as REQUIRED by the specification), and `TaskName` and others should also be filled in according to general task and other applicable requirements. The following illustrates some fields, rather than complete real metadata that has passed the validator:

```json
{
  "TaskName": "motor imagery",
  "EEGReference": "Cz",
  "SamplingFrequency": 500,
  "PowerLineFrequency": 50,
  "SoftwareFilters": "n/a",
  "RecordingType": "continuous"
}
```

`SoftwareFilters: "n/a"` should be used only when the conditions of unknown or not-applicable described in the specification are met; known filtering must not be concealed. The sampling rate, reference, and power-line frequency should be verified from the device and acquisition logs. The recommended `RecordingType` and similar fields serve to distinguish continuous, discontinuous, and epoched recordings; epoched data must not be written as continuous acquisition.

### 8. Channels, Electrodes, and Coordinates

A channel is a recorded or computed signal path; an electrode is a physical contact point. A bipolar channel may be formed from the potential difference between two electrodes, and reference/ground electrodes are not necessarily separate recorded channels; trigger, acceleration, and similar channels also need not correspond to electrodes.

The EEG specification recommends `*_channels.tsv`, in which `name`, `type`, and `units` are the first three required columns (when this file is provided). Channel names must be unique, and types use the uppercase values permitted by the specification. Per-channel sampling rate, status, status description, and other applicable metadata may be recorded. Example:

```tsv
name	type	units	status	status_description
C3	EEG	uV	good	n/a
C4	EEG	uV	good	n/a
VEOG	EOG	uV	bad	excessive_noise
```

For actual data, the table order should be checked for consistency with the channel order in the data file, as should unit notation and version requirements. A bad-channel status does not guarantee that the channel has been interpolated; retain the original quality markers and records of subsequent processing.

When provided, `*_electrodes.tsv` uses `name,x,y,z` as required columns, and the locations must be compatible with `EEGCoordinateSystem`, `EEGCoordinateUnits`, and so on in `*_coordsystem.json`. Coordinates with identical numerical values may belong to different spaces or units, so registration cannot be completed by file matching alone. iEEG additionally requires consideration of pre-/post-operative imaging, implanted electrode locations, coordinate systems, and electrode re-localization; head coordinate rules for scalp EEG must not be applied directly to all intracranial recordings (BIDS, 1.11.2, EEG; BIDS, 1.11.2, iEEG).

### 9. Other Neural and Behavioral Modalities

| Modality | Objects and examples covered by the specification | Practical points for organization |
| --- | --- | --- |
| iEEG | Intracranial electrophysiology such as ECoG and depth electrodes; `ieeg/` | Permitted formats include EDF, BrainVision, EEGLAB, NWB, MEF3, etc.; check coordinates, reference, and electrode/channel differences |
| MEG | Magnetic-field recordings; `meg/` | Choose carrier, system, and coordinates according to the instrument and the dedicated MEG chapter; do not apply EEG formats to MEG |
| NIRS | `nirs/`, `.snirf` | BIDS requires exactly one run per SNIRF file; check sources, detectors, wavelengths, and channel relationships |
| Motion | `motion/`, `tracksys-` | Distinguish tracking system, motion type, axes, units, reference frame, and effective sampling rate |
| EMG | `emg/` | Check electrode placement scheme, reference, sampling rate, muscles, and cross-modal synchronization |
| Auxiliary physiological recordings | `*_physio.tsv.gz` and JSON, etc. | Regular sampling, independent streams, start time, column semantics; asynchronous events require a corresponding mechanism |

(BIDS, 1.11.2, iEEG; BIDS, 1.11.2, Common principles; BIDS, 1.11.2, NIRS; BIDS, 1.11.2, Motion; BIDS, 1.11.2, EMG; BIDS, 1.11.2, Physiological recordings)

Both NIRS-BIDS and Motion-BIDS have formal extension papers and chapters in the current specification (Luke et al., 2025, Sci Data; Jeung et al., 2024, Sci Data). In particular, EMG has its own formal chapter in the version adopted here, so one should not follow older tutorials claiming that EMG can only be an auxiliary EEG channel. If EMG and EEG are recorded directly by the same device as an auxiliary channel, this too should be judged according to the actual recording method and applicable rules rather than necessarily being split.

The fact that the iEEG chapter permits NWB as a storage format does not mean that any single-unit spike, calcium imaging, or proprietary data stream of an implanted BCI has been standardized; the data category, format, and scope of the formal specification must be checked. NWB and BIDS each have their own data structures and semantic constraints.

### 10. Auxiliary Physiological Recordings, Multi-Stream Synchronization, and Time Semantics

The specification permits regularly sampled physiological recordings to be stored in the applicable modality directory as `_physio.tsv.gz` with an accompanying JSON, and provides other forms such as `_physioevents` for related asynchronous events. For common regularly sampled physiological files, declare the sampling frequency, start time, and column names according to the specification; different sampling rates or recording systems are organized according to the corresponding `recording` label and file rules.

An illustrative JSON snippet for a hypothetical EEG accompanied by ECG/respiration streams:

```json
{
  "SamplingFrequency": 1000,
  "StartTime": -0.25,
  "Columns": ["cardiac", "respiratory"]
}
```

`StartTime` is relative to the start time of the associated recording in the corresponding semantics; a negative value indicates that the physiological stream started first. In actual use, the description, units, and additional fields of each column must be checked. Regular sampling must not be used to represent events that are inherently irregular or streams with unhandled timing gaps. Raw timestamps, the actual clock-correction model, and residuals may need to be retained through appropriate additional metadata or provenance records (BIDS, 1.11.2, Physiological recordings).

If the first EEG data point is at reference time 10 s, the first EMG data point at 10.25 s, and the same event occurs at 12 s, the corresponding onsets should be 2 s and 1.75 s, respectively (assuming both have been reliably synchronized). Onsets need not be equal across modalities. The acquisition start times in `scans.tsv`, common triggers, or shared timestamps can provide a cross-recording reference; a single start time cannot automatically compensate for drift. The EMG 1.11.2 chapter recommends recording the synchronization method and reference clock; the Motion chapter also discusses multiple tracking systems and the temporal correspondence of events shared with other modalities (BIDS, 1.11.2, EMG; BIDS, 1.11.2, Motion).

### 11. Derivative Data and Computational Provenance

BIDS Derivatives specifies naming, directory, metadata, and provenance conventions for the derivative data it covers. A derivative dataset needs an applicable `dataset_description.json` recording provenance information such as `GeneratedBy`; source data references should follow the rules of the corresponding version. Results from different pipelines should be kept from overwriting one another and the raw data.

For BCI outputs that do not yet have a formal BIDS type—such as particular model weights, neural-network intermediate representations, or online confidence logs—one may store them in a location separate from raw according to explicit project rules, retaining provenance and a data dictionary, but one cannot claim full conformance with BIDS Derivatives merely because `desc-` or `derivatives/` was used.

Recommended to record (engineering extensions, not fields required by the unified specification): source data version and file hashes, preprocessing configuration, training/validation/test indices, feature dictionary, model weight version, random seed, software dependencies, calibration budget, prediction timing, and label definitions. This makes it possible to distinguish merely reusing data files from truly reproducing the decoding pipeline (BIDS, 1.11.2, Derivatives; BIDS, 1.11.2, Dataset description).

## Implementation Workflow and Key Parameters

### 1. Raw Data Inventory and Conversion

1. Pin the target specification version; inventory the original device files, study subjects, sessions, tasks, runs, and auxiliary recordings; confirm which metadata are actually available.
2. Define the participant de-identification mapping, naming dictionary, session/run rules, and sharing scope; store the identity mapping securely in a separate controlled location.
3. Retain the source files, choose a BIDS carrier appropriate to the modality, and check whether the conversion changes sample values, precision, channels, events, or recording duration.
4. Write the root-level dataset description and applicable metadata; populate JSON/TSV according to file-level and field-level requirements.
5. Generate the event table from actual event times and the data start point; verify clocks, units, missing values, and event coding.
6. Check channels, reference, locations, coordinate systems, and the relationships among physiological/motion data.
7. Run a Validator compatible with the target specification, address errors and warnings, and save the report; then carry out scientific quality checks.
8. Sample-read with another reading tool or independent code, compare against the source data, and record the conversion software, version, parameters, and known differences.
9. Freeze the dataset version; store derivative data, run logs, and decoding evaluation protocols separately, and perform permission and privacy reviews before sharing.

(Appelhoff et al., 2019, J Open Source Softw; BIDS, 1.11.2, Common principles; BIDS Validator, 2026, CLI)

### 2. Example Directory

The following is a partial structural illustration of a single-participant, bimodal project, with file names using common entities from the formal EEG and Motion specifications; it does not include all required data, file contents, or real binary data and cannot be regarded as a validated dataset:

```text
example-bci/
├── dataset_description.json
├── README
├── participants.tsv
├── task-mi_events.json
├── sub-01/
│   └── ses-01/
│       ├── eeg/
│       │   ├── sub-01_ses-01_task-mi_run-01_eeg.vhdr
│       │   ├── sub-01_ses-01_task-mi_run-01_eeg.vmrk
│       │   ├── sub-01_ses-01_task-mi_run-01_eeg.eeg
│       │   ├── sub-01_ses-01_task-mi_run-01_eeg.json
│       │   ├── sub-01_ses-01_task-mi_run-01_channels.tsv
│       │   └── sub-01_ses-01_task-mi_run-01_events.tsv
│       └── motion/
│           ├── sub-01_ses-01_task-mi_tracksys-imu_run-01_motion.tsv
│           ├── sub-01_ses-01_task-mi_tracksys-imu_run-01_motion.json
│           └── sub-01_ses-01_task-mi_tracksys-imu_run-01_channels.tsv
├── sourcedata/
└── derivatives/
    └── pipelineA/
        └── dataset_description.json
```

In the tree, `sourcedata` and `derivatives` illustrate the organization of source and derivative data; actual distribution of original vendor exports must satisfy privacy and licensing requirements. Column definitions, coordinates, reference frames, and synchronization information for the motion data should be filled in according to the Motion chapter; if measured electrode locations are provided for EEG, add the corresponding `electrodes.tsv` and `coordsystem.json`. One cannot automatically infer from this tree alone that all metadata are complete (BIDS, 1.11.2, Common principles; BIDS, 1.11.2, EEG; BIDS, 1.11.2, Motion).

### 3. MNE-BIDS Conversion Tool

MNE-BIDS provides a BIDS read/write interface for electrophysiological data to be used with MNE-Python. At the time of retrieval the official stable documentation showed 0.20.0; an actual reproduction should record the installed version, the MNE-Python version, and the conversion dependencies. The fact that the tool automatically generates some files does not mean it knows all the real experimental conditions; event semantics, reference, device metadata, and coordinates must be verified.

The following is an illustration at the interface level; it presupposes an actual `raw`, correct events and event mapping, applicable software, and a valid target path, and was not executed on real data in this round:

```python
from mne_bids import BIDSPath, write_raw_bids, read_raw_bids

path = BIDSPath(
    root="example-bci",
    subject="01", session="01", task="mi", run="01",
    datatype="eeg"
)
# raw, events, and event_id should come from verified source records
write_raw_bids(
    raw, path, events=events, event_id=event_id,
    format="BrainVision", overwrite=False
)
roundtrip = read_raw_bids(path)
```

Some Raw objects that have already been preloaded, converted, or processed, and certain formats, require additional parameters or different operations; one must not claim data are unprocessed raw simply to bypass software safeguards. The actual interface should follow the API of the installed version. The variables and data in the example must be supplied by a real acquisition; it is not a complete, directly runnable data-generation script (Appelhoff et al., 2019, J Open Source Softw; MNE-BIDS, 0.20.0, Documentation).

### 4. Validator Usage and Versioning

The official CLI documentation gives a way to run the validator using Deno, for example:

```bash
deno run -ERWN jsr:@bids/validator /path/to/dataset
```

If the command is already installed, one can use:

```bash
bids-validator /path/to/dataset --format json --outfile validation.json
```

The above is only a description of commands, based on the official CLI page at the time of retrieval. One should first check that the software and schema version support the declared BIDS version, especially for newly added modalities. The official documentation also lists options for alternative schemas, configuration, and recursively checking derivative data; warnings must not be hidden, rules modified, or data excluded without justification in order to pass validation. Retain the commands, versions, check scope, and output files. If the tool does not yet support a formal modality, a gap in the tool's implementation must be distinguished from a violation of the specification by the data itself (BIDS Validator, 2026, CLI).

### 5. Key Configurations and Records

| Configuration | Role | Basis for review |
| --- | --- | --- |
| BIDSVersion | Pins the specification rules | Release page and schema |
| Entity dictionary | Defines data identity and tasks | Applicable file templates, entity order, and uniqueness |
| Raw carrier | Preserves observations and metadata | Format support and conversion precision |
| Reference and units | Determine signal interpretation | Source files, device, and sidecar |
| Coordinate system | Determines spatial locations | Units, axes, space, and localization source |
| Event zero point | Defines relative time | Synchronization of the first stored point with the physical event |
| Synchronization metadata | Supports cross-modal correspondence | Anchors, clock mapping, and measured error |
| validator/schema | Specification checking | Actual version, support scope, and warning records |
| Source and derivative versions | Preserves provenance | Conversion configuration, dataset version, and file identifiers |
| Data sharing rules | Permissions and privacy | Consent, institutional policy, and actual authorization |

## Performance Evaluation and Quality Control

### 1. Specification Consistency

Check directory and file names, entity relationships, the existence of referenced files, extensions, JSON syntax and data types, TSV column names and constraints, inheritance relationships, and applicable required items. Correct the errors returned by the Validator one by one; explain the reasons for warnings or supply the missing information. The validation scope for raw and derivative data should be recorded separately. Passing the check means only that the items the specified tool and schema can check satisfy the conditions; it does not cover all interpretations of the standard or scientific content.

### 2. Conversion Fidelity and Independent Reading

For the source data and the BIDS read-back data of the same recording, after unifying physical units and channel mapping, compare the number of samples, sampling rate, first and last time points, channel order, valid intervals, and event times. If quantization occurred during encoding, set corresponding tolerances and compute the maximum absolute difference and root-mean-square error per channel:

$$
e_{\max}=\max_n|x_n-\hat x_n|,\qquad
e_{\rm RMS}=\sqrt{\frac1N\sum_n(x_n-\hat x_n)^2}.
$$

These are general conversion-check formulas, not built-in mandatory metrics of the BIDS Validator. For lossless conversion, the corresponding numerical precision should be met after correct decoding and unit conversion; if quantization error exists in conversion to formats such as EDF, it should be judged according to the actual encoding, gain, and dynamic range, and zero error must not be assumed. Pay particular attention to saturation, missing values, truncation, epoched data turned into continuous data, marker coding conflicts, and discontinuous recordings.

### 3. Scientific and Synchronization Checks

- Sample-check the times, conditions, durations, trial counts, and physical event alignment of the stimulus/movement logs and `events.tsv`; do not use identical file start points as evidence of synchronization.
- Check the EEG reference, channel names, bad channels, and coordinates, with particular attention to duplicate electrode names, unit conversions, and coordinate axes.
- Check whether preprocessing results have been mixed into the raw data, or model predictions disguised as true intent labels.
- For multimodal recordings, check temporal mapping, packet loss, drift, and residuals, and define unknown values in the data dictionary.
- Verify that derivative data are traceable to a clearly versioned source data and processing code, and validate training/test independence.
- For actual BCI studies, report offline evaluation and online closed-loop performance separately; compliance with the data specification does not imply that the algorithmic study is unbiased.

### 4. Privacy, Security, and Access Control

Check whether participant labels, file names, raw device headers, free text, video, photographs, locations, exact dates, logs, and clinical records contain identifiable information. If date shifting is used for de-identification, the relative temporal relationships and cross-modal consistency permitted by the study should be preserved; synchronization must not be broken without documentation. De-identified codes may also pose a re-identification risk when combined with other metadata. BIDS is not a substitute for privacy regulations, ethical consent, or security assessment, and human data must not be automatically uploaded to public data platforms.

### 5. Reusability Acceptance

Have an independent person or script, working from the data dictionary, accomplish the following: locate files by participant/session/task, load waveforms and events, obtain correct units, reconstruct trials, compare against original quality markers, and track processing versions. For project-specific custom outputs, also ensure that users can determine the distinction between predicted labels and ground truth, the scope of the training data, and the temporal semantics. Reusability testing is a matter of actual engineering acceptance and is not automatically proven by file names passing validation.

## Relationship to Brain–Computer Interfaces

BIDS provides a common data foundation for cross-laboratory data reuse in BCI, comparison of calibration algorithms, long-term cross-session evaluation, multimodal behavioral alignment, and the establishment of open benchmarks. Typical MI data can use `sub/ses/task/run` to establish independent partitions; ERP data can reconstruct trials using event times, task, and channel metadata; invasive BCI can organize recordings using intracranial electrophysiological structures and corresponding data carriers. Model calibration, data leakage, online causality, and control safety still need to be defined separately.

In continuous closed-loop experiments, it is advisable to retain distinct event types for device time, predictions, confidence, rejections, actual execution, and feedback, and to record associations between model versions and original files. Such project logs do not all have unified BIDS standard fields, so standard-supported elements must be clearly distinguished from local extensions. The core value of BIDS is organization and traceability, not guaranteeing that a particular algorithm performs better than other methods (Poldrack et al., 2024, Imaging Neurosci; Appelhoff et al., 2019, J Open Source Softw).

## Representative Studies and Reproduction Information

### 1. Original BIDS and Extension History

Gorgolewski et al. published the original BIDS methods paper in 2016, initially aimed at standardized organization of outputs from neuroimaging experiments. Subsequent extensions for MEG, EEG, and iEEG applied it to a variety of electrophysiological data, and it was further extended to NIRS, Motion, and others. The 2024 historical and developmental review by Poldrack et al. records the formation of the community standard and the process of multimodal extension. The publication date of a historical paper and the date a given BEP was merged into the formal specification may differ; for example, the formal NIRS extension paper was published in 2025, but the historical review records its earlier incorporation into BIDS 1.8.0. Therefore, the paper's year cannot be used to judge whether the current rules support that modality (Gorgolewski et al., 2016, Sci Data; Poldrack et al., 2024, Imaging Neurosci; Luke et al., 2025, Sci Data).

### 2. Standardization of EEG, iEEG, and MEG

Pernet et al. proposed EEG-BIDS in 2019; Holdgraf et al. published iEEG-BIDS the same year; Niso et al. published MEG-BIDS in 2018. All three extended BIDS according to the actual acquisition, recording formats, and metadata requirements of their respective data types. Their source identity, paper titles, and DOIs have been verified against the specification's reference list. The actual field rules in this round are based on the 1.11.2 formal web pages, rather than assuming that the fields of the original extension papers have never changed (Pernet et al., 2019, Sci Data; Holdgraf et al., 2019, Sci Data; Niso et al., 2018, Sci Data).

### 3. NIRS and Motion Data

The 2025 NIRS-BIDS paper by Luke et al. and the 2024 Motion-BIDS paper by Jeung et al. provide the basis for standardizing the corresponding modalities. The current formal NIRS chapter requires exactly one run per SNIRF file; the formal Motion chapter uses descriptions such as tracking systems, channel components, and reference frames. These two standards address the organizability and interoperability of recordings; they cannot be used to infer fNIRS decoding or movement-recognition accuracy (Luke et al., 2025, Sci Data; Jeung et al., 2024, Sci Data; BIDS, 1.11.2, NIRS; BIDS, 1.11.2, Motion).

### 4. MNE-BIDS and Practical Workflows

The 2019 software paper by Appelhoff et al. introduced the organization of electrophysiological data in BIDS and its connection with MNE-Python; at the time of retrieval MNE-BIDS stable was 0.20.0. The official Validator CLI provides an interface for automated structural checking. Practical reproduction resources include the formal specification, the MNE-BIDS documentation, and the validator documentation, all listed in the references. No real dataset was downloaded or converted here, and the example scripts or Validator were not executed; no claim is made that the directory example, field snippets, or local tool versions have been empirically verified (Appelhoff et al., 2019, J Open Source Softw; MNE-BIDS, 0.20.0, Documentation; BIDS Validator, 2026, CLI).

## Applicability Limits and Failure Conditions

- BIDS is a continuously maintained specification, and version differences may exist among historical papers, older tools, and the current schema; the version and check scope should be pinned.
- Legal file names, complete metadata, and passing validation cannot prove correct signals, event synchronization, label authenticity, or an unbiased study.
- Original vendor formats may contain device information or temporal semantics that cannot be fully converted; source data must be retained and losses documented.
- Inheritance rules may cause inappropriate higher-level metadata to override multiple recordings; the resolved actual information must be checked.
- BCI features, models, and closed-loop logs that have no formal standard expression must not be arbitrarily labeled as standard data types.
- Data organization does not automatically satisfy privacy, ethics, data licensing, or access-control requirements.
- This round verified only the formal specification web pages, tool documentation, and the public identity/abstracts of papers; no real dataset was available for conversion and independent validation. The complete cross-modal fields, coordinate systems, and uncovered derivative formats should be confirmed item by item against the target version at implementation time.

## References

| In-text citation | Author/institution, year, and title | Journal/release information | DOI/stable link | Nature of source | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| Gorgolewski et al., 2016, Sci Data | Gorgolewski KJ et al. The brain imaging data structure, a format for organizing and describing outputs of neuroimaging experiments. | 3:160044 | https://doi.org/10.1038/sdata.2016.44 | Original specification paper | Verified against the formal specification reference list; initial positioning of the standard |
| Poldrack et al., 2024, Imaging Neurosci | Poldrack RA et al. The past, present, and future of the brain imaging data structure (BIDS). | 2; 2024 | https://pmc.ncbi.nlm.nih.gov/articles/PMC11415029/ | Historical and review | Public full-text historical table; distinction between extension incorporation and paper year |
| Pernet et al., 2019, Sci Data | Pernet CR et al. EEG-BIDS, an extension to the brain imaging data structure for electroencephalography. | 6:103 | https://doi.org/10.1038/s41597-019-0104-8 | Extension specification paper | Specification reference list; identity of the EEG extension |
| Holdgraf et al., 2019, Sci Data | Holdgraf C et al. iEEG-BIDS, extending the Brain Imaging Data Structure specification to human intracranial electrophysiology. | 6:102 | https://doi.org/10.1038/s41597-019-0105-7 | Extension specification paper | Specification reference list; identity of the iEEG extension |
| Niso et al., 2018, Sci Data | Niso G et al. MEG-BIDS, the brain imaging data structure extended to magnetoencephalography. | 5:180110 | https://doi.org/10.1038/sdata.2018.110 | Extension specification paper | Specification reference list; identity of the MEG extension |
| Luke et al., 2025, Sci Data | Luke R et al. NIRS-BIDS: Brain Imaging Data Structure Extended to Near-Infrared Spectroscopy. | 12:159 | https://doi.org/10.1038/s41597-024-04136-9 | Extension specification paper | PubMed metadata; extension identity, rules checked separately against the formal specification |
| Jeung et al., 2024, Sci Data | Jeung S et al. Motion-BIDS: an extension to the brain imaging data structure to organize motion data for reproducible research. | 11:716 | https://doi.org/10.1038/s41597-024-03559-8 | Extension specification paper | PubMed metadata; extension identity, rules checked separately against the formal specification |
| BIDS, 1.11.2, Common principles | BIDS Specification. Common principles. | 1.11.2; verified 2026-12-08 | https://bids-specification.readthedocs.io/en/stable/common-principles.html | Formal specification | stable page shows 1.11.2; naming, inheritance, data hierarchy |
| BIDS, 1.11.2, Dataset description | BIDS Specification. Dataset description. | 1.11.2; verified 2026-12-08 | https://bids-specification.readthedocs.io/en/stable/modality-agnostic-files/dataset-description.html | Formal specification | Name, BIDSVersion, derivative data provenance |
| BIDS, 1.11.2, Events | BIDS Specification. Events. | 1.11.2; verified 2026-12-08 | https://bids-specification.readthedocs.io/en/stable/modality-agnostic-files/events.html | Formal specification | onset, duration, additional columns, temporal precision |
| BIDS, 1.11.2, EEG | BIDS Specification. [[TBF-BS/EN/03_Methods and Models/Neural Activity Measurement/Electroencephalography\|Electroencephalography]]. | 1.11.2; verified 2026-12-08 | https://bids-specification.readthedocs.io/en/stable/modality-specific-files/electroencephalography.html | Formal specification | Formats, required JSON fields, channels, electrodes, and coordinates |
| BIDS, 1.11.2, iEEG | BIDS Specification. Intracranial [[TBF-BS/EN/03_Methods and Models/Neural Activity Measurement/Electroencephalography\|Electroencephalography]]. | 1.11.2; verified 2026-12-08 | https://bids-specification.readthedocs.io/en/stable/modality-specific-files/intracranial-electroencephalography.html | Formal specification | Permitted formats, coordinates, and localization |
| BIDS, 1.11.2, NIRS | BIDS Specification. Near-Infrared Spectroscopy. | 1.11.2; verified 2026-12-08 | https://bids-specification.readthedocs.io/en/stable/modality-specific-files/near-infrared-spectroscopy.html | Formal specification | SNIRF and the single-run constraint |
| BIDS, 1.11.2, Motion | BIDS Specification. Motion. | 1.11.2; verified 2026-12-08 | https://bids-specification.readthedocs.io/en/stable/modality-specific-files/motion.html | Formal specification | tracksys, channels, reference frames, and synchronization |
| BIDS, 1.11.2, EMG | BIDS Specification. Electromyography. | 1.11.2; verified 2026-12-08 | https://bids-specification.readthedocs.io/en/stable/modality-specific-files/electromyography.html | Formal specification | Independent EMG modality, placement and synchronization requirements |
| BIDS, 1.11.2, Physiological recordings | BIDS Specification. Physiological recordings. | 1.11.2; verified 2026-12-08 | https://bids-specification.readthedocs.io/en/stable/modality-specific-files/physiological-recordings.html | Formal specification | Compressed tables and accompanying JSON; physiological and asynchronous events |
| BIDS, 1.11.2, Derivatives | BIDS Specification. BIDS Derivatives. | 1.11.2; verified 2026-12-08 | https://bids-specification.readthedocs.io/en/stable/derivatives/introduction.html | Formal specification | Derivative data organization and naming; uncovered types must be explicit |
| Appelhoff et al., 2019, J Open Source Softw | Appelhoff S et al. MNE-BIDS: Organizing electrophysiological data into the BIDS format and facilitating their analysis. | 4(44):1896 | https://doi.org/10.21105/joss.01896 | Software paper | Publication information and abstract; conversion and reading |
| MNE-BIDS, 0.20.0, Documentation | MNE-BIDS. Official documentation. | 0.20.0; verified 2026-12-08 | https://mne.tools/mne-bids/stable/ | Official software documentation | Software responsibilities, support scope, and interface entry points; examples not executed |
| BIDS Validator, 2026, CLI | BIDS Validator. Using the command line. | Official latest documentation; verified 2026-12-08; specific tool version not installed or checked | https://bids-validator.readthedocs.io/en/latest/user\_guide/command-line.html | Official software documentation | Deno, output, and schema options; not executed |
