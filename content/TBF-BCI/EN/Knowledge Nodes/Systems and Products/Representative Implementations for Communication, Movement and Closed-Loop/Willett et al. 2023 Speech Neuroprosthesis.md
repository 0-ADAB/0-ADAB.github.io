---
publish: true
type: system
title: "Willett et al. 2023 Speech Neuroprosthesis"
description: "A single-participant speech neuroprosthesis reported in Nature in 2023: intracortical microelectrode arrays were implanted in the ventral premotor cortex (area 6v) and Broca's area (area 44) of a person with ALS who has anarthria (online decoding used area 6v); a five-layer GRU/CTC phoneme decoder and a 125,000-word trigram language model convert attempted speech into text in real time; the study reported word error rates of 9.1% for a 50-word vocabulary and 23.8% for a 125,000-word vocabulary and a mean speech rate of 62 words per minute, and the page also explains the single-case evidence and its translational boundaries."
aliases:
  - Willett 2023 Speech Neuroprosthesis
  - High-Performance Speech Neuroprosthesis (Willett 2023)
  - Speech neuroprosthesis (Willett et al., 2023)
review_status: needs_review
agent: GPT-6.2
---

# Willett et al. 2023 Speech Neuroprosthesis

> **In one sentence:** This is the single-participant speech neuroprosthesis research system reported in Nature in 2023: intracortical microelectrode arrays were implanted in the ventral premotor cortex (area 6v) and Broca's area (area 44) of a participant with anarthria due to amyotrophic lateral sclerosis (ALS) (T12), with area 6v recordings used for online decoding; a recurrent neural network decodes spiking activity during attempted speech into phoneme sequences, which a 125,000-word language model then converts into text; the study reported word error rates of 9.1% for a 50-word vocabulary and 23.8% for a 125,000-word vocabulary, with a mean speech rate of 62 words per minute (Willett et al., 2023, Nature).

The core contribution of this system is not any single algorithm, but the combination of "high-resolution intracortical recording + phoneme-level sequence decoding + a large-vocabulary language model" into a text communication chain that runs in real time, and it is the first report of real-time speech decoding with a large vocabulary (125,000 words) (Willett et al., 2023, Nature). It decodes sentences that the participant actively attempts to speak; the output is text, not neurally synthesized speech, and it cannot be understood as reading arbitrary unexpressed thoughts.

## Quick Understanding

When the participant attempts to speak a cued sentence, neuronal firing in area 6v is recorded by the microelectrode arrays; the decoder outputs phoneme probabilities every 80 ms, and the language model combines these phoneme probabilities with statistical regularities of English to infer the most likely sentence; the screen displays the current best text in real time, and after the participant confirms by button press, a text-to-speech (TTS) program reads it aloud (Willett et al., 2023, Nature, Fig. 2a, main text).

Three key numbers:

- **50-word vocabulary: 9.1% word error rate.** This is an online result under the participant's vocalized-attempt condition, roughly 1/2.7 the error rate of comparable previous speech BCIs (Willett et al., 2023, Nature, abstract, Table 1).
- **125,000-word vocabulary: 23.8% word error rate.** The paper states that this is the first successful demonstration of large-vocabulary speech decoding; measured by edit distance, about one quarter of the reference words involved a substitution, deletion, or insertion (Willett et al., 2023, Nature, abstract, Table 1).
- **62 words per minute.** The paper states that this speed is 3.4 times the previous speed record for any type of BCI (the previous record being 18 words per minute for a handwriting BCI), and approaches the order of magnitude of natural conversation at about 160 words per minute (Willett et al., 2023, Nature, abstract, main text).

It is not "mind reading": the participant attempts to speak cued sentences; the system decodes this attempted speech, not inner speech not intended for expression, nor the reading of arbitrary thoughts. It is also not a complete communication product: the error rate remains high, daily training is required, it was validated in only a single participant, and the paper explicitly states that a word error rate of about 24% is not yet sufficient to support everyday use (Willett et al., 2023, Nature, Discussion).

## System Identity and Design Goals

- **Research identity:** the high-performance speech neuroprosthesis reported in the 2023 Nature paper; "Willett et al. 2023 Speech Neuroprosthesis" is a descriptive node name in this library, not an official product name or model number.
- **Development and trial context:** the authors are from Stanford University, Brown University, the Providence VA Medical Center, Massachusetts General Hospital/Harvard Medical School, the University of Washington, and other institutions; the study belongs to the BrainGate2 pilot clinical trial (Willett et al., 2023, Nature; BrainGate2, 2026, ClinicalTrials.gov).
- **Target task:** to provide rapid text communication output for users who have lost clear speech due to ALS or other causes but can still actively attempt to speak.
- **Participant:** a single participant, T12, a woman with bulbar-onset ALS who can no longer produce intelligible speech but retains some orofacial movement and vocalization ability (Willett et al., 2023, Nature, main text).
- **Scope of this node:** only the text decoding configuration and results of the 2023 Nature paper are discussed. The 2021 handwriting decoding interface (Willett et al. 2021) is a separate system and task, and its performance is not merged into this node; later improvements or trial results not included in that paper are not treated as validated performance of this system either.
- **Information verification date:** 2026-12-08.

The paper's design goal was to test whether "large vocabulary, high speed, real-time" text speech decoding is feasible, not to achieve productization or home deployment. The paper reports single-case feasibility evidence, which cannot be directly extrapolated to population-level clinical effectiveness (Willett et al., 2023, Nature, Discussion).

## System Architecture and Key Components

| Module or specification | Function / parameters and units | Corresponding version and conditions | Source |
| --- | --- | --- | --- |
| Neural interface | 4 64-channel intracortical microelectrode arrays (each an 8×8 electrode grid); 2 in area 6v (ventral premotor cortex), 2 in area 44 (part of Broca's area) | T12's implant configuration; online decoding and subsequent analyses use area 6v recordings | (Willett et al., 2023, Nature), Fig. 1, Extended Data Figs. 1–2 |
| Signal extraction | 250–5000 Hz bandpass (4th-order Butterworth, non-causal); −4.5 RMS threshold detection; multi-unit threshold crossings and spike band power; 80 ms time step | Online decoding features | Ibid., Fig. 2a, Extended Data Fig. 1 |
| Phoneme decoder | 5-layer gated recurrent unit (GRU) recurrent neural network; outputs probabilities for 39 phonemes, a silence token, and a CTC blank token at each 80 ms time step | TensorFlow 2 implementation; connectionist temporal classification (CTC)-style training | Ibid., Fig. 2a, main text |
| Language model | 125,000-word trigram language model (Kaldi implementation); a separate 50-word small-vocabulary model is used for simple everyday sentences | Real-time decoding; the 50-word vocabulary uses the vocabulary and test sentences of Moses et al. 2021 | Ibid., Fig. 2a, main text |
| Output and interaction | Screen displays the language model's current best text in real time; the participant confirms the final output by button press; a TTS program reads the confirmed text aloud | Evaluation sessions | Ibid., main text, Supplementary Video 1 |
| Training and calibration | 260–480 attempted-speech sentences recorded at the start of each evaluation day (41 ± 3.7 min), merged with all previous days' data for training; cumulative 10,850 sentences by the last day; daily data collection and training averaged about 140 min (including breaks) | 5 vocalized evaluation days and 3 silent evaluation days | Ibid., main text |

This page did not verify the amplifier model, electrode impedance, complete surgical records, online end-to-end latency, or system power consumption; this node does not fill in these parameters by inference from similar systems. The channel counts in the table are array specifications and do not mean that all 256 channels were used in every analysis; online decoding used only area 6v recordings and not area 44 (the latter contains little information about speech production) (Willett et al., 2023, Nature, main text).

For the anatomical and functional background of area 6v and area 44, see "[[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Brain Regions and Functional Organization/Speech Production and Language Networks|Speech Production and Language Networks]]" and "[[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Brain Regions and Functional Organization/Premotor Cortex and Supplementary Motor Area|Premotor Cortex and Supplementary Motor Area]]"; for the physiological basis of spiking signals, see "[[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Neural Cells and Electrophysiology/Action Potential|Action Potential]]". This page does not repeat the electrophysiological principles in those nodes.

## Data and Control Flow

### Training Phase

During training, target sentences are presented one by one on screen, and the participant attempts to speak them at their own pace; the system does not require the participant to produce intelligible speech, nor does it require manual phoneme-by-phoneme time alignment; the CTC training procedure aligns the phoneme sequence with the neural time series (Willett et al., 2023, Nature, main text, Fig. 2a).

Each evaluation day first collected 260–480 attempted-speech sentences (41 ± 3.7 min), which were then merged with data from all previous days for training. To cope with cross-day and within-day neural nonstationarity, the decoder uses a separate input layer for each date and applies rolling feature adaptation; by the last evaluation day, the cumulative training set contained 10,850 sentences (Willett et al., 2023, Nature, main text, Extended Data Fig. 5).

### Real-Time Decoding

1. The participant begins attempting speech after the cue, and the system automatically triggers decoding.
2. Threshold crossings and spike band power from each electrode are binned and smoothed into features with an 80 ms step.
3. The 5-layer GRU outputs probabilities for phonemes, silence, and the CTC blank token at each time step.
4. The language model combines the phoneme probabilities with trigram word-frequency statistics to infer the most likely word sequence; the screen updates the current best text in real time.
5. When the participant finishes speaking, they press a button to confirm, and TTS reads the final text aloud (Willett et al., 2023, Nature, main text, Fig. 2a, Supplementary Video 1).

The language model is not an optional "post-processing decoration": online WER is computed after the language model, whereas phoneme error rate is obtained before the language model by directly evaluating the RNN output. The two answer different questions and cannot substitute for each other (Willett et al., 2023, Nature, Table 1 note).

### Feedback and Closed-Loop Boundaries

The system provides visual text and auditory TTS feedback, but it does not stimulate the sensory cortex, nor does it write decoding results directly back into the nervous system. Therefore, "closed loop" here refers only to a human-in-the-loop arrangement in which the user adjusts their expression based on screen output and confirms by button press, not to closed-loop control in the sense of neural stimulation. The output path is "neural activity → text → external TTS", not "neural activity → synthesized speech"; the TTS voice comes from text, not from neural reconstruction of the participant's pre-injury voice (Willett et al., 2023, Nature, main text, Supplementary Video 1).

## Empirical Validation and System Performance

### Participant and Evaluation Conditions

The evidence comes from online evaluation in a single participant, T12. The paper tested on 5 vocalized days and 3 silent days (mouthing only, without vocalization; the participant reported less fatigue); 80 trials per day were evaluated for the 125,000-word vocabulary and 50 trials per day for the 50-word vocabulary, and all evaluation sentences were new sentences not repeated in the training set. Confidence intervals were computed by the bootstrap percentile method over trials (10,000 resamples) (Willett et al., 2023, Nature, main text, Fig. 2, Table 1).

These intervals describe "trial-sampling uncertainty for this participant and this set of evaluation sentences", not cross-participant or cross-center uncertainty; the single-case design also provides no between-group comparison (Willett et al., 2023, Nature, main text).

### Online Text Decoding

The table below shows the online portion of Table 1 in the paper. PER is computed before the language model and WER after the language model; values in parentheses are 95% confidence intervals.

| Condition | Phoneme error rate PER, % (95% CI) | Word error rate WER, % (95% CI) |
| --- | ---: | ---: |
| 125,000-word vocabulary, vocalized | 19.7 (18.6–20.9) | 23.8 (21.8–25.9) |
| 125,000-word vocabulary, silent | 20.9 (19.3–22.6) | 24.7 (22.0–27.4) |
| 50-word vocabulary, vocalized | 21.4 (19.6–23.2) | 9.1 (7.2–11.2) |
| 50-word vocabulary, silent | 22.1 (19.9–24.3) | 11.2 (8.3–14.4) |

Source: (Willett et al., 2023, Nature), Table 1. The silent condition was slightly worse than the vocalized condition, but the difference is small; this comparison comes from different evaluation days in the same participant, not from a randomized crossover design.

A common definition of WER is:

$$
\mathrm{WER}=\frac{S+D+I}{N}\times 100\%
$$

where $S$, $D$, and $I$ are the numbers of word substitutions, deletions, and insertions when aligning the reference text, and $N$ is the number of reference words; PER uses the corresponding edit-distance definition with phonemes as units. When insertion errors are present, WER can exceed 100%, so $100\%-\mathrm{WER}$ cannot be used to represent "character accuracy" or "communication success rate". For metric definitions and cautions in cross-study comparisons, see "C-104 Communication Output Metrics".

### Speech Rate

The paper reports that T12's mean speech rate under the evaluation conditions was 62 words per minute, and states that this speed is 3.4 times the record of any previous type of BCI; for comparison, the previous handwriting BCI achieved 18 words per minute, and natural conversation is about 160 words per minute (Willett et al., 2023, Nature, abstract, main text). 62 words per minute is the decoded output speed and does not equal the long-term net communication speed after deducting error correction, repetition, pauses, and confirmation operations; this page did not verify reports of information transfer rate (ITR) or net efficiency in home use.

### Offline Analyses and Design Factors

The paper also performed offline reanalyses using the same online data; the main results include:

- **Stronger language model:** reduced online WER from 23.8% to 17.4% (95% CI 15.4–19.5).
- **Temporally closer test set:** on a "proximal" test set in which training sentences and test sentences were closer in time, combined with the improved language model, WER dropped to 11.8% (95% CI 9.8–13.9), indicating that within-day neural nonstationarity raises the online error rate.
- **Vocabulary size:** WER improved as the language model vocabulary grew, but leveled off after about 1,000 words; a medium-sized vocabulary is not an effective strategy for improving accuracy.
- **Number of electrodes:** doubling the number of electrodes roughly halved WER (fitted factor 0.57), suggesting that increased coverage may continue to yield gains.
- **Combining the two arrays:** WER was higher when using only the ventral 6v array; adding the dorsal 6v array reduced offline WER from 32% to 21%.
- **Single-electrode contribution:** removing individual electrodes one at a time increased PER by less than 1%, reflecting redundancy among electrodes (Willett et al., 2023, Nature, Table 1, Fig. 4, Extended Data Fig. 7).

These are offline reanalyses and cannot be taken directly as performance already achieved by the online system; in particular, the "proximal test set" results depend on the timing of training and testing and do not represent routine online use conditions.

### Neural Representation Findings

The paper also reports two neural representation results relevant to system design: first, tuning to articulators such as the jaw, larynx, lips, and tongue was highly intermixed at the level of individual electrodes, so that covering only a small cortical area can support relatively accurate decoding; second, detailed articulatory representations of phonemes were still preserved after many years of paralysis, and an articulatory structure similar to that of healthy speakers could be reconstructed from neural activity (Willett et al., 2023, Nature, abstract, Figs. 1, 3, Extended Data Fig. 8). These results support the feasibility judgment that "speech BCIs need not rely on large-area cortical coverage", but they are single-case observations and cannot be used to infer that all patients or all etiologies preserve the same representations.

These values cannot be ranked directly against systems such as Metzger et al. 2023 and Moses et al. 2021: vocabulary, corpus, recording method, evaluation days, and language-model conventions all differ. This page compares them only at the level of mechanisms and metric definitions, and does not treat the WERs of different studies as scores on the same ruler.

## Application and Translation Status

The validated application is: a participant with ALS anarthria produced text in real time using attempted speech and completed sentence-level communication tasks with both the 50-word and 125,000-word vocabularies. This is a proof of concept in a laboratory/clinical research setting, not a marketed product, nor evidence of long-term independent home use (Willett et al., 2023, Nature, Discussion).

The paper explicitly acknowledges that a WER of about 24% is still insufficient to support everyday use, using the roughly 4–5% WER of automatic speech recognition at the time as a reference; the authors' proposed directions for improvement include stronger language models, more robust decoding algorithms, and greater electrode coverage (Willett et al., 2023, Nature, Discussion, Fig. 4).

The BrainGate2 pilot clinical trial to which the study belongs has registration number NCT00912041. When the registry page was queried on 2026-12-08, it showed Recruiting, with indications including ALS and tetraplegia; registration status is dynamic information, and registration itself does not mean that this system has obtained regulatory approval or has been proven to have population-level clinical effectiveness (BrainGate2, 2026, ClinicalTrials.gov). This node did not verify the trial's results reporting, device approval, commercial availability, costs, or home deployment.

## Safety, Reliability, and Applicability Limitations

| Item | Known status and evidence boundaries |
| --- | --- |
| Implantation and surgical risk | Uses penetrating intracortical microelectrode arrays, which involves cranial surgery; this page did not verify complete adverse-event statistics for this participant. Infection, hemorrhage, and device failure are general risks of this type of implant (not reported by this study) and cannot be regarded as absent because the paper did not report them |
| Long-term signal stability | The system depends on daily re-collection of training data and rolling adaptation; the paper shows performance within the evaluation period, has not demonstrated that the arrays can work stably for years, and provides no long-term failure curve |
| Decoding errors | The online WER for the 125,000-word vocabulary was 23.8%; errors in critical information such as names or negation words may change the intended meaning (a general risk inference, not an error analysis of this study). A button press is used for final confirmation of output; the paper does not report word-by-word proofreading, confidence prompts, or an error-correction interface |
| Training and use burden | About 41 min of speech data collection per evaluation day, plus training and breaks, averaging about 140 min/day; this is not a plug-and-play device, and daily use requires stable technical support and participant cooperation |
| Single case and generalization | Evidence comes from one participant with bulbar-onset ALS; other etiologies, other languages, children, and people with cognitive/linguistic impairment were not validated. The paper also points out that cortical anatomical variation may affect reliable localization of speech areas |
| Output modality limits | Outputs text only, with speech read aloud by external TTS; there is no neural speech synthesis, prosody, or pre-injury voice reconstruction. The silent condition was slightly worse than the vocalized condition; the participant reported less fatigue when silent, but fatigue and adherence during long-term use have not been systematically evaluated |
| Data and privacy | Neural data contain highly sensitive information; this node did not verify the study's encryption, access control, data-sharing consent, or terms for secondary use. Public neural data may still contain identifiable information, and de-identification cannot guarantee zero re-identification risk |
| Unverified items | This page did not obtain complete surgical records, amplifier and electrode impedance parameters, online end-to-end latency, power consumption, cost, regulatory status, home-use safety, or independent replication results; these gaps are not filled in by inference |

"The paper did not report a certain type of adverse event" and "the system does not have that risk" are two different things. When human implantation is involved, safety judgments should return to clinical trial registries, device instructions, and independent safety reports, rather than relying only on a single performance paper (Willett et al., 2023, Nature; BrainGate2, 2026, ClinicalTrials.gov).

## Version Evolution and Reproduction Materials

### Paper, Preprint, and Erratum

- Formal paper: published online in Nature on 2023-08-23, 620(7976):1031–1036; open access (CC BY 4.0) (Willett et al., 2023, Nature).
- Preprint: the bioRxiv version of 2023-01-21; the Nature version is its updated version (Willett et al., 2023, bioRxiv).
- Erratum: Crossref records show no formal erratum relationship; no erratum notice for this paper was retrieved in this round (verification date 2026-12-08). If an erratum appears later, the values and channel configuration should follow the corrected version.

### Data and Code

- Neural data: Dryad, DOI 10.5061/dryad.x69p8czpq, containing 10,850 attempted-speech sentences and experimental data on orofacial movement/speech representation (Dryad, 2023, dataset).
- Offline reproduction code: GitHub repository `fwillett/speechBCI`, providing offline reproduction code for the high-performance decoder built around an RNN; no license field was displayed at the time of query, so license and maintenance status should be checked independently before use (GitHub, 2026, speechBCI).
- Open full text: PMC10468393 (PMID 37612500) provides the abstract, main text, Table 1, figure captions, and data/code statements (Willett et al., 2023, Nature).

### Source Boundaries

This page checked the abstract, main text, Table 1, figure captions, and data/code statements mainly against the open-access PMC full text; it did not compare the publisher's PDF page by page, obtain all implementation details from the supplementary methods, download the Dryad data or run the GitHub code, or independently reproduce the experiments. Therefore, gaps concerning amplifiers, electrode impedance, surgical details, online latency, and safety remain unverified rather than being inferred from similar systems.

## Related Nodes

- [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Representative Implementations for Communication, Movement and Closed-Loop/Moses et al. 2021 Speech Neuroprosthesis|Moses et al. 2021 Speech Neuroprosthesis]]: another single-case speech neuroprosthesis study whose 50-word vocabulary result is often used as a comparison baseline for this system.
- [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Representative Implementations for Communication, Movement and Closed-Loop/Metzger et al. 2023 Speech and Digital Avatar Interface|Metzger et al. 2023 Speech and Digital Avatar Interface]]: a contemporaneous high-density ECoG multimodal speech output system, useful for comparing recording methods and output modalities.
- [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Representative Implementations for Communication, Movement and Closed-Loop/Willett et al. 2021 Handwriting Decoding Interface|Willett et al. 2021 Handwriting Decoding Interface]]: the earlier handwriting decoding work at 18 words per minute against which this system is compared; the task and decoding target differ.
- [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Invasive and Endovascular Representative Systems/UCSF BRAVO Speech BCI Research System|UCSF BRAVO Speech BCI Research System]]: another speech BCI research line, useful for comparing ECoG with intracortical recording.
- [[TBF-BCI/EN/Knowledge Nodes/Application Scenarios/Communication and Expression/Brain-Controlled Speech-to-Text Output|Brain-Controlled Speech-to-Text Output]]: the application category and task definition to which this system belongs.
- [[TBF-BS/EN/05_Applications and Translation/Neuroengineering/Speech Brain-Computer Interface|Speech Brain-Computer Interface]]: overall tasks, evaluation, and translational background of speech BCIs.
- [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Neural Representation and Cognitive Behavior/Inner Speech and Attempted Speech|Inner Speech and Attempted Speech]]: the conceptual distinction between attempted speech and inner speech, which defines what this system "decodes".
- [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Brain Regions and Functional Organization/Speech Production and Language Networks|Speech Production and Language Networks]]: anatomical and functional background of area 6v, area 44, and the speech production network.
- [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Brain Regions and Functional Organization/Premotor Cortex and Supplementary Motor Area|Premotor Cortex and Supplementary Motor Area]]: the role of the ventral premotor cortex in speech motor preparation.
- [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Neural Cells and Electrophysiology/Action Potential|Action Potential]]: the neuronal firing basis underlying threshold crossings and spike band power.
- [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Invasive and Endovascular Representative Systems/BrainGate BCI Research System|BrainGate BCI Research System]]: the clinical trial and recording platform on which this system relies.
- [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Domain Boundaries and Classification/Neural Prosthesis|Neural Prosthesis]]: the category definition for devices that use neural signals to drive external or implanted assistive devices.
- [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Domain Boundaries and Classification/Open-Loop and Closed-Loop Brain-Computer Interface|Open-Loop and Closed-Loop Brain-Computer Interface]]: the distinction between this system's "human-in-the-loop" feedback and closed-loop neural stimulation.
- [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Experiments, Benchmarks and Clinical Evaluation/M-142 Offline Evaluation, Online Closed-Loop Evaluation and Reproduction|M-142 Offline Evaluation, Online Closed-Loop Evaluation and Reproduction]]: methodological background on differences between online and offline results and on replication experiments.
- [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Evaluation Metrics and Evidence Concepts/C-104 Communication Output Metrics (WER, CER, Correct Characters per Minute)|C-104 Communication Output Metrics]]: definitions of WER, CER, and communication rate metrics and boundaries for comparison.

The following topics are directly related to this page, but currently only empty templates exist in the knowledge base or they have not yet been built; they are listed as pending construction: Utah microelectrode arrays, language model–assisted neural speech decoding, intracortical extracellular recording, speech synthesis and vocoders, signal stationarity and nonstationarity, and cross-session and cross-participant decoding.

## References

| In-text citation | Authors/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Willett et al., 2023, Nature) | Willett FR, Kunz EM, Fan C, Avansino DT, Wilson GH, Choi EY, Kamdar F, Glasser MF, Hochberg LR, Druckmann S, Shenoy KV, Henderson JM. A high-performance speech neuroprosthesis. | Nature. 2023;620(7976):1031-1036; published online 2023-08-23; PMID 37612500; PMCID PMC10468393; CC BY 4.0. | https://doi.org/10.1038/s41586-023-06377-x; https://pmc.ncbi.nlm.nih.gov/articles/PMC10468393/ | Original research (single-case clinical study) | Verified the abstract, main text, Table 1, figure captions, and data/code statements of the open-access PMC full text. Supports: system architecture, training and online workflow, online/offline performance, neural representations, and the authors' stated limitations. Limitations: single case, single etiology and language; all details of the supplementary methods were not obtained, and the study was not independently reproduced; adverse events and long-term safety were not fully checked. |
| (Willett et al., 2023, bioRxiv) | Willett FR, Kunz EM, Fan C, Avansino DT, et al. A high-performance speech neuroprosthesis. | bioRxiv preprint; 2023-01-21; later published formally in Nature 2023. | https://doi.org/10.1101/2023.01.21.524489 | Preprint | Crossref relation and bibliographic record verified. Supports: version evolution and the preprint entry point. Limitations: preprint content may differ from the published version; the performance values on this page follow the Nature/PMC version, and the two versions were not compared paragraph by paragraph. |
| (BrainGate2, 2026, ClinicalTrials.gov) | BrainGate2: Feasibility Study of an Intracortical Neural Interface System for Persons With Tetraplegia. | ClinicalTrials.gov registration number NCT00912041; registry page study start date 2009-05; queried 2026-12-08 showed Recruiting; sponsor Leigh R. Hochberg. | https://clinicaltrials.gov/study/NCT00912041 | Clinical trial registration | Verified the title, status, indications, and sponsor fields on the registry page. Supports: study affiliation and trial identity. Limitations: registration status is dynamic information; no results for this participant, device approval, or evidence of population-level effectiveness are provided. |
| (Dryad, 2023, dataset) | Data for: A high-performance speech neuroprosthesis. | Dryad Digital Repository; 2023. | https://doi.org/10.5061/dryad.x69p8czpq | Data repository | DataCite metadata verified. Supports: public availability of 10,850 sentences of neural data and related task data. Limitations: not downloaded or reanalyzed; data use is subject to repository terms and ethical constraints. |
| (GitHub, 2026, speechBCI) | fwillett/speechBCI: Code for the paper "A high-performance speech neuroprosthesis". | GitHub repository; queried 2026-12-08, last updated 2026-12-01; no license field was displayed at query time. | https://github.com/fwillett/speechBCI | Code repository | GitHub API metadata verified. Supports: public availability of code for offline reproduction of the core RNN decoder. Limitations: code was not run; offline code is not equivalent to an online real-time system implementation; license and maintenance status should be checked independently. |
