---
publish: true
aliases:
  - Motor Imagery
  - MI
title: Motor Imagery
description: Motor imagery (MI) is the cognitive process of mentally rehearsing an action without actual muscle contraction; the ERD/ERS it induces in sensorimotor cortex can be decoded as a BCI control signal, but it is limited by individual differences and training costs.
created: 2026-12-18T18:00:37.937Z
---

# Motor Imagery

> **One-sentence definition:** Motor imagery (MI) is the mental rehearsal of an action without accompanying actual muscle contraction. In the BCI field it is defined as "the user sends commands to the system by imagining the kinesthetic movement of his or her own limbs" (Singh et al., 2021, Sensors), and its common cognitive-level formulation is "the mental rehearsal of an action without engaging in the actual action" (O'Shea & Moran, 2017, Front Hum Neurosci).

## Quick Understanding

Motor imagery is the brain's substitute for "performing an action": subjects imagine left-hand, right-hand, foot, or tongue movements as instructed, while the body stays still. It differs from merely "looking at a picture" or "recalling the name of an action": it requires internal reproduction of the movement's temporal progression and sense of effort.

For BCI, the value of motor imagery lies in its ability to produce observable, gradable EEG changes without relying on muscles and peripheral nerve pathways, thus forming an independent output channel (Wolpaw et al., 2002, Clin Neurophysiol). The costs of this channel are: weak signals, large individual differences, the need for relatively long calibration, and the fact that some users find it difficult to obtain usable control even after training (Vidaurre & Blankertz, 2010, Brain Topogr).

## Conceptual Definition and Boundaries

**Working definition.** This library adopts the operational definition in the BCI context: motor imagery is the process in which a subject imagines kinesthetic movement of a limb as required, thereby conveying commands to the system (Singh et al., 2021, Sensors). The cognitive-science definition emphasizes "mental rehearsal without engaging in the actual action" (O'Shea & Moran, 2017, Front Hum Neurosci, citing Moran et al., 2012).

**Conditions for application.** Judging motor imagery relies on the convergence of three observable clues rather than a single indicator: first, the temporal progression of the imagery process should be subject to the same kinematic constraints as real execution; second, there should be central activation similar to execution but smaller in magnitude during imagery; third, peripheral components such as actual muscle activity and eye movements should be ruled out. The first two were systematically argued in Jeannerod's review (Jeannerod, 1995, Neuropsychologia).

**Distinctions from adjacent concepts.**

- From actual execution (motor execution, ME): they share part of the action representation, but motor imagery involves active inhibition, with no visible peripheral movement; at the empirical level, actual execution is usually more separable than imagery (Neuper et al., 2005, Cogn Brain Res).
- From action observation: observation depends on external visual input, whereas imagery depends on internal generation; the two were treated as separate conditions in the same experiment (Neuper et al., 2005, Cogn Brain Res).
- From motor image / imagery representation: the Chinese term for "motor imagery" used in the literature is not uniform; in some contexts it refers to the mental image content of an action, and in others it is used interchangeably with motor imagery. This library uses "motor imagery (MI)" for the task in BCI paradigms and does not use "representation" as a synonym.
- From motor imagery experimental paradigms: this node defines only the concept itself; stimulus presentation, cue timing, trial structure, training protocols, and feedback arrangements are separate methodological knowledge objects (not yet built in this library; see "Related Nodes").

**Two imagery strategies.** Kinesthetic motor imagery (MIK) is dominated by proprioception and the sense of effort; visual–motor imagery (MIV) is dominated by "seeing oneself perform the action". The two differ in their classifiability within the same task (Neuper et al., 2005, Cogn Brain Res), so "motor imagery" is not an internally homogeneous single task.

## Core Principles and Key Properties

### 1. Shared Representation and Mental Simulation

The core theoretical basis of motor imagery is motor simulation theory (MST): imagery and actual execution recruit the same set of action representations, so imagery can "pre-shape the motor system in favor of subsequent actual action"; the theory also requires an inhibitory mechanism that prevents the representation from being issued as actual action during imagery (O'Shea & Moran, 2017, Front Hum Neurosci, reviewing Jeannerod, 2001, and others).

Behavioral and physiological evidence supporting the theory includes: the duration of imagined movements follows the same constraints as actual execution (such as Fitts-law-like relations and prolonged duration under load); imagining a limb strengthens the corresponding tendon reflex; cortical activation patterns are highly similar to those of execution; and on this basis short-term storage of an action representation "copy" has been proposed (Jeannerod, 1995, Neuropsychologia).

Note that MST remains a contested theoretical framework. Critics argue that the mechanism of "simulation" is not clearly defined, that how inhibition is implemented lacks explanation, and that timing indices in related paradigms may reflect other information-processing operations (O'Shea & Moran, 2017, Front Hum Neurosci). This library does not adjudicate the dispute; it records only that **"imagery and execution share representations" is a strongly supported hypothesis, not a settled fact.**

### 2. Event-Related Desynchronization and Synchronization of Sensorimotor Rhythms

The main observable of motor imagery on scalp EEG is event-related desynchronization (ERD) and event-related synchronization (ERS) of the sensorimotor rhythm (SMR).

- Definition and properties of ERD/ERS: ERD/ERS refers to a decrease/increase in the power of a frequency band relative to a reference baseline; it is a non-phase-locked power change, mechanistically different from phase-locked event-related potentials (ERPs); ERD/ERS is highly band-specific, and ERD and ERS can occur simultaneously at the same or at different scalp locations (Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol).
- Spatial distribution: unilateral motor imagery induces brief focal changes in the primary sensorimotor area; desynchronization of the Rolandic rhythm appears only in the **contralateral hemisphere**; 2 of 3 subjects showed ipsilateral rhythm enhancement; this desynchronization pattern is similar to the planning period of voluntary movement (Pfurtscheller & Neuper, 1997, Neurosci Lett).
- Task dependence: in four classes of imagery (right hand, left hand, foot, tongue) with 60 leads in 9 healthy subjects, hand imagery desynchronized the hand-area mu rhythm in all subjects, whereas foot or tongue imagery enhanced hand-area mu in most subjects. The component parameters reported by the study are: the most reactive component at 11.7±0.4 Hz, the desynchronizing component broadband (center 10.9±0.9 Hz), and the synchronizing component narrowband (center 12.0±1.0 Hz); four-class single-trial classification improved when at least 1–2 tasks could induce ERS (Pfurtscheller et al., 2006, NeuroImage).

All the values above come from the specific conditions of that single experiment (healthy subjects, 60 leads, a particular reference and baseline convention) and cannot serve as cross-study universal ERD/ERS amplitude or band standards.

### 3. Influence of Imagery Strategy on Separability

In a controlled experiment with 14 right-handed subjects and four conditions (kinesthetic imagery, visual–motor imagery, actual execution, action observation), classified with DSLVQ, actual execution and action observation reached about 80%, kinesthetic imagery reached 67% and outperformed visual–motor imagery at 56%; kinesthetic imagery activity was focused on the sensorimotor hand area, whereas visual–motor imagery showed no clear spatial pattern. The authors therefore recommend emphasizing kinesthetic experience in training (Neuper et al., 2005, Cogn Brain Res). This result is a single-center, small-sample comparison and should not be directly extrapolated into a general conclusion on strategy choice.

### 4. Frequency Bands and Signal-Processing Conventions

Motor imagery decoding usually covers multiple frequency bands in a broadband manner. Common divisions in the literature are δ<4 Hz, θ 4–7 Hz, α 8–12 Hz, β 12–30 Hz, γ>30 Hz; MI classification often uses a 4–40 Hz broadband, but the optimal band differs among individuals, so the broadband choice introduces redundant features (Padfield et al., 2019, Sensors). For definitions of the bands themselves see [[TBF-BCI/EN/01_Knowledge Nodes/02_Signals/Rhythms and Frequency Bands/G-009 Neural Oscillation Frequency Bands (Delta, Theta, Alpha, Mu, Beta, Gamma, High Gamma)|G-009 Neural Oscillation Frequency Bands (Delta, Theta, Alpha, Mu, Beta, Gamma, High Gamma)]]; for common spatial filtering and classification methods from EEG to discriminative features see [[TBF-BCI/EN/01_Knowledge Nodes/03_Methods and Technologies/Feature Extraction and Representation/M-057 Spatial Filtering and Template Features (CSP, FBCSP, CCA, FBCCA, TRCA, xDAWN)|M-057 Spatial Filtering and Template Features (CSP, FBCSP, CCA, FBCCA, TRCA, xDAWN)]], [[TBF-BCI/EN/01_Knowledge Nodes/03_Methods and Technologies/Traditional Decoding and Continuous Estimation/M-069 Classic Classifier Families (LDA, Logistic Regression, SVM, Naive Bayes, Random Forest)|M-069 Classic Classifier Families (LDA, Logistic Regression, SVM, Naive Bayes, Random Forest)]], and [[TBF-BCI/EN/01_Knowledge Nodes/03_Methods and Technologies/Deep Learning and Sequence Decoding/M-081 Deep Decoding Model Families (EEGNet, RNN-TCN, Transformer, Self-Supervised, Foundation Models)|M-081 Deep Decoding Model Families (EEGNet, RNN-TCN, Transformer, Self-Supervised, Foundation Models)]]; this node does not elaborate algorithmic details.

## Relationship to Brain-Computer Interfaces

Motor imagery is one of the most mainstream control paradigms of non-invasive BCI; its BCI relevance is reflected in four links:

1. **Signal source**: it converts "internal intention" into SMR power changes, making EEG a usable channel for reading intention; the paradigm is therefore explicitly classified in the MI-BCI category that uses SMR as the control signal (Singh et al., 2021, Sensors).
2. **System structure**: MI-BCI is usually divided into calibration (offline modeling to determine individual discriminative parameters) and online (real-time decoding, output control, feedback) stages (Singh et al., 2021, Sensors). This division determines that subsequent evaluation must distinguish offline accuracy from online usability; for related protocols see [[TBF-BCI/EN/01_Knowledge Nodes/03_Methods and Technologies/Experiments, Benchmarks and Clinical Evaluation/M-137 Dataset Splitting and Statistical Validation (Cross-Validation, Cross-Subject, Data Leakage, Permutation Testing)|M-137 Dataset Splitting and Statistical Validation (Cross-Validation, Cross-Subject, Data Leakage, Permutation Testing)]].
3. **Human–machine mutual adaptation**: BCI is defined as a "communication and control channel that does not depend on the brain's normal output pathways of peripheral nerves and muscles", and it explicitly requires users and the system to adapt to each other (Wolpaw et al., 2002, Clin Neurophysiol). Motor imagery is precisely the most typical scenario of this "mutual adaptation": the user learns a stable imagery strategy, and the system learns that user's feature distribution.
4. **Feedback loop**: imagery quality is sensitive to feedback design; the form of visual/auditory/tactile feedback affects the user's ability to maintain the strategy; see [[TBF-BCI/EN/01_Knowledge Nodes/03_Methods and Technologies/Neural Writing and Feedback Technologies/M-111 Visual, Auditory and Tactile Feedback Design|M-111 Visual, Auditory and Tactile Feedback Design]].

Thus motor imagery is the entry concept for understanding the main line of "how intention becomes a control signal"; its decoding methods, evaluation metrics, and clinical applications are carried by methodology and evaluation nodes respectively and are not repeated in this node.

## Key Studies and Evidence (as needed)

Listed stratified by evidence type, distinguishing original observations, methodological improvements, and reviews/theoretical critiques.

**Original observations (single experiments, small samples).**

- Dense-electrode recordings in 3 subjects: contralateral ERD during unilateral motor imagery, and ipsilateral ERS in some subjects (Pfurtscheller & Neuper, 1997, Neurosci Lett). The strength of evidence is limited by sample size.
- 9 subjects, four classes of imagery: hand-area mu desynchronization coexisting with mu enhancement during foot/tongue imagery, with component center frequencies and bandwidths reported (Pfurtscheller et al., 2006, NeuroImage).
- 14 subjects, four-condition comparison: kinesthetic imagery outperformed visual–motor imagery (67% vs. 56%), and actual execution and action observation reached about 80% (Neuper et al., 2005, Cogn Brain Res).

**Methodological and usability evidence.**

- The estimated BCI illiteracy rate is 15%–30%; an 80-person screening study accordingly divided users into three classes; in the context of that article, 70% accuracy was taken as the threshold required for cursor-control communication BCI, and an adaptive scheme was offered to alleviate the failure problem (Vidaurre & Blankertz, 2010, Brain Topogr). That 70% threshold is a convention in a specific task context, not a universal standard.
- A review-style technical assessment notes that SMR-BCI performance is highly dependent on the user's neurophysiological and psychological state, with control difficult for many users; calibration requiring a large number of training trials is one of the main bottlenecks (Padfield et al., 2019, Sensors).

**Theory and controversy.**

- Evidence supporting motor simulation theory exists alongside mechanistic criticism of it (O'Shea & Moran, 2017, Front Hum Neurosci); that article is a Critical Review, not an original experiment.
- The phenomenological definition of ERD/ERS and its band specificity come from a foundational review (Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol); its statement that "ERD and ERS can coexist at the same location" is the interpretive basis for later task-dependence findings.

**Verification not done for this node.** No systematic review was conducted; no cross-study pooled comparison of MI classification accuracy was included (different tasks, numbers of leads, numbers of subjects, and evaluation conventions cannot be directly juxtaposed); the specific requirements of this library's evidence-admission rules for "abstract-only verification" were not checked.

## Applicability Limits and Uncertainties

1. **Multiple definitional conventions exist.** "Mental rehearsal" (cognitive-science convention) and "imagining kinesthetic movement to send commands" (BCI operational convention) are not equivalent; the former covers more, while the latter adds system-usability requirements. Conventions must be aligned before cross-literature comparison (O'Shea & Moran, 2017, Front Hum Neurosci; Singh et al., 2021, Sensors).
2. **The theory is unsettled.** Whether imagery and execution share the same representation and how inhibition is implemented are well-grounded academic disagreements; this node presents them side by side without giving a conclusion (O'Shea & Moran, 2017, Front Hum Neurosci).
3. **Values cannot be transferred across studies.** ERD/ERS amplitudes, band centers, and bandwidths are affected by the reference scheme, lead location, baseline convention, and task design; this node reports only values from original experiments under their own conditions (Pfurtscheller et al., 2006, NeuroImage).
4. **Individual differences are not adequately explained.** The 15%–30% figure for "BCI illiteracy" is an estimate for a particular period and protocol, and its causes (physiological, psychological, strategy, training amount) have no unified attribution in the literature (Vidaurre & Blankertz, 2010, Brain Topogr; Padfield et al., 2019, Sensors).
5. **The scope of evidence verification is limited.** For several original studies cited in this node only abstract-level content was obtained (see the "Main support and limitations" column of the references table), and the relevant statements have been narrowed accordingly; works whose full text was not obtained are not used as sources for methodological details or parameters.
6. **Content not covered.** Experimental paradigm procedures, training protocols, feedback parameters, clinical rehabilitation effects, and cross-technology comparisons for motor imagery are outside the scope of this node and are carried by methodology, application, and curation nodes.

## Related Nodes (as needed)

- [[TBF-BCI/EN/01_Knowledge Nodes/02_Signals/Rhythms and Frequency Bands/G-009 Neural Oscillation Frequency Bands (Delta, Theta, Alpha, Mu, Beta, Gamma, High Gamma)|G-009 Neural Oscillation Frequency Bands (Delta, Theta, Alpha, Mu, Beta, Gamma, High Gamma)]]: the delineation of the mu/beta bands, which is the band premise for the ERD/ERS discussion in this node.
- [[TBF-BCI/EN/01_Knowledge Nodes/02_Signals/Event-Related and Evoked Signals/G-017 Other Evoked Potentials and Movement-Related Potentials (VEP, ASSR, SEP, MRCP, BP, N200, MMN)|G-017 Other Evoked Potentials and Movement-Related Potentials (VEP, ASSR, SEP, MRCP, BP, N200, MMN)]]: another class of movement-related electrophysiological indices complementary to this node; note that its phase-locked nature differs from ERD/ERS.
- [[TBF-BCI/EN/01_Knowledge Nodes/03_Methods and Technologies/Feature Extraction and Representation/M-057 Spatial Filtering and Template Features (CSP, FBCSP, CCA, FBCCA, TRCA, xDAWN)|M-057 Spatial Filtering and Template Features (CSP, FBCSP, CCA, FBCCA, TRCA, xDAWN)]]: mainstream methods for MI feature extraction.
- [[TBF-BCI/EN/01_Knowledge Nodes/03_Methods and Technologies/Traditional Decoding and Continuous Estimation/M-069 Classic Classifier Families (LDA, Logistic Regression, SVM, Naive Bayes, Random Forest)|M-069 Classic Classifier Families (LDA, Logistic Regression, SVM, Naive Bayes, Random Forest)]]: classic baselines for MI single-trial classification.
- [[TBF-BCI/EN/01_Knowledge Nodes/03_Methods and Technologies/Deep Learning and Sequence Decoding/M-081 Deep Decoding Model Families (EEGNet, RNN-TCN, Transformer, Self-Supervised, Foundation Models)|M-081 Deep Decoding Model Families (EEGNet, RNN-TCN, Transformer, Self-Supervised, Foundation Models)]]: deep decoding routes for MI.
- [[TBF-BCI/EN/01_Knowledge Nodes/03_Methods and Technologies/Experiments, Benchmarks and Clinical Evaluation/M-137 Dataset Splitting and Statistical Validation (Cross-Validation, Cross-Subject, Data Leakage, Permutation Testing)|M-137 Dataset Splitting and Statistical Validation (Cross-Validation, Cross-Subject, Data Leakage, Permutation Testing)]]: conventions for handling cross-subject and data-leakage issues in MI evaluation.
- [[TBF-BCI/EN/01_Knowledge Nodes/03_Methods and Technologies/Neural Writing and Feedback Technologies/M-111 Visual, Auditory and Tactile Feedback Design|M-111 Visual, Auditory and Tactile Feedback Design]]: the feedback link in MI training and online use.
- To be built: motor imagery experimental paradigms (methodology node, not yet established in this library); event-related desynchronization/synchronization (ERD/ERS) (signal or methodology node, not yet established in this library; treated here as a conceptual explanation).

## References

| In-text citation | Authors/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Jeannerod, 1995, Neuropsychologia) | Jeannerod M., 1995, Mental imagery in the motor context | Neuropsychologia, 33(11): 1419–1432 | https://doi.org/10.1016/0028-3932(95)00073-C | Theoretical review (review-style argument by the author himself) | Supports "imagery and execution share representations, are subject to the same kinematic constraints, show similar cortical activation, and have short-term storage of a representation copy"; abstract-level verification only, full text not obtained. |
| (Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol) | Pfurtscheller G. & Lopes da Silva F. H., 1999, Event-related EEG/MEG synchronization and desynchronization: basic principles | Clinical Neurophysiology, 110(11): 1842–1857 | https://doi.org/10.1016/S1388-2457(99)00141-8 | Foundational methodological review | Supports the definition of ERD/ERS, its non-phase-locked nature, band specificity, and coexistence of ERD/ERS; abstract-level verification only, full text not obtained. |
| (Pfurtscheller & Neuper, 1997, Neurosci Lett) | Pfurtscheller G. & Neuper C., 1997, Motor imagery activates primary sensorimotor area in humans | Neuroscience Letters, 239(2–3): 65–68 | https://doi.org/10.1016/S0304-3940(97)00889-6 (PMID 9469657) | Original experiment (n=3, dense electrodes) | Supports contralateral ERD and ipsilateral ERS (2 of 3 subjects); abstract-level verification only; small sample, cannot be extrapolated. |
| (Pfurtscheller et al., 2006, NeuroImage) | Pfurtscheller G., Brunner C., Schlögl A. & Lopes da Silva F. H., 2006, Mu rhythm (de)synchronization and EEG single-trial classification of different motor imagery tasks | NeuroImage, 31(1): 153–159 | https://doi.org/10.1016/j.neuroimage.2005.12.003 | Original experiment (n=9 healthy subjects, 60 leads, four imagery classes) | Supports hand-area mu desynchronization, mu enhancement during foot/tongue imagery, component center frequencies and bandwidths (11.7±0.4 Hz; 10.9±0.9 Hz; 12.0±1.0 Hz), and classification improvement; abstract-level verification only, values limited to that experiment's conditions. |
| (Neuper et al., 2005, Cogn Brain Res) | Neuper C., Scherer R., Reiner M. & Pfurtscheller G., 2005, Imagery of motor actions: differential effects of kinesthetic and visual-motor mode of imagery in single-trial EEG classification | Cognitive Brain Research, 25(3): 668–677 | https://doi.org/10.1016/j.cogbrainres.2005.08.014 | Original controlled experiment (n=14 right-handed subjects) | Supports kinesthetic imagery at 67% outperforming visual–motor imagery at 56%, actual execution and action observation at about 80%, and spatial-pattern differences; abstract-level verification only; single-center small sample. |
| (O'Shea & Moran, 2017, Front Hum Neurosci) | O'Shea H. & Moran A., 2017, Does motor simulation theory explain the cognitive mechanisms underlying motor imagery? A critical review | Frontiers in Human Neuroscience, 11: 72 | https://doi.org/10.3389/fnhum.2017.00072 | Critical review (Critical Review) | Supports the "mental rehearsal" definition of MI, the claims of motor simulation theory (MST), and mechanistic criticism of it; full-text verification; a commentary work, not an original experiment. |
| (Singh et al., 2021, Sensors) | Singh A., Hussain A. A., Lal S. & Guesgen H. W., 2021, A comprehensive review on critical issues and possible solutions of motor imagery based electroencephalography brain-computer interface | Sensors, 21(6): 2173 | https://doi.org/10.3390/s21062173 | Review | Supports the BCI operational definition of MI, SMR as the control signal, the Graz paradigm single trial of about 8 seconds, and the calibration/online two-stage structure; full-text verification (PMC8003721). |
| (Padfield et al., 2019, Sensors) | Padfield N., Zabalza J., Zhao H., Masero V. & Ren J., 2019, EEG-based brain-computer interfaces using motor-imagery: techniques and challenges | Sensors, 19(6): 1423 | https://doi.org/10.3390/s19061423 | Review | Supports band divisions (δ<4, θ 4–7, α 8–12, β 12–30, γ>30 Hz), the commonly used 4–40 Hz broadband for MI and its redundancy issue, the strong dependence of performance on user state, and the calibration-trial burden; full-text verification (PMC6471241). |
| (Vidaurre & Blankertz, 2010, Brain Topogr) | Vidaurre C. & Blankertz B., 2010, Towards a cure for BCI illiteracy | Brain Topography, 23(2): 194–198 | https://doi.org/10.1007/s10548-009-0121-6 | Methodological study (including 80-person screening) | Supports the 15%–30% estimate of BCI illiteracy, three-way user classification, 70% accuracy as a threshold for cursor-control-type tasks, and the adaptive scheme (n=11); full-text verification (PMC2874052); estimates are time-sensitive and protocol-dependent. |
| (Wolpaw et al., 2002, Clin Neurophysiol) | Wolpaw J. R., Birbaumer N., McFarland D. J., Pfurtscheller G. & Vaughan T. M., 2002, Brain–computer interfaces for communication and control | Clinical Neurophysiology, 113(6): 767–791 | https://doi.org/10.1016/S1388-2457(02)00057-3 | Position/review article | Supports only two points: "BCI provides a channel that does not depend on the brain's normal output pathways of peripheral nerves and muscles" and "user and system need to adapt to each other"; abstract-level verification (the abstract did not disclose full content), not used for other statements. |
