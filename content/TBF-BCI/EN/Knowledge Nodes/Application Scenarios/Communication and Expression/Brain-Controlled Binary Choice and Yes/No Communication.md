---
publish: true
title: Brain-Controlled Binary Choice and Yes/No Communication
description: For people with severe motor and speech impairment, using voluntarily modulated brain activity to achieve binary choice and yes/no answers, covering interaction paradigms, communication reliability, human evidence, and validation limitations in the completely locked-in state.
created: 2026-12-19T06:26:15.574Z
---

# Brain-Controlled Binary Choice and Yes/No Communication

> **In one sentence:** Brain-controlled binary choice and yes/no communication use a brain-computer interface (BCI) to recognize a user's active selection between two options, providing people with severe motor and speech impairment an assisted way to express basic needs and answer questions. Online communication evidence exists for specific patients, but reliability varies with population, task, and conditions of use (Monti et al., 2010, N Engl J Med; Hill et al., 2014, J Neural Eng; Séguin et al., 2024, J Neuroeng Rehabil).

## Quick Understanding

Binary selection means choosing one of two predefined options, such as "yes/no", "accept/reject", or "A/B". In brain-controlled yes/no communication, the system detects two distinguishable brain activity states and converts them into the corresponding answer.

Users can complete a selection by performing different mental tasks, selectively attending to specific stimuli, or voluntarily modulating neural activity. For example, functional magnetic resonance imaging experiments assign two mental imagery tasks to affirmative and negative answers, respectively; an auditory EEG interface determines the selection by detecting the sound sequence the user attends to (Monti et al., 2010, N Engl J Med; Hill et al., 2014, J Neural Eng).

This approach identifies the selection state under a task convention and does not necessarily decode the semantics of "yes" or "no" directly. A classifier's ability to distinguish two classes of signals does not prove that every output reflects the user's true intention.

Binary communication is a related application of augmentative and alternative communication (AAC). This node focuses on establishing a verifiable capacity for autonomous answers through brain activity when natural speech and conventional motor input are limited, rather than restoring original vocal or limb motor function.

## Application Needs and Applicable Scenarios

| Target population or scenario | Functional need | Evidence and applicability boundary |
| --- | --- | --- |
| Locked-in syndrome (LIS) | Express needs and make choices when speech and most voluntary movement are limited | Implanted assistive communication has been validated in late-stage amyotrophic lateral sclerosis studies; some participants retain eye-movement communication (Vansteensel et al., 2016, N Engl J Med) |
| Progressive amyotrophic lateral sclerosis (ALS) | Establish an alternative channel when eye control, keypresses, or other input methods gradually fail | Long-term home-use single cases exist, as do observations of declining control ability with disease progression (Vansteensel et al., 2024, N Engl J Med) |
| Completely locked-in state (CLIS) | Attempt to establish basic communication in the absence of reliable voluntary muscle output | Intracortical interfaces have single-case reports; some noninvasive studies have serious evidence problems, so a generally reliable solution cannot be assumed (Chaudhary et al., 2022, Nat Commun; PLOS Biology Editors, 2019, PLoS Biol) |
| Patients with disorders of consciousness (DoC) | Assist in detecting covert command following and, where conditions permit, explore yes/no communication | fMRI has individual case evidence of communication; outcomes of larger-sample cognitive-motor dissociation studies are mainly command following, not functional communication (Monti et al., 2010, N Engl J Med; Bodien et al., 2024, N Engl J Med) |

### Population Boundaries and Functional Goals

Locked-in syndrome is characterized primarily by severe motor output impairment; the absence of overt movement alone does not justify concluding that consciousness is impaired. In the completely locked-in state, one must also assess whether any reliable residual voluntary output exists. ALS is one cause and is not equivalent to a diagnosis of locked-in syndrome.

Disorders of consciousness and locked-in syndrome are different clinical problems. For people with disorders of consciousness, available cognitive capacity should first be determined through standardized neurobehavioral assessment and appropriate ancillary tests. A negative BCI test cannot independently prove that a patient lacks consciousness or the intention to communicate (Giacino et al., 2018, Neurology; Bodien et al., 2024, N Engl J Med).

Use scenarios include answering caregiving questions, expressing basic preferences, selecting preset operations, and confirming or rejecting requests. People who can still reliably use eye control, residual-muscle switches, or other AAC methods should treat those methods as the actual conditions of use and as a comparison basis, rather than assuming BCI is necessarily superior.

This node discusses direct binary choice and yes/no answers. Character spelling, open-ended text generation, and direct speech decoding are adjacent applications with independent functional goals and are cited only when explaining the reuse value of binary choice; their full technical content is not expanded. Consciousness detection is not the main clinical diagnostic theme of this node either.

## Scientific and Technical Foundations

### Mapping Selection Intent to Brain Activity States

The key to binary choice is establishing a mapping relationship the user can understand and actively control. The following are different strategies used in representative studies:

| Strategy | Observable signal | How the selection is formed |
| --- | --- | --- |
| Mental imagery | Blood-oxygen-level-dependent signal (BOLD) in functional magnetic resonance imaging (fMRI) | Two classes of mental tasks induce different spatial activity patterns, mapped by convention to yes and no (Monti et al., 2010, N Engl J Med) |
| Auditory selective attention | Event-related potential (ERP) in electroencephalography (EEG) | Attend to the sound sequence representing the target answer, and classify using attention-related neural responses (Hill et al., 2014, J Neural Eng; Séguin et al., 2024, J Neuroeng Rehabil) |
| Attempted movement | Movement-related activity in electrocorticography (ECoG) | Generate an active selection command, combined with a scanning option interface (Vansteensel et al., 2016, N Engl J Med) |
| Volitional neural modulation | Cortical neural activity recorded by implanted microelectrodes | Use auditory neurofeedback training to control a specific activity level, then map it to a binary answer (Chaudhary et al., 2022, Nat Commun) |

These strategies rely on different physiological signals and cognitive operations; there is no universal mechanism that applies to all patients based on "binary classification" alone.

### From Neural Response to Autonomous Communication

This node distinguishes the following validation levels based on the studies above:

1. Stimulus-related neural response: sensory- or cognition-related activity can be observed, but active selection has not been demonstrated.
2. Command following: producing distinguishable neural activity in response to external instructions.
3. Known-answer validation: when the answer to a question can be independently confirmed, testing whether the brain-controlled output matches the target answer.
4. Autonomous communication: after reliability has been properly validated, the user can express choices or needs unknown to the researcher in advance.

These four levels organize evidence; they are not a unified clinical grading standard. Observing a stimulus response cannot substitute for command following; command following cannot substitute for validated functional communication (Monti et al., 2010, N Engl J Med; Bodien et al., 2024, N Engl J Med).

### Binary Output and the No-Control State

Binary choice describes the number of options for a valid answer; it does not mean the system must output one of the answers under all circumstances.

For a synchronous task, the system usually decides on an option within a specified answer time; for asynchronous interaction that must be initiated by the user, it is also necessary to determine whether an active control intention currently exists. At the application layer, it is recommended to distinguish "yes", "no", and "no reliable output", treating the last as a rejection, timeout, or temporarily-not-answering state rather than a third answer with clear semantics.

In particular, the absence of a detected target neural response must not be interpreted directly as a negative answer. Failure to complete the mental task, attention fluctuation, degraded signal quality, or lack of a distinguishable response can all lead to no valid output. Both long-term implanted studies and auditory interface studies suggest that control ability may change (Vansteensel et al., 2024, N Engl J Med; Séguin et al., 2024, J Neuroeng Rehabil).

## Implementation and Interaction Tasks

### Representative Interaction Methods

| Implementation | Actual interaction | Main conditions and limitations |
| --- | --- | --- |
| Dual mental-task fMRI | Perform motor imagery or spatial navigation imagery as agreed | Requires entering the scanner and understanding the task; existing cases are not equivalent to bedside real-time communication (Monti et al., 2010, N Engl J Med) |
| Dual sound-sequence EEG | Selectively attend to sounds representing affirmative or negative | Does not require a visual interface as necessary input, but still depends on hearing, attention ability, and distinguishable EEG responses (Hill et al., 2014, J Neural Eng; Séguin et al., 2024, J Neuroeng Rehabil) |
| Implanted selection switch | Attempted movement generates a selection event, combined with options presented in sequence | A single active switch can constitute a binary accept/skip operation; it is not equivalent to independently decoding two semantic categories (Vansteensel et al., 2016, N Engl J Med) |
| Intracortical auditory neurofeedback | Use auditory feedback training to modulate neural firing and control affirmative/negative selection | The CLIS single case used this method for further control of auditory spelling; training and use performance fluctuate (Chaudhary et al., 2022, Nat Commun) |

Visual evoked potentials and functional near-infrared spectroscopy (fNIRS) can also be research routes. This round did not fully verify representative original human results for visual binary-choice schemes, so their accuracy is not provided; the specific retracted fNIRS study is not included as effectiveness evidence.

### Recommended Interaction and Validation Procedure

The following are engineering and research review recommendations for this application, not a clinically validated unified operating protocol:

1. Assess the user's residual motor output, sensory channels, language comprehension, and current arousal state to determine an appropriate way of asking questions.
2. Explain the correspondence between the two options and the mental tasks, and confirm that the user understands.
3. Calibrate using tasks whose target answers can be independently confirmed, separating training data from independent test data.
4. Validate affirmative and negative selections online, and check system behavior when there is no intention, no response, or poor signal quality.
5. Present the system's decision after asking a question, allowing the user to confirm, correct, or temporarily not answer.
6. Before entering autonomous need expression, assess cross-session reliability, and preserve raw output and manual intervention records.

For scanning interaction, skipping an option may simply mean waiting for the next option, not necessarily that the user negates a proposition. For external questions, avoid containing multiple judgment conditions, double negatives, or questions that cannot be adequately expressed by a binary answer.

## Application Evaluation and Actual Evidence

### Evaluation Dimensions

The following are suggested metrics organized by application goal. Apart from the cited actual study results, no threshold is treated as a unified admission standard.

| Evaluation dimension | Metric or validation method | Interpretation boundary |
| --- | --- | --- |
| Single-selection performance | Accuracy, recall for yes and no separately, confusion matrix | Class distribution, number of trials, and statistical method must be stated |
| No valid selection | Rejection rate, timeout rate, false-trigger rate in the no-intention state | Should be counted separately from erroneous answers |
| Communication efficiency | Time from question to valid answer, valid answers per minute | Includes time for prompting, waiting, repetition, and confirmation |
| Independent testing | Known-answer test, cross-session validation, blinded verification | Avoid overlap between training and testing and post hoc selection of favorable data |
| Actual function | Unknown-answer expression, need confirmation, independently initiated communication | Unknown answers cannot rely on classifier confidence alone as a basis for correctness |
| Long-term use | Proportion of usable sessions, caregiver assistance, calibration time, fatigue, failures, and cross-day variation | Preserve the number of users and follow-up range; avoid using the best session to represent overall performance |

### Accuracy, Rejection, and Chance Level

For validation tasks with independent ground-truth labels and a clear binary selection on every trial, the following can be defined:

$$
A_{\mathrm{all}}=\frac{N_{\mathrm{correct}}}{N_{\mathrm{total}}}
$$

$$
A_{\mathrm{accepted}}=\frac{N_{\mathrm{correct}}}{N_{\mathrm{accepted}}}
$$

$$
C=\frac{N_{\mathrm{accepted}}}{N_{\mathrm{total}}}
$$

where:

- $N_{\mathrm{total}}$: all valid question trials included in the evaluation, including trials the system rejected.
- $N_{\mathrm{accepted}}$: trials in which the system gave an explicit binary answer.
- $N_{\mathrm{correct}}$: trials among explicit answers that matched the independent ground-truth label.
- $A_{\mathrm{all}}$: the proportion of correct answers among all trials; $A_{\mathrm{accepted}}$: the accuracy of answers that were output; $C$: answer coverage.

The above are statistical conventions explicitly proposed by this node to avoid confusing rejection with erroneous answers; when $N_{\mathrm{accepted}}=0$, the accuracy of output answers is undefined. All proportions are dimensionless quantities and can be converted to percentages.

With balanced binary classes and random equal-probability guessing, the theoretical correct probability is 0.5. However, an observed accuracy slightly above 50% does not mean statistically reliable control has been achieved. If the predetermined test satisfies conditions such as independent Bernoulli trials, a binomial test can be used; with class imbalance, trial correlation, or multiple analyses, matched data analysis and control methods should be used. A single percentage cannot uniformly replace verification of statistical significance and actual communication effectiveness.

### Representative Human Evidence

| Study | Population and task | Reported results | Evidence limitations |
| --- | --- | --- | --- |
| (Monti et al., 2010, N Engl J Med) | 54 patients with disorders of consciousness; two fMRI mental imagery tasks | 5 patients could modulate brain activity as instructed, and 1 of them further used the method to answer simple yes/no questions | The number of command-following patients is not the number of successful communication cases; that patient still could not establish bedside behavioral communication |
| (Hill et al., 2014, J Neural Eng) | Auditory EEG binary choice; experiments in healthy participants and preliminary testing in 2 late-stage ALS participants | Healthy participants' mean online single-trial accuracy was 77%; the study also reported that the two ALS participants used the system to answer simple questions | Healthy mean performance cannot serve as expected CLIS performance; patient evidence is preliminary |
| (Vansteensel et al., 2016, N Engl J Med) | 1 late-stage ALS patient; subdural motor cortex electrodes and implanted transmission system | Could use a brain-controlled selection interface at home for assistive communication, supplementing or partly replacing eye-tracking equipment at some times | Eye-movement communication ability remained at the time of the initial study; not evidence from a population completely locked in from study onset |
| (Chaudhary et al., 2022, Nat Commun) | 1 ALS patient described by the authors as CLIS; intracortical recording and auditory neurofeedback | Auditory spelling controlled through binary choice; of 107 days using the speller, 44 days produced output judged intelligible by three independent observers | Single case; 44/107 is the proportion of days with intelligible spelling output, not yes/no answer accuracy; does not represent daily stable usability |
| (Séguin et al., 2024, J Neuroeng Rehabil) | 18 healthy participants and 7 participants with severe motor disability (3 classic LIS, 4 ALS); auditory EEG online binary choice | Healthy group mean online accuracy was 86%; only 2 of 7 patients could control online effectively, the remaining 5 performed at or below chance | All patients still had residual communication routes; the two successful cases cannot represent all target users |
| (Bodien et al., 2024, N Engl J Med) | Multicenter disorders-of-consciousness study; task-based fMRI or EEG | Among 241 with no observable command following, 60 (25%) showed cognitive-motor dissociation | The primary outcome was covert command following, not a yes/no communication test; 25% is not a brain-controlled communication success rate |

### Long-Term Home Use and Changes in Control Ability

A 2024 follow-up report on the 2016 implanted ALS communication case showed that the user independently used the system at home for about 7 years. As eye-control ability declined, the brain interface took on more communication functions; use gradually decreased about 6 years after implantation. The authors reported a decline in the amplitude of neural signal changes and, based on brain imaging, proposed that disease-related neurodegenerative changes may contribute to loss of control, while retaining other explanations (Vansteensel et al., 2024, N Engl J Med).

These two papers describe the same individual and cannot be counted as two independent successful cases. This long-term evidence supports both the feasibility of sustained assistive communication and the possibility of declining reliability under disease progression.

A 2026 nighttime study further used data from late-stage ALS brain-interface users to evaluate changes in sensorimotor cortex control signals at night, proposing that reliable nighttime use needs to account for circadian rhythms and sleep-related signal changes. This study is not an additional independent yes/no communication efficacy trial (Leinders et al., 2026, Sci Rep).

### Evidence Controversy and Retraction in the Completely Locked-In State

The 2017 paper "Brain–Computer Interface–Based Communication in the Completely Locked-In State" (original DOI: [10.1371/journal.pbio.1002593](https://doi.org/10.1371/journal.pbio.1002593)) reported fNIRS yes/no communication results.

Spüler's reanalysis of the public data failed to support the paper's relevant conclusions and questioned its statistical analysis and communication evidence (Spüler, 2019, PLoS Biol). On 16 December 2019, the PLOS Biology editors formally retracted the paper; the notice stated that two investigations found problems in data collection, processing, and analysis, and noted that the investigations did not judge the underlying methodology; the authors disagreed with the retraction (PLOS Biology Editors, 2019, PLoS Biol).

Therefore, this node does not cite accuracy from the retracted paper as effectiveness evidence. The retraction targets a specific study and cannot be used to judge the entire fNIRS technical route or other CLIS communication experiments as invalid.

The 2022 intracortical auditory neurofeedback report is a different study from the retracted paper, using a different signal source. This node records only its published single-case result and does not treat it as independent replication or proof of general clinical effectiveness (Chaudhary et al., 2022, Nat Commun).

## Current Maturity and Translation Conditions

As of 7 December 2026, the representative materials obtained this round cover controlled experiments, online tasks in target patients, long-term home use in single cases, and assistive assessment in disorders of consciousness.

For people with severe motor impairment who retain reliable cognition and sensory input, both noninvasive and implanted binary-choice studies exist. Control performance varies markedly across patients, and healthy-participant data cannot be directly converted into success rates for the target population (Séguin et al., 2024, J Neuroeng Rehabil).

Implanted brain-controlled selection has long-term home-use cases, but the result applies only to the reported system and individual. For the completely locked-in state, progressive disease, nighttime use, and the absence of conventional feedback routes, reliability requires independent validation (Vansteensel et al., 2024, N Engl J Med; Chaudhary et al., 2022, Nat Commun; Leinders et al., 2026, Sci Rep).

For people with disorders of consciousness, assistive neuroassessment and autonomous communication should be translated separately. Relevant clinical guidelines recommend addressing diagnostic confounders, optimizing arousal level, and repeating standardized assessments (Giacino et al., 2018, Neurology).

This round did not obtain clinical evidence sufficient to determine the general, long-term, independent yes/no communication effectiveness in the CLIS population, nor did it verify item by item the regulatory approvals, latest trial status, and commercial deployment of specific systems. Single-case feasibility, trial registration, or assistive diagnosis results are not recognized as routine clinical service capability.

## Safety, Ethics, and Practical Limitations

### Output Errors and User Autonomy

One of the main risks of this application is interpreting misclassification, nonresponse, or device failure as the patient's true answer. For people who cannot correct system output through conventional means, erroneous interpretation can affect care arrangements and the expression of personal wishes.

The following application review measures are recommended:

- Preserve rejection, pause, and undo mechanisms; do not force every nonresponse to be interpreted as a negative.
- Perform known-answer checks before and after actual communication; record independent verification and conditions of system use.
- Preserve uncertainty for open questions; do not use agreement with the caregiver's expectation as the sole basis for correctness.
- When important medical decisions, informed consent, or treatment trade-offs are involved, a single insufficiently validated BCI output cannot alone establish the patient's wishes or decision-making capacity; separate assessment should follow professional clinical, ethical, and legal procedures.

The above measures are safety-design and ethical-review recommendations of this node, not established general clinical operating standards.

### Signal Reliability and Use Burden

Auditory interfaces may be affected by variation in neural responses and signal artifacts; a 2024 clinical study reported control failures in patients and discussed potential explanations such as signal quality and cognitive load (Séguin et al., 2024, J Neuroeng Rehabil). These explanations should not be used directly to diagnose a particular patient who cannot control the BCI.

Long-term implanted studies also suggest the need to monitor changes in control signals with disease progression; nighttime use needs to consider sleep-related factors (Vansteensel et al., 2024, N Engl J Med; Leinders et al., 2026, Sci Rep).

The surgery, infection, hemorrhage, hardware failure, and long-term maintenance risks of implanted systems should be assessed independently for the specific device and clinical protocol. This round did not systematically verify adverse-event rates for each device and does not provide general risk percentages or implantation parameters.

### Data, Caregiving, and Equity

It is recommended to record raw neural data, classifier version, confidence, and the correspondence between output and manual modifications, and to make explicit who has the right to ask questions, view, save, and interpret output. The user's right to refuse to answer, end a session, and use other assistive communication methods should be respected.

This round has not fully verified cross-language applicability, long-term caregiver workload, cost-effectiveness, home-device exit safeguards, or functional comparison across etiologies, and does not make general accessibility or clinical superiority judgments on that basis.

## References

| In-text citation | Author/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Monti et al., 2010, N Engl J Med) | Monti MM et al. 2010. Willful modulation of brain activity in disorders of consciousness. | New England Journal of Medicine | [DOI](https://doi.org/10.1056/NEJMoa0905370) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/20130250/) | Original human study | Verification scope: PubMed abstract, journal full-text search excerpts. Supports sample, mental imagery, and single-case communication; not all trials and imaging analyses fully reviewed. |
| (Hill et al., 2014, J Neural Eng) | Hill NJ et al. 2014. A practical, intuitive brain–computer interface for communicating 'yes' or 'no' by listening. | Journal of Neural Engineering, 11(3), 035003 | [DOI](https://doi.org/10.1088/1741-2560/11/3/035003) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC4096243/) | Original human study | Verification scope: abstract and PMC full-text search excerpts. Supports auditory task, healthy-group mean accuracy, and two preliminary ALS trials; patient trial-by-trial results not fully reviewed. |
| (Vansteensel et al., 2016, N Engl J Med) | Vansteensel MJ et al. 2016. Fully Implanted Brain–Computer Interface in a Locked-In Patient with ALS. | New England Journal of Medicine, 375, 2060–2066 | [DOI](https://doi.org/10.1056/NEJMoa1608085) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/27959736/) | Human single-case study | Verification scope: abstract and journal full-text search excerpts. Supports implanted configuration, residual eye movement, and home assistive communication; same individual as the 2024 follow-up. |
| (Giacino et al., 2018, Neurology) | Giacino JT et al. 2018. Practice guideline update recommendations summary: Disorders of consciousness. | Neurology; joint guideline of AAN, ACMR, NIDILRR | [DOI](https://doi.org/10.1212/WNL.0000000000005926) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC6139814/) | Clinical practice guideline | Verification scope: abstract and guideline-related full-text search excerpts. Supports diagnostic confounders, arousal optimization, and repeated standardized assessment; not a BCI admission guideline. |
| (Spüler, 2019, PLoS Biol) | Spüler M. 2019. Questioning the evidence for BCI-based communication in the complete locked-in state. | PLOS Biology, 17(4), e2004750 | [DOI](https://doi.org/10.1371/journal.pbio.2004750) | Data reanalysis and academic commentary | Verification scope: journal full-text search excerpts. Supports evidence questioning of a specific fNIRS study; does not mean all noninvasive schemes are invalid. |
| (PLOS Biology Editors, 2019, PLoS Biol) | The PLOS Biology Editors. 2019. Retraction: Brain–Computer Interface–Based Communication in the Completely Locked-In State. | PLOS Biology, 17(12), e3000607; 2019-12-16 | [DOI](https://doi.org/10.1371/journal.pbio.3000607) | Formal retraction notice | Verification scope: journal notice full text. Supports the retraction fact, reasons, and the authors' disagreement; effectiveness data from the retracted paper are not included as evidence. |
| (Chaudhary et al., 2022, Nat Commun) | Chaudhary U et al. 2022. Spelling interface using intracortical signals in a completely locked-in patient enabled via auditory neurofeedback training. | Nature Communications, 13, 1236 | [DOI](https://doi.org/10.1038/s41467-022-28859-8) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC8941070/) | Human single-case study | Verification scope: PubMed abstract, journal and PMC full-text search excerpts, including results corresponding to Figure 4. Supports auditory neurofeedback, binary choice, and intelligible-spelling day statistics; raw data, full case definitions, and independent replication not completed. |
| (Séguin et al., 2024, J Neuroeng Rehabil) | Séguin P et al. 2024. The challenge of controlling an auditory BCI in the case of severe motor disability. | Journal of NeuroEngineering and Rehabilitation, 21, 9 | [DOI](https://doi.org/10.1186/s12984-023-01289-3) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC10795353/) | Original human study | Verification scope: journal abstract, patient online results, full text corresponding to Table 4, and discussion. Supports patient control failures and performance differences between healthy and patient groups; limited sample, not a CLIS trial. |
| (Bodien et al., 2024, N Engl J Med) | Bodien YG et al. 2024. Cognitive Motor Dissociation in Disorders of Consciousness. | New England Journal of Medicine | [DOI](https://doi.org/10.1056/NEJMoa2400645) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/39141852/) | Multicenter human study | Verification scope: journal and PubMed abstract and full-text search excerpts. Supports the 60/241 cognitive-motor dissociation result; outcome is not yes/no answer accuracy. |
| (Vansteensel et al., 2024, N Engl J Med) | Vansteensel MJ et al. 2024. Longevity of a Brain–Computer Interface for Amyotrophic Lateral Sclerosis. | New England Journal of Medicine | [DOI](https://doi.org/10.1056/NEJMoa2314598) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC11395392/) | Human single-case long-term follow-up | Verification scope: abstract and journal and PMC full-text search excerpts. Supports about seven years of home use and later decline in control; causal explanation by disease progression remains limited. |
| (Leinders et al., 2026, Sci Rep) | Leinders S et al. 2026. Implanted brain-computer interface functionality during nighttime in late-stage amyotrophic lateral sclerosis. | Scientific Reports, 16, 14001; 2026-03-18 | [DOI](https://doi.org/10.1038/s41598-026-44228-7) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13133098/) | Implanted BCI human nighttime signal study | Verification scope: journal, PubMed abstract and full-text search excerpts, Crossmark publication info. Supports sleep- and circadian-related signal changes and nighttime adaptation needs; not an independent communication efficacy trial. |
