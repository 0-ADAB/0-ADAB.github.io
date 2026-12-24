---
publish: true
type: system
title: "g.tec intendiX Spelling System"
description: "A non-invasive P300 brain–computer interface spelling system developed by g.tec in Austria, which infers the character a user intends to select through scalp electroencephalography acquisition, visual character-matrix stimulation, and individualized classification, to support character selection and assistive communication."
aliases:
  - intendiX
  - intendiX-SPELLER
review_status: needs_review
agent: GPT-6.2
---

# g.tec intendiX Spelling System

> **One-sentence introduction:** intendiX is a non-invasive brain–computer interface (BCI) spelling system developed by g.tec medical engineering GmbH in Austria. It uses event-related potentials such as the P300 in scalp electroencephalography (EEG) that are associated with visual target stimuli to infer which character the user wishes to select, primarily serving assistive communication. (g.tec, 2009, Launch Announcement; Guger et al., 2012, Front Neurosci)

## Quick Understanding

The user faces a character matrix on a screen and continuously attends to the desired character while successive groups of characters flash. By combining EEG recordings with stimulus events, the system determines which flashes elicited target-related EEG responses and displays the recognized result on the screen. After one character selection is completed, the user can proceed to select the next character. (Fazel-Rezai et al., 2012, Front Neuroeng)

The system provides an input method for selecting from a finite set of candidate symbols, not a way to directly recover arbitrary sentences from natural thought. It is designed for users with severe motor and speech impairments who need an additional communication channel, and is also used for BCI research and clinical exploration. Not requiring a hand keypress does not mean there are no demands on vision, gaze ability, sustained attention, or task comprehension. (g.tec, 2009, Launch Announcement; Jadavji et al., 2022, Cureus)

## System Identity and Design Goals

- **Formal name:** intendiX; the manufacturer's 2012 announcement also uses intendiX-SPELLER to refer to the spelling system.
- **Developer:** g.tec medical engineering GmbH, Austria.
- **Design goal:** To integrate EEG spelling technology into a hardware and software system that can be installed and operated by caregivers, lowering the technical barrier for non-specialists to use BCI.
- **Primary use:** [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Clinical and Rehabilitation Foundations/Augmentative and Alternative Communication (AAC)|Augmentative and Alternative Communication (AAC)]], especially character input and message expression for individuals whose traditional motor output channels are impaired.

The above identity and goals are based on historical manufacturer release materials. (g.tec, 2009, Launch Announcement; g.tec, 2012, SOCI Announcement)

**Historical date discrepancy:** g.tec issued an intendiX launch announcement on 2009-11-09, and a 2012 product-expansion announcement also refers back to 2009. A 2025 manufacturer retrospective lists the introduction of intendiX as 2007. The available material is insufficient to determine whether 2007 and 2009 correspond to completion of development, early introduction, or formal market launch, respectively; therefore both records are retained, and 2009-11-09, which is supported by a contemporaneous announcement, is adopted as the explicit public launch announcement date. (g.tec, 2009, Launch Announcement; g.tec, 2012, SOCI Announcement; g.tec, 2025, History)

**System scope and versions:** This node is scoped to the early intendiX-SPELLER product and the actual use explicitly identified in the 2012 and 2022 papers. The prerelease Screen-Overlay-Control Interface (SOCI) of 2012 is a separate product extension, and its game-control functions are not merged into the spelling system. Other P300 studies using g.tec amplifiers or electrodes are not automatically counted as intendiX validation evidence. (g.tec, 2012, SOCI Announcement)

The material verification date is 2026-12-07. The complete original manufacturer user manual, the precise software release numbers of the studies, the full version-change history, and the configuration files of currently sold models have not been obtained. The following is described according to the year of the material and the specific experimental configuration; historical specifications are not treated as current product specifications.

## System Architecture and Key Components

### Early Product Composition

Public technical descriptions show that early intendiX comprised an electrode cap with integrated active EEG electrodes, a portable biosignal amplifier, and a computer running Windows spelling software. The software supported viewing EEG waveforms and channel-quality indications, and provided character display, individualized training, and output functions. (Fazel-Rezai et al., 2012, Front Neuroeng, "The first commercial BCI system", Fig. 7)

### Disclosed Specific Experimental Configurations

The following parameters come from the 2012 dry-electrode validation study and are not fixed nominal specifications for all intendiX products.

| Module or specification | Function / parameters and units | Corresponding versions and conditions | Source |
| --- | --- | --- | --- |
| Neural interface | Scalp active EEG; 8 recording locations, plus reference and ground | 2012 study; non-invasive | (Guger et al., 2012, Front Neurosci) |
| Electrode cap and electrodes | g.GAMMAcap; dry electrodes g.SAHARA; gel electrodes g.BUTTERfly as control | 2012 study; dry-electrode contacts do not penetrate the epidermis | (Guger et al., 2012, Front Neurosci) |
| Reference and ground | Right mastoid reference, left mastoid ground, both using pre-gelled electrode patches | 2012 study | (Guger et al., 2012, Front Neurosci) |
| Amplification and digitization | g.USBamp; 24 bit; sampling rate 256 Hz | 2012 study | (Guger et al., 2012, Front Neurosci) |
| Character display | Row–Column (RC) flashing matrix; 50 candidates, including 26 English letters, 10 digits, and 14 special characters | 2012 study, Fig. 1 | (Guger et al., 2012, Front Neurosci) |
| Processing and decoding | 0.5–30 Hz band-pass, downsampled to 64 Hz; Linear Discriminant Analysis (LDA) | 2012 study; differs from the display-filtering condition in Fig. 3 | (Guger et al., 2012, Front Neurosci) |
| Information output | On-screen display of the selected character | 2012 online copying task | (Guger et al., 2012, Front Neurosci) |

Parameter location: Materials and Methods of the Guger et al. paper, especially Experimental procedure, Hardware and software, and Fig. 1–2. Although Fig. 3 of the paper shows an EEG segment using a 0.1–30 Hz band-pass and a 50 Hz notch, the experimental signal-processing parameters should follow the configuration described in Hardware and software; the illustrated filtering must not be conflated with the classification pipeline.

## Data and Control Flow

### Visual Stimulation and Target Identification

The row–column paradigm of intendiX is a visual event-related potential (ERP) BCI. The EEG responses elicited by target and non-target stimuli differ in ways that can be used for classification; the P300 is an important positive ERP component among these, but the classifier should not be understood as reading only a single potential value occurring exactly 300 ms after the stimulus. (Fazel-Rezai et al., 2012, Front Neuroeng, Introduction and "P300 detection")

The actual procedure of the 2012 experiment was as follows:

1. **Calibration:** The user copied WATER according to specified targets; the system obtained training data with known target and non-target stimuli, without displaying online classification feedback.
2. **Stimulation and acquisition:** One row or column was highlighted at a time, with 100 ms illumination and a 60 ms inter-stimulus gap; each row and each column was repeated 15 times.
3. **ERP feature processing:** With the stimulus moment set as time zero, the EEG segment from −100 to +700 ms was extracted, using the 100 ms pre-stimulus interval for baseline correction.
4. **Classification:** Individualized weights were computed by LDA and applied to the subsequent online copying task LUCAS.
5. **Feedback:** After each selection, the character result was presented on screen, proceeding to the next selection.

Source: Experimental procedure of the Guger et al. 2012 paper. The above timing is the configuration used in that experiment and cannot be presumed to use the same windows and number of flashes in other versions. (Guger et al., 2012, Front Neurosci)

### Selection Time and Feedback

Each character selection in that experiment involved 225 row–column flashes. At a single-stimulus cycle of 160 ms, the nominal duration of the stimulus sequence alone is approximately:

$$
T_{stim}=225\times(0.100+0.060)=36\ \mathrm{s}
$$

where $T_{stim}$ is the nominal stimulus-sequence duration, not yet counting target cues, feedback, and other waiting times. This calculation serves only to explain the time constraints under the experimental configuration and is not a measured character-input speed. The paper records less than 1 s from the last flash to on-screen feedback; this metric is also not the total latency for completing an entire character selection. (Guger et al., 2012, Front Neurosci, Experimental procedure)

The early product technical description also mentions adjustable numbers of flash repetitions, saving individualized weights, a statistical automatic-selection strategy, and handling of the No-control State. This round did not obtain the specific thresholds, implementation code, or verification of false-trigger rates for these strategies. The described unintentional-suppression function must not be taken as proven to produce no erroneous selections. (Fazel-Rezai et al., 2012, Front Neuroeng, "The first commercial BCI system")

The on-screen result constitutes visual feedback; the closed loop here refers to the interaction among user selection, software decoding, and result feedback, and does not involve applying electrical stimulation directly to brain tissue.

## Actual Validation and System Performance

### 1. 2012 Dry-Electrode Online Spelling Experiment

Guger et al. tested 23 healthy adults (22–60 years old, 6 female) in an open office environment. Participants had normal or corrected-to-normal vision and used the 8-channel dry-electrode configuration described above. The experiment used WATER for calibration and LUCAS for online copying; preparation time was reported as less than 5 min, which is not the total training and spelling time. (Guger et al., 2012, Front Neurosci, Materials and Methods)

| Metric | 2012 dry-electrode group (n = 23) | 2009 historical gel-electrode group (n = 81) |
| --- | ---: | ---: |
| Mean classification accuracy (mean ± SD) | 90.4% ± 17.2% | 91.0% ± 18.5% |
| Proportion of participants reaching 100% accuracy | 69.6% | 72.8% |
| Proportion of participants reaching 80%–100% accuracy | 87.0% | 88.9% |
| Number of character candidates | 50 | 36 |
| Uniform random-selection chance level | 2% | approximately 2.8% |

Source: Table 1 and P300 BCI performance of the same 2012 paper. The gel-electrode group comes from a 2009 study cited by the authors, not a contemporaneously randomized control group. The accuracy difference between the two groups was not statistically significant; only one 2012 participant additionally completed the gel-electrode test. (Guger et al., 2012, Front Neurosci)

**Interpretation boundary:** These are results from a five-character online copying task and cannot be directly extrapolated to accuracy under free text, long-term use, patient populations, or fast-input configurations. The two groups used different matrix sizes, and the absence of a detected significant difference is not equivalent to having passed a prespecified equivalence or non-inferiority test. The paper involved manufacturer employees and a person in charge, so there is a developer conflict of interest. The 2009 study is not counted separately as an independent validation of a finished intendiX product, because this round did not verify consistency between its specific software version and the marketed product. (Guger et al., 2012, Front Neurosci, Discussion and Conflict of Interest Statement; Guger et al., 2009, Neurosci Lett)

### 2. 2022 Clinical Program in Children With Severe Neurological Disabilities

A Calgary, Canada team reported an exploratory clinical program using several commercial and custom BCI systems. The first 10 children were 6–16 years old; intendiX was the visual P300 spelling device among them. The classifier was established after approximately 5 min of spelling training. (Jadavji et al., 2022, Cureus, Spelling and Results)

| Case | Actual intendiX use record |
| --- | --- |
| P1 | 11 years old, tetraplegic cerebral palsy; able to spell several words but had difficulty sustaining engagement in the task |
| P2 | 12 years old, Lesch–Nyhan disease with severe dystonic tetraplegic cerebral palsy; multiple unsuccessful attempts, and reported cap discomfort |
| P6 | 11 years old, tetraplegic cerebral palsy; correctly selected all 5 of 5 target characters and was willing to continue training |
| P7 | 8 years old, tetraplegic cerebral palsy; did not continue the spelling task due to discomfort with the head-mounted device |
| P8 | 13 years old, locked-in state after acute brainstem stroke; able to complete some other BCI activities but unable to use the intendiX communication board |

Source: Participant 1, 2, 6, 7, and 8 case descriptions in Results of the Jadavji et al. paper. (Jadavji et al., 2022, Cureus)

The program did not include all 10 children in the same intendiX spelling trial, and did not report a standardized denominator suitable for computing a unified device success rate or complete performance data. The 5/5 of an individual case cannot prove a 100% long-term accuracy. The study notes individual differences in clinical use, including limitations in attention, gaze, comfort, and willingness to participate; results obtained with other BCI devices in gaming, environmental control, or consciousness assessment must not be attributed to intendiX.

## Application and Translation Status

### Assistive Communication Functions

The 2009 manufacturer announcement recorded functions such as text expression, speech readout, printing, and copying into email, and announced that a rental evaluation could be provided. A 2012 technical review also described the ability to pass text to other computers using the User Datagram Protocol (UDP). These materials support historical product functions and commercial launch, but do not prove the safety of external device control or clinical efficacy. (g.tec, 2009, Launch Announcement; Fazel-Rezai et al., 2012, Front Neuroeng)

The design goal includes home use with caregiver assistance. Public studies support that some users can perform EEG spelling, but the children's program also includes unsuccessful or unsustained cases. This round has not obtained sufficient product-specific quantitative evidence on the frequency of long-term autonomous home communication, caregiver burden, text-input efficiency, or benefits relative to alternative inputs such as eye tracking. (Jadavji et al., 2022, Cureus)

### Commercial and Regulatory Boundaries

Both the contemporaneous launch announcement and the 2022 clinical program provide evidence of historical commercialization. **As of the verification date of this round (2026-12-07), current production, sales, rental, and technical-support status have not been confirmed.** This round also obtained no medical-device regulatory documents for the specific version, region, and intended use corresponding to intendiX; therefore its FDA clearance, EU conformity certification, or market-access status in other regions is not judged.

Historical product sales, conducting human research with a commercial device, and clinical effectiveness are distinct matters. The verified use of intendiX is communication-function substitution, and it should not be described on that basis as a therapeutic device that restores motor or speech physiological function.

## Safety, Reliability, and Applicability Limits

| Aspect | Evidence and applicability boundary |
| --- | --- |
| Visual and attention requirements | The children's clinical program reported difficulties due to distraction and difficulty sustaining gaze. (Jadavji et al., 2022, Cureus) |
| Electrode comfort | In 2012, none of the 23 healthy adults reported discomfort with short-term dry-electrode use; in 2022, some children were unsuccessful or discontinued due to cap discomfort. The population, configuration, and conditions of the two studies differ. (Guger et al., 2012, Front Neurosci; Jadavji et al., 2022, Cureus) |
| Artifacts and signal quality | The 2012 study noted that dry electrodes are more susceptible to low-frequency drift, motion, and environmental electrical interference; its short-term spelling results cannot replace signal-quality evaluation in other scenarios. (Guger et al., 2012, Front Neurosci, Discussion) |
| Input speed and errors | The number of flash repetitions relates to selection speed and accuracy; accuracy on fixed short-word copying cannot represent everyday communication efficiency. (Guger et al., 2012, Front Neurosci; Fazel-Rezai et al., 2012, Front Neuroeng) |
| Stop and false triggers | The technical review describes a No-control State handling function, but false-selection rates and fail-safe performance have not been verified. (Fazel-Rezai et al., 2012, Front Neuroeng) |

The 2022 program reported a cumulative 334 hours of various BCI activities overall without serious adverse events; this is not a 334-hour safety trial of intendiX alone. (Jadavji et al., 2022, Cureus, Abstract)

When actual use involves repeated visual stimulation, electrical connection to the body, skin contact, and patients with severe motor impairment, evaluation should be performed by appropriate professionals in light of individual circumstances and the applicable device manual. For users at risk of photosensitive seizures, unable to reliably express discomfort, or unable to sustain attention, suitability must not be judged solely on the basis of being "non-invasive." The above are use-risk assessment considerations and do not represent observed intendiX-caused events.

If communication content is sent or control commands executed through an external interface, information privacy, the consequences of erroneous output, and stopping mechanisms must also be evaluated. This round did not verify product-specific long-term adverse-event monitoring, cybersecurity audits, medical-grade electrical-safety certification, or external-actuator safety validation, and cannot on that basis assert that no risk exists.

## Version Evolution and Reproduction Materials

The available material confirms the following historical records:

| Time | Verified event | Boundary |
| --- | --- | --- |
| 2009-11-09 | Manufacturer published the intendiX launch announcement | Differs from the 2007 introduction record stated by the manufacturer in 2025. (g.tec, 2009, Launch Announcement; g.tec, 2025, History) |
| 2012 | intendiX dry-electrode experiment published; separate SOCI prerelease announcement | SOCI functions must not be regarded as functions of all versions of the spelling system. (Guger et al., 2012, Front Neurosci; g.tec, 2012, SOCI Announcement) |
| 2022 | Pediatric clinical BCI program reported use of intendiX | No precise software release number reported; not a new product version release. (Jadavji et al., 2022, Cureus) |

Materials that researchers may consult further include:

- [Full text of the 2012 dry-electrode original study](https://pmc.ncbi.nlm.nih.gov/articles/PMC3345570/): Fig. 1–2, Materials and Methods, and Table 1 provide the experimental configuration and performance records.
- [2012 P300 technical review](https://doi.org/10.3389/fneng.2012.00014): "The first commercial BCI system" and Fig. 7 describe the historical product composition and interactive functions.
- [Entry to the full text of the 2022 pediatric clinical program](https://pmc.ncbi.nlm.nih.gov/articles/PMC9307353/): provides case descriptions and use-limitation records.

The above materials support understanding of historical experimental configurations and partial method reproduction, but this round did not obtain intendiX proprietary software source code, original classifier weights, research raw EEG data, or the complete stimulus program. For reproduction, it is advisable to record the actual software version, electrode and amplifier models, channel layout, sampling rate, matrix layout, flash timing, training strategy, online error-correction method, and actual character-selection duration. No reproduction experiment was actually performed.

## References

Online material verification date: 2026-12-07. Manufacturer release materials are used to support identity, historical launch, and function claims; papers are used to support their actual research conditions and results. Manufacturer-involved studies are not regarded as fully independent product validation.

| In-text citation | Author / institution, year, and title | Journal / release information | DOI / stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (g.tec, 2009, Launch Announcement) | g.tec medical engineering GmbH. 2009. intendiX - Communication by Thoughts: First Patient-Ready System on the Market | CNW, 2009-11-09 | [Original manufacturer press release](https://www.newswire.ca/news-releases/intendix---communication-by-thoughts-first-patient-ready-system-on-themarket-538877601.html) | Manufacturer release announcement; full text | Historical launch, design goals, rental, and output functions; does not verify regulatory status or current availability |
| (g.tec, 2012, SOCI Announcement) | g.tec Guger Technologies OG. 2012. "intendiX-SOCI": g.tec Introduces Mind-controlled Computer Gaming at CeBIT2012 | CNW, 2012-03-05 | [Original manufacturer press release](https://www.newswire.ca/news-releases/intendix-soci-gtec-introduces-mind-controlled-computer-gaming-at-cebit2012-509747061.html) | Manufacturer release announcement; full text | Distinguishes SPELLER from SOCI; SOCI is prerelease in the announcement and does not prove subsequent formal launch |
| (g.tec, 2025, History) | g.tec. 2025. The g.tec Story: 25 Years of Neurotechnology Innovation | Official website, 2025-02-06 | [Historical retrospective](https://www.gtec.at/2025/02/06/25-years-of-neurotechnology-innovation/) | Manufacturer historical retrospective | Lists the introduction of intendiX as 2007; differs from the 2009 records in contemporaneous and subsequent announcements, and the stages referred to were not reconciled |
| (Guger et al., 2012, Front Neurosci) | Guger C, Krausz G, Allison BZ, Edlinger G. 2012. Comparison of Dry and Gel Based Electrodes for P300 Brain–Computer Interfaces | Frontiers in Neuroscience, 6, 60 | [DOI](https://doi.org/10.3389/fnins.2012.00060); [PMC full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC3345570/) | Original human experiment; key sections of full text verified | Methods, Fig. 1–3, Table 1, Discussion, conflict-of-interest statement; explicitly uses intendiX, short-term copying in healthy adults, historical control, and manufacturer affiliation |
| (Fazel-Rezai et al., 2012, Front Neuroeng) | Fazel-Rezai R, Allison BZ, Guger C, Sellers EW, Kleih SC, Kübler A. 2012. P300 brain computer interface: current challenges and emerging trends | Frontiers in Neuroengineering, 5, 14 | [DOI](https://doi.org/10.3389/fneng.2012.00014); [Journal full text](https://www.frontiersin.org/journals/neuroengineering/articles/10.3389/fneng.2012.00014/full) | Technical review; relevant sections of full text verified | "P300 detection", "The first commercial BCI system", Fig. 7; historical product composition and functions, includes manufacturer authors, not an independent product-performance trial |
| (Guger et al., 2009, Neurosci Lett) | Guger C, Daban S, Sellers E, Holzner C, Krausz G, Carabalona R, Gramatica F, Edlinger G. 2009. How many people are able to control a P300-based brain-computer interface (BCI)? | Neuroscience Letters, 462(1), 94–98 | [DOI](https://doi.org/10.1016/j.neulet.2009.06.045); [PubMed](https://pubmed.ncbi.nlm.nih.gov/19545601/) | Original study; document identity and abstract verified, historical control data taken from 2012 paper Table 1 | P300 row–column spelling historical study; consistency with the specific released version of marketed intendiX not verified, not counted as a separate finished-product validation |
| (Jadavji et al., 2022, Cureus) | Jadavji Z, Zewdie E, Kelly D, Kinney-Lang E, Robu I, Kirton A. 2022. Establishing a Clinical Brain-Computer Interface Program for Children With Severe Neurological Disabilities | Cureus, 14(6), e26215 | [DOI](https://doi.org/10.7759/cureus.26215); [PMC full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC9307353/) | Original clinical program report; PubMed abstract and relevant PMC public-text passages verified | Spelling and Results case descriptions; actual use, failures, and comfort limitations; not an intendiX-specific controlled trial, no unified product accuracy |
