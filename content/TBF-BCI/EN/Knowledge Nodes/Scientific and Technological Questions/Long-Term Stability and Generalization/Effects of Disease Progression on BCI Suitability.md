---
publish: true
type: question
title: "How Does Disease Progression Affect BCI Suitability?"
description: "Organizes how progressive neurological diseases, post-stroke recovery stages, and short-term clinical-state changes affect the need for, operability of, signal stability of, risk–benefit balance of, and continued use of brain–computer interfaces, clarifying the basis for reassessment through longitudinal human studies and rehabilitation evidence."
aliases: []
review_status: needs_review
agent: GPT-6.2
---

# How Does Disease Progression Affect BCI Suitability?

> **Core question:** When a patient's neurological disease progresses, function gradually recovers after injury, or clinical status fluctuates, how do the functional needs, operability, relative benefit, and risks of a brain–computer interface (BCI) change? Which studies support dynamic adaptation by disease course, and which are still insufficient to determine the optimal timing of initiation, transition, or discontinuation?

## Why It Matters?

Meeting initial research eligibility criteria or demonstrating operability at first assessment does not mean that long-term suitability remains unchanged. Progressive disease may gradually render conventional assistive technology unusable and increase the relative value of a BCI; but disease may also alter neural activity, cognitive and sensory abilities, physical tolerance, or care conditions.

Long-term follow-up of a patient with amyotrophic lateral sclerosis (ALS) and an implanted communication BCI documented this two-directional change: as eye-control ability declined, the person's reliance on the BCI increased; years later, BCI reliability declined and use eventually stopped (Vansteensel et al., 2024, N Engl J Med).

For stroke rehabilitation, time since injury also affects the interpretation of natural recovery versus intervention effects. Results from trials at different disease stages cannot be extrapolated directly to other stages without comparison (Bernhardt et al., 2017, Int J Stroke; Liang et al., 2026, Clin EEG Neurosci).

## Scope of the Question and Operational Definitions

This node focuses on changes in suitability over time in adult clinical BCIs, drawing mainly on evidence from ALS assistive communication and post-stroke upper-limb rehabilitation. Relatively stable conditions such as chronic spinal cord injury are used for conceptual comparison; stage-specific efficacy for those conditions was not systematically verified in this round. Short-term fatigue, acute illness, and caregiving changes can affect use but should not automatically be classified as irreversible disease progression.

This node does not repeat the full initial patient-selection criteria, nor does it provide disease-stage diagnosis, surgical-timing recommendations, clinical medication plans, or a universally applicable reassessment schedule.

| Term | Operational convention |
| --- | --- |
| Disease course | Change over time in symptoms, function, and other clinical states after onset of disease or injury |
| Disease progression | Development over time of disease-related impairment or functional deficit, without assuming all functions change synchronously |
| Recovery phase | Clinical or research stage described by time since injury and the recovery process |
| State fluctuation | Functional, attentional, fatigue, or health state that may change or be reversible over a short period |
| Feature matching | Evaluation of the correspondence between patient abilities and needs, and device operating requirements and support conditions |
| Dynamic suitability | Match among a specific patient, device, purpose, and environment changing over time; node-level analytical term |
| Incremental benefit | Additional function or life value provided by a BCI relative to other options available to the patient at that time |
| Reassessment and adaptation | Re-evaluating needs, device configuration, alternatives, or conditions for continued use according to a new state |
| Competing event | An event that affects the occurrence or observation of the target event, such as death precluding subsequent use in a long-term study |

Based on Pitt & Brumberg, 2018, Am J Speech Lang Pathol; Van Damme et al., 2024, Eur J Neurol; Bernhardt et al., 2017, Int J Stroke; Wolpaw et al., 2018, Neurology. These are node-level operational definitions; disease stages, research eligibility, and specific device indications must be verified separately.

## Established Understanding and Main Explanations

### 1. Disease Course Affects Suitability Through Multiple Dimensions

| Dimension of change | Situations that may increase BCI value | Situations that may limit use |
| --- | --- | --- |
| Motor and speech ability | Conventional switches, speech, or eye control gradually fail | Task-related neural activity or residual output becomes difficult to sustain |
| Sensory ability | New accessible input channels are needed | Visual or auditory changes affect corresponding stimulation or feedback |
| Attention and cognition | A suitable interface can support existing communication needs | Changes in attention, language comprehension, or executive function affect specific tasks |
| Physical and medical state | Patient goals require less physical operation | Fatigue, respiratory problems, acute illness, or surgical risk affect tolerance |
| Functional recovery | Training offers opportunities for further functional improvement | As residual impairment eases, the incremental value of the original device may decline |
| Environment and support | New assistance or professional services expand opportunities for use | Disease changes push caregiver or service demands beyond available resources |

This table is a synthesis based on the feature-matching framework, ALS management guidelines, and long-term home studies; it does not mean independent causal-effect estimates exist for every factor (Pitt & Brumberg, 2018, Am J Speech Lang Pathol; Van Damme et al., 2024, Eur J Neurol; Wolpaw et al., 2018, Neurology; Vansteensel et al., 2024, N Engl J Med).

Therefore, disease severity and BCI suitability do not have a validated universal monotonic relationship. Functional needs may rise while operability or opportunities for use decline; conversely, functional improvement may enable the patient to use a simpler assistive solution.

### 2. Progressive Disease: Increasing Need Does Not Guarantee Sustained Control

Motor, speech, and other clinical functions in ALS may change as the disease develops. Because a BCI does not depend on conventional voluntary muscle output, it may provide additional value when traditional communication methods gradually fail.

However, progression is not limited to peripheral motor output. The attention, language, sensory, motor-intent, and related neural signals required by the patient may also be affected to varying degrees. Whether a specific BCI channel can be maintained over the long term must be determined by direct recording and functional testing, not inferred from the diagnosis or from a global functional scale alone (Silvoni et al., 2013, ALS FTD; Vansteensel et al., 2024, N Engl J Med).

### 3. Recovery Course: Natural Recovery, Co-Treatment, and BCI Effects Must Be Separated

Post-stroke changes in physical function may include natural recovery, behavioral compensation, rehabilitation therapy, and other factors. If training starts early, a before–after score change alone cannot identify the independent effect of the BCI. Functional improvement can still occur in the chronic stage, but chronic-stage effects cannot be taken directly as expected values for early stages.

Consensus in stroke-recovery research recommends recording time of onset, intervention start and end times, and outcome follow-up times. Grouping by disease course helps explain differences between studies but is not a direct measure of any individual patient's neuroplasticity or treatment potential (Bernhardt et al., 2017, Int J Stroke).

### 4. Short-Term Fluctuations Must Be Distinguished from Lasting Change

A failed operation on one occasion may be related to fatigue, acute illness, posture, stimulus-presentation conditions, or available assistance, rather than representing neural degeneration. A longitudinal home study showed that hospitalization, illness changes, and absence of a helper could all reduce actual use (Wolpaw et al., 2018, Neurology).

Evaluation should distinguish:

- Abnormal performance in one or a few sessions;
- Functional or signal changes that persist on repeated testing;
- Changes in device hardware, software, or calibration state;
- Changes in patient goals, preferences, or use environment.

These categories may coexist. This node recommends treating them as attribution-check questions rather than automatically assigning a cause from any single performance change.

### 5. Incremental Value Should Be Evaluated Against Alternatives Available at the Time

Even if a device's technical performance stays constant, its relative clinical value may change as the availability of other communication or motor-assistive technologies changes. Conversely, when decoding accuracy declines, meaningful functional value may remain as long as the patient lacks other effective options.

The ALS case reported by Vansteensel and colleagues illustrates increasing reliance on a BCI after existing eye-control equipment failed (Vansteensel et al., 2024, N Engl J Med). This phenomenon does not imply that one should wait until a patient has lost all other functions before discussing a BCI, nor does it prove that earlier implantation necessarily yields greater net benefit. Such decisions must also account for uncertainty about surgery, training, disease progression, and ongoing services.

## Key Studies and Evidence

### 1. ALS Progression and Stability of Communication Skills: Positive Evidence from a Longitudinal Study

Silvoni et al. (2013) studied the relationship between BCI communication skills and disease progression in people with ALS, initially enrolling 24 patients with a planned 3-year follow-up, assessing both the ALS Functional Rating Scale–Revised (ALSFRS-R) and BCI communication skills.

No significant relationship was found between BCI communication skills and disease progression, and BCI skills were maintained among those who received later evaluations. However, only 3 patients completed the 3-year follow-up.

(Silvoni et al., 2013, ALS FTD)

This supports the possibility that some patients maintain BCI control while motor function declines, and is a counterexample to the claim that worsening disease necessarily causes immediate BCI failure. With only 3 long-term completers, however, selection and loss-to-follow-up limitations are substantial; failure to detect an association does not prove disease progression has no effect. The study examined the course before entering a locked-in state and does not represent all fully locked-in patients.

ALSFRS-R describes overall clinical function and is not a BCI-specific ability scale. A total score cannot directly determine decoding performance or timing of use. This round verified the PubMed abstract and bibliographic record; detailed reasons for attrition, individual curves, and statistical models were not independently re-checked.

### 2. Non-Invasive Home Use: Disease Progression Shapes the Actual Use Path

Wolpaw et al. (2018) studied an electroencephalography (EEG)-based home communication BCI in people with late-stage ALS, with planned observation of up to 18 months.

| Stage or event | Number in original study |
| --- | ---: |
| Signed consent | 42 |
| Met study eligibility | 39 |
| Underwent operational assessment | 37 |
| Able to use the BCI and advanced to the next stage | 28 |
| Received home equipment | 27 |
| Completed training and became a home user | 14 |
| Left during the study because of death or rapid disease progression | 12 |
| Left because of declining interest | 6 |

(Wolpaw et al., 2018, Neurology, Abstract and text related to Fig. 2)

Of the 28 who could operate the BCI, 14 did not enter home use: 9 because of death or rapid disease progression, 4 because of BCI limitations, and 1 lost to follow-up. The 14 home users were observed for 2–17 months, after which worsening illness, death, loss of a helper, and switching to other devices also occurred.

This shows that clinical and environmental constraints remain even after passing an initial operability assessment. The 12/42 figure is the proportion who left the entire study because of death or rapid disease progression, not the probability that all ALS patients lose BCI operability at a given disease duration. Reasons for withdrawal are not equivalent to causes of technical failure.

This round verified PubMed and PMC abstracts and the text on participant flow; individual disease courses and use logs were not re-analyzed.

### 3. Implanted Communication BCI: Multi-Year Benefit and Later Loss of Function

Vansteensel et al. (2024) reported long-term follow-up of a case first described in 2016. The patient used an implanted communication BCI to initiate communication at home.

| Observation stage | Description in original study |
| --- | --- |
| Initial period | BCI used mainly in situations where eye-control technology could not work well |
| As disease progressed | Eye-control ability declined and BCI use increased |
| Beyond 3 years | BCI was the only communication technology used, and the means of actively alerting caregivers |
| About 6 years after implantation | Control reliability and actual amount of use gradually declined |
| 7.5 years after implantation | Use discontinued |

(Vansteensel et al., 2024, N Engl J Med, Summary and Discussion)

The study found no clear signs of hardware failure and observed declining neural-signal amplitude together with imaging showing progressive atrophy. The authors considered disease-related neurodegeneration a possible explanation for the later loss of function, while retaining other explanations.

Signal behavior across different tasks recorded at the same electrodes was not entirely consistent, which was one reason the authors considered pure hardware failure less likely. Absence of detected failure signs does not exhaust all device factors, and co-occurrence of imaging and signal changes cannot by itself prove a unique causal mechanism.

This case strongly supports the claim that suitability and relative value can change with disease course, but cannot prescribe an optimal implantation time or an average BCI lifespan for all patients with ALS. The initial 2016 report and the 2024 long-term follow-up concern the same patient and are not counted as independent cases. This round verified the journal's formal abstract, Discussion, and related PMC text.

### 4. Rapid Acquisition of Communication Does Not Equal a Verified Latest Use Stage

Card et al. (2024) reported an intracortical speech neuroprosthesis in a patient with severe ALS dysarthria. At first use, accuracy in a small-vocabulary condition reached 99.6%; after further training, the system maintained 97.5% accuracy over 8.4 months after implantation, supported self-paced conversation at about 32 words per minute, and accumulated more than 248 hours of conversation.

(Card et al., 2024, N Engl J Med)

This case supports the feasibility of a speech neuroprosthesis providing important communication relatively quickly in a specific patient whose signals remained usable. However, the trial did not compare implantation timing across disease stages, nor did it prove that all individuals who have completely lost motor output would achieve the same performance. Subsequent data and model training contributed to performance changes, so the result cannot be attributed solely to the patient's disease course.

This round verified the formal PubMed abstract; cumulative conversation was not interpreted as fully independent home-use duration, and not all error rates and support conditions were re-checked.

### 5. Stroke Course Grouping and Interpretation of Rehabilitation Research

The 2017 Stroke Recovery and Rehabilitation Roundtable (SRRR) consensus proposed describing recovery stages by time since onset and emphasized reporting intervention and measurement time points.

| Stage | Consensus time convention |
| --- | --- |
| Hyper-acute | 0–24 hours |
| Acute | 1–7 days |
| Early subacute | 7 days to 3 months |
| Late subacute | 3–6 months |
| Chronic | More than 6 months |

(Bernhardt et al., 2017, Int J Stroke)

This consensus provides a relatively consistent time framework for research reporting and notes that behavioral recovery changes may still appear years after stroke. Different biological processes and rates of functional recovery do not necessarily conform to fixed time boundaries. These stages are not unified BCI initiation, prohibition, or discontinuation time points, and cannot be used for staging other diseases.

This round verified the publisher's Timeline of stroke recovery text and staging in related European Stroke Organisation consensus online text. Boundary-day definitions across different guidelines were not compared item by item.

### 6. 2026 BCI-FES Meta-Analysis: Possible Differences in the Subacute Stage

Liang et al. (2026) included 12 randomized controlled trials (RCTs) and 619 patients with stroke, evaluating upper-limb rehabilitation effects of BCI-driven functional electrical stimulation (FES).

| Measure | Result in original abstract |
| --- | --- |
| Pooled mean difference on Fugl-Meyer Assessment of the Upper Extremity (FMA-UE) | 5.82 points |
| 95% confidence interval | 3.04–8.59 |
| Heterogeneity I² | 39% |
| Pooled mean difference in the subacute-stroke subgroup | 8.45 points |

(Liang et al., 2026, Clin EEG Neurosci)

The authors reported a larger average effect in subacute patients and overall moderate certainty of evidence, while noting that subgroup and training-parameter evidence was limited by the number of studies.

This is direct synthesized evidence that disease course may influence rehabilitation effect, but a larger subgroup mean alone cannot establish an independent statistical interaction between disease course and intervention effect. Baseline severity, co-treatment, training methods, and trial design may also differ between stage groups. This round did not obtain all subgroup comparisons or interaction tests, so it cannot conclude that the subacute stage is necessarily superior to the chronic stage, nor recommend an optimal training dose on this basis.

This round verified the PubMed and publisher's official-version abstracts; the paper was published online 15 April 2026 and in the formal issue in November.

### 7. Functional Improvement Is Still Possible in Chronic Stroke

Chen and Yun (2026) included 21 RCTs and 650 participants in a review of upper-limb BCI rehabilitation in chronic stroke, reporting a pooled FMA-UE mean difference of 2.50 (95% confidence interval 0.60–4.40; 95% prediction interval −2.52 to 7.22). The modified Barthel Index (MBI) improved on average, but the Action Research Arm Test (ARAT) did not reach statistical significance, and follow-up gains were not maintained.

(Chen & Yun, 2026, J Med Internet Res)

This supports the possibility of average functional improvement in the chronic stage while also indicating uncertainty in effect size, outcomes, and durability. Subtracting 2.50 from the 8.45 subacute subgroup mean of Liang et al. cannot be treated as a disease-course effect: the two reviews differ in intervention scope, study sets, and statistical methods, and their included studies may overlap.

This round verified the formal PubMed abstract and publisher bibliographic data. All forest plots, study overlap, and follow-up data were not independently re-checked, and no universally applicable optimal rehabilitation stage is determined.

### 8. Clinical Guidelines and Dynamic Feature Matching

The communication chapter of the 2024 European Academy of Neurology (EAN) ALS management guideline recommends, within multidisciplinary evaluation, continuously checking a patient's communication needs and ability to use augmentative and alternative communication (AAC), and providing appropriate equipment and professional support in a timely manner.

(Van Damme et al., 2024, Eur J Neurol)

The guideline also notes that comorbid cognitive problems such as frontotemporal dementia may affect decision-making capacity and require assessment by a professional team. The guideline does not state that all patients with ALS should receive a BCI, nor is it equivalent to indications for an implanted device; it provides clinical principles for adjusting communication support as the disease course changes.

The BCI feature-matching framework of Pitt and Brumberg (2018) specifically considers sensory, motor, motor-imagery, cognitive, literacy, medical, and external use conditions. Its examples are hypothetical cases, not prospectively validated prognostic models (Pitt & Brumberg, 2018, Am J Speech Lang Pathol).

This round verified the EAN publisher's communication chapter and PubMed bibliographic record, as well as the public abstract and related text of the feature-matching paper. Neither provides a cross-device unified screening score or reassessment interval.

### 9. How Can Existing Evidence Be Used for Dynamic Reassessment?

The following is an evidence-review synthesis for disease-course changes, presented as an application note for the studies above rather than a new clinical decision scale.

| Assessment dimension | Longitudinal data to compare | Situations warranting further checking |
| --- | --- | --- |
| Clinical course | Diagnosis, onset, severity and its change | New functional deficit or acute illness |
| Primary goals | Activities the patient actually wishes to preserve or improve | Original goal achieved or needs changed |
| Residual abilities | Communication, sensory, cognitive, and task-specific abilities | Original paradigm can no longer be adapted |
| Neural recordings | Signal quality, task-relevant information, device state | Sustained across-session decline or anomalous change |
| Actual control | Success rate, errors, assistance required, real tasks | Repeated failures or unreliable control |
| Alternative technologies | Capability, availability, and burden of current devices | A more suitable option appears, or the original option fails |
| Medical and risk status | Current state, surgical or long-term-use risks | Substantive change in risk–benefit balance |
| Support conditions | Home caregiving, training, technical and clinical services | Reduced opportunities for use or service interruption |
| Patient choice | Current preferences, understanding, decision-making capacity | Change in wishes or need for new communication support |

Based on Vansteensel et al., 2024, N Engl J Med; Wolpaw et al., 2018, Neurology; Van Damme et al., 2024, Eur J Neurol; Pitt & Brumberg, 2018, Am J Speech Lang Pathol.

For long-term studies, continued use, actual exposure duration, device state, and reasons for discontinuation should be recorded; death, rapid disease progression, and switching to alternative technologies cannot all be classified as BCI failure. Analyzing only follow-up completers may underestimate difficulties across the whole clinical path. Specific statistical analyses should handle loss to follow-up, death, and other competing events according to study objectives.

Reassessment may support continued use, interface or training adjustment, re-evaluation of device state, transition to another assistive technology, or discontinuation; no single indicator should decide automatically. Stopping or changing a clinically necessary device in particular requires attention to continuity of function and joint judgment by the patient and a professional team.

## Current Best-Supported Answer

1. **Disease course changes BCI suitability jointly through needs, operability, and risk–benefit.** Worsening impairment does not guarantee a one-way increase in relative value, nor does it mean the BCI must immediately fail.
2. **Control ability in progressive disease may be maintained or may decline later.** ALS longitudinal studies support long-term maintenance of skills in some patients, while a multi-year implanted case shows that loss of function can still occur after a period of increasing relative benefit.
3. **Rehabilitative BCIs require distinguishing disease stage from natural recovery.** Larger average effects may appear in subacute studies, and evidence of improvement also exists in the chronic stage, but different reviews and subgroups cannot determine an individual's optimal treatment timing.
4. **State fluctuations, device changes, and disease progression should be reviewed separately.** A single anomaly or a change on a global functional scale is insufficient to conclude that neural signals have failed or that suitability is permanently lost.
5. **Clinical suitability requires dynamic reassessment.** It should combine patient goals, residual abilities, alternative technologies, medical risks, and actual support conditions, rather than treating initial assessment or a single decoding accuracy value as a permanent conclusion.

Based on Silvoni et al., 2013, ALS FTD; Wolpaw et al., 2018, Neurology; Vansteensel et al., 2024, N Engl J Med; Liang et al., 2026, Clin EEG Neurosci; Chen & Yun, 2026, J Med Internet Res; Van Damme et al., 2024, Eur J Neurol.

The evidence in this round is insufficient to determine unified BCI initiation timing, disease-severity thresholds, reassessment intervals, or discontinuation criteria across diseases and architectures.

## Evidence Quality and Inference Boundaries

- Silvoni et al. is a small longitudinal study with only 3 three-year completers; absence of a significant association does not prove disease course has no effect for all patients.
- The Wolpaw home study is observational evidence for a specific non-invasive system, with marked selection and attrition; causal contributions of disease course, device burden, and caregiving support were not separately identified.
- The Vansteensel long-term study and the Card speech study are each single cases. The former supports a disease-course-related explanation but retains alternative mechanisms; the latter does not compare disease stages or optimal implantation timing.
- The stroke-recovery stage consensus is intended for research time reporting, not BCI indications. The syntheses by Liang and by Chen and Yun were verified only through abstracts and some publisher materials; complete subgroup interactions, study overlap, and long-term outcomes were not re-checked.
- The EAN guideline is a general clinical-management principle for ALS, and the feature-matching framework is a professional recommendation; neither is a validated predictive tool for long-term BCI suitability.
- Direct material in this round mainly covers adult ALS and stroke; stage-specific suitability evidence for multiple sclerosis, Parkinson's disease, spinal cord injury, pediatric populations, and disorders of consciousness was not comprehensively verified.
- Verification date 2026-12-08. This round used targeted search, not a systematic review, and does not constitute an individual medical indication or a judgment on treatment timing.

## Unresolved Questions

- Which longitudinal clinical indicators and neural-signal features can predict future BCI operability and actual functional value?
- In progressive diseases such as ALS, how can net benefit, surgical risk, and future communication needs be estimated for different initiation times?
- Under unified interventions and controls, are there reproducible differences in treatment effect across stroke recovery stages?
- How can the independent contributions of disease progression, chronic implanted state, model changes, and short-term fluctuations to performance decline be separated?
- How can a verifiable dynamic feature-matching and adaptation process be established while reducing the risk that a patient loses necessary communication ability because of device adjustment or discontinuation?

## References

| In-text citation | Author/organization, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Silvoni et al., 2013, ALS FTD) | Silvoni S, Cavinato M, Volpato C, et al. Amyotrophic lateral sclerosis progression and stability of brain-computer interface communication | Amyotrophic Lateral Sclerosis and Frontotemporal Degeneration 14(5–6), 390–396 | https://doi.org/10.3109/21678421.2013.770029 | Human longitudinal study | PubMed abstract; initially 24, 3 completers, skill stability and attrition limits |
| (Wolpaw et al., 2018, Neurology) | Wolpaw JR, Bedlack RS, Reda DJ, et al. Independent home use of a brain-computer interface by people with amyotrophic lateral sclerosis | Neurology 91(3), e258–e267 | https://doi.org/10.1212/WNL.0000000000005812 | Human home longitudinal study | Abstract and PMC flow text; progression, home use, and attrition |
| (Vansteensel et al., 2024, N Engl J Med) | Vansteensel MJ, Leinders S, Branco MP, et al. Longevity of a Brain–Computer Interface for Amyotrophic Lateral Sclerosis | New England Journal of Medicine 391, 619–626 | https://doi.org/10.1056/NEJMoa2314598 | Long-term single case | Formal abstract, Discussion, and PMC text; needs, neural signals, and long-term use changes |
| (Card et al., 2024, N Engl J Med) | Card NS, Wairagkar M, Iacobacci C, et al. An Accurate and Rapidly Calibrating Speech Neuroprosthesis | New England Journal of Medicine 391, 609–618 | https://doi.org/10.1056/NEJMoa2314132 | Human single-case study | Formal PubMed abstract; speech communication feasibility, not a disease-stage comparison |
| (Bernhardt et al., 2017, Int J Stroke) | Bernhardt J, Hayward KS, Kwakkel G, et al. Agreed definitions and a shared vision for new standards in stroke recovery research: The Stroke Recovery and Rehabilitation Roundtable taskforce | International Journal of Stroke 12(5), 444–450 | https://doi.org/10.1177/1747493017711816 | Expert consensus | Publisher text on recovery timeline; research staging, not BCI indications |
| (Liang et al., 2026, Clin EEG Neurosci) | Liang F, Chen X, Li B, Yang B. Brain-Computer Interface Combined with Functional Electrical Stimulation for Post-Stroke Upper Limb Motor Recovery: A [[TBF-BS/EN/04_Evidence and Reasoning/Research Design/Systematic Review\|Systematic Review]] and [[TBF-BS/EN/04_Evidence and Reasoning/Research Design/Meta-Analysis\|Meta-Analysis]] | Clinical EEG and Neuroscience 57(6), 529–541; online 2026-04-15 | https://doi.org/10.1177/15500594261441055 | Systematic review and meta-analysis | Formal abstract; 12 RCTs, 619 participants, subacute subgroup, interaction tests not re-checked |
| (Chen & Yun, 2026, J Med Internet Res) | Chen H, Yun G. Efficacy of Brain-Computer Interface Therapy for Upper Limb Rehabilitation in Chronic Stroke: [[TBF-BS/EN/04_Evidence and Reasoning/Research Design/Systematic Review\|Systematic Review]] and [[TBF-BS/EN/04_Evidence and Reasoning/Research Design/Meta-Analysis\|Meta-Analysis]] of Randomized Controlled Trials | Journal of Medical Internet Research 28, e79132 | https://doi.org/10.2196/79132 | Systematic review and meta-analysis | Formal abstract; chronic stroke, 21 RCTs, 650 participants, follow-up limits |
| (Van Damme et al., 2024, Eur J Neurol) | Van Damme P, Al-Chalabi A, Andersen PM, et al. European Academy of Neurology (EAN) guideline on the management of amyotrophic lateral sclerosis in collaboration with European Reference Network for Neuromuscular Diseases (ERN EURO-NMD) | European Journal of Neurology 31(6), e16264 | https://doi.org/10.1111/ene.16264 | Clinical guideline | Publisher communication chapter and general notes; ongoing AAC reassessment, not BCI-specific indications |
| (Pitt & Brumberg, 2018, Am J Speech Lang Pathol) | Pitt KM, Brumberg JS. Guidelines for Feature Matching Assessment of Brain–Computer Interfaces for Augmentative and Alternative Communication | American Journal of Speech-Language Pathology 27(3), 950–964 | https://doi.org/10.1044/2018\_AJSLP-17-0135 | Feature-matching framework | Abstract and PMC text; multidimensional ability matching, hypothetical cases rather than a predictive model |
