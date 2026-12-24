---
publish: true
type: system
title: "EEGLAB Neural Signal Analysis Platform"
description: "A MATLAB-based open-source neurophysiological analysis toolbox supporting EEG preprocessing, independent component analysis, event-related analysis, and group studies through a unified data structure, graphical interface, scripts, and extension plugins."
aliases:
  - EEGLAB
review_status: needs_review
agent: GPT-6.2
---

# EEGLAB Neural Signal Analysis Platform

> **One-sentence introduction:** EEGLAB is an open-source software toolbox for electroencephalography (EEG) analysis, implementing single-trial and averaged EEG analysis through a graphical interface, script functions, and extension plugins in the MATLAB environment, supporting neuroscience and brain-computer interface (BCI) research. (Delorme & Makeig, 2004, J Neurosci Methods)

## Quick Understanding

Researchers can import recorded EEG and experimental events, inspect channel and data quality, perform preprocessing, and then analyze evoked responses, spectra, or independent components according to the research question. An important feature of EEGLAB is combining graphical-interface operations with repeatable MATLAB commands, allowing interactive analysis to be further developed into batch scripts. (Delorme & Makeig, 2004, J Neurosci Methods; EEGLAB, verified 2026, Data Structures)

EEGLAB itself contains no fixed neural-interface hardware and is not a complete real-time BCI control system. It mainly performs signal analysis; real-time acquisition, online decoding, and feedback control need to be implemented and verified separately through specific extensions or external systems.

## System Identity and Design Goals

EEGLAB was developed by Arnaud Delorme, Scott Makeig, and other researchers; the 2004 original paper's authors were affiliated with the Swartz Center for Computational Neuroscience (SCCN) at the University of California, San Diego, USA. Its development goal was to support single-trial EEG dynamics analysis, independent component analysis, and extensible research workflows. (Delorme & Makeig, 2004, J Neurosci Methods)

The official historical review records the first release of version 0.9 as 2001-04-23 and records v2 adding an operation-history feature in 2002. Therefore, the 2004 paper publication is not the software's first release. (EEGLAB, verified 2026, History)

**Version range:** As of 2026-12-07, the official version history lists the latest record as 2026.1.0, released 2026-09-10. This node uses that record and the online tutorial of the day to describe the platform; historical experiments are recorded according to their original conditions. The dynamic tutorial is not a fixed-version source snapshot, and its corresponding commit has not been verified item by item. (EEGLAB, 2026.1.0, Revision History)

**License boundary:** The 2004 paper describes the GNU license at that time; the current official compiled-version description confirms that the core code uses the BSD 2-Clause license, but plugins may have separate licenses. The core-package license must not be automatically applied to all extensions. (Delorme & Makeig, 2004, J Neurosci Methods; EEGLAB, verified 2026, Compiled Version)

## System Architecture and Key Components

### Software Organization

The original paper describes a three-layer function structure: a graphical operation layer, an interactive parameter-function layer, and a low-level computation-function layer; the plugin mechanism allows new modules to be integrated into menus. The following are the main components supported by the original design and the current data-structure documentation. (Delorme & Makeig, 2004, J Neurosci Methods; EEGLAB, verified 2026, Data Structures)

| Module or specification | Function / parameters and units | Corresponding versions and conditions | Source |
| --- | --- | --- | --- |
| Graphical interface (GUI) | Data import, inspection, analysis configuration, and visualization | Original architecture | (Delorme & Makeig, 2004, J Neurosci Methods) |
| `pop_` function layer | Interactive parameter setting and script calls | Original architecture | (Delorme & Makeig, 2004, J Neurosci Methods) |
| Low-level analysis functions | Filtering, epoching, spectral analysis, and independent component decomposition, etc. | Specific algorithms and parameters depend on implementation | (Delorme & Makeig, 2004, J Neurosci Methods) |
| `EEG` | Current dataset and metadata | Online data-structure documentation | (EEGLAB, verified 2026, Data Structures) |
| `ALLEEG` | Array of loaded datasets | Same as above | (EEGLAB, verified 2026, Data Structures) |
| `STUDY` | Data organization structure for group analysis | Same as above | (EEGLAB, verified 2026, Data Structures) |
| `LASTCOM`, `ALLCOM` | Command history corresponding to menu operations | Same as above | (EEGLAB, verified 2026, Data Structures) |
| ICLabel | Automatic independent-component classification tool | Independent extension project, 2019 study | (Pion-Tonachini et al., 2019, NeuroImage) |

### Data Structures

| Field | Meaning |
| --- | --- |
| `EEG.data` | Signal data; continuous recordings organized by channel and time sample, epoched data has an additional trial dimension |
| `EEG.srate` | Sampling rate, Hz |
| `EEG.event` | Experimental events and user-defined events |
| `EEG.event.type` | Event category |
| `EEG.event.latency` | Event location in samples |
| `EEG.urevent` | Original event records |
| `EEG.epoch` | Epoch and associated event information |
| `EEG.chanlocs` | Channel spatial information |
| `EEG.history` | Dataset operation history |

Source: (EEGLAB, verified 2026, Data Structures).

Event locations should not be interpreted directly as seconds; the sampling rate, starting index, and time organization of epoched data must also be considered. Boundary events produced by deleting data segments can record discontinuity positions. Software event records themselves cannot prove accurate physical stimulus timing.

### External Devices and Runtime Environment

EEGLAB does not specify electrode count, sampling rate, amplifier model, or digital-conversion bit depth. Actual parameters come from the external acquisition system. The original implementation ran on MATLAB; the official site also provides a compiled version that does not require purchasing MATLAB, as well as Octave running instructions. The compiled version cannot directly modify source code, and script and plugin capabilities are limited by what is compiled; the official site notes that Octave running stability is inferior to MATLAB, and full feature compatibility must not be assumed. (Delorme & Makeig, 2004, J Neurosci Methods; EEGLAB, verified 2026, Compiled Version; EEGLAB, verified 2026, Octave)

## Data and Control Flow

### Typical Analysis Process

The following flow is organized from the original software paper and ICA tutorial and represents one optional offline workflow, not a fixed processing order for all tasks.

```mermaid
flowchart TD
    A["Recorded EEG and events"] --> B["Import and metadata checks"]
    B --> C["Quality assessment and preprocessing"]
    C --> D["ICA decomposition"]
    D --> E["Component inspection"]
    E --> F["Optional component removal"]
    C --> G["Epoching and analysis"]
    F --> G
    G --> H["ERP and time-frequency results"]
    G --> I["External BCI feature extraction and evaluation"]
```

Based on: (Delorme & Makeig, 2004, J Neurosci Methods; EEGLAB, verified 2026, Run ICA; EEGLAB, verified 2026, Quick Rejection).

Independent component analysis (ICA) is used to estimate statistically independent components in mixed recordings. Researchers can inspect the spatial distribution and activity of components and then choose whether to remove specific components from the data. Automatic classification and actual removal are two different operations. The official quick tutorial explicitly separates ICLabel labeling from the Remove components operation. (EEGLAB, verified 2026, Quick Rejection)

For group studies, STUDY can be used to organize multiple datasets, but dataset organization itself does not guarantee a correct statistical design or that training and test data are mutually independent. If used for BCI decoding evaluation, data partitioning should be defined according to the actual task, avoiding letting test data participate in estimating processing parameters that must be learned from data.

## Actual Validation and System Performance

### 1. Original Software Function Report (2004)

The original paper reported functions for import, visualization, artifact handling, epoching, averaging, ICA, and time-frequency decomposition, and introduced the mechanism for transitioning from graphical operations to script development. This report is original evidence of software functionality and design, not a unified online BCI accuracy or end-to-end latency benchmark. This round verified its formal abstract and does not add experimental parameters not confirmed by the full text. (Delorme & Makeig, 2004, J Neurosci Methods)

### 2. Independent Component Decomposition Algorithm Comparison (2012)

Delorme et al. compared 22 ICA and Blind Source Separation (BSS) algorithms on 13 71-channel human scalp EEG recordings. Evaluation included Mutual Information Reduction (MIR) and the near-dipolar component ratio (ND10%); the latter used the criterion that the residual variance of the best-fit equivalent dipole model was below 10%.

| Algorithm | Mean MIR (kbit/s) | ND10% |
| --- | ---: | ---: |
| AMICA | 43.12 | 48.6% |
| Infomax (runica) | 43.07 | 41.6% |
| Extended Infomax (runica) | 43.02 | 43.8% |

Source: (Delorme et al., 2012, PLoS One, Table 1).

These are decomposition metrics for specified data and historical algorithm implementations. A higher near-dipolar ratio does not equal true neural-source identification accuracy, nor does it mean artifacts are completely removed. The study included EEGLAB developers and is not a fully independent validation of the entire platform. The 2026.1.0 running speed or BCI decoding performance cannot be inferred from this.

### 3. ICLabel Automatic Classification Study (2019)

Pion-Tonachini et al. published the ICLabel dataset, labeling website, and MATLAB classifier. The dataset contains over 200,000 independent components from more than 6000 EEG recordings, of which over 6000 have matching labels, with data using common average reference. The authors report that the classifier achieved or approached the classification performance of previous best public methods on the compared component categories. (Pion-Tonachini et al., 2019, NeuroImage, abstract)

This supports the feasibility of automatic assisted component identification, but component labels are not directly measured true neural-source identities. Classifier performance is not equivalent to cleaned EEG quality, clinical diagnostic ability, or motor-intention classification accuracy. Full-text classification metrics and hardware-timing conditions were not verified item by item, so no speed multiples or unified accuracy are added.

### Overall Evidence Boundaries

The evidence obtained this round mainly supports offline analysis capability and specific algorithm and plugin validation. No unified real-time processing deadline, cross-device synchronization precision, maximum channel throughput, or complete online BCI performance test has been obtained, and these unknown metrics are not written as platform specifications.

## Application and Translation Status

EEGLAB has been used for single-trial EEG dynamics research, event-related potential (ERP) analysis, time-frequency analysis, and independent component research; its scripts and data structures can also support data preprocessing and subsequent feature analysis for BCI research. (Delorme & Makeig, 2004, J Neurosci Methods; Delorme et al., 2012, PLoS One)

The platform's core code and documentation are public, and official version records show maintenance releases continued as of this round. The current compiled-version description positions it as research software rather than clinical software. (EEGLAB, 2026.1.0, Revision History; EEGLAB, verified 2026, Compiled Version)

This round did not verify regulatory approval or clinical efficacy of specified medical products. The analysis functions of research software must not be equated with validated assistive communication, rehabilitation, or diagnostic systems.

## Safety, Reliability, and Applicability Limits

| Aspect | Known limitations and usage implications |
| --- | --- |
| Data rank | Average reference may cause rank reduction; automatic rank estimation sometimes fails to identify it correctly, possibly leading to poor ICA decomposition. (EEGLAB, verified 2026, Run ICA) |
| Reference mode | Re-referencing after ICA may affect component interpretation and numerical stability; decomposition validity should be checked according to the actual analysis purpose. (EEGLAB, verified 2026, Run ICA) |
| Overlapping trials | Epoching before ICA that produces duplicate samples may change the statistical weighting of training data. (EEGLAB, verified 2026, Run ICA) |
| Artifact handling | Automatic component classification is only an aid to judgment; labeling and removal are different operations and cleaned results need inspection. (EEGLAB, verified 2026, Quick Rejection) |
| Event timing | Event locations are expressed in samples, and data deletion creates discontinuous recordings. (EEGLAB, verified 2026, Data Structures) |
| Compatibility | MATLAB, the compiled version, and Octave may differ in functionality and stability, and plugin licenses are not uniform. (EEGLAB, verified 2026, Compiled Version; EEGLAB, verified 2026, Octave) |

For integrated applications with real-time feedback or actuator control, timing should be measured independently and abnormal output and stop mechanisms verified. Data storage and sharing need to follow applicable human-research authorization and privacy requirements. These are usage conditions and engineering-assessment recommendations, not reported EEGLAB-specific safety incidents.

## Version Evolution and Reproduction Materials

| Time or version | Verified record |
| --- | --- |
| 2001-04-23, 0.9 | First release recorded in the official historical review |
| 2002, v2 | Added operation-history feature |
| 2004 | Original software paper published |
| 2026.0.0 | Official records involve improvements to STUDY, multi-dataset processing, and random-seed reproducibility |
| 2026.1.0 | Released 2026-09-10; maintenance updates involve batch processing, non-integer event locations, large-data loading, and display issues |

Source: (EEGLAB, verified 2026, History; Delorme & Makeig, 2004, J Neurosci Methods; EEGLAB, 2026.1.0, Revision History).

Reproduction entry points:

- [Official documentation](https://eeglab.org/)
- [Version history](https://eeglab.org/others/EEGLAB_revision_history.html)
- [Data-structure description](https://eeglab.org/tutorials/ConceptsGuide/Data_Structures.html)
- [ICA tutorial](https://eeglab.org/tutorials/06_RejectArtifacts/RunICA.html)
- [2012 algorithm comparison full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC3280242/)
- [2019 ICLabel study](https://doi.org/10.1016/j.neuroimage.2019.05.026)

It is advisable to save software and plugin versions, MATLAB environment, original-data identifiers, reference mode, event coding, filtering and epoching parameters, ICA algorithm and random seed, component-removal rationale, and statistical design. Operation history aids reproduction but does not replace a complete environment record. This round did not actually install the software, download experimental data, or independently reproduce results.

## References

Verification date: 2026-12-07. Online tutorials are dynamic pages; the verification year does not represent the publication year. The original paper, developer descriptions, and plugin studies support different claims respectively.

| In-text citation | Author / institution, year, and title | Journal / release information | DOI / stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Delorme & Makeig, 2004, J Neurosci Methods) | Delorme A, Makeig S. EEGLAB: an open source toolbox for analysis of single-trial EEG dynamics including independent component analysis | Journal of Neuroscience Methods, 134(1), 9–21 | [DOI](https://doi.org/10.1016/j.jneumeth.2003.10.009); [PubMed](https://pubmed.ncbi.nlm.nih.gov/15102499/) | Original software paper; formal abstract | Identity, architecture, historical license, and functions; full text not fully verified |
| (EEGLAB, verified 2026, History) | EEGLAB. The first two decades of EEGLAB | Official historical review | [Document](https://eeglab.org/others/The_first_decade_of_EEGLAB.html) | Developer material | Early versions and operation history |
| (EEGLAB, 2026.1.0, Revision History) | EEGLAB. EEGLAB revision history | Official version record | [Document](https://eeglab.org/others/EEGLAB_revision_history.html) | Developer release record | 2026 version dates and changes; not all source code verified |
| (EEGLAB, verified 2026, Data Structures) | EEGLAB. EEGLAB Data Structures | Official online tutorial | [Document](https://eeglab.org/tutorials/ConceptsGuide/Data_Structures.html) | Technical documentation | Data objects, events, and command history |
| (EEGLAB, verified 2026, Run ICA) | EEGLAB. [[TBF-BS/EN/03_Methods and Models/Data Analysis/Independent Component Analysis\|Independent Component Analysis]] for artifact removal | Official online tutorial | [Document](https://eeglab.org/tutorials/06_RejectArtifacts/RunICA.html) | Technical documentation | ICA operation, data rank, reference, and overlapping-trial limitations |
| (EEGLAB, verified 2026, Quick Rejection) | EEGLAB. Quick rejection tutorial | Official online tutorial | [Document](https://eeglab.org/tutorials/misc/Quick_Tutorial_on_Rejection.html) | Technical documentation | Component labeling and removal operations |
| (EEGLAB, verified 2026, Compiled Version) | EEGLAB. EEGLAB compiled version | Official online description | [Document](https://eeglab.org/others/Compiled_EEGLAB.html) | Technical documentation | Compiled-version limitations, core license, and research use |
| (EEGLAB, verified 2026, Octave) | EEGLAB. Running EEGLAB on Octave | Official online description | [Document](https://eeglab.org/others/Running_EEGLAB_on_Octave) | Technical documentation | Octave runtime and stability limitations |
| (Delorme et al., 2012, PLoS One) | Delorme A, Palmer J, Onton J, Oostenveld R, Makeig S. Independent EEG Sources Are Dipolar | PLoS One, 7(2), e30135 | [DOI](https://doi.org/10.1371/journal.pone.0030135); [Full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC3280242/) | Original algorithm comparison study; abstract and Table 1 | 13 datasets, 22 algorithms, MIR and ND10%; not unified platform performance |
| (Pion-Tonachini et al., 2019, NeuroImage) | Pion-Tonachini L, Kreutz-Delgado K, Makeig S. ICLabel: An automated electroencephalographic independent component classifier, dataset, and website | NeuroImage, 198, 181–197 | [DOI](https://doi.org/10.1016/j.neuroimage.2019.05.026); [Full-text entry](https://pmc.ncbi.nlm.nih.gov/articles/PMC6592775/) | Original plugin study; verified abstract | Dataset scale and classifier comparison conclusion; not all numerical metrics verified |
