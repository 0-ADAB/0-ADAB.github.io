---
publish: true
title: Moses et al. 2021 Speech Neuroprosthesis
description: A research system using 128-channel subdural high-density electrocorticography recording, speech-event detection, word classification, and a language model to achieve real-time text sentence communication in a participant with anarthria after brainstem stroke.
created: 2026-12-19T06:26:15.425Z
---

# Moses et al. 2021 Speech Neuroprosthesis

> **One-line introduction:** This speech neuroprosthesis uses implantable electrocorticography (ECoG) and machine learning to convert cortical activity, during attempted speech by a participant with anarthria, into real-time text sentences (Moses et al., 2021, NEJM).

## Quick Understanding

The user attempts to utter English sentences word by word. The system detects each speech attempt, estimates the corresponding word, and then updates the sentence on screen using statistical relationships between adjacent words. This implementation uses words as the basic neural classification unit with a 50-word constrained vocabulary, rather than letter-by-letter spelling or open-vocabulary phoneme-sequence decoding. Its output is text, not directly synthesized speech, nor does it mean restoration of normal orofacial muscle movement (Moses et al., 2021, NEJM, Fig. 1).

## System Identity and Design Goals

- **Research entities:** research teams at the University of California, San Francisco (UCSF) and University of California, Berkeley.
- **Research identity:** a direct speech-decoding implementation in the BCI Restoration of Arm and Voice (BRAVO) study, trial registration NCT03698149.
- **Design goal:** to provide an assistive communication route that does not depend on letter-by-letter selection for people with severe motor impairment who cannot articulate clearly.
- **Version boundary:** only the original system published on 15 July 2021 is discussed; hardware, speed, or speech-synthesis functions of later 2023 high-density multimodal speech neuroprostheses are not included in this node.
- **Data verification date:** 2026-12-08.

Source: (Moses et al., 2021, NEJM), author affiliations, Methods—Study Overview.

## System Architecture and Key Components

| Module or specification | Function/parameter and unit | Corresponding version and conditions | Source |
| --- | --- | --- | --- |
| Implantable recording array | 128 planar disc electrodes, 16 × 8 arrangement; 4 mm center spacing | Custom high-density ECoG array manufactured by PMT | (Moses et al., 2021, NEJM), Implant Device |
| Array dimensions | 6.7 cm long, 3.5 cm wide, 0.51 mm thick | Array used in the 2021 study | Ibid. |
| Neural interface location | Left-hemisphere subdural pial surface, covering parts of precentral gyrus, postcentral gyrus, and posterior middle and inferior frontal gyri | Speech-related cortex; not penetrating intracortical recording | Ibid. |
| Transcutaneous connector | Manufactured by Blackrock Microsystems, transmitting via a removable digital link and cable | Fixed to the contralateral skull; not a fully wireless implanted system | Ibid. |
| Data-acquisition equipment | NeuroPort System, acquiring all 128 electrode signals | External computer processes in real time | Ibid., Real-Time Acquisition and Processing of Neural Data |
| Neural features | High-gamma band activity per channel, 70–150 Hz | Input for speech detection and classification | Ibid. |
| Speech detector | Deep-learning model detecting onset and offset of word attempts | Trained on isolated-word task data | Ibid., Modeling |
| Word classifier | Outputs probabilities for 50 candidate words, processing signals from 1 s before to 3 s after detected onset | 4 s analysis window, not equal to complete end-to-end latency | Ibid. |
| Language model and sequence decoder | Word-sequence statistical model with Viterbi decoding | Updates candidate sentences within the 50-word vocabulary | Ibid., Fig. 1 |
| Output and interaction | Screen displays current decoded sentence | Previously written text can be revised after each new decoded word | Ibid., Fig. 1 |

The original paper's main text does not fully list sampling rate, digital-filter parameters, network layer count, model hyperparameters, or computing-device specifications; these details require verification with supplementary methods. That file was not obtained this round, so unverified values are not added.

## Data and Control Flow

### Training Data and Labels

The isolated-word task presents targets from 50 preset English words; the cue changes color 2 s after appearance, after which the participant attempts articulation. The word set includes common words, caregiving-related words, and words the participant wished to use. The speech detector is trained on task timing and cortical recordings; the classifier is trained on target-word labels.

Because the participant cannot produce intelligible speech, the acoustic onset and offset of normal pronunciation cannot be used as precise synchronization labels. The study used speech-event detection, model ensembling, and data augmentation to handle time-alignment difficulty (Moses et al., 2021, NEJM, Methods, Discussion).

### Online Processing and Sentence Decision

1. Acquire multi-channel ECoG and compute high-gamma activity features.
2. The speech-detection model analyzes features at each time point, identifying word-attempt events.
3. The word-classification model computes probabilities for 50 candidate words from the activity segment 1 s before to 3 s after detected onset.
4. A separately trained natural-language model estimates the next-word probability from previous word order; training sentences were collected via crowdsourcing tasks, with vocabulary limited to the 50 words above.
5. A custom Viterbi decoder combines neural classification probabilities and language-model probabilities to find a more likely word sequence.
6. Each time a new word is decoded, the on-screen sentence is updated, including revision of previously predicted words when necessary.

Source: (Moses et al., 2021, NEJM), Modeling, Fig. 1.

Stated in symbols, the interface relationship is: let the neural features of the $t$-th detected event be $X_t$, and the classifier output be $q_t(w)$, the probability of candidate word $w$; the language model provides conditional probability $P(w_t\mid w_{<t})$. Sequence decoding uses both probability types to select a word sequence. Specific weights, smoothing rules, search pruning, and probability-combination formulas require checking supplementary methods; a generic Viterbi implementation is not written as the original system's exact control law.

### Feedback and Control Boundaries

In sentence tasks, the participant can see decoding results in real time. A conversational variant allows the participant to compose answers within the 50-word range, rather than only selecting from 50 complete sentences. But this demonstration does not mean open-vocabulary free conversation has been validated. The system does not use direct neural stimulation to write sensory feedback, nor has round-the-clock uncued operation been validated (Moses et al., 2021, NEJM, Fig. 1, Methods).

## Actual Validation and System Performance

### Study Participant and Data Scale

The participant was a right-handed male aged 36 at study start, who suffered an extensive pontine stroke at age 20, resulting in severe spastic quadriparesis and anarthria. Cognition was preserved, he could not produce intelligible speech, and could still use residual head movement to control an assistive typing device.

Implantation surgery took place in February 2019, and data collection began in April. The experiment spanned 81 weeks and 50 sessions, at the participant's residence or nearby office space. The first 48 sessions collected 9,800 isolated-word trials, about 22 h cumulative; 7 of the last 8 sessions collected 250 sentence trials. The core online sentence analysis below includes 150 of these trials and should not be confused with total collection volume.

Source: (Moses et al., 2021, NEJM), Participant, Implant Device, Word and Sentence Task Design, Results.

### Online Sentence Decoding

Core evaluation used 50 English target sentences composed from a preset vocabulary, 3 trials per sentence, 150 trials total, grouped into 15 data blocks of 10 trials each.

| Metric | Original measured result | Conditions and statistical convention |
| --- | --- | --- |
| Word error rate (WER) | 60.5% (95% CI: 51.4%–67.6%) | Without language model; median of 15 data blocks |
| Word error rate | 25.6% (95% CI: 17.1%–37.1%) | With language model; same as above |
| Lowest single-block error rate | 7.0% | Best data block, not overall median |
| Error rate of randomly generated sentences | 92.1% (95% CI: 85.7%–97.2%) | Baseline comparing random sentences generated by the language model |
| All decoded-word speed | 15.2 words/min | With language model; median of 150 trials, including erroneous words |
| Correctly decoded-word speed | 12.5 words/min | Counting only correctly decoded words; same evaluation |
| Fully correct sentences | 80/150 | With language model |
| Decoded word count matching target word count | 92.0% of trials | Matching word count does not mean correct content |

Source: (Moses et al., 2021, NEJM), Results—Sentence Decoding, Fig. 2.

The original paper defines WER as decoded-word errors divided by target-sentence word count. It can generally be expressed in edit-distance form:

$$
\mathrm{WER}=\frac{S+D+I}{N}\times100\%
$$

where $S$, $D$, and $I$ are substitution, deletion, and insertion error counts, and $N$ is the reference word count. Specific alignment and statistical details require supplementary method S12. WER is not ordinary word-classification accuracy.

The language model reduced median WER by 34.9 percentage points (from 60.5% to 25.6%, calculated from original values). This reflects improved performance of the combined system and cannot be interpreted as a synchronous improvement in the recognition capability of the neural signal itself.

The participant's existing head-controlled typing device could input about 5 correct words/min or 18 correct characters/min. This baseline differs from the experimental sentence task in usage environment, vocabulary, and statistical convention, so the speed ratio cannot be regarded as efficacy determined by a randomized controlled trial.

### Offline Word Detection and Classification

| Metric | Result | Conditions |
| --- | --- | --- |
| Isolated-word analysis scale | 9,000 attempts | Offline analysis, no language model |
| Proportion of speech attempts detected | about 98% | 191 misses |
| False detections | 968 | Not corresponding to actual target attempts; not a per-minute false-trigger rate |
| Mean word-classification accuracy | 47.1% | Combined speech detection and word classification |
| 50-class random baseline | 2% | Equal-probability random selection |
| Per-target-word classification accuracy | 47.1 ± 14.5% | Mean ± standard deviation across 50 target words |

Source: (Moses et al., 2021, NEJM), Results—Word Detection and Classification, Fig. 3.

The online sentence experiment also had 5 false detections occurring before the first trial of a data block, excluded from online decoding and analysis; the remaining detection events were included. The offline detection proportion cannot be equated with detection precision or specificity in daily uncontrolled states.

### Long-Term Signal and Model Stability

Over 81 weeks of observation, speech detection and word classification maintained some stability without daily or weekly recalibration. The original paper further used late-stage week 79–81 recordings to evaluate the effect of accumulated training data; including data collected more than a year earlier helped improve late-stage classification performance.

Fig. 4 uses ten-fold cross-validation to analyze different training-data ranges. This result is a retrospective long-term stability analysis and does not represent a completely frozen online decoder unupdated for 81 consecutive weeks, nor can it determine implant guaranteed lifetime.

Source: (Moses et al., 2021, NEJM), Long-Term Stability of Acquired Cortical Signals, Fig. 4. The original study's long-term stability analysis was retrospective in design, and statistical analysis did not correct for multiple comparisons.

## Application and Translation Status

The validated use is English text-assisted communication for people with severe motor and speech impairments, including cued sentence decoding and a demonstration of self-organized answers within a constrained vocabulary. This result supports technical feasibility of using speech-related cortical activity for communication after long-term anarthria, but does not establish average efficacy for other etiologies, languages, or patient groups.

Although some experiments took place at the participant's residence, the transcutaneous connector operation involved clinical and regulatory constraints, and the participant could not use the system independently in daily activities. Research taking place at home does not mean independent home deployment has been achieved.

The original paper reports FDA Investigational Device Exemption (IDE) and institutional ethical approval; this permission is not commercial marketing approval. Registration number NCT03698149 identifies the original study; its current registration status and product marketing situation were not verified this round.

Source: (Moses et al., 2021, NEJM), Study Overview, Discussion.

## Safety, Reliability, and Applicability Limits

| Item | Observed facts and evidence boundary |
| --- | --- |
| Surgical safety | Original paper reports implantation surgery of about 3 h with no surgical complications; overall safety cannot be inferred from a single surgery |
| Transcutaneous connection and maintenance | Requires external cables and controlled connector operation; original study explicitly states independent-use limitations |
| Detection failure | Offline misses and false detections exist; some pre-block false detections were excluded from performance evaluation |
| Language-model bias | The language model modifies word-sequence predictions; a reasonable sentence does not necessarily equal the user's true intent |
| Vocabulary limitation | Each neural classification event is limited to 50 preset words; correct recognition of unknown words not validated |
| Training burden | Original study accumulated about 22 h of isolated-word training-related records; not a plug-and-play system |
| Long-term stability | 81-week single-participant records and retrospective analysis cannot replace population long-term reliability trials |
| Safety and privacy gaps | Complete adverse-event summary, connector infection risk incidence, data-security testing, and long-term maintenance costs not verified this round |

Source: (Moses et al., 2021, NEJM), Methods, Results, Discussion. The statement that the language model may alter intended meaning describes a usage limitation of the actual decision mechanism, not an independently measured risk incidence in the original study.

## Version Evolution and Reproduction Materials

The core implementation of this system is word-level classification combined with language-model decoding and should not be conflated with later phoneme-sequence decoding, synthesized-speech, and digital-avatar systems.

- Fig. 1: System composition, neural decoding, and conversation demonstration.
- Fig. 2: Real-time sentence performance and language-model comparison.
- Fig. 3: Electrode contributions and word-confusion matrix.
- Fig. 4: Cross-time training-data accumulation and classification stability.
- Supplementary Appendix: main text points to sections S2–S15, where signal processing, task design, detector, classifier, language model, Viterbi decoding, and statistical methods can be further checked.

The [PMC full text and supplementary materials entry](https://pmc.ncbi.nlm.nih.gov/articles/PMC8972947/) provides public author manuscript and supplementary-file entrances. This round verified the main text and figure captions, did not obtain supplementary PDFs and videos item by item, nor verify the public scope of executable code and raw data, and does not claim the experiment was reproduced.

## References

| In-text citation | Author/institution, year, and title | Journal/publication information | DOI/stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Moses et al., 2021, NEJM) | Moses, D. A., Metzger, S. L., Liu, J. R., et al. (2021). Neuroprosthesis for Decoding Speech in a Paralyzed Person with Anarthria. | New England Journal of Medicine, 385(3), 217–227; 2021-07-15; PMID 34260835 | [DOI: 10.1056/NEJMoa2027540](https://doi.org/10.1056/NEJMoa2027540); [PubMed](https://pubmed.ncbi.nlm.nih.gov/34260835/); [PMC8972947](https://pmc.ncbi.nlm.nih.gov/articles/PMC8972947/) | Original human study, single-participant clinical study | Verified public author manuscript full text Methods, Results, Discussion, and Fig. 1–4 captions, and document identity via PubMed; supplementary materials not verified item by item. Supports communication feasibility and long-term recording performance of this configuration, not open vocabulary, independent home deployment, or population clinical efficacy conclusions. |
