---
publish: true
title: What Are the Photosensitivity Risks and Usage Restrictions of Visual Evoked Paradigms?
description: Organizes research on photosensitive seizure risk, stimulation parameters and individual susceptibility, display content restrictions, clinical screening, and visual fatigue in visually evoked brain–computer interfaces, distinguishing the evidence boundaries of risk reduction, usage tolerability, and actual safety validation.
created: 2026-12-19T06:26:15.778Z
---

# What Are the Photosensitivity Risks and Usage Restrictions of Visual Evoked Paradigms?

> **Core question:** In brain–computer interfaces (BCI) that use repeated visual stimuli or visual events to evoke brain activity, which stimulus features and user conditions involve photosensitive seizure risk, what usage restrictions and risk-reduction measures are supported by existing studies and specifications, and can these bases be extrapolated to the actual use safety of a specific BCI?

## Why It Matters?

Steady-state visual evoked potential (SSVEP) and visual P300 are signal types used in non-invasive BCI for target selection and assisted communication. Some implementations rely on continuously flickering or rapidly changing visual targets to produce identifiable electroencephalographic (EEG) responses. Such stimulation can cause visual fatigue and may also trigger seizures in susceptible individuals (Pitt & Brumberg, 2018, Am J Speech Lang Pathol; Ladouce et al., 2022, Sci Rep).

Stimulation parameter selection cannot be based solely on decoding accuracy or information transfer rate. Seizure is a clinical safety endpoint, while visual fatigue is a tolerability and usage-utility endpoint; neither can substitute for the other. Even if a stimulus is more comfortable in an experiment, that alone does not establish safety for photosensitive individuals (Fisher et al., 2022, Epilepsia; Sakurada et al., 2015, Clin Neurophysiol).

## Scope of the Question and Operational Definitions

This node concerns BCI delivering visual stimuli via displays, light-emitting diodes (LED), or near-eye display devices. The focus is periodic luminance modulation, pattern changes, and event-related visual stimuli; it does not equate all visual feedback with flickering stimuli, and does not cover photobiological ocular injury, electrical stimulation injury from implantable visual prostheses, or antiepileptic drug therapy.

| Term or evaluation variable | Meaning and measurement convention |
| --- | --- |
| Photosensitivity | In this node, an abnormal susceptibility of the nervous system to specific visual stimuli, not a cutaneous photochemical reaction |
| Visually-provoked seizure (VPS) | A seizure triggered by light stimuli or visual patterns |
| Photoparoxysmal response (PPR) | A specific abnormal EEG response occurring under photic stimulation; not equivalent to an inevitable clinical seizure |
| Intermittent photic stimulation (IPS) | A provocative method in clinical EEG examination; differs in purpose from everyday BCI stimulation |
| Flicker frequency | Number of luminance modulation or flicker cycles per unit time, Hz; the correspondence between cycles, pattern reversals, and flash counts must be specified |
| Luminance and luminance contrast | Luminance expressed in cd/m²; relative luminance and contrast must have their definitions stated and cannot be interchanged directly with absolute luminance |
| Visual field extent of stimulation | Described by visual angle (°) or solid angle (sr), not merely screen pixel count |
| Spatial frequency | Number of pattern cycles per unit visual angle, cycles/degree |
| Critical flicker frequency (CFF) | Under specified measurement conditions, the threshold frequency at which flicker changes from subjectively distinguishable to indistinguishable |
| Visual fatigue | In this node, discomfort or change in functional state caused by a visual task, assessable via subjective ratings and specific objective indicators |

The distinction between PPR and clinical seizures follows Fisher et al.'s review; fatigue and CFF assessment follows relevant BCI studies. Other variables in the table are operational conventions used by this node to organize risk evidence, not unified clinical diagnostic definitions (Fisher et al., 2022, Epilepsia; Sakurada et al., 2015, Clin Neurophysiol; Azadi Moghadam & Maleki, 2023, Front Hum Neurosci).

## Established Understanding and Main Explanations

### 1. Normal Visual Evoked Responses Differ from Photosensitive Abnormal Responses

SSVEP is persistent rhythmic EEG activity recorded under repeated visual stimulation; its presence alone is not diagnostic of a seizure or photosensitivity. Research on photosensitive seizures concerns abnormal excitability of the visual cortex and related brain networks, whose mechanisms are not fully elucidated. PPR is an EEG phenomenon, whereas a clinical seizure requires combining clinical manifestations with EEG data for judgment (Ladouce et al., 2022, Sci Rep; Fisher et al., 2022, Epilepsia).

Therefore, increased SSVEP amplitude, higher decoding accuracy, or the appearance of harmonics of the stimulation frequency cannot independently prove an increase or decrease in seizure risk. Likewise, the output of an ordinary BCI decoding algorithm cannot replace clinical EEG interpretation.

### 2. Photosensitivity Risk Is Jointly Determined by Stimulus Features and Individual Susceptibility

The Epilepsy Foundation's clinical review and expert consensus indicate that provocation risk relates to flicker, color change, pattern features, and visual exposure conditions. Photosensitivity is more common in younger people and in certain generalized epilepsy syndromes; there is no single frequency safety boundary applicable to all populations (Fisher et al., 2022, Epilepsia; Fisher et al., 2026, Epilepsia).

| Risk-related factor | Implication for BCI assessment |
| --- | --- |
| Temporal frequency and waveform | Evaluate actual light output, not only the software-set target encoding frequency |
| Luminance, contrast, and color | Frequency alone cannot establish that different stimulus configurations carry the same risk |
| Pattern and spatial frequency | Even if overall mean luminance is fairly stable, local pattern changes or high-contrast patterns cannot be ignored |
| Stimulus extent and viewing distance | The same physical size may occupy different visual field extents at different viewing distances or in near-eye displays |
| Individual susceptibility | Prior seizure history, visually evoked symptoms, and clinical EEG results require interpretation by qualified professionals |

The above is an engineering summary of clinical reviews and consensus, not independent, additive quantitative risk coefficients for each factor. The related sources do not provide a universal function capable of directly predicting seizure probability for an individual BCI user.

This node does not convert known risk-factor combinations into directly implementable stimulus configurations. Specific products should be evaluated based on their actual display output, target population, and risk management evidence.

### 3. Different Visual Evoked Paradigms Require Separate Evaluation

| Paradigm | Relevant exposure forms and restrictions |
| --- | --- |
| SSVEP | Usually requires repeated visual stimuli; attention should be paid to actual flicker, patterns, and exposure process |
| Visual P300 | Some spelling interfaces evoke event-related potentials by rapidly flashing or highlight-enhancing targets; photosensitivity risk is not limited to periodic SSVEP |
| Pattern-change or other coded visual evoked paradigms | This round did not verify direct seizure risk data for each specific implementation; safety cannot be inferred from paradigm name or coding scheme |
| Auditory P300, motor-imagery BCI with non-visual feedback | Can avoid the corresponding visual flicker exposure, but still require functional matching based on auditory, cognitive, and motor-imagery abilities and other risks |

Pitt and Brumberg's BCI feature-matching framework lists seizure history as an important medical factor in selecting visual paradigms and discusses auditory and motor-imagery alternatives. That framework is not a clinical trial comparing seizure incidence across paradigms (Pitt & Brumberg, 2018, Am J Speech Lang Pathol).

### 4. Reducing Visual Fatigue Is Not Equivalent to Eliminating Photosensitivity Risk

Existing BCI studies have examined the effects of increasing stimulus frequency, reducing luminance modulation depth, and changing stimulus form on comfort and decoding performance. Some studies found that higher frequency reduced fatigue; others found that classification performance at high frequency was insufficient to meet response requirements, while reducing modulation depth improved experience and maintained good task performance (Won et al., 2016, J Neural Eng; Ladouce et al., 2022, Sci Rep).

Visual stimuli above CFF can still evoke identifiable SSVEP, so being unable to subjectively see flicker does not mean physical light output is constant, nor does it constitute evidence excluding adverse neurological reactions (Sakurada et al., 2015, Clin Neurophysiol).

## Key Studies and Evidence

### 1. Clinical Review and Updated Expert Consensus

Fisher et al. (2022) synthesized clinical research on photosensitivity, explicitly distinguishing PPR from visually-provoked seizures and discussing stimulus temporal characteristics, visual patterns, color, and individual susceptibility. This review used a non-systematic literature review and cannot be regarded as a meta-analysis of seizure risk for BCI (Fisher et al., 2022, Epilepsia).

An international expert panel of the Epilepsy Foundation subsequently updated the consensus; the paper was published online 2025-11-24 and formally appeared in Epilepsia, Vol. 67, Issue 2, 2026. The consensus addresses patients and families, clinicians, media designers, architectural designers, and regulators, recommending avoidance of bright flicker, repeated color flashes, and specific striped patterns that may provoke seizures, and emphasizing visual content detection and individual clinical assessment.

The authors explicitly state that no formal systematic review was conducted; this material therefore constitutes expert consensus and synthesis of clinical knowledge, not a pass/fail determination for any specific BCI display device (Fisher et al., 2026, Epilepsia; verification scope: PubMed abstract and publisher abstract).

### 2. High-Frequency Stimulation, Visible Flicker, and Visual Fatigue in BCI

**Sakurada et al. (2015)**

- Objective: Evaluate whether visual stimuli above the critical flicker frequency can support an SSVEP-based brain–machine interface.
- Methods: Compared subjectively distinguishable and indistinguishable flicker conditions while recording control performance, subjective discomfort, and CFF before and after operation.
- Main results: Control accuracy was 93.1% and 88.0% in the two conditions respectively; only the visible-flicker condition showed a significant CFF decrease, of −5.7% (P < 0.001).
- Evidence significance: Subjectively invisible flicker still produced EEG responses usable for control and may have reduced visual fatigue in this experiment.
- Applicability boundary: This round verified only the abstract and did not obtain full sample information, all stimulus parameters, or safety-event monitoring methods. The above metrics cannot prove reduced seizure risk in photosensitive patients.

(Sakurada et al., 2015, Clin Neurophysiol)

**Won et al. (2016)**

- Study design: 26 subjects participated in an LED-stimulated SSVEP spelling system experiment comparing classification performance and questionnaire fatigue across frequency bands and duty cycles.
- Main results: Under this device and experimental conditions, higher frequency bands were associated with less visual fatigue and higher, more stable classification performance.
- Applicability boundary: The study mainly evaluated system performance and fatigue and cannot be interpreted as safety validation in people with known photosensitive epilepsy; this round verified the publisher abstract and did not verify full grouping data or adverse-event records.

(Won et al., 2016, J Neural Eng)

**Ladouce et al. (2022)**

- Study design: Two experiments examined the effects of stimulus frequency and reduced modulation depth on SSVEP responses, with partial results validated in an online T9 spelling system.
- Main results: Higher frequency improved comfort but classification performance did not reach the level of reliability and responsiveness the authors considered sufficient. In the online experiment, both a condition with a 40% relative reduction in modulation depth and the full-amplitude condition achieved over 90% accuracy, with the former improving user experience.
- Evidence significance: The relationship between comfort and decoding performance depends on the specific system; not all studies support simultaneous improvement of both at higher frequency.
- Applicability boundary: 40% refers to the reduction in modulation depth relative to full-amplitude stimulation in the original study, not a percentage reduction in seizure risk, nor a display safety limit transferable directly to other devices. This round verified the paper abstract and does not add unverified specific luminance, frequency, or sample configurations.

(Ladouce et al., 2022, Sci Rep)

The three studies above differ in task and hardware conditions, so their accuracy values are not compared directly to judge the overall superiority of a stimulus class.

### 3. Integrative Research on Visual Fatigue

Azadi Moghadam and Maleki (2023) conducted a systematic review and meta-analysis of relevant studies from 2000 to 2022. Their abstract reports that some EEG spectral indices increased in the fatigued state, while signal-to-noise ratio and SSVEP amplitude decreased; included studies assessed fatigue using questionnaires and various objective indicators.

This source supports examining subjective experience and EEG performance together, and suggests fatigue may affect sustained-use utility. However, fatigue-related EEG changes cannot replace PPR interpretation, nor can any single spectral index be identified as a seizure warning indicator. This round verified the abstract and related publicly available web content, without independently re-checking pooled effect sizes, heterogeneity, or the complete bias assessment of included studies (Azadi Moghadam & Maleki, 2023, Front Hum Neurosci).

### 4. Clinical Photosensitivity Assessment and Its Limits

The minimum recording standards for routine and sleep EEG published by the International Federation of Clinical Neurophysiology (IFCN) and the International League Against Epilepsy (ILAE) make conditional recommendations on performing and contraindicating clinical IPS. Their Table 3 explicitly requires immediate cessation of visual stimulation when generalized epileptiform discharges appear; pregnancy is listed as a contraindication to clinical IPS. The guideline rates the quality of photic-stimulation-related evidence as low and uses expert consensus to form recommendations.

These provisions address professional clinical EEG examination; they do not mean ordinary BCI operators may conduct photosensitivity provocation tests themselves, nor may clinical provocation procedures or contraindications be transplanted without distinction into instructions for all visual BCI (Peltola et al., 2023, Clin Neurophysiol, Table 3, §3.5.4).

For individuals with prior seizures, suspected visually evoked symptoms, or known photosensitivity, the BCI feature-matching literature supports prioritizing professional assessment and considering non-visual alternatives. A negative questionnaire without professional judgment or a single normal recording cannot be treated as general proof of safety (Pitt & Brumberg, 2018, Am J Speech Lang Pathol; Fisher et al., 2026, Epilepsia).

### 5. Display Content Specifications: WCAG Flicker Limits

The World Wide Web Consortium (W3C) Web Content Accessibility Guidelines (WCAG) set success criteria (SC) for web content that may provoke seizures.

| Criterion | Requirement and applicability boundary |
| --- | --- |
| WCAG 2.2 SC 2.3.1, Level A | Web content must not flash more than three times in any one second, unless the general flash and red flash thresholds are met |
| WCAG 2.1 SC 2.3.2, Level AAA | Web content must not flash more than three times in any one second, without the area or luminance threshold exception above |

Judgment under SC 2.3.1 requires the specification's definitions of flash, relative luminance, color, and simultaneously flashing area, not merely reading the stimulus frequency parameter. Its technique note also states that a seizure may occur before the user has time to turn off the flashing, so providing only an off button cannot replace content risk control.

(W3C, WCAG 2.2, SC 2.3.1; W3C, WCAG 2.1, SC 2.3.2)

WCAG is a web accessibility specification, not a dedicated safety standard for BCI medical devices. Meeting the above criteria does not mean zero seizure risk for everyone; nor can compliance be claimed directly for LED arrays, near-eye displays, or non-web stimulus programs. This round does not convert the specification's exception conditions into stimulus configuration recommendations.

### 6. How Should Usage Restrictions and Validation Evidence for a Specific BCI Be Reviewed?

The following evaluation dimensions are synthesized from the clinical consensus, display content specifications, and BCI experiments above; they constitute an evidence-review convention, not a validated unified test protocol.

| Evaluation dimension | Information that must be specified |
| --- | --- |
| Stimulus identity and device configuration | Paradigm, display hardware and software versions, light output timing, luminance modulation, and pattern type |
| Actual visual exposure | Viewing distance, visual field extent, environmental conditions, stimulus duration and intervals; distinguish software settings from measured output |
| Population applicability | Inclusion/exclusion criteria of studies, prior seizure history, clinical assessment results, and restrictions for the target user population |
| Clinical safety endpoints | Clinical seizures, adverse events, and PPR when qualified professional monitoring is available; state how events are adjudicated |
| Usage tolerability | Visual discomfort, fatigue questionnaires, stop-use instances, and objective indicators; must not be merged with clinical seizures into one metric |
| Task utility | Classification accuracy, effective control, and change over time of use; specify conditions corresponding to fatigue assessment |
| Termination and recovery | Whether an executable stimulus-termination mechanism exists, arrangements for handling abnormal situations, and conditions for resumption; post-hoc shutdown cannot replace prospective risk assessment |

Basis: Fisher et al., 2026, Epilepsia; Peltola et al., 2023, Clin Neurophysiol; Pitt & Brumberg, 2018, Am J Speech Lang Pathol; Azadi Moghadam & Maleki, 2023, Front Hum Neurosci; W3C, WCAG 2.2, SC 2.3.1.

This round did not obtain sufficient evidence to set universal BCI maximum continuous-use duration, rest intervals, light-output limits, or return-to-use thresholds, so no unified numerical values are provided.

## Current Best-Supported Answer

1. **Photosensitivity risk of visually evoked BCI cannot be judged by stimulus frequency alone.** Both spatiotemporal stimulus characteristics and individual user susceptibility must be considered; PPR, clinical seizures, and visual fatigue should be evaluated separately (Fisher et al., 2022, Epilepsia; Fisher et al., 2026, Epilepsia).
2. **Prior seizure history or suspected photosensitive symptoms constitute an important usage restriction.** For known or suspected photosensitive individuals, assessment by an appropriately qualified medical professional should come first, rather than self-trial of flickering paradigms to test safety. Auditory or other non-visual-flicker approaches can be candidates in feature matching, but do not guarantee equivalent control performance (Pitt & Brumberg, 2018, Am J Speech Lang Pathol; Fisher et al., 2026, Epilepsia).
3. **Reducing modulation depth or changing stimulus frequency has experimental basis for improving comfort.** However, results depend on device, task, and evaluation method; higher frequency, subjectively invisible flicker, or lower fatigue scores do not constitute proof of seizure safety (Sakurada et al., 2015, Clin Neurophysiol; Won et al., 2016, J Neural Eng; Ladouce et al., 2022, Sci Rep).
4. **Display safety specifications can serve as risk screening for corresponding content.** WCAG flicker limits apply to web content and should not serve as clinical safety certification or a universal stimulus prescription for all BCI. Relying solely on the user noticing discomfort and then turning off stimulation does not adequately control seizure risk (W3C, WCAG 2.2, SC 2.3.1; W3C, WCAG 2.1, SC 2.3.2).
5. **Termination on abnormality and clinical judgment should have explicit arrangements.** Existing clinical EEG guidelines require immediate cessation of clinical visual provocation when specific abnormal discharges appear; where an ordinary BCI lacks equivalent monitoring and diagnostic capability, it must not claim to exclude seizure risk based on routine decoding output (Peltola et al., 2023, Clin Neurophysiol).

## Evidence Quality and Inference Boundaries

- Clinical photosensitivity reviews and expert consensus directly support identifying visually-provoked seizure risk, but are not device-specific safety trials for BCI; the 2026 consensus explicitly states no formal systematic review was conducted.
- The IFCN/ILAE document is a clinical recording guideline based on literature evaluation and consensus, with low quality of evidence regarding photic stimulation. Its IPS provisions should not be extrapolated directly to long-term home-use BCI.
- The three original BCI experiments mainly provide evidence on comfort, fatigue, and task performance; this round verified abstracts and did not verify complete adverse-event monitoring, sample selection, or all stimulus configurations. Absence of recorded seizures must not be written as proof that the studies demonstrated no seizures.
- The fatigue review includes heterogeneous stimulus paradigms and indicators; this round did not re-check all meta-analysis data, so pooled effect sizes or unified cross-paradigm thresholds are not reported.
- Official W3C technique notes provide a basis for web content conformance and are not equivalent to medical device compliance, clinical safety, or actual seizure incidence evidence. Physical output and viewing conditions of different devices still require independent evaluation.
- This round did not perform a systematic search across all visual coding paradigms, near-eye devices, and regulations in all jurisdictions. Sufficient direct evidence was not obtained to quantify BCI seizure rates in photosensitive populations, long-term home users, or specific clinical groups.
- This node is for knowledge organization and does not constitute individual medical judgment, a clinical provocation operating procedure, or a basis for product safety certification.

## Unresolved Questions

The following are questions this round's evidence cannot adequately answer; they do not represent confirmed field-wide research gaps:

- What are the actual seizure incidence rates of different visually evoked BCI under specified populations, device configurations, and exposure conditions?
- How can the relationship between actual output of complex coded stimuli, multiple parallel targets, and near-eye displays and clinical risk be validated?
- Can methods that improve visual comfort simultaneously reduce PPR or clinical seizure risk at equivalent task utility?
- Which adverse-event records and long-term use evaluations can support continuous-use restrictions and resumption conditions for specific patient groups?

## References

| In-text citation | Author/organization, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Fisher et al., 2022, Epilepsia) | Fisher RS, Acharya JN, Baumer FM, et al. Visually sensitive seizures: An updated review by the Epilepsy Foundation | Epilepsia, 63(4), 739–768 | [DOI](https://doi.org/10.1111/epi.17175) | Non-systematic clinical review | PubMed abstract and bibliographic information; PPR vs clinical seizure distinction, risk factors; not a BCI seizure-rate study |
| (Fisher et al., 2026, Epilepsia) | Fisher RS, Wilkins A, Takahashi Y, et al. Visually-provoked seizures: Consensus of the Epilepsy Foundation Working Group | Epilepsia, 67(2), 565–581; published online 2025-11-24 | [DOI](https://doi.org/10.1111/epi.18702) | Expert consensus | PubMed and publisher abstracts; clinical assessment and media risk-reduction recommendations; no formal systematic review |
| (Peltola et al., 2023, Clin Neurophysiol) | Peltola ME, Leitinger M, Halford JJ, et al. Routine and sleep EEG: Minimum recording standards of the International Federation of Clinical Neurophysiology and the International League Against Epilepsy | Clinical Neurophysiology, 147, 108–120 | [DOI](https://doi.org/10.1016/j.clinph.2023.01.002) | Clinical guideline | Publisher web page Table 3 and §3.5.4; clinical IPS termination and contraindications; not an operating code for ordinary BCI |
| (Pitt & Brumberg, 2018, Am J Speech Lang Pathol) | Pitt KM, Brumberg JS. Guidelines for Feature Matching Assessment of Brain–Computer Interfaces for Augmentative and Alternative Communication | American Journal of Speech-Language Pathology, 27(3), 950–964 | [DOI](https://doi.org/10.1044/2018_AJSLP-17-0135) | Clinical feature-matching framework | Public full text on P300, medical considerations, and Table 3; seizure history and paradigm selection; cases are hypothetical scenarios rather than clinical controlled trials |
| (Sakurada et al., 2015, Clin Neurophysiol) | Sakurada T, Kawase T, Komatsu T, Kansaku K. Use of high-frequency visual stimuli above the critical flicker frequency in a SSVEP-based BMI | Clinical Neurophysiology, 126(10), 1972–1978 | [DOI](https://doi.org/10.1016/j.clinph.2014.12.010) | Original study | PubMed abstract; accuracy and CFF changes for visible vs invisible flicker conditions; does not prove safety in photosensitive populations |
| (Won et al., 2016, J Neural Eng) | Won DO, Hwang HJ, Dähne S, Müller KR, Lee SW. Effect of higher frequency on the classification of steady-state visual evoked potentials | Journal of Neural Engineering, 13(1), 016014 | [DOI](https://doi.org/10.1088/1741-2560/13/1/016014) | Original study | Publisher abstract; 26 subjects, comparison of stimulus frequency bands with fatigue and performance; not a clinical seizure-rate study |
| (Ladouce et al., 2022, Sci Rep) | Ladouce S, Darmet L, Torre Tresols JJ, Velut S, Ferraro G, Dehais F. Improving user experience of SSVEP BCI through low amplitude depth and high frequency stimuli design | Scientific Reports, 12, 8865 | [DOI](https://doi.org/10.1038/s41598-022-12733-0) | Original study | PubMed and publisher abstracts; effects of modulation depth and frequency on experience and classification; not seizure-risk validation |
| (Azadi Moghadam & Maleki, 2023, Front Hum Neurosci) | Azadi Moghadam M, Maleki A. Fatigue factors and fatigue indices in SSVEP-based brain-computer interfaces: a systematic review and meta-analysis | Frontiers in Human Neuroscience, 17, 1248474 | [DOI](https://doi.org/10.3389/fnhum.2023.1248474) | Systematic review and meta-analysis | Abstract and related publicly available web content; fatigue factors and indices; pooled effect sizes not re-checked |
| (W3C, WCAG 2.2, SC 2.3.1) | W3C. Understanding SC 2.3.1: Three Flashes or Below Threshold (Level A) | WCAG 2.2 official technique note; verified 2026-12-08 | [Official page](https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html) | Accessibility specification technique note | Web flash limits and exception conventions; not a BCI clinical safety standard |
| (W3C, WCAG 2.1, SC 2.3.2) | W3C. Understanding SC 2.3.2: Three Flashes (Level AAA) | WCAG 2.1 official technique note; verified 2026-12-08 | [Official page](https://www.w3.org/WAI/WCAG21/Understanding/three-flashes.html) | Accessibility specification technique note | Web Level AAA flash limit; does not guarantee zero risk |
