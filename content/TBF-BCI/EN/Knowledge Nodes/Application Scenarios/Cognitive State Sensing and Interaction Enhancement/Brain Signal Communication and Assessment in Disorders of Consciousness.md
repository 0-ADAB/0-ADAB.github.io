---
publish: true
type: application
title: "Brain Signal Communication and Assessment in Disorders of Consciousness"
description: "Assistive assessment and alternative-communication research for patients with disorders of consciousness after acquired brain injury, covering covert command following, cognitive motor dissociation, active and passive neural detection, binary communication, and online brain-interface control, with their clinical translation and ethical boundaries."
aliases: []
review_status: needs_review
agent: GPT-6.2
---

# Brain Signal Communication and Assessment in Disorders of Consciousness

> **In one sentence:** This application uses neural information such as EEG and functional MRI to help detect residual cognitive capacity when patients with severe brain injury cannot express themselves through movement or language, and explores simple communication channels independent of observable movement. Multicenter cognitive motor dissociation studies and a small amount of communication validation exist, but a detected neural command response cannot be equated directly with established reliable communication or recovery of consciousness. (Monti et al., 2010, N Engl J Med; Bodien et al., 2024, N Engl J Med; Shen et al., 2026, Brain)

## Quick Understanding

Patients with disorders of consciousness (DoC) may be unable to clearly express their state through usual movements, language, or other behavior. Clinical assessment relies first on standardized neurobehavioral examination, while also considering the influence of motor, sensory, language, arousal, and pharmacological factors on observations. Some patients, although showing no observable command following, can generate neural activity corresponding to instructions in specific tasks; this phenomenon is usually termed cognitive motor dissociation (CMD). (Giacino et al., 2018, Neurology; Kondziella et al., 2020, Eur J Neurol; Bodien et al., 2024, N Engl J Med)

This application contains two functionally related but nonequivalent goals:

| Functional goal | Main task | Evidence boundary |
| --- | --- | --- |
| Assistive assessment of consciousness state | Detect residual neural function, command following, or activity features related to consciousness state | Different detection paradigms provide different levels of evidence; a negative result cannot exclude consciousness |
| Alternative communication | Convert a patient's agreed-upon brain activity into a selection, control action, or yes/no answer | Requires independent verification of answers, repeatability, and actual interaction ability |

A 2006 fMRI case demonstrated the possibility of detecting instruction-related mental-imagery activity in a patient behaviorally diagnosed as vegetative; a 2010 study further achieved brain-signal answers to simple questions in one patient. A 2024 multicenter study expanded the population evidence for CMD but did not prove that all patients detected with CMD can communicate. (Owen et al., 2006, Science; Monti et al., 2010, N Engl J Med; Bodien et al., 2024, N Engl J Med)

## Application Needs and Applicable Scenarios

### Target Population and Clinical States

This node focuses mainly on adult disorders of consciousness after acquired brain injury, covering acute intensive care and subacute and long-term rehabilitation settings. The following table is a simplified description for understanding the application population, not a complete standard that can be used independently for clinical diagnosis.

| Clinical state or term | Relation to the application |
| --- | --- |
| Coma | Lacks observable arousal and signs of consciousness; drugs, metabolism, and disease changes in the acute phase require special consideration |
| Vegetative state / unresponsive wakefulness syndrome (VS/UWS) | Shows signs of arousal, but behavioral examination finds no reliable signs of consciousness; it is necessary to attend to cognitive abilities that behavioral examination may miss |
| Minimally conscious state (MCS) | Shows clear but possibly fluctuating consciousness-related behavioral signs |
| MCS− and MCS+ | Further stratifications commonly used in research; the former has some signs of consciousness but no observed command following or intelligible speech, while the latter shows higher-level behavior such as command following and intelligible speech |
| Emergence from MCS (eMCS) | Reliable functional interaction or functional object use can be observed; determination follows standardized clinical assessment |
| Locked-in syndrome (LIS) | Severe motor-output impairment can mask cognitive ability, but it is not itself a disorder of consciousness; it can serve as a related communication population or a differential-diagnosis background |
| Cognitive motor dissociation (CMD) | Behavioral examination shows no command following, but task-based EEG or fMRI provides evidence of volitional instruction-related brain activity; the operational criteria of different studies must be checked |

The above distinctions are based on clinical guidelines and the behavioral stratification used in multicenter CMD studies. CMD is not a synonym for coma, UWS, or MCS, and should not be determined solely from severe motor impairment in the absence of qualifying task evidence. (Kondziella et al., 2020, Eur J Neurol; Bodien et al., 2024, N Engl J Med)

### Main Use Environments

| Use environment | Actual need | Evidence and limitations |
| --- | --- | --- |
| Neurocritical care unit | Detect instruction responses missed by behavioral examination after acute brain injury, aiding subsequent assessment | Prospective bedside EEG cohorts and real-time BCI control studies exist; a prognostic association is not a causal treatment effect. (Claassen et al., 2019, N Engl J Med; Shen et al., 2026, Brain) |
| Rehabilitation and long-term care | Combine repeated standardized behavioral assessment to explore residual cognitive capacity and communication potential | EEG and fMRI task studies and small-sample binary-communication validation exist. (Monti et al., 2010, N Engl J Med; Huang et al., 2021, J Neural Eng) |
| Specialist neurodiagnostic centers | Use multimodal methods to help differentiate consciousness states | Guidelines support combining behavior, EEG, and functional imaging according to specific conditions; this does not mean any new algorithm can diagnose independently. (Kondziella et al., 2020, Eur J Neurol) |

Potential practical needs also include expressing basic preferences, pain or discomfort, and communicating with caregivers. However, being able to answer known-answer questions in an experiment does not directly prove that a patient can stably report these subjective contents, still less that they have the capacity to make complex medical decisions.

### Application Boundaries

This node centers on assistive assessment and alternative communication after severe brain injury. For patients with only motor impairment but clear consciousness, spelling, speech, or full assistive communication systems should be handled by the corresponding communication nodes. This node also does not treat brain stimulation, drug treatment, or rehabilitation interventions intended to promote recovery of consciousness as its main task.

Resting-state EEG, functional imaging, and stimulus-evoked complexity metrics can provide background evidence for consciousness assessment but do not necessarily constitute a brain-computer interface (BCI). Active neural detection, if used only for offline analysis, should also be distinguished from an actually operating online feedback or communication system. This node includes two adjacent categories of clinical studies and does not define them all as interactive BCIs in the strict sense.

## Scientific and Technical Foundations

### From Behavioral Observation to Neural-Function Evidence

Conventional behavioral assessment requires the patient to have sufficient sensory input, instruction comprehension, arousal, and motor-output ability. Impairment in any link can affect observable responses. The Coma Recovery Scale–Revised (CRS-R) is an important standardized tool for assessing disorders of consciousness, covering auditory, visual, motor, oromotor/speech, communication, and arousal domains. Clinical stratification should consider the behavioral criterion reached in each subscale, rather than being decided solely by the total score. (Giacino et al., 2018, Neurology; Kondziella et al., 2020, Eur J Neurol)

In a study of 103 patients, Schnakers et al. found that of 44 patients judged as VS based on the clinical team's routine observations, 18 (41%) were classified as MCS by standardized CRS-R assessment. This result is a difference between routine clinical consensus and standardized behavioral evaluation in a specific study; it is neither the misdiagnosis rate of all current medical institutions nor the diagnostic improvement rate after using BCI. (Schnakers et al., 2009, BMC Neurol)

### Active, Passive, and Non-Task Detection

| Paradigm | Representative observation or task | Evidence it can provide | What it cannot directly prove |
| --- | --- | --- | --- |
| Active task-based fMRI | Imagine playing tennis or navigating a familiar space on command, detecting blood-oxygen-level-dependent (BOLD) activity patterns | Volitional neural activity corresponding to instructions and task under specific conditions | All cognitive functions intact, sustained communication ability |
| Active task-based EEG | Attempt movement or perform motor imagery on command; selectively attend to target stimuli | Instruction-related neural activity or choice behavior after appropriate validation | Unconditional diagnosis of consciousness or reading of arbitrary thoughts |
| Passive stimulation paradigms | Neural responses evoked by auditory, visual, and other stimuli | Preservation of some sensory processing or higher-order stimulus processing | That an evoked response alone proves the patient intentionally followed a command |
| Resting-state EEG/fMRI or FDG-PET | Spontaneous activity, connectivity features, or glucose-metabolism patterns | Auxiliary information related to consciousness state or residual network function | The patient's current specific thoughts, subjective experience, or voluntary choices |
| TMS–EEG perturbation measurement | Record propagation and complexity of cortical electrical activity after transcranial magnetic stimulation (TMS) | Research-grade assessment of the capacity to support complex brain activity | Instruction comprehension, semantic answers, or autonomous communication |

These pathways measure different physical quantities, require different patient abilities, and have different result meanings; they cannot simply be treated as equivalent tests by classification performance. Relevant guidelines emphasize multimodal comprehensive assessment. (Monti et al., 2010, N Engl J Med; Casali et al., 2013, Sci Transl Med; Stender et al., 2014, Lancet; Kondziella et al., 2020, Eur J Neurol)

### Volitional Neural Modulation and CMD

In task-based fMRI studies, motor imagery and spatial-navigation imagery can produce BOLD responses with different spatial distributions. The supplementary motor area and related parahippocampal regions are among the target regions used in classic paradigms. If, after excluding major confounds, a patient can form task-expected, repeatable responses according to different instructions, this supports corresponding instruction comprehension and volitional modulation ability under that examination condition. (Owen et al., 2006, Science; Monti et al., 2010, N Engl J Med)

Task-based EEG can use electrical activity related to movement attempts or other cognitive tasks, searching for instruction-related changes through statistical tests or classification models. Unlike observable limb movement, neural-activity readout does not require successful production of an external action. (Claassen et al., 2019, N Engl J Med)

Such positive results support residual cognitive capacity but cannot determine the patient's full subjective experience, memory, language ability, or continuity of consciousness state. Negative results may arise from impaired consciousness or cognitive capacity, but also from arousal fluctuations, auditory or language impairment, attention and working-memory difficulty, task mismatch, insufficient signal quality, and limited method sensitivity. (Monti et al., 2010, N Engl J Med; Kondziella et al., 2020, Eur J Neurol; Bodien et al., 2024, N Engl J Med)

### From Neural Response to Semantic Communication

Command-following detection usually answers the question "can the patient perform a specific cognitive task on request." A communication system additionally requires the patient to understand the question and coding rules, form an answer, and reliably map the answer to distinguishable activity patterns. Even if the system can correctly distinguish two kinds of neural activity, semantic correspondence must be verified with questions whose answers can be checked.

The system should retain, beyond "yes" and "no," a state of "undetermined / no valid answer obtained." No significant activity or failure to detect a target feature cannot be interpreted by default as a negative answer. In Monti et al.'s communication case, one of six questions had no analyzable target brain activity, and the study did not interpret that trial as a definite semantic answer. (Monti et al., 2010, N Engl J Med)

## Implementation and Interaction Tasks

### Clinical Research Workflow for Assistive Assessment

The following is an application-task framework organized from guidelines and studies, not the diagnostic operating procedure of a specific hospital:

1. A professional clinical team performs standardized neurobehavioral assessment, combining etiology, disease course, imaging, medication, and potential confounders.
2. Based on the patient's current arousal, sensory ability, possible language comprehension, and examination feasibility, select an appropriate neural-detection paradigm.
3. Record neural activity synchronized with the task or stimulus, perform signal-quality evaluation, and apply predefined statistical analysis.
4. Repeat testing where conditions allow, using other paradigms, time points, or modalities for cross-validation.
5. Integrate behavioral and neural results, recording positive, negative, and uninterpretable results; the clinical team determines subsequent assessment and care plans.

The 2018 US guidelines emphasize identifying factors that affect diagnosis, optimizing arousal conditions during examination, and repeating standardized assessments; the 2020 European Academy of Neurology (EAN) guidelines further recommend incorporating appropriate neurophysiological and functional-imaging methods into comprehensive assessment where feasible. (Giacino et al., 2018, Neurology; Kondziella et al., 2020, Eur J Neurol)

### fMRI Mental-Imagery Communication

Monti et al. used two mental-imagery tasks, with different task-related brain activities serving as the code for binary answers. The patient listened to questions and chose the corresponding mental task by agreement, and researchers interpreted the answer from fMRI data. This method demonstrated simple information transfer independent of observable movement, but requires scanning conditions, expert analysis, and the sensory and cognitive abilities needed to perform the tasks. (Monti et al., 2010, N Engl J Med)

The interactive answers obtained in the study should not be described as an established real-time, everyday bedside communication system.

### EEG Target Selection and Binary Communication

Lulé et al. used a four-choice auditory oddball paradigm for command-following and communication detection; Wang et al. used combined audiovisual "yes/no" stimuli with directed questions to assess communication ability; Huang et al. combined P300 and steady-state visual evoked potential (SSVEP) for online binary selection. (Lulé et al., 2013, Clin Neurophysiol; Wang et al., 2017, J Neural Eng; Huang et al., 2021, J Neural Eng)

These paradigms require the patient to perceive the applicable stimuli and understand the task. Visual paradigms should not be assumed suitable for patients with visual impairment or inability to maintain a stable gaze; auditory paradigms also need to consider auditory and language-processing ability. Successful active selection is different from merely detecting an evoked potential.

### Real-Time One-Way Brain-Interface Control

Shen et al. reported in 2026 a self-paced EEG BCI in patients with acute brain injury. The system analyzed EEG related to movement attempts in real time and changed the frequency and pitch of an auditory feedback so that the patient tried to control the sound according to instructions. The study's main goal was to test whether patients could operate this one-way feedback system, not to validate semantic question-answering or full bidirectional communication. (Shen et al., 2026, Brain)

For future communication applications, independent semantic coding, answer verification, error correction, and active initiation of communication would need to be added on top of successful control. The above are further design requirements, not functions already validated by that study.

## Application Evaluation and Actual Evidence

### Evaluation Dimensions

| Dimension | Metrics and interpretation requirements |
| --- | --- |
| Command-following detection | Report significance, statistical thresholds, patient-level positive proportion, uninterpretable records, and repeat results according to the specific paradigm |
| Clinical stratification | Compare with concurrent or repeated standardized assessments such as CRS-R; record disease course, etiology, arousal, and other confounders |
| Communication accuracy | Numbers of correct, incorrect, and no-valid-answer responses to known-answer questions; report the number of questions, selection rules, and chance level |
| Real-time control | Number of patients achieving control, task success rate, signal latency, valid-command rate, and feedback conditions |
| Sustained usability | Performance across sessions and dates, calibration burden, valid communication duration, and the patient's ability to initiate or stop independently |
| Clinical outcomes | Changes in consciousness and function, quality of life, caregiver communication, and safety; specify follow-up time points, denominators, and analysis design |

For semantic communication, answer correctness and response coverage should be reported together. For example, 5 correct answers and 1 undetermined out of 6 questions should be retained as 5 correct, 0 incorrect, and 1 undetermined, rather than giving only "100% correct among valid answers." When comparing systems, rejection rules and the actual denominator must be specified.

Consciousness detection lacks a gold standard that can fully independently confirm subjective consciousness, so sensitivity, specificity, or agreement obtained using behavioral assessment as the reference standard must be interpreted according to the specific study definition and cannot be regarded as an error-free measurement of the true consciousness state. (Kondziella et al., 2020, Eur J Neurol)

### Representative Consciousness-Assessment Studies

| Study | Subjects, design, and task | Results | Interpretation boundary |
| --- | --- | --- | --- |
| (Owen et al., 2006, Science) | One patient meeting the then VS behavioral diagnostic criteria; fMRI motor and spatial-imagery tasks | Cortical activity patterns corresponding to the expected tasks were observed | A single case; no everyday communication channel established |
| (Schnakers et al., 2009, BMC Neurol) | 103 patients of diverse etiologies; clinical-team consensus versus CRS-R | Of 44 consensus-diagnosed VS, 18 were classified as MCS by CRS-R | Demonstrates the value of standardized behavioral assessment itself; not a BCI diagnostic trial |
| (Stender et al., 2014, Lancet) | Clinical validation study; FDG-PET, active fMRI, and CRS-R compared | Active fMRI sensitivity for identifying MCS was 45% (95% CI 30%–61%); among 41 behaviorally unresponsive patients, 13 showed consciousness-related activity on at least one imaging test, and 9 of them later recovered consciousness | Comparison of imaging with a behavioral reference standard; PET and active fMRI positive meanings differ, the 13 are not uniformly classified as CMD |
| (Claassen et al., 2019, N Engl J Med) | Single-center prospective cohort; 104 patients with acute brain injury and no observable verbal command response; bedside EEG motor task | CMD detected in 16 (15%); before discharge 8/16 vs 23/88 recovered behavioral command following; 12-month GOS-E≥4 was 7/16 vs 12/84 (OR 4.6, 95% CI 1.2–17.1) | Observational prognostic association, four lost to follow-up; cannot prove EEG detection or BCI caused recovery |
| (Bodien et al., 2024, N Engl J Med) | Six-center prospective convenience sample, 353 adults; CRS-R and task-based EEG/fMRI examination | Among 241 with no observable command response, 60 (25%) detected with CMD; among 112 with observable responses, 43 (38%) showed responses in neural tasks | The 25% denominator is 241, not all 353; 62% of behaviorally responsive patients were not detected by neural tasks, and consciousness should not be excluded on a negative basis |

Note: GOS-E (Glasgow Outcome Scale–Extended) describes functional outcomes. The threshold ≥4 used by Claassen et al. indicates being able to be alone without assistance for at least 8 hours a day, not full recovery of normal function.

### Representative Brain-Signal Communication and Online-Control Studies

| Study | Subjects, design, and task | Main results | Interpretation boundary |
| --- | --- | --- | --- |
| (Monti et al., 2010, N Engl J Med) | 54 patients with disorders of consciousness; two fMRI mental-imagery tasks | 5 showed evidence of volitional modulation; in one, further communication testing yielded 5 correct answers out of 6 questions and 1 unanalyzable | At bedside re-assessment during scanning this patient had fluctuating MCS signs but no reliable bedside functional communication; the 5 cannot all be counted as successful communicators |
| (Lulé et al., 2013, Clin Neurophysiol) | 16 healthy people and 18 patients with VS/UWS, MCS, or LIS; auditory four-choice EEG-BCI | 13 healthy people and 1 LIS patient could communicate; 1 MCS patient showed command following not seen at bedside | The patient who communicated successfully in this study had LIS and should not be written as showing that all DoC patients can communicate via this system |
| (Wang et al., 2017, J Neural Eng) | 13 patients (8 VS, 5 MCS); combined audiovisual BCI and CRS-R communication assessment | One MCS patient's BCI assessment accuracy was 86.5%; other patients showed responses in BCI not seen in behavioral assessment | Small-sample communication assessment; individual best performance is not overall accuracy and does not represent sustained daily communication |
| (Huang et al., 2021, J Neural Eng) | 7 DoC patients (3 VS, 4 MCS) and 11 healthy people; hybrid P300 and SSVEP asynchronous interface | 3 MCS patients reached significant accuracy in online experiments, reported mean 67%±3% | Short binary selection; the other patients did not yield the same communication evidence; not used to establish a long-term reliable medical-choice channel |
| (Shen et al., 2026, Brain) | Single-center prospective study; 41 clinically unresponsive patients with acute brain injury, plus 22 conscious critically ill patients and 8 healthy volunteers; real-time EEG auditory feedback | Among unresponsive patients, 13/41 (32%) met the BCI-control criterion and 8/41 (20%) were positive in CMD detection; median control-signal latency in the unresponsive group was 49.8 seconds (IQR 39.9–75.6) | The two positive criteria are not the same metric; this study is one-way control validation, not achieved bidirectional semantic communication; full text not obtained, based only on the public abstract |

In Shen et al.'s secondary prognostic analysis, among the 13 unresponsive patients with evidence of BCI control, 6 reached GOS-E≥4 at 12 months, versus 2 of the 28 without control evidence (OR 9.9, 95% CI 1.8–81.6). Given the small sample, wide confidence interval, and nonrandomized intervention, this result should be viewed as a prognostic association requiring external validation and cannot prove that BCI training promotes recovery of consciousness. (Shen et al., 2026, Brain)

### Synthesized Evidence and Heterogeneity

A 2026 individual-participant-data meta-analysis by Laigaard et al. included 56 studies and 1,248 patients, with a search covering January 2000 to May 2026. In the multivariable model, relative to traumatic brain injury, anoxic and cerebrovascular etiologies were associated with lower CMD detection probability (OR 0.35 and 0.51, respectively); MCS− had a higher detection probability relative to UWS (OR 1.50). The analysis found no independent statistical association with time since injury, examination modality, or task paradigm. (Laigaard et al., 2026, Eur J Neurol)

The absence of an independent association does not prove that examination methods have equivalent sensitivity, nor does it mean disease course or test selection should be ignored. This review examined factors associated with CMD detection, not a meta-analysis of communication success or treatment effect.

There is also theoretically driven perturbational complexity index (PCI) research, using the spatiotemporal complexity of TMS–EEG evoked activity to examine neural features related to level of consciousness. This type of evidence differs from active command following and cannot be used to determine a patient's answer to a specific question. (Casali et al., 2013, Sci Transl Med)

### Current Evidence Conclusions

The verified material supports the auxiliary value of neural information beyond standardized behavioral assessment and shows that some patients can complete binary answers or simple online control under specific experimental conditions. However, neural activity preservation, volitional command following, semantic communication, sustainable daily use, and clinical recovery must be strictly distinguished.

The absence of a positive neural response cannot serve as a sufficient basis for excluding consciousness; a positive detection cannot prove full cognitive capacity, specific preferences, pain experience, or medical decision-making capacity.

## Current Maturity and Translation Conditions

### Clinical Practice and Research Stage

The 2018 US AAN/ACRM/NIDILRR guideline for prolonged disorders of consciousness recommends controlling confounders, improving arousal conditions during examination, and performing repeated standardized assessments (Level B). The 2020 EAN guideline for coma and other disorders of consciousness recommends adding appropriate EEG and active and resting-state neuroimaging methods as complements to behavioral evaluation; the recommendation for active fMRI in bedside patients without command following is weak, with moderate evidence. (Giacino et al., 2018, Neurology; Kondziella et al., 2020, Eur J Neurol)

Auxiliary examinations recommended by guidelines and clinical approval of specific BCI communication devices are not the same matter. Mature clinical EEG or MRI equipment also does not mean that research consciousness-detection models or communication software running on it have been approved as independent diagnostic tools.

As of this round's literature verification date, 7 December 2026, there are a six-center CMD cohort, a 2026 individual-participant-data meta-analysis, and a real-time BCI control study in acute brain injury published online on 22 October 2026. Actual communication evidence remains mainly case reports and small-sample specific tasks; assistive neural-state assessment and reliable everyday communication cannot be regarded as the same maturity level.

This round did not systematically verify market approval, indications, commercial deployment, or updated clinical guidelines for specific DoC communication devices in the United States, European Union, China, and other regions, and makes no assertion about global regulatory status. It relies on the cited guideline versions and public studies rather than claiming to give a complete current clinical standard as of the verification date.

### Conditions Required for Further Translation

- Specify patient selection, disease course, available sensory channels, and task fit, recording patients for whom examination was invalid or could not be completed.
- Establish predefined criteria for positive, negative, uninterpretable, and rejection outcomes, and conduct repeat testing and independent external validation.
- Test classifier robustness to signal artifacts, drug effects, arousal fluctuations, and different examination institutions.
- Validate command following, online control, and semantic communication separately, using known answers and appropriate controls to confirm reliability.
- Evaluate long-term usability in real care, ability to initiate communication, patient burden, and professional staffing needs.
- Establish mechanisms for result review, communication authorization, and independent clinical and ethical review of high-risk decisions.

The above are translation requirements organized from the limitations of existing evidence, not unified device-certification or clinical-diagnosis operating standards.

## Safety, Ethics, and Practical Limitations

### False Negatives, False Positives, and Clinical-Decision Risk

For patients with disorders of consciousness, the consequences of erroneous inference can be far greater than for ordinary interactive systems. A false negative may cause residual cognitive capacity to be overlooked; a false positive may cause statistical noise or involuntary activity to be interpreted as the patient's wishes. Studies should manage multiple comparisons, signal artifacts, classifier overfitting, and post hoc selection of positive sessions.

In particular, irreversible treatment or care decisions must not be made on the basis of a single negative neural test, nor should a patient's wishes regarding major medical plans be confirmed on the basis of a single unverified yes/no output. Results must be combined with repeated standardized assessment, other clinical data, and applicable professional and ethical procedures. (Giacino et al., 2018, Neurology; Kondziella et al., 2020, Eur J Neurol; Bodien et al., 2024, N Engl J Med)

### Patient Burden and Examination Safety

Bedside EEG, MRI, PET, and TMS–EEG have different conditions of use and risks. Decisions should be made by professionals according to the patient's condition, examination suitability, implants, transport, and monitoring needs. The risk of noninvasive recording itself must be distinguished from the risk of the entire examination process; PET, MRI transport, and brain stimulation cannot be regarded as equivalent to ordinary scalp EEG placement.

This round did not verify the complete versions of examination safety guidelines, nor obtain data sufficient to estimate long-term adverse-event rates for the various devices in this application, so it provides no specific stimulation parameters or safety guarantees.

### Informed Consent, Communication Autonomy, and Data Governance

Patients with disorders of consciousness may be unable to express their willingness to participate in the usual way. Applicable research and clinical informed-consent procedures should be followed, specifying the scope of proxy authorization; as patients develop verifiable expressive ability, attention should be paid to their own wishes and the possibility of stopping participation.

Communication systems should retain mechanisms for being unable to answer, refusing to answer, pausing, and correcting. Model outputs should not be treated as the patient's complete verified thoughts, nor should absence of response be used to infer that the patient wishes to continue examination. For pain, discomfort, and other basic care, standardized clinical assessment must not be stopped because of the lack of a brain-signal answer; the 2018 US guideline explicitly emphasizes assessment and management of pain. (Giacino et al., 2018, Neurology)

Neural recordings and inferred answers are sensitive information; collection purpose, access rights, storage, and sharing scope should be limited. When explaining results to families, the distinction between detection and communication evidence should be made clear, as should the fact that prognostic statistics cannot determine individual outcomes. The above are ethics and governance requirements for the application, not reports of rights violations that occurred in a specific research system.

### Accessibility and Long-Term Limitations

Different modalities require different equipment, analysts, and clinical resources. Patients with severe brain injury may have difficulty maintaining arousal or performing complex cognitive tasks for long periods; examination failure and nonresponse must be included in evaluation. Small-sample positive results cannot be directly converted into a success-rate promise for all patients.

This round did not obtain sufficient data on long-term communication retention, frequency of use in daily care, quality-of-life gain, or cost-effectiveness. Actual application must remain centered on patient benefit, clinical need, and reproducible evidence.

## References

| In-text citation | Author/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Owen et al., 2006, Science) | Owen AM, Coleman MR, Boly M, Davis MH, Laureys S & Pickard JD (2006). Detecting awareness in the vegetative state. | Science, 313(5792), 1402. | [10.1126/science.1130197](https://doi.org/10.1126/science.1130197) | fMRI case report | PubMed abstract and bibliography verified; supports mental-imagery-task-related activity, no communication established. |
| (Schnakers et al., 2009, BMC Neurol) | Schnakers C, et al. (2009). Diagnostic accuracy of the vegetative and minimally conscious state: clinical consensus versus standardized neurobehavioral assessment. | BMC Neurology, 9, 35. | [PubMed PMID 19622138](https://pubmed.ncbi.nlm.nih.gov/19622138/); [PMC full-text entry](https://pmc.ncbi.nlm.nih.gov/articles/PMC2718857/) | Prospective behavioral-assessment comparison | PubMed abstract and visible PMC Background and Conclusion paragraphs verified; the 41% corresponds only to this study's clinical-consensus VS subgroup. |
| (Monti et al., 2010, N Engl J Med) | Monti MM, et al. (2010). Willful modulation of brain activity in disorders of consciousness. | New England Journal of Medicine; published online 2010-02-03. | [10.1056/NEJMoa0905370](https://doi.org/10.1056/NEJMoa0905370) | fMRI active-detection and communication study | PubMed abstract and journal Results and Discussion verified; clarifies the difference between volitional modulation in 5 people and communication in 1, retaining the undetermined answer. |
| (Lulé et al., 2013, Clin Neurophysiol) | Lulé D, et al. (2013). Probing command following in patients with disorders of consciousness using a brain-computer interface. | Clinical Neurophysiology, 124(1), 101–106; published online 2012-08-21. | [10.1016/j.clinph.2012.04.030](https://doi.org/10.1016/j.clinph.2012.04.030) | Auditory EEG-BCI human study | Complete PubMed abstract and journal bibliography verified; distinguishes MCS command following from LIS communication, no unverified individual accuracy cited. |
| (Casali et al., 2013, Sci Transl Med) | Casali AG, et al. (2013). A theoretically based index of consciousness independent of sensory processing and behavior. | Science Translational Medicine, 5(198), 198ra105. | [10.1126/scitranslmed.3006294](https://doi.org/10.1126/scitranslmed.3006294) | Theory-driven TMS–EEG index study | PubMed abstract verified; supports the concept, observation, and validation scope of PCI, not evidence of semantic communication. |
| (Stender et al., 2014, Lancet) | Stender J, et al. (2014). Diagnostic precision of PET imaging and functional MRI in disorders of consciousness: a clinical validation study. | The Lancet, 384(9942), 514–522. | [10.1016/S0140-6736(14)60042-8](https://doi.org/10.1016/S0140-6736\(14\)60042-8) | Clinical multimodal-assessment study | PubMed abstract and journal bibliography verified; sensitivity based on the specific reference standard; at least one imaging positive is not equivalent to active command following. |
| (Wang et al., 2017, J Neural Eng) | Wang F, et al. (2017). Enhancing clinical communication assessments using an audiovisual BCI for patients with disorders of consciousness. | Journal of Neural Engineering, 14, 046024. | [10.1088/1741-2552/aa6c31](https://doi.org/10.1088/1741-2552/aa6c31) | Combined audiovisual BCI communication-assessment study | PubMed abstract and publisher title and bibliography verified; 86.5% is an individual patient result; full text not obtained to confirm long-term communication. |
| (Giacino et al., 2018, Neurology) | Giacino JT, Katz DI, Schiff ND, et al. (2018). Practice guideline update recommendations summary: Disorders of consciousness. | Neurology, 91(10), 450–460; AAN/ACRM/NIDILRR joint guideline. | [10.1212/WNL.0000000000005926](https://doi.org/10.1212/WNL.0000000000005926) | Clinical practice guideline | Journal abstract and visible recommendations and rationale 2a–2d paragraphs verified; focus on prolonged DoC; version cited verified 2026-12-07, not a comprehensive update-status survey. |
| (Claassen et al., 2019, N Engl J Med) | Claassen J, et al. (2019). Detection of Brain Activation in Unresponsive Patients with Acute Brain Injury. | New England Journal of Medicine, 380(26), 2497–2505. | [10.1056/NEJMoa1812757](https://doi.org/10.1056/NEJMoa1812757) | Single-center prospective acute-brain-injury cohort | Journal abstract, Methods, Results, and Outcomes verified; follow-up denominators retained, prognostic association not a causal treatment effect. |
| (Kondziella et al., 2020, Eur J Neurol) | Kondziella D, et al. (2020). European Academy of Neurology guideline on the diagnosis of coma and other disorders of consciousness. | European Journal of Neurology, 27(5), 741–756. | [10.1111/ene.14151](https://doi.org/10.1111/ene.14151) | EAN clinical diagnostic guideline | Journal abstract, behavioral-assessment recommendations, functional-imaging PICO 1–5, and Discussion verified; active-paradigm sensitivity limits and weak recommendation retained; version verified 2026-12-07. |
| (Huang et al., 2021, J Neural Eng) | Huang J, et al. (2021). Hybrid asynchronous brain-computer interface for yes/no communication in patients with disorders of consciousness. | Journal of Neural Engineering, 18(5); published 2021-04-06. | [10.1088/1741-2552/abf00c](https://doi.org/10.1088/1741-2552/abf00c) | Hybrid asynchronous online binary-communication experiment | PubMed abstract and bibliography verified; the online results of 3 MCS patients are not the accuracy of all patients, and long-term daily use was not validated. |
| (Bodien et al., 2024, N Engl J Med) | Bodien YG, et al. (2024). Cognitive Motor Dissociation in Disorders of Consciousness. | New England Journal of Medicine, 391(7), 598–608; issue published 2024-08-15. | [10.1056/NEJMoa2400645](https://doi.org/10.1056/NEJMoa2400645) | Six-center prospective convenience-sample cohort | Journal abstract, Results, Fig. 1, Table 1, and Discussion verified; denominator is the corresponding behavioral subgroup, not a representative prevalence survey or communication trial. |
| (Laigaard et al., 2026, Eur J Neurol) | Laigaard PP, Abla FW, Hassani M, Eigenbrodt AK & Kondziella D (2026). Cognitive Motor Dissociation in Disorders of Consciousness: An Individual Participant Data [[TBF-BS/EN/04_Evidence and Reasoning/Research Design/Meta-Analysis\|Meta-Analysis]]. | European Journal of Neurology, 33(8), e70713; published online 2026-07-31. | [10.1111/ene.70713](https://doi.org/10.1111/ene.70713) | Individual-participant-data meta-analysis | PubMed abstract and visible journal Results verified; 56 studies, 1,248 people, and multivariable associations; not used to estimate communication success or prove modality equivalence. |
| (Shen et al., 2026, Brain) | Shen Q, et al. (2026). Clinically unresponsive patients with acute brain injury activate a brain-computer interface. | Brain, awag210; published online 2026-10-22, PubMed marked ahead of print. | [10.1093/brain/awag210](https://doi.org/10.1093/brain/awag210); [PubMed PMID 42911846](https://pubmed.ncbi.nlm.nih.gov/42911846/) | Single-center prospective real-time BCI-control cohort | Complete PubMed abstract and Oxford Academic abstract and publication date verified; full text restricted. Distinguishes one-way real-time control, CMD detection, and later bidirectional communication potential; prognostic data are not causal. |
