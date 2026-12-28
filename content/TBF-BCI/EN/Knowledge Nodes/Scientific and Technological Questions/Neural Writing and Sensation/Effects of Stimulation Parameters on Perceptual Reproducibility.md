---
publish: true
title: How do stimulation parameters affect perceptual reproducibility?
description: Synthesizes how the amplitude, frequency, pulse width, train duration, interstimulus interval, and electrode combinations of neural electrical stimulation affect perception detection, discrimination, localization, adaptation, and long-term stability, distinguishing psychophysical evidence from safety limits.
created: 2026-12-19T06:26:15.823Z
---

# How do stimulation parameters affect perceptual reproducibility?

> **Core question:** In sensory writing with brain–computer interfaces (BCIs), why can identical or similar electrical stimulation parameters produce different subjective percepts? How can reproducible sensory encoding be established through stimulation parameters, perceptual measurement, and across-time validation?

## Why Does It Matter?

Bidirectional BCIs need to convert contact, pressure, or other information obtained by sensors into sensations that users can recognize. If the same external event elicits sensations that differ in intensity, location, or quality at different times, uncertainty in interpretation and control may increase.

Human intracortical microstimulation (ICMS) studies of somatosensory cortex show that increasing stimulation amplitude generally increases perceived intensity, but increasing frequency does not always produce changes in the same direction. Sustained stimulation may also induce perceptual adaptation, and detection thresholds may change during long-term implantation. (Hughes et al., 2021, eLife; Hughes et al., 2022, Brain Stimul; Greenspon et al., 2026, Sci Transl Med)

Therefore, being able to elicit perception, being able to discriminate between different stimuli, repeatedly eliciting similar percepts, and maintaining stability during long-term use are distinct validation objectives.

## Scope and Operational Definitions

This node mainly discusses electrically elicited artificial touch; direct evidence centers on ICMS of the primary somatosensory cortex (S1) in patients with spinal cord injury. Peripheral nerve interfaces and visual cortex stimulation are used only to examine the limits of extrapolation across sites. This article does not provide clinical stimulation prescriptions, interpret research parameters as general safety limits, or elaborate electrode-damage models.

| Term | Operational definition used in this node |
| --- | --- |
| Detection | The ability to distinguish the presence from the absence of stimulation in a specified task |
| Detection threshold | The stimulation level at which a specified detection performance is achieved; task and decision criteria must be stated |
| Psychometric function | The relationship between the physical magnitude of stimulation and detection or discrimination performance |
| Perceived intensity | The degree of sensation reported by the user or obtained through matching |
| Just-Noticeable Difference (JND) | The stimulus difference discriminable under a specified reference and accuracy criterion |
| Projected field (PF) | The body-surface region where the user reports feeling the sensation when a neural site is stimulated |
| Perceptual quality | Subjective attributes such as pressure, vibration, and tingling |
| Sensory adaptation | The process by which perception changes during sustained or repeated stimulation |
| Repeatability | The degree of consistency of perceptual measurements on repeated testing under the same specified conditions |
| Long-term stability | The degree to which perceptual metrics and usable channels are maintained across days, months, or years |

The definitions are used to organize evidence and draw on Flesher et al., 2016, Sci Transl Med; Graczyk et al., 2016, Sci Transl Med; Greenspon et al., 2025, Nat Biomed Eng. Threshold accuracy criteria, task formats, and stimulation configurations differ across studies, so absolute values cannot be compared directly.

## Current Understanding and Main Explanations

### 1. Physical input cannot be fully described by a single parameter

| Parameter | Physical meaning | Perceptual effects to examine |
| --- | --- | --- |
| Amplitude | Magnitude of the single-phase current | Detectability, intensity, projected-field size |
| Phase duration | Duration of a single-phase pulse | Charge and neural recruitment |
| Pulse frequency | Number of pulses per unit time | Intensity, quality, temporal change, and adaptation |
| Train duration | Duration of one stimulation train | Perceptual integration and persistence |
| Interstimulus interval | Time between stimuli | Carryover effects of the previous stimulus, recovery from adaptation, and judgment bias |
| Electrode location and combination | Neural sites stimulated and their spatial distribution | Projected-field location, shape, and multi-channel interactions |
| Spatiotemporal encoding pattern | Stimulation configuration across channels over time | Perceptual quality, dynamic variation, and complex information |

Sources: Hughes et al., 2021, eLife; Hughes et al., 2022, Brain Stimul; Greenspon et al., 2025, Nat Biomed Eng; Graczyk et al., 2016, Sci Transl Med.

For an ideal rectangular constant-current pulse, the physical relationship for single-phase charge is:

$$
Q_{\mathrm{phase}}=|I|\tau
$$

When amplitude is expressed in μA and phase width in μs, the product is in pC; converting to nC requires dividing by 1000. This formula describes only the input charge, not a perceptual prediction formula. Even with the same charge, changing amplitude, phase width, frequency, or channel combination may still produce different neural recruitment and perception.

A charge-balanced waveform with net charge near zero does not mean there is no tissue risk or no sensory effect. Evaluation of stimulation safety requires separate verification of electrodes, tissue, waveform, and actual exposure conditions.

### 2. The effects of amplitude and frequency need not be the same

In the human study by Hughes et al., increasing amplitude and train duration enhanced sensation at the tested electrodes, whereas increasing frequency could enhance or reduce sensation depending on the electrode. (Hughes et al., 2021, eLife)

Therefore, fixed current or fixed charge rate does not guarantee equivalent sensations across channels. Stimulation mapping needs to retain the specific electrode, user, and test conditions, rather than assuming that all electrodes share the same monotonic function.

### 3. Detection and discrimination are different measurement objectives

A channel stably eliciting perception does not mean that users can distinguish enough intensity levels. If two stimuli both clearly exceed detection threshold but are experienced as similar in intensity, they may not be able to convey different contact-force information.

Detection threshold, intensity matching or level discrimination, spatial localization, and subjective quality need to be measured separately. Two-alternative accuracy and detection hit rate have different denominators; false alarms to blank stimuli should also be retained. A single "successful elicitation rate" cannot summarize complete perceptual encoding capacity.

This judgment is based on the different task designs of psychophysical studies. (Graczyk et al., 2016, Sci Transl Med; Greenspon et al., 2025, Nat Biomed Eng)

### 4. Trial history and long-term threshold changes need separate treatment

Perceptual decline during continuous stimulation is short-timescale adaptation; threshold changes across months or years may involve different processes. The two cannot be explained by the same cause.

Even when projected fields are generally stable in the long term, individual channels may fail or detection thresholds may change. Stable location reports cannot prove that every sensation is identical in intensity, and maintained usable coverage does not mean that all electrodes remain usable in the long term. (Hughes et al., 2022, Brain Stimul; Greenspon et al., 2026, Sci Transl Med)

## Key Research and Evidence

### 1. Early intensity and location evidence from human S1 microstimulation

Flesher et al. (2016) stimulated the somatosensory cortex corresponding to the hand in one patient with chronic spinal cord injury. Percepts were reported at different locations in the hand, with a spatial organization consistent with the body-surface map. Some sensations had natural tactile attributes such as pressure and could be repeatedly elicited over months; changes in amplitude could adjust subjective intensity.

(Flesher et al., 2016, Sci Transl Med)

The study supports the feasibility of location and intensity encoding but was not an equivalence test for all somatosensory attributes. Results from a single patient cannot establish an amplitude mapping shared across patients. This round verified the PubMed abstract; per-electrode parameter tables that were not rechecked are not reported.

### 2. Inconsistent effects of stimulation frequency

Hughes et al. (2021) varied ICMS amplitude, frequency, and train duration in two patients with cervical spinal cord injury. The abstract shows that increasing amplitude and duration increased perceived intensity at the tested electrodes, whereas frequency changes produced intensity responses in different directions.

(Hughes et al., 2021, eLife)

This constitutes a direct counterexample to the claim that "higher frequency necessarily produces stronger sensation." The study did not prove that frequency can independently manipulate perceptual quality at any intensity or duration. Interactions need to be tested within specific channels and conditions. The scope of verification was the publisher and PubMed abstracts; not all frequency–intensity curves and raw data were checked item by item in this round.

### 3. Sustained stimulation and perceptual adaptation

Hughes et al. (2022) conducted a perceptual adaptation study lasting about one year in one human participant. The relevant results paragraphs report that 5 electrodes were tested with continuous stimulation at different frequencies.

| Condition in the original study | Observed result |
| --- | --- |
| 20 Hz continuous stimulation, 15 s | Perceived intensity did not change within this observation window |
| 100 Hz continuous stimulation, 15 s | Median relative intensity fell to about 64% of baseline |
| 300 Hz continuous stimulation, 5 s | Median relative intensity fell to about 69% of baseline |
| Train-modulated and continuous protocols | The abstract reports that sensation eventually disappeared within 1 min |
| Intermittent stimulation with intervals of several seconds | In experiments longer than 3 min, complete disappearance of sensation did not occur, but intensity still declined at some electrodes |

(Hughes et al., 2022, Brain Stimul, Results and abstract)

These observations indicate that stimulation history and temporal structure affect maintenance of perception. The first three rows used different observation windows, so their percentages cannot be interpreted directly as a frequency ranking at the same time point. The intermittent-condition results are also not evidence that continuous stimulation beyond 3 min is always safe or produces no adaptation at all. This round verified the abstract and results excerpts from the main text.

### 4. Discrimination thresholds in peripheral nerve stimulation

Graczyk et al. (2016) examined pulse width and frequency in two amputees with implanted peripheral nerve electrodes using intensity discrimination, magnitude ratings, and matching to natural indentation. The study defined the change required for 75% correct discrimination as the JND in this experiment.

| Evaluation condition | JND in the original study (mean ± SD) |
| --- | --- |
| 50 Hz frequency reference | 16.5 ± 1.6 Hz |
| 100 Hz frequency reference | 29.6 ± 4.6 Hz |
| Pulse-width discrimination condition | 6.7 ± 1.0 μs |

(Graczyk et al., 2016, Sci Transl Med, results related to Fig. 2)

The absolute difference required for frequency discrimination varies with the reference value, suggesting that evaluation cannot report only one fixed step size. The authors also proposed activation charge rate (ACR) as a variable explaining perceived intensity of artificial sensation. It is based on the model and task of this peripheral nerve study, is not equivalent to simple charge rate, and has not been generally validated in human S1 ICMS as verified in this node.

This round verified the abstract and main-text psychophysical results; peripheral nerves and cortical stimulation differ in anatomy, electrode scale, and neural recruitment, so this JND or ACR is not used directly as a cortical stimulation encoding standard.

### 5. Multi-electrode stimulation: location and intensity interact

Greenspon et al. (2025, published online in 2024) systematically studied ICMS perceptual localization and intensity in 3 patients with cervical spinal cord injury. At some electrodes in the original study, changing amplitude or frequency altered the extent of the projected field; reported intensity correlated with projected-field size. Selecting multi-electrode combinations with a common projected field improved spatial localization and increased the number of discriminable force levels within the safe perceptible range.

(Greenspon et al., 2025, Nat Biomed Eng)

This indicates that spatial encoding and intensity encoding are not necessarily completely independent. Increasing amplitude may simultaneously expand the sensory area, and multi-electrode combination is not simply item-by-item addition of single-electrode percepts. The scope of verification was the publisher abstract, results, and retrieved PMC excerpts; figure denominators were not rechecked item by item, so projected-field multiples or general multi-electrode parameters are not provided.

### 6. Long-term perceptual thresholds: different directions of change across study periods

Hughes et al. (2021) reported observations in one human participant implanted for 1500 days. Median tactile detection threshold decreased from 31.5 μA on day 100 after implantation to 10.4 μA on day 1500; the more pronounced change occurred during days 100–500. (Hughes et al., 2021, J Neural Eng)

The long-term early feasibility study by Greenspon et al., formally published on July 15, 2026 (NCT01894802), reported:

| Item | Result in the formal-version abstract |
| --- | --- |
| Participants with spinal cord injury | 5 |
| Implantation duration | 2–10 years |
| Cumulative implantation time | 27 years |
| Cumulative stimulation pulses | More than 168 million |
| Long-term change in detection threshold | Increase of about 3.5 μA/year |
| Proportion of electrodes still reliably eliciting touch | 64 ± 13% (reported in the original abstract) |
| Usable electrodes in one participant implanted for 10 years | 60% |

(Greenspon et al., 2026, Sci Transl Med)

Figure 2 of the formal version states that 100 μA was used as the detection-threshold boundary for judging electrode usability in the study. This is the study's criterion for that system, not a universal safe current for any ICMS electrode. The authors reported overall consistency of perceptual quality and projected-field coverage, but also observed after-sensation events following brief stimulation.

The early reduction in thresholds and the long-term overall increase do not constitute a necessary contradiction: study phases, samples, and channel compositions differ, and they cannot be spliced into a single individual time curve. The related papers come from a research program whose participants may overlap, so the numbers of participants are not added together. The formal 2026 version uses the values 27 years, 64 ± 13%, and 60%, not the 2025 preprint's 24 years, 62 ± 15%, and 55%. This round verified the formal-version PubMed abstract and the Fig. 2 legend; direct full-text opening was restricted by access verification.

### 7. How should repeatability and stability be evaluated?

The following table presents the evidence-review framework supported by the above studies, not a unified clinical stimulation procedure.

| Evaluation dimension | Required evidence |
| --- | --- |
| Input consistency | Actual waveform, timing, channel identity, device version, and measurement conditions |
| Perceptual detection | Stimulation and blank trials, hits and false alarms, threshold decision criteria |
| Intensity consistency | Rating distributions under fixed stimulation, matching bias, and discrimination ability |
| Location consistency | Repeated mapping of projected fields, changes in location or extent |
| Perceptual quality | Repeatable descriptions, anomalous sensations, and discriminability of percepts within the same category |
| Temporal effects | Trial order, intervals, sustained stimulation time course, recovery, and after-sensations |
| Long-term change | Thresholds at different time points, usable channels, recalibration, and missing data |
| Actual function | Whether sensory encoding supports the target task, rather than reporting only elicitation success |
| Safety boundaries | Whether parameters fall within the justified range for the specific system, with adverse events recorded independently |

Sources: Hughes et al., 2021, eLife; Hughes et al., 2022, Brain Stimul; Graczyk et al., 2016, Sci Transl Med; Greenspon et al., 2025, Nat Biomed Eng; Greenspon et al., 2026, Sci Transl Med.

Thresholds, intensity, areas, and subjective qualities have different measurement errors. When analyzing repeatability, agreement, within-trial and across-day variability, systematic bias, and uncertainty can be considered according to the specific data structure, and patient-level results should be reported rather than only channel-level results. What is listed here are analytical principles; no unified agreement coefficient or acceptability boundary applicable to all BCIs was verified.

## Current Best-Supported Answer

1. **Amplitude, frequency, phase width, stimulation duration, and channel combination jointly influence perception.** The same total charge does not guarantee equivalent sensation; in particular, frequency and intensity do not generally correspond monotonically.
2. **Repeatability requires multidimensional verification.** Detection threshold, intensity discrimination, projected field, and perceptual quality cannot substitute for one another.
3. **Stimulation history alters perception.** Continuous and intermittent stimulation may produce different adaptation; study data must retain the temporal structure.
4. **Long-term stability does not mean parameters remain permanently fixed.** Multi-year human studies support the feasibility of long-term sensation elicitation and also find changes in thresholds and the number of usable electrodes.
5. **Perceptual calibration and safety justification must be independent.** Psychophysical results cannot be converted directly into general stimulation settings in order to increase perceived intensity or the number of discriminable levels.

Sources: Hughes et al., 2021, eLife; Hughes et al., 2022, Brain Stimul; Graczyk et al., 2016, Sci Transl Med; Greenspon et al., 2025, Nat Biomed Eng; Greenspon et al., 2026, Sci Transl Med.

## Evidence Quality and Limits of Inference

- Direct human evidence comes mainly from a small number of participants with spinal cord injury and similar cortical arrays; electrodes and repeated trials are not independent patients.
- Peripheral nerve experiments provide only adjacent neural-interface evidence; their pulse-width, frequency thresholds, or encoding models cannot be transferred directly.
- For some psychophysical studies, only abstracts were verified; all raw trials, statistical models, measurement reliability, and individual effects were not obtained.
- The formal 2026 long-term study differs from the preprint data and the formal version is used; direct access to the PMC full text was blocked. Its cumulative exposure and absence of serious events reported cannot prove that any stimulation parameters are safe.
- This round did not systematically verify modality-specific parameter relationships in visual, auditory, deep brain, or other sensory systems; S1 results cannot be generalized directly to all sensory writing.
- Verification date: 2026-12-08. This round was a targeted search, not a systematic review or a recommendation of clinical parameters.

## Open Questions

- How can individualized encoding models be established that can be updated over time while preserving consistency in users' interpretation of sensations?
- Can changes in intensity, location, and quality of the same electrode combination under different states of use be reliably predicted?
- How can the contributions of neural adaptation, device state, task history, and subjective measurement error to perceptual changes be distinguished?
- How do long-term usable channels and perceptual discrimination ability predict daily functional performance?
- Which psychophysical regularities are reproducible across different neural stimulation sites, and which must be validated separately?

## References

| In-text citation | Authors/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Flesher et al., 2016, Sci Transl Med) | Flesher SN, Collinger JL, Foldes ST, et al. Intracortical microstimulation of human somatosensory cortex | Science Translational Medicine 8(361), 361ra141 | https://doi.org/10.1126/scitranslmed.aaf8083 | Early human study | PubMed abstract; body-surface localization, intensity, and multi-month stability |
| (Hughes et al., 2021, eLife) | Hughes CL, Flesher SN, Weiss JM, et al. Perception of microstimulation frequency in human somatosensory cortex | eLife 10, e65128 | https://doi.org/10.7554/eLife.65128 | Human psychophysics experiment | Publisher and PubMed abstracts; amplitude, frequency, and train duration |
| (Hughes et al., 2022, Brain Stimul) | Hughes CL, Flesher SN, Gaunt RA. Effects of stimulus pulse rate on somatosensory adaptation in the human cortex | Brain Stimulation 15(4), 987–995 | https://doi.org/10.1016/j.brs.2022.05.021 | Human psychophysics experiment | Abstract and results excerpts; adaptation to continuous and intermittent stimulation |
| (Graczyk et al., 2016, Sci Transl Med) | Graczyk EL, Schiefer MA, Saal HP, et al. The neural basis of perceived intensity in natural and artificial touch | Science Translational Medicine 8(362), 362ra142 | https://doi.org/10.1126/scitranslmed.aaf5187 | Human peripheral nerve psychophysics study | Abstract and results excerpts; intensity discrimination, matching, and stimulation parameters |
| (Greenspon et al., 2025, Nat Biomed Eng) | Greenspon CM, Valle G, Shelchkova ND, et al. Evoking stable and precise tactile sensations via multi-electrode intracortical microstimulation of the somatosensory cortex | Nature Biomedical Engineering 9, 935–951; online 2024-12-06 | https://doi.org/10.1038/s41551-024-01299-z | Human psychophysics and function study | Publisher abstract and main text, PMC search excerpts; projected fields, intensity, and multi-electrode encoding |
| (Hughes et al., 2021, J Neural Eng) | Hughes CL, Flesher SN, Weiss JM, et al. Neural stimulation and recording performance in human sensorimotor cortex over 1500 days | Journal of Neural Engineering 18(4), 2021-08-13 | https://doi.org/10.1088/1741-2552/ac18ad | Long-term single-case human study | PubMed abstract; threshold changes from day 100 to day 1500 |
| (Greenspon et al., 2026, Sci Transl Med) | Greenspon CM, Hobbs TG, Verbaarschot C, et al. Long-term safety and efficacy of intracortical microstimulation in humans | Science Translational Medicine 18(858), eaec3728; 2026-07-15 | https://doi.org/10.1126/scitranslmed.aec3728 | Long-term human early feasibility study | Formal-version PubMed abstract and Fig. 2 legend; 5 participants and cannot serve as independent large-sample validation |
