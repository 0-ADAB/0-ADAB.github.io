---
publish: true
type: question
title: Can bidirectional feedback improve functional control?
description: Synthesizes the effects of sensory feedback in bidirectional brain–computer interfaces on grasping, force control, object discrimination, and functional tasks, integrating comparisons with and without feedback in humans, motor-decoding interference, biomimetic encoding, and home-use studies of peripheral nerve prostheses to clarify net benefit and boundaries of clinical extrapolation.
aliases: []
review_status: needs_review
agent: GPT-6.2
---

# Can bidirectional feedback improve functional control?

> **Core question:** When a brain–computer interface (BCI) not only decodes motor intention but also returns effector or environmental state to the user as sensory feedback, can it improve actual functional control? In which tasks and metrics is this benefit expressed, and what limitations arise from system coupling, perception, and clinical evidence?

## Why Does It Matter?

Motor BCIs can enable patients to control a cursor, robotic arm, or other assistive device, but vision alone may be insufficient for timely judgments of contact, grip force, and object state. A 2021 human bidirectional cortical BCI study showed that adding artificial touch to existing visual feedback markedly shortened completion time on some robotic-arm tasks. (Flesher et al., 2021, Science)

However, sensory writing can also affect neural activity in motor cortex. In a 2023 human study using a specific transport task, continuous microstimulation instead increased the proportion of failures; biomimetic feedback could reduce this interference. (Shelchkova et al., 2023, Nat Commun)

Therefore, the net effect of feedback on the whole closed-loop system should be evaluated, rather than assuming that adding a sensory channel necessarily improves control.

## Scope and Operational Definitions

This node mainly discusses artificial somatosensory feedback driven by effector sensors or task state in motor BCIs, focusing on bidirectional systems composed of intracortical motor recording and primary somatosensory cortex (S1) stimulation. Peripheral nerve sensory prostheses are adjacent evidence, used to discuss control tasks and home use, but are not treated as direct proof of clinical effectiveness of intracortical BCIs.

This article does not discuss stimulation electrochemical safety thresholds, complete encoding algorithms, all non-invasive rehabilitation closed loops, or the overall clinical effects of auditory or visual prostheses.

| Term | Definition used in this node |
| --- | --- |
| Bidirectional BCI | A system that simultaneously acquires control-related information from the brain and delivers task-related stimulation information to the nervous system |
| Closed-loop control | Control behavior is continuously influenced by actual system state and feedback |
| Sensory feedback | Perceptible information about effector or environmental state, such as contact and force |
| Neural sensory feedback | Sensation elicited by direct neural stimulation; this article focuses on intracortical microstimulation (ICMS) |
| Feedback encoding | The process of converting sensor or task variables into spatiotemporal stimulation patterns |
| Functional control | Performing operations with practical functional meaning within a specified task, assistance conditions, and observation scope |
| Biomimetic feedback | Feedback constructed according to some spatiotemporal features of natural sensory neural activity |
| Net functional effect | The functional change of the whole system under feedback conditions relative to an explicit control, including possible improvement and interference |

The definitions draw on Flesher et al., 2021, Science; Shelchkova et al., 2023, Nat Commun; Greenspon et al., 2025, Nat Biomed Eng, and are operational definitions for this node.

Unidirectional motor-decoding systems can also form a behavioral closed loop through visual feedback. Therefore, "no ICMS" is not synonymous with "no feedback at all." The visual, auditory, residual sensation, automatic control, and human assistance retained in the control condition must be recorded.

## Current Understanding and Main Explanations

### 1. Bidirectional feedback influences control by supplementing task information

In a typical bidirectional cortical BCI, movement-related neural signals are decoded to drive an external effector; after sensors measure contact force or other states, these are converted by encoding into sensory cortex stimulation. The user continues to adjust movements according to the sensation and other feedback.

| Stage | Information or process | Factors that may affect control |
| --- | --- | --- |
| Motor decoding | Neural activity to motor commands | Decoding error, model changes, and stimulation interference |
| Effector | Robotic hand or virtual effector movement | Mechanical degrees of freedom, response, and automatic control |
| State sensing | Contact, force, and device state | Sensor error, range, and temporal response |
| Sensory encoding | State to stimulation patterns | Location matching, intensity discrimination, adaptation, and nonlinearity |
| User integration | Using artificial sensation and other information | Learning, comprehension, attention, and task demands |
| Subsequent adjustment | User updates movement | Overall latency, reliability, and opportunity to correct errors |

The table is an applied summary of human bidirectional BCI architectures and functional experiments (Flesher et al., 2021, Science; Shelchkova et al., 2023, Nat Commun; Greenspon et al., 2025, Nat Biomed Eng). It is not a conclusion that all sources of error in any system have been quantitatively established.

Whether feedback is valuable depends on whether the information matches task demands, can be delivered in a timely and reliable manner, and whether the user has the opportunity to use it. Improved closed-loop control cannot be assumed merely because touch is elicited.

### 2. Different tasks require different feedback information

| Task | Feedback information that may have direct value | Functional metrics to examine |
| --- | --- | --- |
| Contact confirmation | Whether the target is contacted and contact location | Time to adjust after contact, repeated grasping |
| Grasping and lifting | Force magnitude and whether the object is stable | Force error, slips, task completion |
| Deformable objects | Force and deformation-related information | Excessive deformation, damage, and success rate |
| Object discrimination | Force variation with movement, local tactile features | Recognition accuracy and confusion |
| Transport and placement | Object state and effector movement | Time, trajectory, failures, and placement accuracy |
| Daily use | Combinations of the above information with everyday tasks | Actual completion of activities, continued use, and burden |

Sources: Flesher et al., 2021, Science; Osborn et al., 2024, IEEE EMBC; Greenspon et al., 2025, Nat Biomed Eng; Schiefer et al., 2016, J Neural Eng.

This table is not a validated unified rating scale. Task speed, success rate, force control, and perceived benefit can change in different directions or to different degrees and must be reported separately.

### 3. Sensory encoding quality need not equal functional performance

Naturalistic sensation may help users understand feedback, but whether it is more effective than other discriminable cues requires comparison in actual control tasks. Hobbs et al. found that biomimetic stimulation was closer to real indentation percepts; the task results of Greenspon et al. showed that a specific multi-electrode biomimetic combination improved object compliance discrimination. (Hobbs et al., 2025, J Neural Eng; Greenspon et al., 2025, Nat Biomed Eng)

The former is a perceptual similarity result and the latter is a task discrimination result. The two cannot substitute for each other, nor can their shared direction alone justify asserting that naturalness itself causes all functional improvement. Spatial correspondence of feedback, discriminable levels, and simultaneously changed stimulation factors may all contribute to the results.

### 4. Stimulation may interfere with motor decoding

Stimulation may cause recording artifacts and may also alter motor cortex activity through genuine neural pathways. These two types of effects differ: the former is an acquisition and measurement issue, whereas the latter may exist even if electrical pulse artifacts can be removed.

Shelchkova et al. found that S1 microstimulation can evoke stimulation-related activity in motor cortex, part of which is time-locked to individual pulses and part of which varies with task and stimulation site. Such activity may affect neural signals originally used to infer movement intention. (Shelchkova et al., 2023, Nat Commun)

Therefore, when evaluating bidirectional feedback, both the effectiveness of the sensory channel and changes in motor control should be examined. Stronger sensation, longer stimulation, or more channels do not necessarily yield better net functional outcomes.

## Key Research and Evidence

### 1. Animal proof of concept: active exploration using artificial touch

O'Doherty et al. (2011) established a brain–machine–brain interface (BMBI) in two monkeys, using motor cortex recordings to control a virtual effector and delivering artificial texture information via S1 microstimulation when contacting virtual objects. The animals could search for and discriminate among three visually identical objects based on stimulation information.

(O’Doherty et al., 2011, Nature)

The study demonstrated the feasibility of acquiring additional task information through neural feedback during motor control. Animal behavior can validate discrimination performance, but it cannot directly assess human subjective naturalness or clinical benefit. The scope of verification was the PubMed abstract and publisher abstract; animal training parameters and success rates that were not rechecked are not reported.

### 2. Human bidirectional cortical BCI: faster speed with unchanged success rate

Flesher et al. (2021) converted robotic hand contact and grip-force sensor information into real-time S1 microstimulation in one tetraplegic patient. While retaining visual feedback, they compared robotic-arm functional performance with and without added artificial touch.

| Metric | Without ICMS | With ICMS | Interpretation |
| --- | ---: | ---: | --- |
| Median completion time of successful upper-limb function test trials | 20.9 s | 10.2 s | Shortened by 51.2%, P < 0.0001 |
| Median time from object contact to lift | 13.3 s | 4.6 s | Shortened by about 66%, P < 0.0001 |
| Number of objects transferred in two minutes, mean ± SD | 15.8 ± 3.8 | 17.8 ± 2.4 | Authors reported the difference did not reach statistical significance, P = 0.050 |
| Total successful trials | No significant change | No significant change | P = 0.83 |

(Flesher et al., 2021, Science, Table 1 and Figs. 2–3)

Time benefits occurred mainly in the grasp phase. The authors estimated that changes from contact to lift accounted for 88% of the overall time improvement. This is consistent with the interpretation that touch helps confirm grasp state, but does not imply equal improvement in all movement phases.

Completion-time statistics are based on successful trials and should be interpreted together with total success counts. The multiple trials came from the same participant, and the P values do not mean that an overall effect across patients has been established. The study used a specific robotic arm and control degrees of freedom; the results do not equal restoration of natural hand function, nor do they prove long-term independent home use.

This round verified the results and figure legend texts in the publicly available PMC main text; not all supplementary data were rechecked item by item.

### 3. Contact force feedback: object discrimination and reduced excessive deformation

Osborn et al. (2024) used S1 microstimulation to convey grip-force information while a robotic arm grasped objects of different stiffness in one patient with spinal cord injury implanted with cortical microelectrode arrays.

| Evaluation item | Results in the original conference paper abstract |
| --- | --- |
| Two-object discrimination using artificial touch alone | 92% correct |
| Three-object discrimination | 67% correct |
| Gentle grasping task with added artificial touch | Mean deformation 2.8 mm |
| Same type of grasping task without artificial touch | Mean deformation 8.7 mm |

(Osborn et al., 2024, IEEE EMBC)

These results indicate that the value of feedback may be expressed not only as speed but also as controlling contact force and reducing object deformation. The number of categories must be retained when reporting object discrimination accuracy; object deformation is also not a scale of patient physical function recovery.

This is a 2024 IEEE EMBC conference paper; this round verified the PubMed and author-institution repository abstracts, but the complete trial denominators, confidence intervals, and experimental condition details were not obtained. Therefore, the differences are not stated as established population-level efficacy, nor generalized to all objects or all patients.

### 4. Feedback interference: continuous stimulation may reduce functional control

Shelchkova et al. (2023) studied the effects of S1 microstimulation on motor cortex neural activity in humans. In the study's specific virtual-object transport task, the user controlled hand translation and grasping was triggered automatically by the system, to reduce the influence of different grasping movements on the comparison.

| Metric | No stimulation | Specific continuous stimulation |
| --- | ---: | ---: |
| Proportion of trials not completed within the specified 10 seconds | 12% | 38% |
| Transport path length (reported in the original paper) | 1.4 m | 4.6 m |

(Shelchkova et al., 2023, Nat Commun, Fig. 7 and Discussion)

The original P values for both comparisons were less than 0.001. This experiment shows that artificial-sensation-related neural activity may reduce motor decoding performance, constituting a direct counterexample to "feedback is always beneficial."

The authors further reported that biomimetic feedback emphasizing contact onset and offset while attenuating stimulation during sustained contact could reduce decoding interference. This result supports co-optimizing readout and writing, rather than pursuing sensory intensity alone.

This round verified the relevant results and discussion in the publisher's HTML main text. The task included automatic grasping, so the transport failure proportions cannot be extrapolated directly to full free hand control or all feedback modes; complete figures and trial counts per condition were also not fully verified.

### 5. Multi-electrode and biomimetic encoding improve closed-loop object discrimination

Building on psychophysical research in three patients with cervical spinal cord injury, Greenspon et al. (2025) integrated multi-electrode biomimetic encoding into a robotic hand and conducted a compliance discrimination experiment in participant C1. Under blinded conditions, the participant grasped two foam objects of different stiffness and judged which was harder.

| Feedback scheme | Discrimination error rate |
| --- | ---: |
| Single-electrode linear feedback | 25% |
| Multi-electrode biomimetic feedback | 7.5% |

The study reported a binomial test with n = 40, P = 0.009 (Greenspon et al., 2025, Nat Biomed Eng, Fig. 7).

This result supports that more refined feedback design improves a specific closed-loop discrimination task. However, the two schemes differed simultaneously in electrode number and encoding form, and the original experiment did not test a multi-electrode linear feedback condition; therefore, the respective contributions of multi-electrode and biomimetic timing cannot be estimated independently. The result comes from task testing in one participant, not a population-wide improvement rate.

This round verified the publisher abstract and relevant functional results excerpts; not all psychophysical and supplementary figure data were examined.

### 6. Adjacent peripheral nerve prostheses: functional metrics can also diverge

Schiefer et al. (2016) provided feedback through peripheral nerve stimulation for myoelectric prostheses in two upper-limb amputees. In blindfolded object-presence discrimination and magnetic-object tasks, performance after adding feedback approached that of the vision condition; however, the Southampton Hand Assessment Procedure (SHAP) showed similar performance with and without feedback. The study also reported improvements in embodiment and confidence.

(Schiefer et al., 2016, J Neural Eng)

This suggests that the value of feedback may be closely related to task demands; the absence of improvement on one functional scale does not negate possible value in other tasks or patient experience. The study used peripheral stimulation and myoelectric control and cannot be taken as direct cortical bidirectional BCI evidence. This round verified the PubMed abstract; scale scores that were not rechecked are not reported.

### 7. From laboratory to home: independent long-term evidence is needed

Graczyk et al. (2018) studied home use of a peripheral nerve sensory prosthesis in two upper-limb amputees, using a three-phase quasi-experimental design of no sensation–with sensation–no sensation. The same myoelectric prosthesis and sensor configuration were used while the sensory feedback state was changed, and usage logs, functional, and psychosocial evaluations were collected.

The study reported improvements in some functional and experiential measures during the with-sensation phases, including patient self-efficacy and embodiment.

(Graczyk et al., 2018, Sci Rep)

The study provides direct sensory prosthesis evidence from everyday environments, but the phase order was fixed and the sample comprised only two people, so results may be affected by cumulative practice, phase duration, and other changes. It does not prove that long-term home cortical bidirectional BCIs have the same effects. This round verified the abstract and design description in the publisher and PMC public texts, and does not cite phase durations or scale values that were not checked.

### 8. Long-term stability of sensory channels is not sufficient evidence of long-term net functional benefit

The formally published long-term early feasibility study by Greenspon et al. (2026) involved 5 patients with spinal cord injury, with implantation durations of 2–10 years and 27 cumulative implanted years. The abstract reported more than 168 million ICMS pulses, 64 ± 13% of electrodes still reliably eliciting touch in the long term, and changes in detection thresholds over time.

(Greenspon et al., 2026, Sci Transl Med)

This result supports the possibility of long-term availability of sensory feedback channels, but it is not a comparative study of continuous multi-year bidirectional functional control. Cumulative implanted years are not equivalent to years of all-day continuous stimulation or actual control use. The formal-version data differ from the 2025 preprint; this node uses the formal 2026 abstract and figure legends; full-text access was restricted.

### 9. How should the net functional effect of bidirectional feedback be reviewed?

The following is an evidence-review framework organized from the above studies, not a validated unified clinical trial criterion.

| Evaluation dimension | Required evidence |
| --- | --- |
| Purpose of the study | Functional substitution, training, sensory discrimination, or another explicit purpose |
| Control condition | Whether vision, hearing, residual sensation, or automatic control is retained; whether other system conditions are comparable |
| Sensory channel | Sensation location, intensity discrimination, timing, reliability, and adaptation |
| Information validity | Consistency between feedback and actual contact, force, or task events |
| System temporal response | Temporal relationships among sensing, encoding, stimulation, and user action; measurement boundaries stated |
| Motor decoding | Neural recording quality and control performance with and without stimulation; distinguish artifacts from neural activity changes |
| Functional outcomes | Task completion rate, completion time, force error, path, object damage, etc. |
| User experience | Subjective comprehensibility, fatigue, burden, and feedback preference |
| Long-term performance | Across-session stability, continued use, recalibration, failures, and discontinuation |
| Safety and statistics | Adverse events, patient-level analysis, repeated trials, order effects, and missing outcomes |

Sources: Flesher et al., 2021, Science; Shelchkova et al., 2023, Nat Commun; Osborn et al., 2024, IEEE EMBC; Greenspon et al., 2025, Nat Biomed Eng; Graczyk et al., 2018, Sci Rep.

If a study compares feedback on and off, it should specify as far as possible whether the decoder version, task, objects, training, and other feedback were identical. Possible influences such as feedback condition order, learning, and fatigue should be checked. If multiple feedback schemes are compared while multiple parameters are changed simultaneously, the contribution of a single factor cannot be estimated from the difference between the two schemes alone.

Turning off or modifying a device used clinically must be judged for safety by a professional team. This node discusses interpretation of study design and does not provide operational guidance for patients to change stimulation on their own.

## Current Best-Supported Answer

1. **Bidirectional sensory feedback can improve functional control under specific conditions.** Human studies support shortened grasp time, object discrimination, and reduced excessive deformation, but currently derive mainly from a small number of patients and controlled tasks.
2. **Feedback benefits depend on the task and outcome metric.** Improvement in completion time does not mean that success rate, all scales, or independence in daily living improve simultaneously.
3. **Feedback can also have negative effects.** Human S1 stimulation can alter motor cortex activity, interfere with decoding under some conditions, and increase control failures. Overall system performance needs to be evaluated.
4. **Feedback encoding affects net outcomes.** Multi-electrode biomimetic feedback performs better in a specific task, but appropriate controls are needed to separate spatial encoding, temporal encoding, and other factors.
5. **Long-term clinical value still requires independent validation.** Long-term availability of sensory channels, home benefits of peripheral sensory prostheses, and short-term improvements in cortical tasks are all meaningful but cannot substitute for one another.

Sources: Flesher et al., 2021, Science; Shelchkova et al., 2023, Nat Commun; Osborn et al., 2024, IEEE EMBC; Greenspon et al., 2025, Nat Biomed Eng; Greenspon et al., 2026, Sci Transl Med.

A relatively defensible conclusion is: bidirectional feedback has direct human evidence of functional improvement, but there are also counterexamples in which feedback interference causes performance decline. Its effects need to be determined according to the specific information, task, device, and control conditions, and cannot be described by a single universal improvement percentage.

## Evidence Quality and Limits of Inference

- The 2011 animal proof of concept supports active exploration using artificial information but does not represent human clinical efficacy.
- The cortical functional tasks of Flesher and Greenspon included a small number of participants and many repeated trials; trial counts cannot be treated as the number of independent patients.
- Osborn is a conference paper; this round verified only the abstract and bibliographic information, not the full statistics.
- Shelchkova's counterexample involves a specific automatic-grasping and transport task; the scope of biomimetic schemes for reducing interference cannot be extrapolated to all read/write configurations.
- Functional and home-use results from peripheral nerve sensory prostheses are adjacent-technology evidence, not direct evidence of cortical BCI efficacy.
- The long-term ICMS study uses the formal 2026 data; cumulative implantation and sensation elicitation results do not equal long-term closed-loop functional effectiveness. Some full texts and supplementary materials were not verified.
- Several studies may involve overlapping patients from the same early feasibility trial; this article does not sum their participant numbers or effect sizes.
- Verification date: 2026-12-08. This round was a targeted search, not a systematic review, and did not comprehensively verify clinical comparisons of visual, auditory, proprioceptive, and multimodal feedback; no universal feedback latency, stimulation safety thresholds, or treatment-effect predictions are provided.

## Open Questions

- Which feedback information can produce reproducible incremental functional benefits across different daily tasks?
- How can the impact of stimulation on motor decoding be reduced while improving sensory discriminability?
- Given the same amount of information and control conditions, does the naturalness of artificial sensation make an independent functional contribution?
- How do different users learn and integrate feedback, and can benefits be maintained across tasks and in long-term home environments?
- How can patient-level functional outcomes, negative control events, actual use, and net caregiving burden be reported uniformly?

## References

| In-text citation | Authors/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (O’Doherty et al., 2011, Nature) | O’Doherty JE, Lebedev MA, Ifft PJ, et al. Active tactile exploration using a brain-machine-brain interface | Nature 479, 228–231 | https://doi.org/10.1038/nature10489 | Animal proof of concept | PubMed and publisher abstracts; active exploration and artificial texture discrimination in two monkeys |
| (Flesher et al., 2021, Science) | Flesher SN, Downey JE, Weiss JM, et al. A brain-computer interface that evokes tactile sensations improves robotic arm control | Science 372(6544), 831–836 | https://doi.org/10.1126/science.abd0380 | Human bidirectional BCI controlled-condition experiment | Public main-text results and text related to Figs. 2–3; single case, functional time, and success counts |
| (Osborn et al., 2024, IEEE EMBC) | Osborn LE, Christie B, McMullen DP, et al. Artificial touch feedback using microstimulation of human somatosensory cortex to convey grip force from a robotic hand | 2024 IEEE EMBC, 1–4 | https://doi.org/10.1109/EMBC53108.2024.10782061 | Human conference paper | PubMed and author-institution repository abstracts; object recognition and deformation control |
| (Shelchkova et al., 2023, Nat Commun) | Shelchkova ND, Downey JE, Greenspon CM, et al. [[TBF-BS/EN/03_Methods and Models/Causal Interventions/Microstimulation\|Microstimulation]] of human somatosensory cortex evokes task-dependent, spatially patterned responses in motor cortex | Nature Communications 14, 7270 | https://doi.org/10.1038/s41467-023-43140-2 | Human bidirectional BCI mechanism and function study | Publisher results and discussion excerpts; motor decoding interference and biomimetic feedback |
| (Greenspon et al., 2025, Nat Biomed Eng) | Greenspon CM, Valle G, Shelchkova ND, et al. Evoking stable and precise tactile sensations via multi-electrode intracortical microstimulation of the somatosensory cortex | Nature Biomedical Engineering 9, 935–951; online 2024-12-06 | https://doi.org/10.1038/s41551-024-01299-z | Human psychophysics and function study | Publisher abstract and main text, PMC search excerpts; projected fields, intensity, and multi-electrode encoding |
| (Hobbs et al., 2025, J Neural Eng) | Hobbs TG, Greenspon CM, Verbaarschot C, et al. Biomimetic stimulation patterns drive natural artificial touch percepts using intracortical microstimulation in humans | Journal of Neural Engineering 22(3), 2025-05-14 | https://doi.org/10.1088/1741-2552/adc2d4 | Human psychophysics study | PubMed abstract, PMC methods excerpts; mechanical indentation reference and naturalness/similarity |
| (Schiefer et al., 2016, J Neural Eng) | Schiefer M, Tan D, Sidek SM, Tyler DJ. Sensory feedback by peripheral nerve stimulation improves task performance in individuals with upper limb loss using a myoelectric prosthesis | Journal of Neural Engineering 13(1), 016001; online 2015-12-08 | https://doi.org/10.1088/1741-2560/13/1/016001 | Human peripheral nerve prosthesis study | PubMed abstract; object tasks, SHAP, and embodiment |
| (Graczyk et al., 2018, Sci Rep) | Graczyk EL, Resnik L, Schmitt MS, et al. Home Use of a Neural-connected Sensory Prosthesis Provides the Functional and Psychosocial Experience of Having a Hand Again | Scientific Reports 8, 2018 | https://doi.org/10.1038/s41598-018-26952-x | Peripheral nerve prosthesis home quasi-experiment | Abstract and design description in the main text; 2 users, non-random fixed order |
| (Greenspon et al., 2026, Sci Transl Med) | Greenspon CM, Hobbs TG, Verbaarschot C, et al. Long-term safety and efficacy of intracortical microstimulation in humans | Science Translational Medicine 18(858), eaec3728; 2026-07-15 | https://doi.org/10.1126/scitranslmed.aec3728 | Long-term human early feasibility study | Formal-version PubMed abstract and Fig. 2 legend; 5 participants and cannot serve as independent large-sample validation |
