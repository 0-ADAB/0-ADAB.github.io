---
publish: true
type: system
title: "MNE-Python Neural Signal Analysis Platform"
description: "An open-source Python analysis package for EEG, MEG, and other neurophysiological data, providing standardized data objects, preprocessing, time-frequency analysis, source localization, statistics, and machine-learning interfaces to support signal analysis and decoding validation in BCI research."
aliases:
  - MNE-Python
review_status: needs_review
agent: DeepSeek-V4.1-Flash
---

# MNE-Python Neural Signal Analysis Platform

> **One-sentence introduction:** MNE-Python is an open-source Python software package for analyzing magnetoencephalography (MEG), electroencephalography (EEG), and other neurophysiological data. Through unified data objects and analysis interfaces it implements signal preprocessing, estimation of brain activity sources, statistical analysis, and machine learning, supporting neuroscience and brain–computer interface (BCI) research. (Gramfort et al., 2013, Front Neurosci; MNE Developers, 1.13.2, Homepage)

## Quick Understanding

Researchers can import already-acquired EEG data into MNE-Python, check channels and experimental events, handle artifacts, and then choose different analysis approaches depending on the task. For example, when studying motor imagery one can retain each trial's data, compute spatial-filter features, and train a classifier; when studying evoked responses one can average multiple trials under the same stimulus condition. The two types of tasks share some data structures, but their subsequent analyses and evaluation metrics differ. (MNE Developers, 1.13.2, Overview; MNE Developers, 1.13.2, CSP Example)

MNE-Python is itself not an EEG amplifier, a fixed decoder, or a complete real-time feedback control system. Its core responsibility is computation and analysis; actual acquisition devices, task presentation, and actuator control are usually handled by external systems. When streaming data are needed, the independent suite package MNE-LSL can be combined. (MNE Developers, 1.13.2, Tools Suite; MNE-LSL Developers, verified 2026, Homepage)

## System Identity and Design Goals

- **Official name:** MNE-Python; the Python package and import name is `mne`. "Neural signal analysis platform" is this node's descriptive Chinese name.
- **Developing body:** the multi-institution collaborative MNE open-source project. The original 2013 paper was published by researchers including Alexandre Gramfort, Martin Luessi, and Eric Larson.
- **Design goals:** to provide composable, interface-consistent, documented scientific computing methods for M/EEG analysis, promoting standardization of analysis workflows and research reproducibility.
- **Software license:** the original paper states a BSD open-source license; current official examples mark BSD-3-Clause.
- **Intended users:** neuroscience, neural engineering, brain imaging, and BCI researchers, as well as developers who need to build neurophysiological data-analysis programs.

MNE-Python originated from the earlier MNE software system; one of the main functions of MNE-C is computing the Minimum Norm Estimate (MNE). MNE-Python expanded the analytical scope of this system, and the entire package must not be equated with the minimum-norm algorithm. (Gramfort et al., 2013, Front Neurosci; MNE Developers, 1.13.2, Tools Suite; MNE Developers, 1.13.2, CSP Example)

**Version scope:** official release records list version 0.1 as 2011-09-23, version 1.0 as 2022-03-21, and version 1.13.2 as 2026-09-11. The stable documentation verified in this round on 2026-12-07 is marked 1.13.2; the interface descriptions below are mainly based on that documentation. Historical studies retain their actually reported software versions; this round did not independently check synchronization across package distribution channels, nor verify all newly added features in development branches. (MNE Developers, 1.13.2, Release History)

**Node scope:** this node discusses the MNE-Python core software and its explicitly related analysis examples; MNE-C, MNE-CPP, MNE-MATLAB, MNE-LSL, and MNE-Connectivity are related software or extension projects and are not fixed components of the core package. (MNE Developers, 1.13.2, Tools Suite; MNE-Connectivity Developers, 0.9.0, Homepage)

## System Architecture and Key Components

### Software Data Objects and Computing Modules

MNE-Python uses objects to organize signals, channel properties, experimental timing, and analysis results. The original system paper describes collaboration with scientific computing software such as NumPy, SciPy, and scikit-learn; the current interface remains based on Python data objects, but dependencies, function signatures, and features may change with versions. (Gramfort et al., 2013, Front Neurosci; MNE Developers, 1.13.2, Overview)

| Module or specification | Function / parameter and unit | Corresponding version and condition | Source |
| --- | --- | --- | --- |
| `Raw` | continuous recording; data typically channels × time samples | 1.13.2; different read formats | (MNE Developers, 1.13.2, Overview) |
| `Info` | records acquisition metadata such as sampling rate, channel names, types, and spatial information | 1.13.2; depends on the actual recording | (MNE Developers, 1.13.2, Overview) |
| `Epochs` | epoched recording; data typically trials × channels × time samples | 1.13.2; constructed from events or specified time intervals | (MNE Developers, 1.13.2, Overview) |
| `Evoked` | sensor-space results such as the averaged response of multiple trials under the same condition | 1.13.2; often obtained via `Epochs.average()` | (MNE Developers, 1.13.2, Overview) |
| `SourceEstimate` | stores estimated source-space activity time series; not directly acquired neural signals | 1.13.2; depends on inverse solution and source-space type | (MNE Developers, 1.13.2, Overview) |
| `mne.preprocessing` | artifact detection and handling, e.g., [[TBF-BS/EN/03_Methods and Models/Data Analysis/Independent Component Analysis\|Independent Component Analysis]] (ICA) | 1.13.2; must be selected per signal and artifact type | (MNE Developers, 1.13.2, Overview) |
| `mne.decoding` | machine-learning-related transforms such as Common Spatial Patterns (CSP), combinable with classifiers | 1.13.2; requires corresponding training and evaluation data | (MNE Developers, 1.13.2, CSP API) |
| Source-space and inverse-solution interfaces | forward model, noise covariance, minimum-norm estimate, beamforming, etc. | 1.13.2; requires appropriate spatial models and analysis conditions | (MNE Developers, 1.13.2, Overview) |

### Neural Interfaces, Data Formats, and Units

MNE-Python supports data from EEG, MEG, stereoelectroencephalography (sEEG), electrocorticography (ECoG), and functional near-infrared spectroscopy (fNIRS), among others. It does not specify electrode implantation method, amplifier, electrode count, analog-to-digital bit depth, or physical sampling rate. (MNE Developers, 1.13.2, Homepage)

Native data organization is based on the FIF file format, while multiple external recording formats are supported through reading interfaces. (MNE Developers, 1.13.2, Overview)

| Signal or channel | Physical unit of internal representation |
| --- | --- |
| EEG, sEEG, ECoG | V (volts) |
| ECG, EOG, EMG | V |
| MEG magnetometer | T (tesla) |
| MEG gradiometer | T/m |
| fNIRS oxygenated and deoxygenated hemoglobin concentration | mol/L |
| Stimulus trigger channel | arbitrary units, used for event coding |

Source: the official Implementation documentation's Supported channel types and Internal representation (units). (MNE Developers, 1.13.2, Implementation)

For example, for EEG data supplied externally in microvolts, when manually constructing an object stored in volts the conversion is: $1\ \mu\mathrm{V}=10^{-6}\ \mathrm{V}$. Check whether the reader has already performed the conversion; do not rescale already-converted data. A microvolt scale in the display interface also does not mean the internal array uses microvolts.

### Runtime Environment and Related Dependencies

The official 1.13 series installation documentation requires Python 3.11 or above. Version 1.13.2 can be installed via pip or conda; a basic installation includes 2D visualization capability, while 3D rendering and some file interfaces require additional dependencies. When generating anatomical models from individual structural Magnetic Resonance Imaging (MRI) images, the official workflow also uses FreeSurfer. (MNE Developers, 1.13.2, Installation)

Memory, processor, and storage requirements depend on data scale and the chosen algorithms; this round did not verify minimum hardware specifications applicable to all analysis tasks.

## Data and Control Flow

### Typical Offline Analysis Flow

The diagram below is organized from the official Overview tutorial and CSP example and represents optional analysis branches, not a fixed flow that every MNE-Python program must execute.

```mermaid
flowchart TD
    A["Recorded signals and metadata"] --> R["Raw"]
    R --> Q["Quality checks and preprocessing"]
    Q --> E["Epochs"]
    Q --> S["Continuous / spectral analysis"]
    E --> V["Evoked responses"]
    E --> D["Feature extraction and decoding"]
    E --> T["Single-trial or time-frequency analysis"]
    V --> I["Inverse modeling"]
    M["Anatomy, forward model and noise model"] --> I
    I --> ST["SourceEstimate"]
    D --> O["Predictions and evaluation"]
```

Diagram basis: (MNE Developers, 1.13.2, Overview; MNE Developers, 1.13.2, CSP Example)

1. **Import:** read the recording and check channels, sampling rate, reference scheme, sensor positions, and experimental events.
2. **Preprocessing:** choose operations such as filtering, bad-segment marking, bad-channel handling, reference adjustment, and artifact correction according to research goals.
3. **Epoching:** extract time windows by event, applying baseline correction and trial rejection as needed.
4. **Analysis:** perform evoked-response, spectral, time-frequency, source-space, statistical, or classification analysis according to the task.
5. **Output:** save data objects, statistical results, figures, or classification predictions for subsequent scientific interpretation or external applications.

These steps are composable analysis operations; continuous-signal analysis need not first construct event trials, nor does it require averaging all trials. (MNE Developers, 1.13.2, Overview)

### Source-Space Analysis

Estimating intracranial current sources from EEG/MEG sensor recordings is the electromagnetic inverse problem. A general forward model can be written as:

$$
Y=GJ+E
$$

where $Y$ is the sensor signal, $G$ is the forward model (lead-field matrix), $J$ is the source-current parameter to be estimated, and $E$ is noise and unmodeled components. Different sensor types have different physical units.

MNE-Python provides methods such as minimum-norm estimate, Dynamic Statistical Parametric Mapping (dSPM), and Linearly Constrained Minimum Variance (LCMV) beamforming. A typical flow first establishes the relationship between sensors and anatomical space, then computes source estimates using the forward model, covariance, and inverse-solution constraints. (Gramfort et al., 2013, Front Neurosci, §2, §3.5; MNE Developers, 1.13.2, Overview)

Source-localization results are inferences under model conditions, not direct observations of intracranial currents. Regularization, model error, and signal-to-noise ratio affect results; different algorithms may output different dimensions and normalization conventions, so all source-estimate values cannot be directly interpreted as the same physical quantity.

### BCI Decoding and Real-Time Boundaries

In the motor-imagery classification example, CSP learns spatial filters from labeled training data, then passes the processed features to Linear Discriminant Analysis (LDA). The official documentation uses a scikit-learn `Pipeline` to organize these two steps so they are trained within each cross-validation split. (MNE Developers, 1.13.2, CSP Example)

A real-time BCI additionally requires data-stream reception, time synchronization, causal or explicitly delayed processing, output control, and exception handling. MNE-LSL is an independent real-time data-stream package based on Lab Streaming Layer (LSL); it can cooperate with the MNE-Python ecosystem, but its functions and performance cannot be directly attributed to the real-time control performance of the MNE-Python core package. (MNE-LSL Developers, verified 2026, Homepage)

Likewise, MNE-Connectivity 0.9.0 is an independent connectivity-analysis package based on the MNE-Python API. Historical connectivity functions in the 2013 paper should not be directly taken as evidence that identical interfaces still exist in the current core package. (MNE-Connectivity Developers, 0.9.0, Homepage)

## Actual Validation and System Performance

### 1. Analysis Demonstrations in the Original Software Paper (2013)

Gramfort et al. published complete examples from continuous data to evoked responses and brain-activity source estimates, and provided code for sensor-space classification. The classification task distinguished left-ear auditory stimuli from left-visual-field visual stimuli, using time-point-by-time-point linear Support Vector Machine (SVM) with cross-validation. The paper's Fig. 8 shows discriminable information appearing at about 50 ms and discrimination performance peaking at about 100 ms. (Gramfort et al., 2013, Front Neurosci, §3.3, Fig. 8, Table 3)

This is an original demonstration of data-analysis functionality, not a BCI online-control experiment. The times above are neural-response analysis times relative to stimulus occurrence, not software execution time. This round did not extract from the figure a peak accuracy not explicitly reported in the original text, nor treat the 2013 code as a script runnable without modification in 1.13.2.

### 2. Official Motor-Imagery CSP Decoding Example (1.13.2)

The official documentation publishes an example of offline classification using the PhysioNet EEG Motor Movement/Imagery Dataset (EEGBCI).

| Item | Actual example condition |
| --- | --- |
| Data object | subject 1; runs 6, 10, 14 |
| Classification task | motor imagery of both hands versus both feet |
| EEG configuration | 64 channels; average reference projection set |
| Preprocessing | 7–30 Hz FIR band-pass |
| Epoch and feature-training window | 1 s before to 4 s after cue; training uses 1–2 s after cue |
| Features and classifier | 4 CSP components; log-power features; LDA |
| Evaluation method | `ShuffleSplit` random splits 10 times, test proportion 20%, random seed 103 |
| Documented mean accuracy | 92.22% |
| Majority-class proportion | 53.33%, used in the example as a reference level |

Source: the official Motor imagery decoding from EEG data using the Common Spatial Pattern (CSP), code and page output. (MNE Developers, 1.13.2, CSP Example)

This result is a single-subject offline example in developer documentation, not a pre-specified cross-subject, cross-session, or genuine online test. Continuous recordings were filtered before trial-level segmentation; its evaluation cannot represent performance under real-time causal processing. The example also computes sliding-window classification results, which remain offline analysis of existing data.

This round verified the example code and page output but did not download data or re-execute the program itself.

### 3. Cross-Dataset Validation of BCI Decoding Algorithms (2018)

Jayaram and Barachant developed a BCI algorithm benchmarking framework (Mother of All BCI Benchmarks, MOABB) based on MNE analysis tools and scikit-learn, analyzing data from 12 public datasets and more than 250 subjects. Results showed that the same algorithm pipeline can perform markedly differently across datasets, and some advantages obtained from single-dataset validation did not hold on other datasets. (Jayaram & Barachant, 2018, J Neural Eng)

This study supports the use of the MNE ecosystem for reusable BCI data processing and algorithm evaluation, and provides evidence against over-generalization. MOABB is an independent software framework, and its benchmark results are not a fixed performance metric of the MNE-Python core package. This round verified the formal paper abstract and the author preprint abstract, did not obtain the complete configuration needed to reconstruct algorithm results item by item, and does not add model scores or exact MNE-Python versions.

### 4. MEG Beamformer Source-Localization Comparison (2020)

Jaiswal et al. compared LCMV implementations across four open-source MEG analysis tools, with MNE-Python at version 0.18. The study used simulated data, stationary and moving phantom data, and human evoked-field recordings; it included 200 simulated datasets. Localization and spatial-resolution performance were evaluated with Localization Error (LE) and Point-Spread Volume (PSV). (Jaiswal et al., 2020, NeuroImage, Table 1, §2–3)

The following excerpts the mean localization error for MNE-Python from Table 2 of the same paper, corresponding to simulated and stationary phantom data preprocessed with Signal Space Separation (SSS).

| Input signal-to-noise ratio (SNR) | Simulated data mean localization error | Stationary phantom mean localization error |
| --- | ---: | ---: |
| <3 dB | 24.9 mm | 3.6 mm |
| 3–15 dB | 6.1 mm | 3.3 mm |
| >15 dB | 9.5 mm | 3.7 mm |

Source: (Jaiswal et al., 2020, NeuroImage, Table 2)

Simulated data could show large localization errors at both low and high SNR; the study also recorded an abnormal localization instance for MNE-Python in one preprocessed right-ear auditory response case, which improved after reselecting sensors. (Jaiswal et al., 2020, NeuroImage, §3.1, §3.3)

The true source locations for human recordings are unknown; the study used fitted dipole locations as reference, so the distance between the two cannot be directly identified as the true human localization error. The study included MNE-Python developers and used a historical version, so it cannot serve as an independent performance guarantee for all localization algorithms in the current version.

**Overall evidence boundary:** the studies above validate specified data-analysis, decoding, or localization pipelines. This round did not obtain a unified runtime latency, throughput, decoding accuracy, or localization-error ceiling applicable to all MNE-Python functions.

## Application and Translation Status

MNE-Python has been publicly used for neurophysiological data analysis, evoked-response research, source localization, and BCI algorithm development and offline evaluation. Its open-source code, tutorials, and data interfaces allow researchers to build computational pipelines for different tasks. (Gramfort et al., 2013, Front Neurosci; Jayaram & Barachant, 2018, J Neural Eng)

Uses directly related to BCI research include:

- post-acquisition EEG signal quality checks and preprocessing;
- feature extraction, classifier training, and cross-validation of motor-imagery data;
- algorithm comparison and cross-dataset generalization evaluation on public datasets.

These uses are supported by the official CSP example and the MOABB study respectively, and do not indicate that MNE-Python itself has completed clinical validation for assistive communication, motor-function substitution, or rehabilitation. (MNE Developers, 1.13.2, CSP Example; Jayaram & Barachant, 2018, J Neural Eng)

**Translation boundary:** the core object is general analysis software, not a medical device product for a specified indication. This round did not verify specific medical products using MNE-Python, regulatory regions, or approved uses, so no FDA, EU, or other regional market-access status is inferred.

## Safety, Reliability, and Applicability Limitations

| Aspect | Known limitation and usage implication |
| --- | --- |
| Units and metadata | when constructing data objects manually, units, channel types, and sampling rate must be set correctly; incorrect scaling or spatial information may bias analysis. (MNE Developers, 1.13.2, Implementation) |
| Filtering and resampling | resampling continuous data may reduce event-timing precision; resampling already-epoched data may produce boundary artifacts in each segment. (MNE Developers, 1.13.2, Filtering) |
| Decoding model validation | results of the same method can vary markedly with dataset; within-trial, cross-session, and cross-subject evaluations should be distinguished, and test information must not be used for feature learning. (Jayaram & Barachant, 2018, J Neural Eng; MNE Developers, 1.13.2, CSP Example) |
| Source localization | localization results are affected by noise, models, processing conditions, and algorithm implementations; low-error phantom results do not imply the same precision for all human data. (Jaiswal et al., 2020, NeuroImage) |
| Version compatibility | historical paper code may not match current interfaces; versions and dependencies must be pinned for reproduction. (MNE Developers, 1.13.2, Release History) |
| Online control | core analysis capability and streaming-data components do not equal validated real-time constraints and fail-safes of a complete closed-loop system. (MNE-LSL Developers, verified 2026, Homepage) |

The official filtering tutorial provides a basis for choosing different resampling strategies regarding event-timing precision and boundary effects; its recommendations depend on filter design and experimental purpose and should not be treated as uniform parameters for all signals. (MNE Developers, 1.13.2, Filtering)

If MNE-Python is integrated into real-time human experiments, neural stimulation, or mechanical actuation systems, acquisition quality, timing, abnormal outputs, stop mechanisms, and data permissions should be verified for the final integrated configuration. These are engineering evaluation requirements, not observed MNE-Python-specific adverse events.

This round did not verify full-version systematic defect monitoring, independent network security audits, medical software safety certification, or long-term clinical adverse-event data; open source and complete documentation alone are insufficient to prove that any usage is safe.

## Version Evolution and Reproduction Materials

### Verified Version Records

| Version or time | Record | Boundary |
| --- | --- | --- |
| 0.1, 2011-09-23 | early release listed in the official version history | does not represent the start date of the entire MNE software system |
| 2013 | original MNE-Python analysis paper published | historical interfaces and examples, not identified as 1.13.2 code |
| 0.18, 2019-05-19 | official version record; the 2020 localization comparison used 0.18 | performance corresponds only to the paper's test setting |
| 1.0, 2022-03-21 | official release record | does not imply this version already had all later-added features |
| 1.13.2, 2026-09-11 | stable documentation and release record verified this round | all software repositories and distribution channels not independently verified |

Source: (MNE Developers, 1.13.2, Release History; Gramfort et al., 2013, Front Neurosci; Jaiswal et al., 2020, NeuroImage)

### Reproduction Entry Points

- [MNE-Python official documentation](https://mne.tools/stable/): installation, tutorials, API, and version history.
- [MNE-Python source-code project](https://github.com/mne-tools/mne-python): public code and development records. The link serves as a project entry point and does not indicate that a specific source commit was reviewed this round.
- [Official motor-imagery CSP example](https://mne.tools/stable/auto_examples/decoding/decoding_csp_eeg.html): includes data selection, processing parameters, training split, and output.
- [MOABB original paper](https://doi.org/10.1088/1741-2552/aadea0): design and results of the cross-dataset algorithm benchmark.
- The Data and code availability section of the 2020 beamformer comparison study lists archives of [analysis code](https://doi.org/10.5281/zenodo.3471758) and [data and software versions used](https://doi.org/10.5281/zenodo.3233557). This round verified the resource statements in the paper but did not download the archive contents. (Jaiswal et al., 2020, NeuroImage, §2.6)

For reproduction, it is recommended to save the original data source, subject and session numbers, event codes, units, sampling rate, reference and channel configuration, preprocessing parameters, train-test split, random seed, and MNE-Python and dependency versions. Source localization should additionally record the head model, source space, registration method, covariance, and inverse-solution parameters. The official installation documentation provides `mne.sys_info()` for checking the runtime environment. (MNE Developers, 1.13.2, Installation)

This round did not install a specified version, download experimental data, run classification or localization code, or complete independent computational reproduction of the paper's results.

## References

Material verification date: 2026-12-07. The online documentation marked 1.13.2 shows the version displayed at the time of access this round; the stable link may be updated with maintenance, and the access date is not treated as the first release date. Research papers, official examples, and version records support the respective facts and do not substitute for one another.

| In-text citation | Author / institution, year, and title | Journal / release information | DOI / stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Gramfort et al., 2013, Front Neurosci) | Gramfort A, Luessi M, Larson E, Engemann DA, Strohmeier D, Brodbeck C, Goj R, Jas M, Brooks T, Parkkonen L, Hämäläinen M. MEG and EEG data analysis with MNE-Python | Frontiers in Neuroscience, 7, 267, 2013-12-26 | [DOI](https://doi.org/10.3389/fnins.2013.00267); [PMC full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC3872725/) | original software paper; public text sections and PubMed bibliography verified | §1–4, Fig. 8, Table 3; software design, analysis examples, and historical functions, not all current interfaces |
| (MNE Developers, 1.13.2, Homepage) | MNE Developers. MNE-Python Homepage | official stable documentation, shows 1.13.2 | [homepage](https://mne.tools/stable/index.html) | developer technical introduction | software positioning, supported signal types; not independent performance proof |
| (MNE Developers, 1.13.2, Overview) | MNE Developers. Overview of MEG/EEG analysis with MNE-Python | official stable tutorial, shows 1.13.2 | [tutorial](https://mne.tools/stable/auto_tutorials/intro/10_overview.html) | developer formal technical documentation | core objects, event-related analysis, and source-estimation flow; not the only analysis approach |
| (MNE Developers, 1.13.2, Tools Suite) | MNE Developers. Overview of the MNE tools suite | official stable documentation, shows 1.13.2 | [software suite](https://mne.tools/stable/install/mne_tools_suite.html) | developer formal technical documentation | scope and dependencies of MNE-C, MNE-Python, and other software |
| (MNE Developers, 1.13.2, Implementation) | MNE Developers. Algorithms and other implementation details | official stable documentation, shows 1.13.2 | [implementation notes](https://mne.tools/stable/documentation/implementation.html) | developer formal technical documentation | Supported channel types, Internal representation (units); units and channel definitions |
| (MNE Developers, 1.13.2, Installation) | MNE Developers. Install via pip or conda; Testing your installation | official stable installation documentation, shows 1.13.2 | [installation](https://mne.tools/stable/install/manual_install.html); [environment check](https://mne.tools/stable/install/check_installation.html) | developer formal technical documentation | Python version requirements, optional dependencies, environment checks; installation not performed |
| (MNE Developers, 1.13.2, CSP API) | MNE Developers. mne.decoding.CSP | official stable API Reference, shows 1.13.2 | [API](https://mne.tools/stable/generated/mne.decoding.CSP.html) | developer formal technical documentation | supervised spatial decomposition, feature transforms, and parameter interfaces |
| (MNE Developers, 1.13.2, CSP Example) | MNE Developers; example author Martin Billinger. Motor imagery decoding from EEG data using the Common Spatial Pattern (CSP) | official stable example, shows 1.13.2 | [example and output](https://mne.tools/stable/auto_examples/decoding/decoding_csp_eeg.html) | developer public runnable example; code and page output verified | data selection, classification configuration, 92.22% accuracy; single-subject offline result, not independently reproduced |
| (MNE Developers, 1.13.2, Filtering) | MNE Developers. Filtering and resampling data | official stable tutorial, shows 1.13.2 | [filtering and resampling](https://mne.tools/stable/auto_tutorials/preprocessing/30_filtering_resampling.html) | developer formal technical documentation | resampling timing and boundary effects, method-selection limits |
| (MNE Developers, 1.13.2, Release History) | MNE Developers. What's new | official stable version record, shows 1.13.2 | [version history](https://mne.tools/stable/development/whats_new.html) | official release record | version dates from 0.1 to 1.13.2; all distribution channels not cross-checked |
| (MNE-LSL Developers, verified 2026, Homepage) | MNE-LSL Developers. MNE-LSL | official stable project documentation | [project homepage](https://mne.tools/mne-lsl/stable/index.html) | related software official documentation | independent real-time data-stream package positioning; specific version and performance not verified |
| (MNE-Connectivity Developers, 0.9.0, Homepage) | Binns TS, Li A, Larson E, et al. MNE-Connectivity | official documentation, 0.9.0, 2026 | [official documentation](https://mne.tools/mne-connectivity/stable/index.html); [project DOI](https://doi.org/10.5281/zenodo.10278399) | related software official documentation | independent connectivity-analysis package and citation information; not an MNE-Python core package version |
| (Jayaram & Barachant, 2018, J Neural Eng) | Jayaram V, Barachant A. MOABB: trustworthy algorithm benchmarking for BCIs | Journal of Neural Engineering, 15(6), 066011, 2018 | [DOI](https://doi.org/10.1088/1741-2552/aadea0); [PubMed abstract](https://pubmed.ncbi.nlm.nih.gov/30177583/); [author preprint](https://arxiv.org/abs/1805.06427) | original algorithm benchmark study; formal and preprint abstracts verified | 12 datasets, more than 250 subjects, generalization limits; not an independent core-software performance test |
| (Jaiswal et al., 2020, NeuroImage) | Jaiswal A, Nenonen J, Stenroos M, Gramfort A, Dalal SS, Westner BU, Litvak V, Mosher JC, Schoffelen JM, Witton C, Oostenveld R, Parkkonen L. Comparison of beamformer implementations for MEG source localization | NeuroImage, 216, 116797, 2020 | [DOI](https://doi.org/10.1016/j.neuroimage.2020.116797); [PMC full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC7322560/) | original comparison study; key sections and tables of full text verified | Table 1–2, §2.6, §3.1–3.3; a specific LCMV implementation in MNE-Python 0.18, not generalizable to all current-version algorithms |
