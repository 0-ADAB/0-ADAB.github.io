---
publish: true
type: application
title: "Human Speech Neural Representation Experiments"
description: "Oriented toward fundamental speech brain-computer interface research, this entry organizes neural representation experiments on human speech production, perception, attempted speech, and inner speech, as well as experimental paradigms, evaluation metrics, representative evidence, and translation boundaries."
aliases: []
review_status: needs_review
agent: GPT-6.2
---

# Human Speech Neural Representation Experiments

> **One-line introduction:** By recording brain activity during human speech production, perception, and attempted speech tasks, these experiments test the relationship between neural signals and articulation, phonetics, and speech content, providing experimental evidence for understanding the neural mechanisms of speech and developing speech brain-computer interfaces (Speech BCI). (Bouchard et al., 2013, Nature; Mesgarani et al., 2014, Science; Willett et al., 2023, Nature; Kunz et al., 2025, Cell)

## Quick Understanding

Human speech neural representation experiments aim to determine in which neural activity speech-related information appears, what spatiotemporal organization it has, and whether it can still be detected and utilized when normal vocalization is constrained.

Researchers can record sensorimotor cortex activity during reading aloud and analyze its relationship with articulator movements; they can also record superior temporal gyrus activity during listening and study its selectivity for phonetic features. For participants with severe speech motor impairment, researchers can further investigate whether attempted speech and inner speech can provide neural information usable for brain-computer interfaces (Bouchard et al., 2013, Nature; Mesgarani et al., 2014, Science; Willett et al., 2023, Nature; Kunz et al., 2025, Cell).

Neural Representation, as used in this entry, means that neural activity has a testable relationship with a well-defined task variable. Discovering such a relationship does not automatically prove that the activity is causally necessary for behavior; being able to predict a word does not imply the existence of a neuron uniquely corresponding to that word, nor the ability to read arbitrary thoughts.

## Application Needs and Applicable Scenarios

This entry belongs to scientific research applications, focusing on speech neural mechanism research, BCI recording-site selection, task design, decoding target selection, and result interpretation.

| Research subjects and setting | Main needs | Existing evidence and boundaries |
| --- | --- | --- |
| Participants undergoing clinical intracranial-electrode monitoring for epilepsy who can perform speech tasks | Study the relationship between articulation and speech perception and local neural activity | Direct cortical recording evidence exists, but electrode coverage is constrained by clinical needs (Bouchard et al., 2013, Nature; Mesgarani et al., 2014, Science; Chartier et al., 2018, Neuron) |
| Healthy volunteers | Study inner speech through non-invasive recording and build data resources | Open EEG datasets exist, but are not equivalent to clinical communication validation (Nieto et al., 2022, Sci Data) |
| Participants with Amyotrophic Lateral Sclerosis (ALS) and severe dysarthria | Test what neural information remains usable after speech motor function is impaired | Single-case real-time text decoding evidence exists (Willett et al., 2023, Nature) |
| Participants with long-standing complete anarthria and Locked-in Syndrome (LIS) | Test residual speech representation under more severe motor impairment | Above-chance phoneme- and word-level decoding results exist, but sentence-level performance remains limited (Jude et al., 2026, Cell Rep) |

**Scope delimitation:** Speech mainly concerns spoken-language production and perception; Language additionally includes broader cognitive processes such as semantics and syntax. This entry discusses higher-level language representation only where it is directly relevant to speech neural mechanisms and decoding targets. Complete speech neuroprostheses, spelling-type BCIs, aphasia rehabilitation, and auditory prostheses are adjacent applications with independent functional goals and are not systematically developed here. Device-assisted production of text or sound is evidence of functional substitution and cannot be directly interpreted as recovery of original vocalization ability.

## Scientific and Technical Foundations

### Articulatory Movements and Speech Representation

Articulation involves the coordinated activity of the lips, tongue, jaw, larynx, and other organs. A phoneme is a speech unit that distinguishes word meaning in a given language; different speech sounds can be described by features such as place and manner of articulation.

High-density cortical recording shows that in the ventral sensorimotor cortex (vSMC), activity related to different articulators has a certain somatotopic organization in the ventral precentral and postcentral gyri, along with local overlap; population activity changes over the course of syllable production (Bouchard et al., 2013, Nature).

Continuous speech involves coarticulation, in which the articulatory movements of adjacent speech sounds influence each other. Studies inferring articulatory trajectories from sound found that vSMC activity relates to the temporal structure of continuous movement and to coarticulation; other studies used ultrasound and video to directly measure articulatory movements during vowel production, providing complementary evidence (Chartier et al., 2018, Neuron; Conant et al., 2018, J Neurosci).

Therefore, a single electrode's selectivity for a phoneme should not be directly interpreted as independent abstract phoneme coding; articulatory movements, context, and auditory feedback all need to be included in the interpretation.

### Speech Perception and Auditory Feedback

Local activity in the superior temporal gyrus (STG) can reflect the acoustic-phonetic features of natural speech. Continuous English listening experiments found that local cortical populations are selective for specific speech features, and this selectivity relates to the time-frequency features of the sounds (Mesgarani et al., 2014, Science).

The perception of one's own voice and of external sounds is also not identical. A human cortical EEG study used multiple speech production tasks and Granger Causality-based connectivity analysis to identify a predictive relationship between pre-vocal activity in the ventral speech motor cortex and suppression of auditory cortex responses during speech. The authors interpreted this as evidence of corollary discharge (Khalilian-Gourtani et al., 2024, PNAS). Such statistical directionality evidence is not equivalent to proving a specific synaptic pathway through direct intervention.

### Neural Representation of Different Speech Tasks

The following are operational definitions used in this entry to distinguish experimental conditions; they do not force unification of terminology across different papers.

| Task mode | Meaning | Measurement and interpretation boundary |
| --- | --- | --- |
| Overt Speech | Performing articulation and actually producing sound | Audio can be captured synchronously, but neural activity may include auditory feedback |
| Silent Miming | Performing articulatory movements without producing normally audible speech | Not equivalent to inner speech without overt movement |
| Attempted Speech | Attempting to perform speech movements; actual output depends on the participant's ability | Residual vocalization and articulation ability should be recorded |
| Inner Speech / Imagined Speech | In experiments, generating speech content internally on instruction, rather than being asked to actually attempt vocalization | Subjective content and timing usually lack directly synchronizable sound markers |
| Speech Perception | Listening to external speech material | Auditory-evoked activity should not be directly interpreted as active speech intention |

A study of four implanted-interface participants found that the motor cortex representations of inner speech and attempted speech were highly correlated, while also containing a distinguishing dimension related to motor intention (Kunz et al., 2025, Cell). Shared information and task-specific information can coexist, but this does not justify concluding that all brain regions, participants, and tasks share the same organization.

### Neural Signals and Actual Observables

| Recording method | Observable | Representative studies |
| --- | --- | --- |
| Electrocorticography (ECoG) | Cortical surface electric field signals and their band features, such as high-gamma activity | Speech production and perception (Bouchard et al., 2013, Nature; Mesgarani et al., 2014, Science) |
| Intracortical Microelectrode Array | Spike-related activity, such as threshold-crossing counts, multi-unit activity, and spike-band power | Attempted speech and inner speech (Willett et al., 2023, Nature; Kunz et al., 2025, Cell) |
| scalp [[TBF-BS/EN/03_Methods and Models/Neural Activity Measurement/Electroencephalography\|Electroencephalography]] (EEG) | Scalp potentials and their time-frequency and spatial features | Non-invasive inner-speech data collection (Nieto et al., 2022, Sci Data) |

High-gamma activity is related to local neural population activity, but is not a direct count of individual-neuron action potentials. Raw signals, extracted features, target variables, and model inference should be distinguished; numerical values obtained from different recording methods should not be treated as the same kind of observable.

## Implementation and Interaction Tasks

### Main Experimental Paradigms

| Paradigm | Task and auxiliary observation | Research goal |
| --- | --- | --- |
| Syllable production | Produce specified syllables while recording sound and brain activity synchronously | Spatial and temporal organization of articulator representation (Bouchard et al., 2013, Nature) |
| Continuous sentence reading | Annotate phonetics from audio and use a model to infer articulatory trajectories | Continuous articulation and coarticulation-related activity (Chartier et al., 2018, Neuron) |
| Direct articulation measurement | Produce vowels while monitoring lips, tongue, and jaw with ultrasound and video | Relationship between actual movement parameters and neural activity (Conant et al., 2018, J Neurosci) |
| Natural speech listening | Play sentences from multiple speakers | Acoustic-phonetic feature selectivity (Mesgarani et al., 2014, Science) |
| Cued attempted speech | Attempt orofacial movements, phonemes, words, and sentences on cue | Residual speech representation and decoding feasibility (Willett et al., 2023, Nature; Jude et al., 2026, Cell Rep) |
| Inner speech and mode comparison | Generate speech internally on instruction and compare with other modes | Shared and specific representation, intentional control, and unintended decoding risk (Nieto et al., 2022, Sci Data; Kunz et al., 2025, Cell) |

### Experimental Workflow and Analysis

The following are experimental understandings and reproduction suggestions summarized from the above studies; they are not human-experiment operating procedures, nor do they imply every study performed all steps.

1. **Task definition:** Specify the research variables, language used, corpus, participants' speech abilities, and task instructions.
2. **Synchronized acquisition:** Record brain activity, cue events, and available behavioral signals; synchronize sound, articulatory imaging, or Electromyography (EMG) according to task needs.
3. **Event labeling:** Distinguish cues, movement onset, and sound onset; in silent tasks, the cue time should not be taken as the actual inner-speech onset time without justification.
4. **Quality control:** Check for bad channels, power-line interference, facial EMG, eye movements, and device artifacts, and assess the influence of non-target cues on results.
5. **Encoding and decoding:** Build models between target variables and neural responses and evaluate them with independent data.
6. **Result interpretation:** Specify data splits, statistical criteria, model inputs, and control conditions; separately evaluate correlation, decodability, and interventional causal evidence.

### Encoding Models and Decoding Models

An Encoding Model predicts neural responses from task variables; a Decoding Model estimates target variables from neural activity. Chartier et al. predicted electrode activity from articulatory trajectories; Willett et al. estimated phoneme probabilities from neural signals and then combined a language model to generate text (Chartier et al., 2018, Neuron; Willett et al., 2023, Nature).

Let $x$ denote the task variable and $y$ the observed neural feature; the directions of the two types of analysis can be expressed as:

$$
\hat{y}=f(x),\qquad \hat{x}=g(y)
$$

where $f$ and $g$ denote the encoding and decoding models respectively, and the hat symbol denotes the predicted result. This equation only illustrates the analysis directions; it is not a physiological mechanism equation or a reproduction of a specific algorithm.

For systems using a Language Model, the final text output is jointly influenced by neural information, training data, and language priors. If the research goal is to explain neural representation, it is advisable to report the performance of the neural decoding stage and the final text performance separately, and to test the influence of vocabulary constraints and the language model on the results.

## Application Evaluation and Actual Evidence

### Evaluation Metrics and Validation Design

The following are evaluation suggestions for the research goals of this entry, not a field-wide standard scale.

| Goal | Recommended metrics or conditions to report | Interpretation limits |
| --- | --- | --- |
| Neural selectivity | Condition differences, effect size, multiple-comparison correction | Selectivity does not mean a brain region performs only one function |
| Continuous movement variable prediction | Correlation coefficient, coefficient of determination, or error on an independent test set | Distinguish measured targets from model-estimated targets |
| Discrete speech category recognition | Classification accuracy, confusion matrix, random or permutation baseline | Consider the number of classes, balance, and corpus differences |
| Generalization | Testing across trials, sentences, speakers, time periods, and participants | Within-participant accuracy cannot replace cross-person generalization |
| Continuous speech decoding | Phoneme error rate, word error rate, speed, vocabulary, and language model conditions | Offline reconstruction is not equivalent to online communication |
| Autonomy and privacy | False triggers of non-target states, initiation and cancellation abilities | Non-communication states need separate evaluation |

Word Error Rate (WER) is a common metric for continuous text decoding:

$$
\mathrm{WER}=\frac{S+D+I}{N}\times100\%
$$

where $S$, $D$, and $I$ denote the numbers of substitution, deletion, and insertion errors of the predicted word sequence relative to the reference sequence respectively; $N$ is the number of words in the reference word sequence and must be greater than zero. All terms are counts and WER is a percentage; a large number of insertions can make it exceed 100%. Tokenization, text normalization, and statistical aggregation criteria must be stated when comparing. Willett et al. used WER to evaluate attempted-speech decoding; results under different vocabulary ranges need to be interpreted separately (Willett et al., 2023, Nature).

### Representative Original Studies

#### 1. Spatial Organization and Dynamic Changes of Articulators: Bouchard et al., 2013

- Subjects and task: Three participants, using high-resolution multi-electrode cortical recording to study consonant–vowel syllable production.
- Results: Articulator-related representations in the ventral precentral and postcentral gyri had a topological arrangement and local overlap; population activity patterns changed on a tens-of-milliseconds scale with different consonants and vowels.
- Boundary: Supports articulation-related population representation, but is insufficient to prove a one-to-one correspondence between single electrodes and independent phonemes, or the same organization in completely anarthric populations.

Source: Original abstract, captions of Figs. 1–4 (Bouchard et al., 2013, Nature). A formal erratum was also verified: the nomenclature of the Subcentral Gyrus was clarified, and the authors stated it did not affect the results.

#### 2. Acoustic-Phonetic Features in Natural Speech Perception: Mesgarani et al., 2014

Six participants undergoing high-density cortical electrode monitoring for epilepsy listened to a corpus of 500 English sentences produced by 400 speakers. The study analyzed 75–150 Hz high-gamma activity, observed selectivity of local STG cortex for specific speech features, and linked these responses to corresponding acoustic cues (Mesgarani et al., 2014, Science).

This study was an English listening experiment, not attempted-speech motor decoding, and cannot be used to prove independent neural representation of abstract semantics. Verification scope: selected passages of the original main text on experimental design, signals, and results.

#### 3. Continuous Articulatory Trajectories and Direct Movement Measurement: Chartier et al. and Conant et al., 2018

| Study | Subjects and task | Articulation measurement method | Results and limitations |
| --- | --- | --- | --- |
| Chartier et al. | Five clinical epilepsy implant participants, English sentence reading; 108 electrodes selected by the paper's criteria analyzed | Articulatory trajectories inferred from speech, with the inference model validated on an independent Electromagnetic Articulography (EMA) corpus | Neural activity related to articulatory trajectories and coarticulation; trajectories came mainly from estimation rather than direct measurement of participants' articulatory movements (Chartier et al., 2018, Neuron) |
| Conant et al. | Four participants, English vowel production | Combined ultrasound, video, and ECoG recording | Actual articulation parameters correlated with neural activity; task limited to the vowels studied and measurable organs (Conant et al., 2018, J Neurosci) |

Verification scope: Chartier et al. — selected passages of main text, STAR Methods, and figure captions; Conant et al. — original abstract. The two studies provide complementary evidence; their samples and metrics are not pooled.

#### 4. Representation of Attempted Speech and Real-Time Text Decoding: Willett et al., 2023

One participant with ALS and severe dysarthria, unable to speak clearly, underwent intracortical microelectrode recording; the study examined neural responses to orofacial movements, phonemes, and words, and performed real-time text decoding (Willett et al., 2023, Nature).

| Evaluation item | Result reported in the original paper |
| --- | ---: |
| WER under a 50-word vocabulary | 9.1% |
| WER under a 125,000-word vocabulary | 23.8% |
| Attempted-speech decoding speed | 62 words/minute |

The study also found that articulator-related responses were spatially interleaved, along with phoneme representations related to articulatory features. Text decoding combined neural phoneme prediction with a language model; it was not a neural classification experiment that independently recognized 125,000 words.

The single-case result supports that speech-related neural information can be used for real-time decoding under severe motor impairment, but cannot be directly generalized to completely anarthric individuals or other disease populations. Verification scope: original abstract, captions of Figs. 1–2, and a schematic of the decoding method (Willett et al., 2023, Nature).

#### 5. Inner Speech Representation and Unintended Decoding Risk: Kunz et al., 2025

Through intracortical multi-unit recording in four participants, the study found information in the motor cortex usable for real-time decoding of imagined sentences. Inner speech and attempted speech representations were highly correlated, while also containing a distinguishing dimension related to motor intention.

The authors also found in serial-recall and counting tasks that some free-form inner-speech information could be decoded, and experimentally validated strategies to reduce unintended inner-speech decoding (Kunz et al., 2025, Cell).

These results have neural-privacy implications, but the free-form tasks still had a defined experimental context and do not prove that arbitrary thoughts can be reliably read. Verification scope: original abstract and selected main-text passages; the specific metrics and statistics of protective strategies for each participant were not fully verified.

#### 6. Residual Representation Under Long-Standing Complete Anarthria: Jude et al., 2026

One participant with late-stage ALS, long-standing complete anarthria, Locked-in Syndrome, and ventilator dependence underwent intracortical array recording in the dorsal, middle, and ventral regions of the left precentral gyrus. Decoding of phonemes, words, and higher-level language units was above chance, but sentence decoding accuracy was lower than the performance reported in earlier studies of participants with severe dysarthria. Fig. 2 analysis suggested differences in phonetic-category organization between the ventral 6v area and the middle 55b area (Jude et al., 2026, Cell Rep).

This single case is an important addition to the applicable population: detectable information may remain even after long-standing complete anarthria, but this is not equivalent to high-performance sentence communication. Verification scope: the formally published version's abstract and captions of Figs. 1–2; the earlier preprint is not counted as a separate study.

#### 7. Temporal-Lobe Representation in Speech Generation: Silva et al., 2026

A study published on 2019-11-19 2026 combined direct human brain recording, cortical stimulation, and lesion analysis. The authors reported that specific subregions of the left posterior superior temporal gyrus (lpSTG) activate before speech production, that their activity relates to features of the complete word about to be spoken, and that it is distinct from neighboring auditory-feedback responses; neural signals from this region could also be used to decode intended speech in paralyzed participants (Silva et al., 2026, Science).

Based on multiple methods, the authors argue that this subregion is causally necessary for speech generation. This entry records this only as the conclusion reported by that study, and does not extend it into a unified function of the entire Wernicke's Area, nor equate word-related activity with independent semantic coding. Only the original abstract was obtained this round; the samples and statistical details of the stimulation, lesion, and decoding experiments were not verified item by item.

### Reusable Experimental Resources

**Thinking out loud**: An open-access EEG dataset of inner speech from ten healthy participants. The publisher's paper includes descriptions of participants, experimental design, and data quality; the authors explicitly state that they cannot fully guarantee that the internal cognitive tasks actually performed by subjects conformed to the experimental instructions (Nieto et al., 2022, Sci Data).

Data-description paper: [Scientific Data](https://doi.org/10.1038/s41597-022-01147-2). Suitable for research on inner-speech paradigms and limited-category decoding methods. This round did not download and verify data files, code environment, or license terms item by item, and does not treat the existence of the data resource as validation of clinical communication performance.

## Current Maturity and Translation Conditions

As of 2026-12-07, the studies verified for this entry cover human speech production, perception, articulatory movement measurement, real-time decoding under severe dysarthria, inner speech, and detection of residual neural information under long-standing complete anarthria (Bouchard et al., 2013, Nature; Mesgarani et al., 2014, Science; Conant et al., 2018, J Neurosci; Willett et al., 2023, Nature; Kunz et al., 2025, Cell; Jude et al., 2026, Cell Rep).

Fundamental research already has several lines of direct human-recording evidence; engineering has real-time speech-to-text decoding validation in specific participants. Translation toward the target population still requires separate judgment of residual speech ability, recording targets, language differences, cross-session stability, training and recalibration burden, and whether users can actively control output.

Studies of participants with long-standing complete anarthria show that detecting speech-related information does not guarantee high-performance sentence output. Therefore, validation should be conducted independently for specific populations rather than directly adopting the performance expectations of participants with severe dysarthria (Jude et al., 2026, Cell Rep).

This entry is a basic-knowledge organization of representation experiments and has not comprehensively verified real home use, clinical safety, regulatory approval, or commercial deployment of any speech BCI; it does not support a maturity judgment of the entire application field.

## Safety, Ethics, and Real-World Limits

### Measurement and Generalization Limits

- **Recording coverage:** Clinical electrode positions are constrained by diagnostic and therapeutic purposes, and epilepsy-monitoring participants do not constitute a random sample of healthy people; uncovered brain regions cannot be judged to lack speech-related information on that basis.
- **Signal confounding:** Overt speech is accompanied by movement, sound, and auditory feedback; silent tasks may also contain residual EMG or cue artifacts. Controls and artifact handling must be checked against each specific study.
- **Internal behavior labeling:** Imagined speech lacks the same direct behavioral markers as vocalization; cue timing and subjective task-execution timing cannot be directly equated (Nieto et al., 2022, Sci Data).
- **Disease generalization:** Decoding performance of participants with severe dysarthria and with long-standing complete anarthria is not consistent; single-case performance should not be generalized to different etiologies and disease courses (Willett et al., 2023, Nature; Jude et al., 2026, Cell Rep).
- **Language generalization:** The classic mechanism experiments cited in this entry mainly use English as material and are insufficient to determine the specific neural organization of Mandarin tones and other language features.

### Human-Research Risks

Cortical-surface and intracortical recordings involve invasive devices. Conducting research during clinical monitoring differs from implanting long-term devices specifically for a BCI; added research risk, surgical risk, long-term maintenance, and expected benefit need to be considered separately. This round did not systematically verify complication rates or adverse-event registries for the relevant devices, and does not provide general risk figures or equate task success with adequate safety validation.

### Communication Intent, User Autonomy, and Neural Privacy

Inner-speech research provides evidence that some private speech content can be decoded under specific task conditions, while also demonstrating experimental strategies to reduce unintended decoding (Kunz et al., 2025, Cell).

Based on the above evidence, it is recommended that human research and subsequent system design specify informed consent, exit mechanisms, users' initiation and stopping control of decoding, evaluation of false triggers in non-communication states, output confirmation and error correction, access rights to raw neural data, and purposes of subsequent use. Predicted text or sound cannot be equated with the participant's genuine expression without confirmation.

These are risk-management recommendations; they do not indicate that any study has satisfied all of them, nor are they a regulatory-compliance conclusion for a specific region.

## References

| In-text citation | Author/institution, year, and title | Journal/release information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Bouchard et al., 2013, Nature) | Kristofer E. Bouchard et al. (2013). Functional organization of human sensorimotor cortex for speech articulation. | Nature 495, 327–332 | [DOI](https://doi.org/10.1038/nature11911); [PubMed](https://pubmed.ncbi.nlm.nih.gov/23426266/); [Erratum](https://doi.org/10.1038/nature12182) | Original human study | Verified abstract, captions of Figs. 1–4, and the full formal erratum; supports articulation topology, overlap, and dynamic organization, not a clinical communication-efficacy study. |
| (Mesgarani et al., 2014, Science) | Nima Mesgarani et al. (2014). Phonetic feature encoding in human superior temporal gyrus. | Science 343(6174), 1006–1010 | [DOI](https://doi.org/10.1126/science.1245994); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC4350233/) | Original human study | Verified selected passages of the public main text on experiment and results; supports acoustic-phonetic feature selectivity in English natural speech. |
| (Chartier et al., 2018, Neuron) | Josh Chartier et al. (2018). Encoding of articulatory kinematic trajectories in human speech sensorimotor cortex. | Neuron 98(5), 1042–1054.e4 | [DOI](https://doi.org/10.1016/j.neuron.2018.04.031); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC5992088/) | Original human study | Verified selected passages of main text, STAR Methods, and Figs. 3–6; articulatory trajectories inferred by model, not to be treated as direct measurement. |
| (Conant et al., 2018, J Neurosci) | David F. Conant et al. (2018). Human sensorimotor cortex control of directly measured vocal tract movements during vowel production. | J Neurosci 38(12), 2955–2966 | [DOI](https://doi.org/10.1523/JNEUROSCI.2382-17.2018); [PubMed](https://pubmed.ncbi.nlm.nih.gov/29439164/) | Original human study | Verified original abstract; supports vowel articulation research combining ultrasound and video with cortical recording, not representing all continuous speech. |
| (Nieto et al., 2022, Sci Data) | Nieto et al. (2022). Thinking out loud, an open-access EEG-based BCI dataset for inner speech recognition. | Scientific Data 9, 52 | [DOI](https://doi.org/10.1038/s41597-022-01147-2); [PubMed](https://pubmed.ncbi.nlm.nih.gov/35165308/) | Original data-description paper | Verified selected passages of the publisher's main text on participants and limitations; supports healthy-volunteer EEG inner-speech experiments, not clinical functional evidence. |
| (Willett et al., 2023, Nature) | Francis R. Willett et al. (2023). A high-performance speech neuroprosthesis. | Nature 620, 1031–1036 | [DOI](https://doi.org/10.1038/s41586-023-06377-x); [PubMed](https://pubmed.ncbi.nlm.nih.gov/37612500/) | Original human study | Verified the formally published abstract and captions of Figs. 1–2; supports attempted-speech representation and real-time decoding, single case, results involving a language model. |
| (Khalilian-Gourtani et al., 2024, PNAS) | Amirhossein Khalilian-Gourtani et al. (2024). A corollary discharge circuit in human speech. | Proc Natl Acad Sci U S A 121(50), e2404121121 | [DOI](https://doi.org/10.1073/pnas.2404121121); [PubMed](https://pubmed.ncbi.nlm.nih.gov/39625978/) | Original human study | Verified abstract; supports the predictive relationship between pre-vocal motor-cortex activity and auditory suppression, not an anatomical pathway proven by direct intervention. |
| (Kunz et al., 2025, Cell) | Erin M. Kunz et al. (2025). Inner speech in motor cortex and implications for speech neuroprostheses. | Cell 188(17), 4658–4673.e17 | [DOI](https://doi.org/10.1016/j.cell.2025.06.015); [PubMed](https://pubmed.ncbi.nlm.nih.gov/40816265/); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12360486/) | Original human study | Verified abstract and selected main-text passages; supports inner-speech representation, real-time decoding, and privacy research, not proof that arbitrary thoughts can be read. |
| (Jude et al., 2026, Cell Rep) | Justin J. Jude et al. (2026). Decoding intended speech with an intracortical brain-computer interface in a person with long-standing anarthria and locked-in syndrome. | Cell Reports 45(4), 117162; published online 2026-03-30 | [DOI](https://doi.org/10.1016/j.celrep.2026.117162); [PubMed](https://pubmed.ncbi.nlm.nih.gov/41920737/) | Original human study, formally published version | Verified abstract, captions of Figs. 1–2, and preprint update records; supports residual speech information in long-standing complete anarthria, sentence decoding still limited, single case. |
| (Silva et al., 2026, Science) | Alexander B. Silva et al. (2026). A neural code for generative speech production in human Wernicke's area. | Science 394(6826), eaef8963; 2026-11-19 | [DOI](https://doi.org/10.1126/science.aef8963); [PubMed](https://pubmed.ncbi.nlm.nih.gov/43056455/) | Original human study | Verified original abstract and publication record; supports speech-generation-related evidence in a specific lpSTG subregion, stimulation, lesion, and statistics not fully verified, not taken as standalone field consensus. |
