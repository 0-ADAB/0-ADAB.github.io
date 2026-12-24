---
publish: true
type: application
title: "Brain-Controlled Letter Spelling and Text Input"
description: "An assistive communication application that uses brain activity to control character selection and text editing, covering evoked-potential spelling, neurofeedback, implanted keyboard control, language-model-assisted input, and home-use evidence."
aliases: []
review_status: needs_review
agent: GPT-6.2
---

# Brain-Controlled Letter Spelling and Text Input

> **In one sentence:** Brain-controlled letter spelling and text input use a brain-computer interface (BCI) to recognize the user's selection intent, controlling character input and text editing, and providing people with severe motor and speech impairment an assisted written-communication route. Evidence exists for noninvasive spelling, implanted keyboard control, and home use by specific patients (Pandarinath et al., 2017, eLife; Wolpaw et al., 2018, Neurology).

## Quick Understanding

A BCI speller presents characters, symbols, or other selectable items, determines the target from the user's brain activity, and forms words and sentences through multiple selections. The classic P300 speller uses the event-related potential when attending to a target; implanted motor interfaces can also operate a keyboard by controlling a cursor or a selection switch (Farwell & Donchin, 1988, Electroencephalogr Clin Neurophysiol; Vansteensel et al., 2016, N Engl J Med; Pandarinath et al., 2017, eLife).

This application mainly recognizes selection commands, rather than directly decoding the sentences formed internally by the user. Candidate words and phrases provided by a language model can improve text-output efficiency, but the process of generating candidates cannot be attributed entirely to neural decoding (Hong et al., 2026, IEEE Trans Biomed Eng).

## Application Needs and Applicable Scenarios

| Target or scenario | Main need | Evidence and applicability boundary |
| --- | --- | --- |
| Amyotrophic lateral sclerosis (ALS) with severe motor and speech impairment | Express messages when keyboard and speech input are limited | Noninvasive P300 has patient experiments and home-use studies (Nijboer et al., 2008, Clin Neurophysiol; Wolpaw et al., 2018, Neurology) |
| Tetraplegia due to spinal cord injury and other causes | Operate a virtual keyboard, input and edit text | Intracortical cursor control has human input tasks and tablet-use studies (Pandarinath et al., 2017, eLife; Nuyujukian et al., 2018, PLoS One) |
| Locked-in syndrome (LIS) | Establish a communication channel independent of original hand movement | Implanted switches and spelling studies with different sensory modalities both have single-case evidence, but the latter also include failure results (Vansteensel et al., 2016, N Engl J Med; Kaufmann et al., 2013, Front Neurosci) |
| Completely locked-in state (CLIS) | Attempt character selection in the absence of reliable voluntary muscle output | [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Neurofeedback\|Neurofeedback]] spelling reports exist in patients described by authors as CLIS; population effectiveness cannot be inferred (Chaudhary et al., 2022, Nat Commun) |

This application is a functional substitute within augmentative and alternative communication (AAC). Actual use should be compared with available eye control, residual-muscle switches, and other assistive methods; BCI is not presupposed to be more suitable.

### Knowledge Boundaries

This node discusses actively selecting characters, candidate words, and editing commands; it does not repeat the full content of directly decoding attempted handwriting, speech-to-text, or direct speech synthesis. A single binary choice can serve as an operational unit of scanning spelling, but cannot replace continuous spelling validation.

Chinese can be input through pinyin, strokes, or candidate-character selection; the recognition rate of the basic input unit does not equal the final character accuracy. This round did not systematically verify dedicated clinical studies of Chinese spellers and provides no performance conclusions for them.

## Scientific and Technical Foundations

### Stimulus-Evoked Spelling

- **P300 speller:** The classic row-column paradigm arranges characters in a matrix. The user attends to a target, and the system classifies based on the event-related potential (ERP) when the target's row and column appear. Actual decoders can also use other visually evoked components, not only identifying the P300 peak (Farwell & Donchin, 1988, Electroencephalogr Clin Neurophysiol; Brunner et al., 2010, J Neural Eng).
- **Steady-state visual evoked potential (SSVEP):** Targets are tagged with different frequencies or phases, and the corresponding periodic response is identified from scalp electroencephalography (EEG). A 40-target spelling experiment combining frequency-phase modulation exists (Chen et al., 2015, Proc Natl Acad Sci USA).
- **Auditory or tactile ERP:** Options are presented through sound or tactile events, target-related responses are detected, reducing reliance on visual input. Whether different sensory modalities are usable still requires individual evaluation (Kaufmann et al., 2013, Front Neurosci).

### Volitional Neural Modulation and Motor Control

Early studies used volitional modulation of slow cortical potentials (SCP) to drive a spelling device (Birbaumer et al., 1999, Nature). Implanted interfaces can convert attempted-movement-related neural activity into selection events or continuous cursor-control signals (Vansteensel et al., 2016, N Engl J Med; Pandarinath et al., 2017, eLife).

Scanning input presents characters or character groups in sequence, with the user triggering a selection; direct target selection determines the target directly among multiple candidates. The two schemes differ in per-selection time and the number of operations needed to input one character.

### Eye-Movement Dependence and Neural Signal Interpretation

Brunner et al. compared directly gazing at the target with gazing at the matrix center in 17 healthy participants, finding that classic P300 speller performance was markedly affected by gaze direction (Brunner et al., 2010, J Neural Eng). Not using an eye tracker as a control input does not mean the system is independent of residual eye-movement ability.

### Neural Decisions and Language Assistance

This node distinguishes four levels: raw neural recordings, decoded selections or cursor commands, text operations, and finally confirmed text. Word and phrase candidates provided by a language model (LM) can add multiple characters in one selection, so character throughput does not equal neural selection frequency (Hong et al., 2026, IEEE Trans Biomed Eng).

## Implementation and Interaction Tasks

| Technical route | Usage flow | Actual validation scope |
| --- | --- | --- |
| P300 row-column spelling | Attend to a character, repeat stimulation, classify to determine the target | Copying and autonomous message composition in ALS patients (Nijboer et al., 2008, Clin Neurophysiol) |
| SSVEP spelling | Gaze at the encoded target, select based on the periodic EEG response | High-speed spelling experiments and target selection in ALS patients (Chen et al., 2015, Proc Natl Acad Sci USA; Wang et al., 2025, Quant Imaging Med Surg) |
| Auditory or tactile selection | Attend to the corresponding sound or tactile event, then select a character | Single-case comparison in locked-in patients across modalities (Kaufmann et al., 2013, Front Neurosci) |
| [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Neurofeedback\|Neurofeedback]] and scanning input | Modulate neural activity, accept the target character level by level | Early SCP implementations and implanted auditory neurofeedback reports (Birbaumer et al., 1999, Nature; Chaudhary et al., 2022, Nat Commun) |
| Implanted cursor input | Decode motor-control signals to operate a virtual keyboard | Copying and commercial tablet operation in paralyzed participants (Pandarinath et al., 2017, eLife; Nuyujukian et al., 2018, PLoS One) |
| Large-language-model-assisted spelling | Select characters, candidate words, and phrases, and edit | ChatBCI-Assist online input experiments (Hong et al., 2026, IEEE Trans Biomed Eng) |

### Recommended Interaction and Validation Procedure

The following are review recommendations organized by application needs, not a unified clinical operating standard.

1. Assess the user's available sensory channels, residual motor ability, and communication needs.
2. Determine the character layout and stimulation or control mapping, and collect calibration data.
3. Use independent tests to evaluate target selection, resting false triggers, and editing operations.
4. Conduct cued copying, then validate autonomous message composition and error correction.
5. Test cross-day stability, setup time, and caregiving-assistance needs in the target use environment.

An adaptive stopping strategy can adjust selection time according to accumulated classification evidence. Its speed gain needs to be evaluated together with error rate and rejection; language-model-assisted systems should also provide deletion, undo, and final send confirmation (Hong et al., 2026, IEEE Trans Biomed Eng).

## Application Evaluation and Actual Evidence

### Evaluation Dimensions

| Evaluation goal | Suggested metric | Interpretation boundary |
| --- | --- | --- |
| Neural selection | Accuracy, confusion matrix, selections/minute | State the number of targets, task, and whether rejection exists |
| Information transfer | Information transfer rate (ITR) | Not equal to text throughput |
| Text input | Characters/minute, correct characters/minute, character error rate | State whether prediction, editing, and waiting time are counted |
| Autonomous communication | Free messages, self-initiation, undo and send | Copying cannot fully replace autonomous expression |
| Long-term use | Cross-day accuracy, device setup time, usable sessions, caregiving burden | Preserve withdrawal and failure cases |

### Information Transfer Rate

A commonly used simplified ITR model (Yuan et al., 2013, J Neural Eng; Wang et al., 2025, Quant Imaging Med Surg):

$$
B=\log_2 N+P\log_2 P+(1-P)\log_2\left(\frac{1-P}{N-1}\right)
$$

$$
\mathrm{ITR}=\frac{60B}{T}
$$

$N$ is the number of classes (an integer with $N\ge 2$), $P$ is the probability of a correct selection (0 to 1), $T$ is the mean time per selection (seconds, $T>0$), $B$ is in bits/selection, and ITR is in bits/min. The endpoints adopt the limit convention $0\log_2 0=0$.

The model assumes equiprobable targets, equal correct probability across classes, errors uniformly distributed to other classes, and uses a memoryless channel description. It should be stated whether timing includes stimulation, attention shift, feedback, and waiting. The number of characters after language-model completion cannot be directly substituted into the neural selection rate; for systems that do not meet the simplified assumptions, evaluation should be based on actual confusion data.

### Text Input Metrics

It is recommended to calculate separately:

$$
R_{\mathrm{sel}}=\frac{60n_{\mathrm{sel}}}{t},\qquad
R_{\mathrm{text}}=\frac{60n_{\mathrm{text}}}{t}
$$

$n_{\mathrm{sel}}$ is the number of neural selections, $n_{\mathrm{text}}$ is the number of output characters counted under a prespecified convention, and $t$ is the corresponding task time (seconds, greater than zero); the units are selections/minute and characters/minute, respectively.

For tasks with an independent reference text, the character error rate (CER) can be calculated:

$$
\mathrm{CER}=\frac{S+D+I}{N_{\mathrm{ref}}}
$$

$S$, $D$, and $I$ are the numbers of character substitutions, deletions, and insertions in the minimum edit distance, and $N_{\mathrm{ref}}>0$ is the number of reference characters. CER is a dimensionless ratio and may exceed 100%. Spaces, punctuation, and normalization rules should be stated. The above are explicit evaluation definitions recommended here and do not replace the actual statistical conventions of the original studies.

### Representative Studies

| Study | Subjects and task | Reported results | Evidence boundary |
| --- | --- | --- | --- |
| (Nijboer et al., 2008, Clin Neurophysiol) | ALS patients; phase 1 with 6 people evaluated over 12 matrix-copying sessions, phase 2 with 4 people in autonomous expression | Phase 1 mean 1.2 selections/minute, online accuracy 62%, offline 82%; phase 2 mean 2.1 selections/minute, online accuracy 79% | The two phases differ in subjects and tasks; offline results are not equivalent to online performance |
| (Kaufmann et al., 2013, Front Neurosci) | 1 classic LIS patient; ERP across sensory modalities | Tactile binary online task could be controlled successfully, but multi-option tactile spelling accuracy was only 50%, and the tested visual scheme formed no usable control | Success in a binary task does not equal reliable spelling |
| (Chen et al., 2015, Proc Natl Acad Sci USA) | Noninvasive EEG; 40 targets, 0.5-second visual stimulation | Peak ITR 5.32 bit/s, i.e. 319.2 bit/min | Peak is not group average; stimulation time is not the full input time; cannot be extrapolated to ALS daily performance |
| (Vansteensel et al., 2016, N Engl J Med) | Late-stage ALS single case; fully implanted system; attempted hand movement | About 2 letters/minute at 28 weeks after implantation | Scanning-input single case, not restoration of original motor function |
| (Pandarinath et al., 2017, eLife) | 3 paralyzed participants; intracortical cursor and keyboard control | In T5's two-day copying evaluation, QWERTY 36.1 ± 0.9 and OPTI-II 39.2 ± 1.2 correct characters/minute | Specific individual and layout result, original Figure 3f; not the average of three people |
| (Wang et al., 2025, Quant Imaging Med Surg) | 12 ALS patients; occipital nine-channel EEG; 40-target selection | Individual differences in recognition efficiency; longer stimulation time helped recognition | Preliminary patient target-selection study, does not prove long-term free-text input |

### Home Use and Attrition

The 2018 study by Wolpaw et al. initially enrolled 42 people; 37 received usability assessment, 28 could use the BCI, and 14 entered the independent home-use phase after completing training. Home use lasted 2 to 17 months, 8 people continued to the study's end, and 7 of them retained the device. See original Figure 2 and Results (Wolpaw et al., 2018, Neurology).

For the same group of home users, mean copying accuracy declined from 86% (SD 10%) at initial assessment to 73% (SD 11%) during home use, paired test $p=0.003$. Setup and wrap-up took about 30 minutes, and home use allowed a system assistant to participate. See original Discussion (Wolpaw et al., 2018, Neurology).

These results must preserve attrition due to disease progression, device limitations, and other causes. Independent use means no researcher present to operate the system, not completely without caregiving assistance; the overall success rate cannot be calculated only from final completers.

A 2018 study also had three tetraplegic participants operating an unmodified commercial tablet through an intracortical interface, supporting the feasibility of real digital communication tasks but not proving long-term autonomous home use (Nuyujukian et al., 2018, PLoS One). Different papers from the same clinical trial may include overlapping participants, so headcounts should not be added directly.

### Evidence from the Completely Locked-In State

In 2022, Chaudhary et al. reported an ALS patient described by the authors as CLIS learning to modulate firing through two intracortical microelectrode arrays and auditory feedback, then spelling letter by letter (Chaudhary et al., 2022, Nat Commun). This round did not fully review the case status, raw data, and independent replication, and retains it only as a single-case report.

A 2017 near-infrared communication study in the completely locked-in state was formally retracted by the journal in 2019. Its effectiveness data are not included in this node; the retraction targets a specific study and does not automatically negate other neural spelling routes (PLOS Biology Editors, 2019, PLoS Biol).

### 2026: Language-Model-Assisted Spelling

ChatBCI-Assist combines a P300 speller, a locally deployed large language model (LLM), and an adaptive stopping strategy. The paper's abstract reports a mean of 19.7 characters/minute in an online copying task and 30.7 characters/minute in a semantic spelling task, with an estimated ITR of 105.2 bit/min and a character-level mutual information rate (MIR) of 52.9 bit/min (Hong et al., 2026, IEEE Trans Biomed Eng).

Character speed includes the contribution of candidate-word and phrase completion and cannot be interpreted as per-character neural classification speed. ITR and MIR use different conventions. This round has not fully verified the experimental methods, clinical sample composition, and metric calculation details, and does not use them to predict performance in ALS or CLIS patients.

## Current Maturity and Translation Conditions

As of 7 December 2026, the materials verified this round cover noninvasive spelling, implanted scanning and cursor input, home use by specific patients, and language-model-assisted spelling.

High-speed experiments in healthy people cannot replace evaluation in target patients; schemes should be selected according to residual sensation, eye movement, cognitive ability, and disease changes. Further translation recommendations include evaluating actual communication efficiency, independent error correction, cross-day calibration, device setup and maintenance, caregiver burden, and willingness to continue use.

This round did not verify each system's regulatory approval, current clinical-trial status, and commercial deployment, and does not recognize research use as routine clinical service. No systematic review was conducted, and no unified maturity level is set for the whole application.

## Safety, Ethics, and Practical Limitations

### Stimulation and Device Use

It is recommended to evaluate stimulation-related fatigue, discomfort, photosensitivity risk, and gaze ability for each user; specific contraindications and safety conditions should be verified against the device and research protocol, and this round did not conduct a dedicated risk search. Noninvasive devices can still carry burdens of electrode preparation, maintenance, and caregiving assistance (Wolpaw et al., 2018, Neurology).

The BrainGate interim safety report found the most common device-related adverse event to be skin irritation at the percutaneous connection site (Rubin et al., 2023, Neurology). This evidence is not spelling-specific safety statistics. The surgery, infection, hemorrhage, seizure, and hardware-failure risks of implanted systems need assessment for the specific device; this round did not review the complete event table and provides no general incidence rates.

### Expression Attribution and Autonomy

It is recommended to preserve rejection, pause, deletion, undo, and send-confirmation mechanisms, and to distinguish raw selections, language-model candidates, and text confirmed by the user. For negation words, names, numbers, and important medical information, misselection and auto-completion-induced changes in expression should be evaluated specifically.

For important communications involving medical consent or treatment choices, an insufficiently validated single BCI output should not alone establish personal wishes; confirmation should be made through appropriate clinical, ethical, and legal procedures.

### Privacy and Accessibility

Access and storage permissions for neural data, messages, language-model inputs, and usage records should be reviewed. The user's right to refuse expression, pause, and adopt other communication methods should be respected.

This round did not fully verify cross-language clinical comparisons, long-term cost-effectiveness, maintenance support, and population quality-of-life benefit. The above recommendations are application-review matters, not events that have occurred or unified clinical standards.

## References

| In-text citation | Author/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Farwell & Donchin, 1988, Electroencephalogr Clin Neurophysiol) | Farwell LA, Donchin E. 1988. Talking off the top of your head: toward a mental prosthesis utilizing event-related brain potentials. | [[TBF-BS/EN/03_Methods and Models/Neural Activity Measurement/Electroencephalography\|Electroencephalography]] and Clinical Neurophysiology, 70, 510–523 | [PubMed](https://pubmed.ncbi.nlm.nih.gov/2461285/) · [Publisher](https://www.sciencedirect.com/science/article/pii/0013469488901496) | Foundational human study | Abstract search excerpts and paradigm descriptions from later original studies; direct page access restricted, unverified performance data not cited. |
| (Birbaumer et al., 1999, Nature) | Birbaumer N et al. 1999. A spelling device for the paralysed. | Nature, 398, 297–298 | [DOI](https://doi.org/10.1038/18581) | Early human study | Publisher and database search excerpts; supports the historical SCP spelling implementation, cases not fully reviewed. |
| (Nijboer et al., 2008, Clin Neurophysiol) | Nijboer F et al. 2008. A P300-based brain-computer interface for people with amyotrophic lateral sclerosis. | Clinical Neurophysiology | [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC2853977/) | Original patient study | Full-text webpage abstract, introduction, and part of methods consulted; supports two-phase online and offline data, trial-by-trial results not reviewed. |
| (Brunner et al., 2010, J Neural Eng) | Brunner P, Joshi S, Briskin S, Wolpaw JR, Bischof H, Schalk G. 2010. Does the 'P300' speller depend on eye gaze? | Journal of Neural Engineering, 7(5), 056013 | [DOI](https://doi.org/10.1088/1741-2560/7/5/056013) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/20858924/) | Human controlled experiment | Complete PubMed abstract and figure captions; supports the 17-person gaze-condition comparison, not directly extrapolated to patients. |
| (Kaufmann et al., 2013, Front Neurosci) | Kaufmann T, Holz EM, Kübler A. 2013. Comparison of tactile, auditory, and visual modality for brain-computer interface use: a case study with a patient in the locked-in state. | Frontiers in Neuroscience, 7, 129 | [DOI](https://doi.org/10.3389/fnins.2013.00129) | Human single-case study | Full-text webpage abstract and tactile-spelling-related results and discussion consulted; supports the 50% spelling negative result. |
| (Yuan et al., 2013, J Neural Eng) | Yuan P, Gao X, Allison B, Wang Y, Bin G, Gao S. 2013. A study of the existing problems of estimating the information transfer rate in online brain–computer interfaces. | Journal of Neural Engineering, 10, 026014 | [DOI](https://doi.org/10.1088/1741-2560/10/2/026014) | Methodological study | Publisher, database, and original-text search excerpts; supports the ITR model and limitations, derivation not fully reviewed. |
| (Chen et al., 2015, Proc Natl Acad Sci USA) | Chen X, Wang Y, Nakanishi M, Gao X, Jung TP, Gao S. 2015. High-speed spelling with a noninvasive brain-computer interface. | PNAS, 112(44), E6058–E6067 | [DOI](https://doi.org/10.1073/pnas.1508080112) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/26483479/) | Original human study | Complete PubMed abstract read; supports 40 targets and peak ITR. PMC full-text access restricted. |
| (Vansteensel et al., 2016, N Engl J Med) | Vansteensel MJ et al. 2016. Fully Implanted Brain–Computer Interface in a Locked-In Patient with ALS. | New England Journal of Medicine, 375, 2060–2066 | [DOI](https://doi.org/10.1056/NEJMoa1608085) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC5326682/) | Human single-case study | Abstract and full-text search excerpts; supports scanning selection, input speed, and the specific subject. |
| (Pandarinath et al., 2017, eLife) | Pandarinath C et al. 2017. High performance communication by people with paralysis using an intracortical brain-computer interface. | eLife, 6, e18554 | [DOI](https://doi.org/10.7554/eLife.18554) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/28220753/) | Original human study | PubMed abstract and Figure 3f caption consulted; supports T5 speeds across layouts, journal full-text direct access restricted. |
| (Wolpaw et al., 2018, Neurology) | Wolpaw JR et al. 2018. Independent home use of a brain-computer interface by people with amyotrophic lateral sclerosis. | Neurology | [PubMed](https://pubmed.ncbi.nlm.nih.gov/29950436/) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC6059033/) | Human home-use study | Full-text webpage abstract, Results, Discussion, and text corresponding to Figure 2 consulted; supports headcount, attrition, accuracy, and caregiving conditions. |
| (Nuyujukian et al., 2018, PLoS One) | Nuyujukian P et al. 2018. Cortical control of a tablet computer by people with paralysis. | PLOS ONE, 13(11), e0204566 | [DOI](https://doi.org/10.1371/journal.pone.0204566) | Original human study | Journal abstract and PMC full-text search excerpts; supports three people interacting with a commercial tablet, not long-term independent use. |
| (PLOS Biology Editors, 2019, PLoS Biol) | The PLOS Biology Editors. 2019. Retraction: Brain–Computer Interface–Based Communication in the Completely Locked-In State. | PLOS Biology, 2019-12-16 | [Retraction notice](https://pmc.ncbi.nlm.nih.gov/articles/PMC6913924/) · [Original retraction marker](https://journals.plos.org/plosbiology/article?id=10.1371%2Fjournal.pbio.1002593) | Formal retraction record | Retraction and original-status search excerpts; effectiveness data from the retracted paper not adopted. |
| (Chaudhary et al., 2022, Nat Commun) | Chaudhary U et al. 2022. Spelling interface using intracortical signals in a completely locked-in patient enabled via auditory neurofeedback training. | Nature Communications, 13, 1236 | [DOI](https://doi.org/10.1038/s41467-022-28859-8) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/35318316/) | Human single-case study | Abstract and full-text search excerpts; PMC direct access restricted, all data and case status not reviewed. |
| (Rubin et al., 2023, Neurology) | Rubin DB et al. 2023. Interim Safety Profile From the Feasibility Study of the BrainGate Neural Interface System. | Neurology, 100 | [DOI](https://doi.org/10.1212/WNL.0000000000201707) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/36639237/) | Interim safety study | Abstract and publisher full-text search excerpts; supports percutaneous-site skin irritation, not spelling-specific data. |
| (Wang et al., 2025, Quant Imaging Med Surg) | Wang LP et al. 2025. A preliminary study of steady-state visually-evoked potential-based non-invasive brain-computer interface technology as a communication aid for patients with amyotrophic lateral sclerosis. | Quantitative Imaging in Medicine and Surgery | [DOI](https://doi.org/10.21037/qims-24-1643) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC11994505/) | Preliminary human study | Full-text webpage bibliography, abstract, and part of methods and results consulted; supports 12 people, nine channels, 40 targets, and individual differences. |
| (Hong et al., 2026, IEEE Trans Biomed Eng) | Hong J, Rao P, Wang W, Najafizadeh L. 2026. ChatBCI-Assist: An Intent-Based P300 Speller With A Locally Deployed LLM and Adaptive Stopping Strategy Enabling Record Online Spelling Performance. | IEEE Transactions on Biomedical Engineering, 73(8) | [DOI](https://doi.org/10.1109/TBME.2026.3693965) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/42139128/) | Human online system study | Publisher and PubMed abstract search excerpts and institutional bibliography; full text access restricted, clinical sample composition, statistical formulas, and raw logs await review. |
