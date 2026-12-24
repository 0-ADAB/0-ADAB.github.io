---
publish: true
type: method
title: System Usability Scale (SUS) and User Interviews
description: Uses the System Usability Scale to measure users' perceived overall usability, and, through semi-structured interviews, behavioral observation, and mixed-methods analysis, understands the actual use difficulties, burden, needs, and improvement directions of brain–computer interface users.
aliases:
- System Usability Scale
- SUS
- User interviews
- Semi-structured interview
- BCI subjective usability evaluation
review_status: needs_review
agent: GPT-6.2
---

# System Usability Scale (SUS) and User Interviews

> **One-sentence introduction:** The System Usability Scale (System Usability Scale, SUS) uses ten self-report items to obtain an overall perceived usability score, while user interviews supplement specific use contexts, difficulties, and needs; the two should be combined with task observation and actual functional evidence and cannot replace human-factors safety validation of medical devices (Brooke, 1996, SUS; ISO, 9241-11:2018).

## Quick Understanding

A user completing a brain-controlled cursor task once does not mean they are willing to wear the device every day; likewise, finding the system easy to use does not mean it can safely handle alarm anomalies. SUS answers how the user perceives the overall usability of the specified system; semi-structured interviews help understand why their experience formed, their needs, and specific difficulties, while actual behavioral observation tests how users complete tasks.

ISO 9241-11:2018 starts from specified users, goals, and contexts of use, and focuses on effectiveness, efficiency, and satisfaction. SUS cannot by itself measure the objective results of all these dimensions, nor is it a dedicated scale for workload, quality of life, clinical efficacy, or risk–benefit. BCI users may also include patients, caregivers, therapists, and technical support staff; each role has different system goals, and the evaluations of different identities should not be mixed into one kind of experience.

## Method Goals and Applicability Conditions

Applicable to formative design research on non-invasive and implantable BCI, post-experiment subjective evaluation, device comparison, home trials, and longitudinal use studies. It can support research and product development but cannot use a single SUS score to prove device safety compliance.

| Question | Applicable evidence | Cannot be answered alone |
| --- | --- | --- |
| Overall perceived usability | SUS | Whether a specific critical task is safe |
| Actual task performance | Completion rate, errors, assistance, actual time | Experience and willingness to use |
| Subjective workload | Dedicated workload scales or structured questions | Neural signal quality or objective risk |
| Use difficulties and needs | Semi-structured interviews, observation, diaries | Population incidence or causal effects |
| Long-term acceptance and use | Actual sessions, dropout, maintenance, longitudinal interviews | Clinical benefit for all target users |

If participants have severe motor, speech, visual, or cognitive limitations, non-leading response methods suited to their abilities should be provided, and whether the report is self-report, assisted input, or proxy report should be recorded. This node does not set clinical inclusion, treatment, or stimulation protocols; user research must follow applicable ethics, informed consent, and privacy protection.

## Basic Principles

### 1. What SUS Measures and Its Original Structure

Brooke's 1996 chapter introduced SUS. The original scale has ten statements answered on a five-point agreement scale from 1 to 5; odd items are positively worded and even items negatively worded. The original text specifies administering it after using the system being evaluated and before discussing or summarizing feedback, then aggregating the overall score (Brooke, 1996, SUS).

The table below is a Chinese conceptual summary of the items and is **not a validated complete Chinese version of the questionnaire**, nor does it provide a substitute self-made translation of the original scale. Formal administration should select a validated complete scale version suited to the target language and retain its wording and scoring method.

| Item | Main concept involved | Original direction |
| --- | --- | --- |
| 1 | Willingness to use repeatedly in the future | Positive |
| 2 | Unnecessary complexity | Negative |
| 3 | Ease of operation | Positive |
| 4 | Dependence on technical support | Negative |
| 5 | Sense of functional integration | Positive |
| 6 | Insufficient consistency | Negative |
| 7 | Ease for others to learn | Positive |
| 8 | Sense of cumbersomeness in use | Negative |
| 9 | Confidence in use | Positive |
| 10 | Learning burden before starting to use | Negative |

The ten original items jointly form the overall score. A single item response cannot be interpreted as a validated independent clinical scale; for example, item 4 is not a caregiver burden scale, and item 9 is not a complete measure of trust in device safety. Item-level distributions can help identify further interview leads, but items should not be arbitrarily added, removed, or mixed with self-made questions into the SUS total score.

### 2. Original Scoring Formula and Worked Example

Let the raw response to item $i$ be $r_i\in\{1,2,3,4,5\}$, where 1 is strongly disagree and 5 is strongly agree. The scoring contribution of each item is

$$
c_i=\begin{cases}
r_i-1,&i\in\{1,3,5,7,9\},\\
5-r_i,&i\in\{2,4,6,8,10\}.
\end{cases}
$$

The total score is

$$
SUS=2.5\sum_{i=1}^{10}c_i.
$$

The contribution ranges from 0–4, the total score from 0–100, and an individual's complete scale increases in steps of 2.5 points. A score of 100 is the highest possible scale score, not 100% user satisfaction, nor a task success rate.

Teaching example (not real participant data):

| Item | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Raw response | 4 | 2 | 5 | 2 | 4 | 2 | 4 | 1 | 4 | 2 |
| Adjusted contribution | 3 | 3 | 4 | 3 | 3 | 3 | 3 | 4 | 3 | 3 |

The contributions sum to 32, giving SUS=80. When all responses are 3, the total score is 50; when all responses are 5, the total is also 50, not 100, because negatively worded items must be reverse-scored. Note that "all responses identical" may suggest straight-lining, but participants cannot be automatically excluded on that basis alone.

The original Brooke guidance states that if a respondent feels unable to answer an item, they should choose the middle point of the scale themselves. This differs from a researcher later filling all unanswered values with 3: the latter is missing-data handling and may change results. Missing-response handling, reasons, and the completion denominator should be preset, and imputation must not be done without explanation. If an all-positive rewritten version, a simplified version, or another language version is used, its direction and validation basis must be checked for that version; the original reverse scoring must not be applied mechanically.

### 3. Score Interpretation and Reference

SUS is a composite scale with a standardized range, not a percentage, clinical efficacy measure, or absolute pass threshold. Bangor et al. showed that empirical data can be used to help interpret scale scores and descriptive ratings (Bangor et al., 2008, Int J Hum Comput Interact). The empirical reference distribution is affected by product type, users, tasks, experience duration, and collection method.

The commonly cited reference of about 68 points comes from an empirical norm for general system usability and is not a qualification cutoff specified by original SUS or a medical device certification line. This round did not obtain the full original distribution of that particular normative sample, so 68, 70, or 80 are not set as universal BCI qualification criteria. If a trial specifies a SUS target for a project in advance, it should state the basis for the target, the comparison object, the intended population, and the relationship to actual use.

An individual score of 80 differs from a system's overall mean of 80; the latter also depends on sample, missingness, and role composition. A mean difference of 5 points between two systems cannot automatically be interpreted as a clinically important difference. Effect sizes, intervals, paired designs, user preferences, and specific task evidence are needed.

### 4. Reliability, Validity, and Language Applicability of the Scale

[[TBF-BS/EN/04_Evidence and Reasoning/Evidence Quality/Reliability|Reliability]] evaluates the consistency of score measurement and is not equivalent to validity or actual safety. The common internal-consistency Cronbach's alpha is expressed as

$$
\alpha=\frac{K}{K-1}\left(1-\frac{\sum_{i=1}^K s_i^2}{s_{\rm total}^2}\right).
$$

$K=10$ corresponds to the full SUS; $s_i^2$ is the variance of items scored in the same direction, and $s_{\rm total}^2$ is the variance of the total. This quantity depends on the sample, item correlations, and the measurement model, and cannot be computed when variance is zero. High alpha does not prove unidimensionality, measurement equivalence across groups, or clinical validity; a scale cannot be called standard SUS merely because difficult items were deleted to raise alpha.

Chinese SUS already has translation, revision, and psychometric research (Wang et al., Chinese SUS, DOI 10.1080/10447318.2019.1700644). This round verified the publisher title and abstract excerpts but did not obtain the complete validated items, psychometric results for each subgroup, or validation in the target BCI population, so no so-called "official Chinese version" is provided here. In populations with severe motor, speech, or cognitive impairment, comprehension of item wording, answerability, and measurement applicability should be separately confirmed.

If input assistance is used, it is necessary to distinguish researchers reading options verbatim, participants selecting by themselves through alternative communication, and caregivers judging on their behalf. The first two may still be self-report; the third is proxy report and should not be merged with self-assessment without a marker. The BCI being evaluated should not be the only response tool, otherwise those who fail to control it may be unable to express negative experience, creating selection bias.

### 5. Measurement Design for BCI User Roles and Contexts

| Role | Possible concerns |
| --- | --- |
| Patient/primary user | Preparation burden, fatigue, sense of control, expression success, error recovery |
| Caregiver | Setup, daily support, device anomalies, time burden, communication collaboration |
| Therapist/clinician | Patient selection, calibration, state recognition, workflow, and records |
| Technical support staff | Configuration, fault localization, maintenance, and version management |

Participants can evaluate different scopes of use of the same system, but this must be defined in advance: for example, patients evaluate the communication application, caregivers evaluate preparation and maintenance, and therapists evaluate the clinical operation interface. Scores from different roles should not be directly mixed into one group mean. If an overall service experience must be aggregated, the weights and interpretation purpose must be stated.

Actual trial conditions, device and model versions, whether operational assistance was provided, training duration, task difficulty, success and failure, and the actual number of trial uses should be recorded. User ratings from a laboratory that provides continuous technical help cannot represent completely independent home use. A single trial may be affected by novelty effects; long-term use may be affected by disease changes and proficiency.

### 6. Principles of Semi-Structured Interviews

Semi-structured interviews use shared research topics and open questions as a framework, allowing non-leading follow-up based on participants' actual experience. They are suitable for exploring the reasons behind system evaluations, unknown difficulties, and usage goals, not for calculating clinical event incidence from the number of interviewees.

Epistemology and analytic approach should first be made explicit. Thematic analysis can organize shared meanings and differences across interviews; grounded-theory coding emphasizes developing concepts and relationships from data; framework analysis can form a matrix around research questions. Quality criteria of different analytic traditions cannot be mixed arbitrarily. Braun and Clarke's thematic analysis paper provides a systematic approach to qualitative analysis; COREQ is a 32-item reporting checklist for interviews and focus groups, not a research quality score (Braun & Clarke, 2006, Qual Res Psychol; Tong et al., 2007, Int J Qual Health Care).

Sample selection may use purposive sampling to cover target users' abilities, experience, different use environments, and typical difficulties. The number of interviews depends on the research question, sample diversity, data richness, and the analytic approach adopted; there is no universal "five interviews are enough" or "reaching a certain number guarantees saturation." Feedback from those who could not use the technology, those with low satisfaction, and those who withdrew should be included within ethical limits, avoiding interviewing only successful users.

### 7. Combining User Interviews with Behavioral Observation

Interviews report participants' perspectives, interpretations, and memories. They do not necessarily match actual events completely; users may not know whether a particular system judgment was wrong, and may attribute device problems to their own ability. Objective records can help locate difficulties but cannot negate genuine subjective experience.

| Behavioral evidence | Interview evidence | Combined interpretation example |
| --- | --- | --- |
| Long preparation time | Believes the device is easy to use | Users accept preparation cost, but caregiver burden still needs quantification |
| Task completed but requires multiple assistance episodes | Relatively high subjective confidence | Satisfied with support, but does not indicate independent usability |
| High average decoding score | Reports that false triggers are disturbing | Average performance masks low-frequency but important problems |
| Rarely starts the device voluntarily | Subjectively still finds it valuable | Environment, backup tools, fatigue, or support limits use |
| Clear usage error | User did not notice | Requires independent human-factors risk review |

Therefore, it is recommended to link task logs, SUS, interviews, and assistance records by session ID. Reports can use a joint display to place quantitative trends alongside qualitative themes, retaining contradictory results rather than selecting only interviews that explain high scores.

## Implementation Workflow and Key Parameters

### 1. Design and Administration

1. Clarify the research purpose, the boundary of the system being evaluated, the context of use, roles, and comparison conditions.
2. Fix the SUS language version, administration time point, real tasks, available assistance, and missing-data handling.
3. Under approved conditions, let users actually experience the system, and independently record task results, errors, time, workload, and assistance.
4. Collect SUS before discussion or summary, save raw responses, and do not hint before answering that "this system performs very well."
5. Conduct interviews according to a neutral outline, and save authorized audio recordings or suitable written records and necessary context.
6. Complete scoring, statistics, qualitative analysis, and joint interpretation; form improvement items, responsibilities, and a retest plan.

For within-participant studies comparing two devices, the order of use can be balanced and learning, fatigue, and carryover recorded; if users are already proficient with one device while the other is experienced only briefly, familiarity should be treated as an explanatory factor, and the score difference cannot be attributed entirely to design. Researchers should avoid, as far as possible, suggesting expectations to users' evaluations.

### 2. Semi-Structured Interview Outline (Original Example)

| Topic | Open-ended question |
| --- | --- |
| Actual goal | What would you most like to accomplish with this system today? |
| Workflow | Can you recall the process from getting ready to finishing the task? |
| Difficulties | Which step is most effortful? What happened at that time? |
| Support | Which steps need others' help? How would you like to receive help? |
| Feedback | How do you know the system understood your intention? Were there times of uncertainty? |
| Anomalies | When errors, disconnections, or unexpected feedback occur, how do you understand the situation at that time? |
| Daily use | In real life, what conditions would make you use it or not use it? |
| Value and choice | Compared with existing tools, which aspects suit you better? Which do not? |
| Improvement | If you could change one thing, what would you choose? |

The outline is not a SUS item, nor a formal validation question for safety-critical knowledge tasks. Follow-ups should be based on users' specific experiences, should not lead them to attribute faults to themselves or the device, and should not promise unproven treatment outcomes. Participants may decline to answer; when rest or alternative communication is needed, the relevant adjustments should be recorded.

### 3. Qualitative Analysis and Traceable Records

One workflow suitable for thematic analysis: familiarization with data and memos → initial coding → generating candidate themes → reviewing and revising against all data → defining theme meanings and boundaries → reporting with supporting evidence excerpts. Researchers must state which thematic analysis tradition is adopted and their role in it. Different research designs have different requirements for multiple coders, consensus, and reflexivity; coder agreement rates are not treated as a mandatory validity proof for all qualitative research.

It is recommended to preserve original interview IDs, times, languages, transcript versions, code or theme versions, interpretive memos, and links to task events. Quotations require anonymization and appropriate authorization; in small-scale rare-disease and implant studies, even without names, individuals may be identifiable through device, disease course, or specific stories. Share only necessary excerpts and follow data-use constraints.

### 4. SUS Data Structure and Scoring Code

```python
def score_sus(items):
    if len(items) != 10 or any(x not in (1, 2, 3, 4, 5) for x in items):
        raise ValueError("Requires ten valid original SUS responses.")
    return 2.5 * sum(
        x - 1 if i % 2 == 0 else 5 - x
        for i, x in enumerate(items)
    )
```

This function is only for responses that are complete, in the original direction, and coded 1–5. Missing items should be handled separately according to a preset plan; missing values must not be forced to the midpoint. This node uses a teaching score for arithmetic checking and does not perform real participant data analysis.

Suggested fields per administration: `participant_id`, `role`, `session_id`, `system_build_id`, `task_id`, `language_version`, the ten raw responses, `administration_mode`, `assistance`, `missing_reason`, `score`, `assessment_time`. Record role and self/proxy status; do not store unnecessary identity information in ordinary logs.

## Performance Evaluation and Quality Control

### 1. Quantitative Summary

For complete, independent participants, the SUS score $S_i$ can be reported as the mean $\bar S=n^{-1}\sum_i S_i$, with standard deviation, interval, and distribution. If independence and suitable approximation hold, the t interval for the mean is

$$
\bar S\pm t_{n-1,0.975}s/\sqrt n.
$$

SUS is bounded and discrete; small samples may be skewed or show ceiling effects, so normal approximation cannot be assumed always adequate; medians, quartiles, individual scatter, and appropriate resampling can be combined. Repeated measurements of the same person should use paired or repeated-measures analysis, not treat each session as an independent patient. When comparing A and B, first compute each user's difference, then estimate the difference and interval; if not a paired design, use an appropriate independent-groups method.

Report the number of valid administrations, non-completions, dropouts, inability to use the system, and proxy reports. A scale missing users who failed may overestimate overall satisfaction; all who did not complete the trial cannot be treated as having "no opinion."

### 2. Qualitative Quality and Mixed Methods

| Dimension | Content to check |
| --- | --- |
| Recruitment | Coverage of target roles, experience, functional limitations, and dropouts |
| Administration | Language version, task, time point, assistance, and raw responses |
| Interview | Neutral questions, complete records, interviewer role, and consent |
| Analysis | Evolution of codes/themes, counterexamples, interpretive basis, and reflexivity |
| Triangulation | Comparison of task logs, user reports, and other observations |
| Improvement | Correspondence of problems to design, risks, responsibilities, and follow-up validation |

The frequency of qualitative themes does not automatically represent population prevalence; rare problems may also carry major risk. Safety-critical problems should be transferred to use-related risk analysis and not offset by a high mean SUS. Formative iteration can be carried out for general design problems; if changes affect safety-critical tasks, corresponding human-factors validation and regression are needed.

## Relation to Brain–Computer Interfaces

SUS and interviews extend BCI research from merely optimizing algorithm scores to real use burden, confidence, sense of control, accessibility, assistance needs, and long-term acceptance. For people with severe motor impairment, the most valuable system may not be the fastest in the laboratory, but must be compared with existing assistive communication methods and actual needs. For therapeutic BCI, satisfaction does not equal treatment effect; for implanted devices, short-term subjective ease of use does not equal long-term safety, maintainability, or favorable risk–benefit.

## Representative Studies and Reproduction Information

### 1. Original SUS and Chinese Measurement

The original (Brooke, 1996, SUS) chapter is publicly accessible; PDF images of pages 4–5 have been verified for the ten-item structure, original directions, and scoring instructions; this node uses conceptual summaries rather than reproducing the full text. The publisher abstract of Bangor's 2008 empirical study has been verified, but its normative distribution has not been fully recomputed, so no unconfirmed rating intervals are provided (Bangor et al., 2008, Int J Hum Comput Interact). The DOI of the Chinese translation study has been located; the specific questionnaire text and measurement equivalence evidence for BCI patients have not been verified.

### 2. Comparison with Eye-Tracking Assistive Communication

(Pasqualotto et al., 2015, Neurorehabil Neural Repair) compared BCI and eye-tracking spelling interfaces in people with severe motor impairment. The study included four sessions, with each participant performing three spelling tasks, and evaluated usability and workload at the end of sessions. The abstract reports higher SUS and information transfer rate for the eye-tracking modality, with a paired Wilcoxon statistic for SUS of T=12.50, P=0.035. It supports comparing genuine alternatives in appropriate populations and tasks, but does not mean eye tracking is suitable for all patients or that all BCI have poorer subjective experience. Indexed abstract excerpts were verified; the direct full text was restricted, and participant numbers, complete means, and effect intervals were not checked.

### 3. Qualitative Interviews with BCI Users for Medical Purposes

(BCI interview study, 2020, BMC Med Ethics) studied people using BCI for medical purposes through nine semi-structured interviews. The study found specific experiences of users regarding active control, social participation, and self-understanding, alongside technical and emotional complexities. It is interpretive qualitative evidence, not a quantitative SUS trial or a population incidence of use problems. The official publisher and PubMed abstract and DOI were verified; the author list and the full coding process remain to be further checked, located using the title and DOI. The original anonymized materials were not obtained.

### 4. Long-Term Evidence from Home Use

(Wolpaw et al., 2018, Neurology) studied home use of EEG BCI by people with ALS, with observation up to 18 months. The abstract reports that patients and caregivers considered benefits to outweigh burden; this is not a SUS score and cannot be converted into SUS or a proportion of independent use without assistance. Home deployment, training, and dropout indicate that beyond laboratory usability, maintenance, support, and actual use data are still needed. The official abstract search and DOI were verified; use rates and dropout reasons were not recomputed case by case.

## Applicability Limits and Failure Conditions

- A SUS score is not a percentage accuracy, workload, clinical benefit, or medical device qualification.
- Changes in language, item direction, administration time point, and assistance mode may affect comparability.
- Unvalidated translations, abridged or modified versions, or unexplained imputation must not be passed off as the standard scale.
- Small samples, dropout, proxy responses, learning, and novelty effects limit interpretation.
- User interviews are contextualized evidence and do not represent population event incidence.
- Subjective evaluation cannot replace critical-task observation, human-factors risk control, and formal validation.

To be supplemented: the full text of the target Chinese version and psychometric evidence, BCI patient-specific references, per-person raw study data, and cross-role and long-term mixed-methods research. No real user interviews or questionnaire surveys were conducted.

## Related Nodes

Medical device usability engineering and human-factors validation; multicenter clinical trial design; adverse event and risk–benefit assessment; closed-loop online debugging; long-term implant reliability testing. Wikilink targets and vault-wide archiving to be verified.

## References

| In-text citation | Authors/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Brooke, 1996, SUS)|Brooke J. SUS: A quick and dirty usability scale|1996, Usability Evaluation in Industry|<https://germanupa.de/sites/default/files/2021-12/brooke1996sus.pdf>|Original scale chapter|PDF pages 4–5 image-verified; ten items and scoring, administration time point |
| (ISO, 9241-11:2018)|ISO. Ergonomics of human-system interaction — Part 11: Usability: Definitions and concepts|2018|<https://www.iso.org/standard/63500.html>|International standard|Official scope and public terminology citation; full clauses not obtained |
| (Bangor et al., 2008, Int J Hum Comput Interact)|Bangor A, Kortum PT, Miller JT. An Empirical Evaluation of the System Usability Scale|2008|<https://doi.org/10.1080/10447310802205776>|Empirical scale study|Publisher abstract; normative distribution not recomputed table by table |
| (Wang et al., Chinese SUS, DOI 10.1080/10447318.2019.1700644)|Wang Y et al. Chinese System Usability Scale: Translation, Revision, Psychological Measurement|2019 online record|<https://doi.org/10.1080/10447318.2019.1700644>|Cross-cultural scale study|Publisher abstract; complete Chinese version, volume/issue and specific patient validation to be verified |
| (Braun & Clarke, 2006, Qual Res Psychol)|Braun V, Clarke V. Using thematic analysis in psychology|2006|<https://doi.org/10.1191/1478088706qp063oa>|Qualitative methodology paper|Publisher title and abstract; method workflow is a synthesized description |
| (Tong et al., 2007, Int J Qual Health Care)|Tong A, Sainsbury P, Craig J. Consolidated criteria for reporting qualitative research (COREQ): a 32-item checklist for interviews and focus groups|19(6):349–357|<https://doi.org/10.1093/intqhc/mzm042>|Reporting guideline|Formal literature record; interviews and focus-group reporting |
| (Pasqualotto et al., 2015, Neurorehabil Neural Repair)|Pasqualotto E et al. Usability and [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Neural Representation and Cognitive Behavior/Workload\|Workload]] of Access Technology for People With Severe Motor Impairment: A Comparison of Brain-Computer Interfacing and Eye Tracking|2015|<https://pubmed.ncbi.nlm.nih.gov/25753951/>|Human comparison study|Indexed abstract; SUS and ITR comparison, full text restricted |
| (BCI interview study, 2020, BMC Med Ethics)|What is it like to use a BCI? – insights from an interview study with brain-computer interface users|BMC Med Ethics 21:2, 2020|<https://doi.org/10.1186/s12910-019-0442-2>|Original human qualitative study|Abstract, publisher search; 9 interviews; original materials not obtained |
| (Wolpaw et al., 2018, Neurology)|Wolpaw JR et al. Independent home use of a brain-computer interface by people with amyotrophic lateral sclerosis|2018|<https://doi.org/10.1212/WNL.0000000000005812>; <https://pubmed.ncbi.nlm.nih.gov/29950436/>|Human home-use study|Indexed abstract; up to 18 months, benefits and burden, not SUS |
