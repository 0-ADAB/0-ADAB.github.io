---
publish: true
type: system
title: "Tsinghua University SSVEP High-Speed Spelling Research System"
description: "A noninvasive brain-computer interface research system based on multi-institution collaborative research involving Tsinghua University, using joint frequency-phase modulated visual stimulation and individualized brain electrical decoding to achieve forty-target high-speed character selection."
aliases: []
review_status: needs_review
agent: GPT-6.2
---

# Tsinghua University SSVEP High-Speed Spelling Research System

> **One-line introduction:** This system is a noninvasive brain-computer interface (Brain–Computer Interface, BCI) spelling prototype jointly developed by researchers at Tsinghua University, the Institute of Semiconductors of the Chinese Academy of Sciences, and the University of California, San Diego. It uses Joint Frequency-Phase Modulation (JFPM) visual stimulation and individualized [[TBF-BCI/EN/Knowledge Nodes/Neural Signals/Event-Related and Evoked Signals/Steady-State Visual Evoked Potential (SSVEP)|Steady-State Visual Evoked Potential (SSVEP)]] decoding to achieve online character selection among 40 candidate targets. (Chen et al., 2015, PNAS)

## Quick Understanding

The user gazes at the character on the screen that they wish to select. Different targets flicker at pre-designed frequencies and phases, and an oscillatory response related to the visual stimulation appears in the scalp electroencephalography ([[TBF-BS/EN/03_Methods and Models/Neural Activity Measurement/Electroencephalography|Electroencephalography]], EEG). The system identifies the target according to how well these responses match the candidate targets, and outputs a character or an operation command.

The 2015 study used stimulation windows as short as 0.5 s; a related 2018 collaborative study used Task-Related Component Analysis (TRCA) to further shorten the online stimulation time to 0.3 s. The stimulation time is not the total time to complete one character entry; gaze shifts and error correction must also be considered. (Chen et al., 2015, PNAS; Nakanishi et al., 2018, IEEE Trans Biomed Eng)

## System Identity and Design Goals

**Name and scope:** The title of this node is a Chinese descriptive name, not a formal commercial model declared in a paper. It centers on the high-speed spelling prototype published by Chen et al. in 2015, and additionally records a related implementation using ensemble TRCA in 2018 and public benchmark data produced by similar forty-target paradigms. It does not group all Tsinghua University SSVEP research or visual BCIs from other institutions into the same system.

**Developing organizations:** The authors of the 2015 paper, Xiaogang Chen, Yijun Wang, Masaki Nakanishi, Xiaorong Gao, Tzyy-Ping Jung, and Shangkai Gao, belong respectively to the Department of Biomedical Engineering at Tsinghua University, the Institute of Semiconductors of the Chinese Academy of Sciences, and related research institutions at the University of California, San Diego. Their research goal was to increase the speed of noninvasive EEG communication, improving target identification within short time windows through joint frequency-phase encoding and individual calibration. (Chen et al., 2015, PNAS)

**Version boundary:** 2015 and 2018 are paper publication years, not product release numbers; the two studies share technical continuity and overlapping authors, but their hardware, training data, and participants cannot be regarded as completely identical. The source verification date is 2026-12-07. No unified software version number or complete prototype source code was obtained in this round; re-access of the 2015 full text encountered an access verification, so only the already-obtained abstract and results sections are used, without adding unverified acquisition specifications.

## System Architecture and Key Components

### Core 2015 Prototype

Verified components include the visual character matrix, 40 classes of joint frequency-phase encoding, scalp EEG, individual calibration data, and an online target-identification program. The original text proposed a synchronous modulation and demodulation scheme that uses the consistency between single-trial EEG and the stimulation frequency and phase to improve identification capability. (Chen et al., 2015, PNAS)

This round did not fully re-verify the amplifier model, sampling rate, recording electrode positions, display refresh rate, or all classifier parameters of this prototype, so specifications from later studies are not used to fill them in.

### Related 2018 TRCA Implementation

| Module or specification | Function / parameter and unit | Corresponding version and conditions | Source |
| --- | --- | --- | --- |
| Neural interface | Scalp EEG; 9-channel SSVEP used for analysis | 2018 study signal analysis | (Nakanishi et al., 2018, IEEE Trans Biomed Eng) |
| Visual display | 23.6-inch LCD, 1920 × 1080 pixels, 60 Hz refresh rate | 2018 stimulation design | (Nakanishi et al., 2018, IEEE Trans Biomed Eng) |
| Visual encoding | 40 classes of JFPM targets, using the sampled sinusoidal stimulation method | 2018 configuration | (Nakanishi et al., 2018, IEEE Trans Biomed Eng) |
| Offline preprocessing | Downsampled to 250 Hz, 7–90 Hz IIR bandpass, zero-phase forward-backward filtering | 2018 offline analysis; not equivalent to online causal filtering | (Nakanishi et al., 2018, IEEE Trans Biomed Eng) |
| Decoding | Ensemble Task-Related Component Analysis (Ensemble TRCA) | 2018 online experiment | (Nakanishi et al., 2018, IEEE Trans Biomed Eng) |
| Online feedback | Character display and prompt tone | 2018 cued task | (Nakanishi et al., 2018, IEEE Trans Biomed Eng) |

These parameters correspond to the original Methods and Materials and cannot be back-filled as confirmed specifications of the 2015 system. The offline data downsampling rate is also not the sampling rate of the original acquisition device.

## Data and Control Flow

### Encoding and Identification

Joint frequency-phase encoding uses both the frequency and initial phase of the visual stimulation to distinguish targets. Its sampled sinusoidal stimulation can be expressed in the general form:

$$
s_i[n]=\frac{1+\sin(2\pi f_i n/F_r+\phi_i)}{2}
$$

where $n$ is the display frame index, $F_r$ is the display refresh rate (Hz), $f_i$ is the target stimulation frequency (Hz), $\phi_i$ is the initial phase (rad), and $s_i[n]$ is the normalized stimulation luminance command. This equation describes the encoding form and does not imply that the actual on-screen light output has been photometrically calibrated. The 2018 study explicitly used sampled sinusoidal stimulation with JFPM; this round did not verify item by item the precise phase-allocation table of the 2015 prototype. (Nakanishi et al., 2018, IEEE Trans Biomed Eng; Chen et al., 2015, PNAS)

### 2018 Online Processing Logic

```mermaid
flowchart TD
    V["40 visual targets: JFPM"] --> U["User gaze and visual response"]
    U --> E["Scalp EEG"]
    E --> P["Signal processing"]
    P --> T["Ensemble TRCA and template matching"]
    T --> C["Target selection"]
    C --> F["Text output and feedback"]
    F --> U
    K["Individual calibration trials"] --> M["Spatial filters and templates"]
    M --> T
```

The figure is based on the 2018 paper's Methods and Materials and represents a functional-level information flow, not software source-code call relationships. (Nakanishi et al., 2018, IEEE Trans Biomed Eng)

TRCA estimates spatial filters using task-related activity that is reproducible across repeated trials; the ensemble method combines filters from different stimulation classes to improve target identification. The 2018 online training phase comprised 12 blocks of 40 trials each, for 480 calibration trials in total. A separate online cued test comprised 5 blocks of 40 trials each. This training arrangement is not a necessary condition for all JFPM systems.

### Information Transfer Rate

For $N$ equiprobable candidate targets, accuracy $P$, and selection duration $T$ (s), the common theoretical Information Transfer Rate (ITR) is:

$$
B=\log_2 N+P\log_2 P+(1-P)\log_2\frac{1-P}{N-1}
$$

$$
ITR_{\mathrm{min}}=\frac{60B}{T}
$$

The units are bit/selection and bit/min, respectively; take $0\log_2 0=0$. Under the ideal conditions of 40 targets, 100% accuracy, and 1 s per selection, $B=\log_2 40\approx5.32$ bit, so the theoretical value is 5.32 bit/s.

This calculation matches the peak reported in the 2015 paper, but the standard ITR assumes equiprobable targets and uniformly distributed errors, among other assumptions, and is not equal to the net information content of natural language. When calculating, one must specify whether gaze shifts, error correction, pauses, and other operation time are included. The net character rate in free-spelling studies should be reported separately.

## Actual Validation and System Performance

### 1. 2015 High-Speed Spelling Study

The paper reported online spelling with 40 targets, with a mean ITR of 4.45 bit/s in a cued task. The uncued task required 12 participants to enter the fixed phrase HIGH SPEED BCI three times, for a total target length of 42 characters. This task was specified-text entry without visual cues, not unconstrained natural dialogue. (Chen et al., 2015, PNAS, Table 2)

| Metric | Uncued spelling result |
| --- | --- |
| Participants | 12 |
| Layout familiarization practice | about 1 h |
| Mean spelling speed | 50.83 ± 11.64 characters/min |
| Mean ITR | 4.50 ± 1.03 bit/s |
| Individual ITR range | 2.66–5.32 bit/s |
| Errors | 11 participants error-free; 1 participant made 7 errors and corrected them with backspace |

Source: (Chen et al., 2015, PNAS, Table 2). ± denotes standard deviation.

Seven participants completed the task without errors under 0.5 s stimulation and 0.5 s gaze-shift conditions, reaching 60 characters/min; other participants needed longer stimulation or gaze-shift times. The participant S8 who made errors executed 56 selections in total and finally completed 42 characters, for a net speed of 30 characters/min. This result cannot be computed as the actual entry speed from the reciprocal of a single stimulation window.

The paper reported high-speed performance at the time; this node does not recognize its historical peak as a world record as of 2026. Nor does this short-duration task demonstrate equivalent performance for long-term patient home communication.

### 2. 2018 TRCA Improvement Study

The study set up a 12-person offline algorithm comparison and a 20-person online cued test separately; 10 of the online participants further performed the uncued task. Participants were healthy adults with normal or corrected-to-normal vision. The offline comparison showed that ensemble TRCA achieved a significant classification-performance improvement relative to the compared extended Canonical Correlation Analysis (CCA) methods. (Nakanishi et al., 2018, IEEE Trans Biomed Eng)

| Metric | Cued online test | Uncued spelling |
| --- | --- | --- |
| Sample size | 20 | 10 |
| Stimulation duration | 0.3 s | 0.3 s |
| Gaze shift | 0.5 s | 0.7–1.2 s |
| Mean accuracy | 89.83 ± 6.07% | not summarized separately in this node |
| Mean ITR | 325.33 ± 38.17 bit/min | 198.67 ± 50.48 bit/min |
| Character speed | nominal selection rate 75 times/min | net spelling speed 36.17 ± 11.02 characters/min |

Source: (Nakanishi et al., 2018, IEEE Trans Biomed Eng, Table I–II).

In the uncued task, some participants made many errors. For example, s15 executed 104 selections to complete 42 characters, including 31 errors, for a net speed of 16.15 characters/min. This shows that a short stimulation window and high-speed cued selection do not guarantee an equivalent net entry speed. The 75 selections/min rate cannot be interpreted as an error-free natural text entry speed.

The 2015 and 2018 studies were not a randomized crossover comparison of the same participants; one cannot judge from the uncued means of the two papers alone that TRCA necessarily reduces actual spelling speed. The samples, stimulation, and gaze arrangements of the two studies differed.

## Application and Translation Status

The original studies support specified character selection and text entry by healthy participants in a laboratory setting through visual SSVEP. The 2018 study further verified the feasibility of ensemble TRCA online decoding under short stimulation conditions. (Chen et al., 2015, PNAS; Nakanishi et al., 2018, IEEE Trans Biomed Eng)

Potential applications include assistive communication for people with severe motor disabilities and selection control without hand input. However, the results above cannot directly prove the same effect for patients who cannot shift gaze voluntarily, have impaired visual function, or experience long-term fatigue.

As of the verification date, this node has not confirmed a commercial product, medical-device regulatory approval, long-term home deployment in patients, or clinical comparative trials for this named research prototype. Ethical approval of human experiments in public research cannot replace medical-device market-access evidence.

## Safety, Reliability, and Applicability Limits

| Aspect | Evidence and applicable boundary |
| --- | --- |
| Gaze dependence | Both online studies used gaze shifts; some participants needed longer gaze-switching time. (Chen et al., 2015, PNAS; Nakanishi et al., 2018, IEEE Trans Biomed Eng) |
| Training burden | The 2018 implementation used 480 calibration trials; the short stimulation time cannot be interpreted as requiring no training. (Nakanishi et al., 2018, IEEE Trans Biomed Eng) |
| Visual fatigue | The 2018 offline acquisition included several minutes of rest between blocks to reduce fatigue; long-term continuous-use effects were not determined by that study. (Nakanishi et al., 2018, IEEE Trans Biomed Eng) |
| Misselection and correction | The uncued task showed repeated selections and backspace corrections, with actual text speed lower than the nominal selection rate. (Chen et al., 2015, PNAS; Nakanishi et al., 2018, IEEE Trans Biomed Eng) |
| Temporal processing | The 2018 offline analysis used forward-backward filtering; this processing cannot be transferred unconditionally to a strictly causal online system. (Nakanishi et al., 2018, IEEE Trans Biomed Eng) |

Human studies of repeated flickering stimulation require independent assessment of photosensitive seizure risk, visual discomfort, fatigue, and stopping conditions; in particular, research stimulation parameters cannot be used directly as a safe-use scheme for all populations. These are risk-assessment requirements and do not imply that this article has verified specific adverse events caused by the system.

Actual display luminance and timing may be affected by refresh mechanisms, display response, and software scheduling, and should be verified by appropriate physical measurements. This article obtained no prototype-specific long-term adverse-event monitoring, no unintentional-state false-trigger rate, no device safety certification, and no cybersecurity audit.

## Version Evolution and Reproduction Materials

### Related Public Datasets

The following datasets use related forty-target SSVEP paradigms, but their acquisition protocols differ from the high-speed online experiments described above. Offline classification using a dataset is not equivalent to reproducing a complete real-time spelling system.

| Item | Benchmark (2017) | BETA (2020) |
| --- | --- | --- |
| Healthy participants | 35 (8 experienced, 27 inexperienced) | 70 (none SSVEP novices) |
| Recording channels | 64 | 64 |
| Number of targets | 40 | 40 |
| Acquisition blocks | only the formal abstract verified in this round, not supplemented | 4 |
| BETA stimulation windows and trials | not applicable | S1–S15: 2 s stimulation, 3 s recording window; S16–S70: 3 s stimulation, 4 s recording window |
| Source | (Wang et al., 2017, IEEE Trans Neural Syst Rehabil Eng) | (Liu et al., 2020, Front Neurosci; NEMAR, v1.0.2, BETA) |

The two recording-window groups of BETA each include 0.5 s of data before and after stimulation. Participants came from the second round of the 2018 brain-computer interface competition, with recruitment and experience-selection conditions, so they cannot be regarded as a random sample of the general population. (Liu et al., 2020, Front Neurosci, §2–3)

### Reproduction Entry Points

- [2015 system paper](https://doi.org/10.1073/pnas.1508080112)
- [Full text of the 2018 original TRCA paper](https://pmc.ncbi.nlm.nih.gov/articles/PMC5783827/)
- [2017 Benchmark data description](https://doi.org/10.1109/TNSRE.2016.2627556)
- [Full text of the 2020 BETA data description](https://doi.org/10.3389/fnins.2020.00627)
- [Benchmark data archive](https://doi.org/10.82901/nemar.nm000126): archive metadata lists CC BY 4.0; the specific original-data terms should still be confirmed when using it. (NEMAR, verified 2026, Benchmark)
- [BETA data archive](https://doi.org/10.82901/nemar.nm000129): the examined v1.0.2 metadata marks non-commercial research use; the paper's open license is not automatically treated as an unrestricted license on the original data. (NEMAR, v1.0.2, BETA)

For reproduction, it is advisable to record the display model, refresh rate and actual physical stimulation timing, frequency and phase mapping, acquisition device, electrode and reference positions, raw and processed sampling rates, filtering, calibration trials, train-test partition, classifier, gaze-shift time, error-correction rules, and net text speed. Offline analysis results should be reported separately from genuine online evaluation.

In this round no data were downloaded, no flickering stimulation was actually generated, no decoding program was run, and no experiment was reproduced; no complete historical prototype source code or individual model parameters were obtained.

## References

Verification date: 2026-12-07. The formal publication year and the online publication year of a paper may differ; original research, data descriptions, and archive metadata each support the corresponding facts.

| In-text citation | Author/institution, year, and title | Journal/release information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Chen et al., 2015, PNAS) | Chen X, Wang Y, Nakanishi M, Gao X, Jung TP, Gao S. High-speed spelling with a noninvasive brain-computer interface | PNAS, 112(44), E6058–E6067, 2015 | [DOI](https://doi.org/10.1073/pnas.1508080112); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC4640776/) | Original human study; abstract and results sections, Table 2 | 40-target JFPM, peak ITR, uncued task and error correction; full-text re-access restricted, hardware parameters not comprehensively re-verified |
| (Nakanishi et al., 2018, IEEE Trans Biomed Eng) | Nakanishi M, Wang Y, Chen X, Wang YT, Gao X, Jung TP. Enhancing Detection of SSVEPs for a High-Speed Brain Speller Using Task-Related Component Analysis | IEEE Transactions on Biomedical Engineering, 65(1), 104–112; published online 2017, formally published 2018 | [DOI](https://doi.org/10.1109/TBME.2017.2694818); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC5783827/) | Original human experiment; methods, results, and Table I–II | TRCA, online calibration, stimulation timing and performance; short-term task in healthy adults, not long-term patient validation |
| (Wang et al., 2017, IEEE Trans Neural Syst Rehabil Eng) | Wang Y, Chen X, Gao X, Gao S. A Benchmark Dataset for SSVEP-Based Brain-Computer Interfaces | IEEE Transactions on Neural Systems and Rehabilitation Engineering, 25(10), 1746–1752; published online 2016 | [DOI](https://doi.org/10.1109/TNSRE.2016.2627556); [PubMed](https://pubmed.ncbi.nlm.nih.gov/27849543/) | Original data description; formal abstract | 35 people, 64 channels, and forty-target paradigm; acquisition protocol not comprehensively verified |
| (Liu et al., 2020, Front Neurosci) | Liu B, Huang X, Wang Y, Chen X, Gao X. BETA: A Large Benchmark Database Toward SSVEP-BCI Application | Frontiers in Neuroscience, 14, 627, 2020 | [DOI](https://doi.org/10.3389/fnins.2020.00627); [Full text](https://www.frontiersin.org/journals/neuroscience/articles/10.3389/fnins.2020.00627/full) | Original data description; verified participants and recording notes | 70 people, competition recruitment, 4 blocks and different recording windows; not the 2015 high-speed experiment data |
| (NEMAR, verified 2026, Benchmark) | NEMAR. Wang2016 – SSVEP Wang 2016 dataset | Data archive metadata | [DOI](https://doi.org/10.82901/nemar.nm000126) | Data resource registration | Data access, JFPM, and license records; not downloaded for verification |
| (NEMAR, v1.0.2, BETA) | NEMAR. Liu2020 – BETA SSVEP benchmark dataset | Data archive v1.0.2 | [DOI](https://doi.org/10.82901/nemar.nm000129) | Data resource registration | 64 channels and non-commercial research use; not downloaded for verification |
