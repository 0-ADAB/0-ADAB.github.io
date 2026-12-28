---
publish: true
aliases:
  - Pittsburgh bidirectional BCI
  - Sensorimotor intracortical BCI
  - Pittsburgh sensorimotor microelectrode BCI
title: University of Pittsburgh Bidirectional BCI Research System
description: An intracortical sensorimotor bidirectional BCI developed collaboratively by the University of Pittsburgh and the University of Chicago, using motor cortex neural recordings to control a robotic arm and delivering contact information back through intracortical microstimulation of the somatosensory cortex; covers human functional controlled trials, tactile encoding, and long-term safety evidence.
created: 2026-12-19T06:26:15.385Z
---

# University of Pittsburgh Bidirectional BCI Research System

> **One-sentence introduction:** This system is a human intracortical sensorimotor bidirectional BCI developed by the University of Pittsburgh and collaborating institutions, using motor cortex microelectrode recordings to control an external robotic arm and encoding robotic-hand sensor information into artificial touch evoked by intracortical microstimulation of the somatosensory cortex, enabling people with severe spinal cord injury to use sensory feedback to improve grasping and object manipulation. (Flesher et al., 2016, Sci Transl Med; Flesher et al., 2021, Science)

## Quick Understanding

The system contains two information pathways in opposite directions that are coupled through the user and the robotic arm: motor cortex activity is decoded into robotic-arm velocity commands; the sensor output when the robotic hand contacts an object is converted into intracortical microstimulation (ICMS), letting the user feel artificial touch originating from their own palm or fingers. The user combines vision and artificial touch to judge whether contact has occurred and whether the object is securely grasped, and to adjust the next movement.

Here "bidirectional" means not only that the user sees the actuator move, but also that the system writes information directly into the somatosensory cortex. The 2021 human experiment compared performance with and without ICMS; both conditions allowed visual observation, so the study supports a functional contribution of the additional artificial touch, rather than merely demonstrating that one-way motor decoding works. (Flesher et al., 2021, Science)

Artificial touch is not equivalent to full restoration of natural somatosensation. Contact location on the skin, sensation intensity, shape, and motion perception are different encoding targets; proprioception, temperature, pain, and the complete hand sensory space cannot be automatically inferred from experiments with a limited number of electrodes.

## System Identity and Design Goals

| Item | Content |
| --- | --- |
| Research entity | University of Pittsburgh, Rehab Neural Engineering Labs (RNEL); subsequent research conducted in collaboration with the University of Chicago and other institutions |
| Registered study name | Cortical Recording and Stimulating Array Brain-Machine Interface |
| Registration number | NCT01894802 |
| Study category | Invasive intracortical sensorimotor bidirectional BCI, early human feasibility study |
| Recording interface | Motor cortex microelectrode arrays |
| Writing interface | Microelectrode arrays in the hand-representation area of primary somatosensory cortex, mainly Brodmann area 1 |
| Representative functional implementation | Flesher et al. 2021 five-dimensional continuous robotic-arm control with artificial-tactile closed loop |
| Target population | People with severe upper-limb impairment; the core human results listed in this node come mainly from participants with cervical spinal cord injury |
| Target function | Assist upper-limb motor control and interpretable artificial-tactile feedback to improve grasping and manipulation ability |
| Verification date | 2026-12-07 |

Source: (ClinicalTrials.gov, 2026, NCT01894802; Flesher et al., 2021, Science; Greenspon et al., 2026, Sci Transl Med).

### Object Boundaries

The node name is a descriptive label identifying this lineage of research systems, not a commercial product or a unified manufacturer model. The core scope is the bidirectional cortical interface of NCT01894802 and related human functional studies; the 2016 tactile psychophysics validation, the 2021 bidirectional robotic-arm experiment, subsequent multi-electrode encoding, and long-term follow-up are evidence at different levels.

The Pittsburgh team's earlier seven-dimensional and ten-dimensional robotic-arm control studies provide background for motor decoding, but those dimensions must not be assigned directly to the 2021 bidirectional experiment, which used five-dimensional control. Blackrock supplying the arrays and stimulation hardware does not mean the whole research system is a MoveAgain product. The registration of this study is also distinct from BrainGate2 (NCT00912041).

The subsequent multicenter study involving the University of Chicago is treated in this node as extended evidence of the same technical route and related trials, not as all being Pittsburgh single-center experiments. Other teams' independent work on somatosensory cortex, proprioception, peripheral nerve stimulation, and brain-spinal interfaces is outside this node's scope.

## System Architecture and Key Components

### Representative 2021 Bidirectional Robotic-Arm Implementation

The study participant was a 28-year-old male at implantation, with spinal cord injury classified as C5 motor / C6 sensory, ASIA B, and about ten years post-injury before giving informed consent. Four arrays were located in the left hemisphere, corresponding to right-hand perception and motor control. (Flesher et al., 2021, Science, Fig. 1 and main text)

| Module or specification | Function / parameter and unit | Corresponding version and condition | Source |
| --- | --- | --- | --- |
| Motor cortex arrays | Two microelectrode arrays; the paper describes an array configuration with 88 wired electrodes | 2021 single case; electrode count is not interpreted as independent motor dimensions | (Flesher et al., 2021, Science) |
| Somatosensory cortex arrays | Two microelectrode arrays; the paper describes an array configuration with 32 wired electrodes | Same single case, area 1; the 2026 Methods clarify that each stimulation array has 32 stimulatable electrodes | (Flesher et al., 2021, Science; Greenspon et al., 2026, Sci Transl Med) |
| Motor features | Neural firing-related activity recorded in motor cortex | 2021 Fig. 1E | (Flesher et al., 2021, Science) |
| Decoder | Optimal linear estimator (OLE) | A five-dimensional velocity decoder was built each day | (Flesher et al., 2021, Science) |
| Continuous control | Three-dimensional endpoint translation, wrist rotation, and overall grasp, five dimensions in total | Continuous control from start to end of each session; not independent per-finger control | (Flesher et al., 2021, Science) |
| Robotic-hand sensing | Finger torque measurement | Index- and middle-finger sensor outputs used for corresponding sensory-feedback mapping | (Flesher et al., 2021, Science) |
| Sensory encoding | Stimulation current amplitude linearly modulated by measured torque | 2021 contact and grasp feedback | (Flesher et al., 2021, Science) |
| Sensory output | User perceives the source as their own right-hand palm and fingers | Subjective sensation evoked by cortical stimulation, not restoration of the robotic hand's own skin | (Flesher et al., 2021, Science) |
| External connection | Percutaneous connector, external recording and stimulation equipment | Human research system, not a wireless fully implanted configuration | (Greenspon et al., 2026, Sci Transl Med) |

The description of wired electrodes in the paper and the physical array grid should be recorded separately. This round does not additionally assume that all motor electrodes had usable neural signals in every session, nor add up physical channel counts as the system's control degrees of freedom. The 2021 main text confirms the main functional architecture, but the complete hardware connections, sampling, and calibration parameters in the supplementary materials have not been fully reviewed.

### Stimulation Interface of the 2026 Multicenter Long-Term Study

| Module or specification | Public configuration | Applicable conditions |
| --- | --- | --- |
| Stimulation arrays | Blackrock NeuroPort microelectrode arrays; 6 × 10 grid | Five participants each had two area 1 stimulation arrays |
| Stimulatable electrodes | 32 per array | Physical grid sites differ from stimulatable sites |
| Electrode length | 1.5 mm | Stimulation arrays described in the long-term study Methods |
| Electrode spacing | 400 μm | Same as above |
| Electrode surface | Sputtered iridium oxide coating | Used to increase charge-injection capacity |
| External stimulation device | CereStim R96, Blackrock Neurotech | System described in the multicenter long-term study |

Source: (Greenspon et al., 2026, Sci Transl Med), Materials and Methods.

The study used current-controlled, biphasic charge-balanced pulses and recorded voltage transients during stimulation. Specific waveforms and safety limits are found in the original paper's clinical-trial protocol conditions; research parameters are not rewritten here as general stimulation settings or operating recommendations. Array geometry, coating, stimulation charge, safety monitoring, and experimental duty-cycle conditions jointly affect reliability, and a single maximum value cannot be interpreted apart from the protocol.

The complete analog front end, sampling rate, quantization bit depth, signal transmission rate, end-to-end latency between stimulation and recording, complete robotic-arm internal controller, and power-supply design have not been uniformly verified. Specific processing parameters from different papers must not be substituted for one another directly.

## Data and Control Flow

### Sensorimotor Bidirectional Closed Loop

```mermaid
flowchart TD
    A["Attempted arm and hand movement"] --> B["Motor cortex recordings"]
    B --> C["External acquisition and motor decoder"]
    C --> D["Five-dimensional velocity commands"]
    D --> E["Robotic arm and hand"]
    E --> F["Finger torque sensors"]
    F --> G["Sensory encoding"]
    G --> H["External stimulator"]
    H --> I["Intracortical microstimulation in S1"]
    I --> J["Artificial tactile percept"]
    J --> A
    E --> K["Visual feedback"]
    K --> A
```

The figure is organized from Fig. 1 of Flesher et al. 2021 and represents functional-level signal relationships, not a device wiring diagram or a clinical stimulation procedure. (Flesher et al., 2021, Science)

The motor pathway estimates endpoint translation, wrist rotation, and hand opening/closing velocity. Internal mechanical joint movements of the actuator are handled by the robot control system; five-dimensional output does not mean the robotic arm has only five mechanical degrees of freedom.

The sensory pathway uses finger torque information, establishes feedback mappings based on the body location of sensations evoked by each individual electrode, and conveys contact-related information through stimulation intensity. Mechanical sensor torque is not directly measured human skin pressure; subjective sensation intensity is not a physical unit of torque.

In the 2021 implementation, index-finger torque corresponded to feedback in the index-finger region, and middle-finger torque was used for feedback electrodes related to the middle, ring, and little fingers. This is a limited sensory-information mapping and does not mean every finger had independent sensing, independent neural encoding, and fully natural touch.

### Calibration and Closed-Loop Experiment Conditions

The 2021 study used observational calibration, trained a new five-dimensional velocity decoder each day, and applied no stimulation during calibration. The participant had about two years of task practice before the formal controlled experiments. Both controlled conditions allowed clear observation of the robotic hand; the increment compared was whether artificial touch was on, not whether there was any sensory feedback at all. (Flesher et al., 2021, Science)

The study also used a randomized-target-sequence task without ICMS to assess that day's motor-decoding quality. Baseline target-sequence performance on artificial-touch experiment days was not better, so the authors argued that the improvement in robot operation was unlikely to be explained solely by improved motor-decoder quality that day.

### Engineering Issues in Simultaneous Recording and Stimulation

Stimulation-induced electrical artifacts can contaminate motor recordings. Weiss et al. reported combining signal blanking and digital filtering in a human bidirectional BCI so that recording and stimulation could run in parallel. The method used existing clinical hardware and reduced artifact interference with motor decoding. (Weiss et al., 2019, J Neural Eng)

Removing electrical artifacts is not the same as removing genuine neural responses; somatosensory cortex stimulation itself can elicit physiological responses in motor cortex, so the coupling between stimulation and decoding, false triggering, and feedback stability still require systematic evaluation. An artifact-suppression method must not be described as a complete interference-free guarantee applicable to all electrode layouts and stimulation conditions.

### Encoding Boundaries of Artificial Touch

A projected field (PF) is the body-surface region where the user reports an artificial sensation; a receptive field (RF) is the body region whose peripheral sensory input can drive corresponding cortical recording activity. The two are related but not identical.

Follow-up studies used multi-electrode spatial combinations and temporal variation to enrich artificial touch, so that sensation location, edge direction, and apparent movement across the skin could be distinguished. The 2021 single-electrode or limited-electrode torque mapping and the later spatiotemporal patterns are different research implementations; all sensory functions of the latter must not be treated as already integrated into the 2021 robotic-arm closed loop.

## Actual Validation and System Performance

### Evidence Hierarchy and Study Subjects

This node uses the 2021 robotic-arm functional controlled experiment and the 2026 long-term ICMS safety original paper as its core, and also includes the 2016 first human tactile study, recording-artifact handling, and multi-electrode tactile psychophysics studies. Studies may use the same participants, so sample counts across papers must not be added as independent clinical samples.

### 2016: Human Artificial-Touch Feasibility

Flesher et al. demonstrated in one participant with chronic spinal cord injury that intracortical microstimulation of somatosensory cortex could evoke subjective touch located in the hand. Main observations included that sensation location matched cortical somatotopy, some sensations approximated natural pressure, sensations had some stability over months of observation, and stimulation amplitude changes could modulate subjective intensity. (Flesher et al., 2016, Sci Transl Med)

This round verified the formal abstract and publication record and did not fully review all psychophysical experiment denominators, threshold distributions, and supplementary data. The study supports feasibility of the sensory-writing pathway but cannot replace the later functional controlled results of robotic-arm operation.

### 2021: Artificial Touch Improves Robotic-Arm Operation

#### Study Design

A single-case participant completed four sessions each of a modified Action Research Arm Test (ARAT, upper-limb action research arm test) and an object-transfer task under conditions with and without ICMS feedback. ARAT uses eight object pick-up and place tasks plus one pouring task, three attempts each, scored by the best result for that object, with a maximum total of 27. This maximum belongs to the modified version used in the study and is not the 57-point maximum of the full standard ARAT.

The four ICMS ARAT sessions came first and the four no-ICMS sessions afterward; this was not a multi-subject randomized blinded clinical trial. Main data came from repeated trials in the same person, so trial counts must not be treated as an independent human sample size.

#### Original Per-Session Data

| Feedback condition | Session | Modified ARAT score / 27 | Completed trials / 27 | Median time of successful trials (IQR), s | Object transfers that day |
| --- | ---: | ---: | ---: | --- | ---: |
| With ICMS | 1 | 21 | 19 | 11.9 (6.6–27.7) | 97 |
| With ICMS | 2 | 21 | 22 | 12.0 (5.6–38.9) | 74 |
| With ICMS | 3 | 21 | 21 | 8.8 (6.0–17.2) | 93 |
| With ICMS | 4 | 20 | 19 | 8.1 (4.6–11.9) | 88 |
| Without ICMS | 1 | 19 | 23 | 14.0 (11.1–30.9) | 88 |
| Without ICMS | 2 | 16 | 19 | 27.6 (18.8–37.2) | 55 |
| Without ICMS | 3 | 17 | 23 | 18.7 (12.3–41.7) | 74 |
| Without ICMS | 4 | 17 | 13 | 40.5 (15.5–48.4) | 98 |

Source: (Flesher et al., 2021, Science), Table 1. IQR is interquartile range; parentheses here give the 25th and 75th percentiles.

#### Functional Results and Statistical Interpretation

| Metric | Without ICMS | With ICMS | Original comparison |
| --- | ---: | ---: | --- |
| Median modified ARAT score | 17 | 21 | p = 0.029 |
| Pooled median time of successful trials (IQR), s | 20.9 (13.1–40.5) | 10.2 (5.5–18.1) | 51.2% reduction, p < 0.0001 |
| Median time of successful grasp phase, s | 13.3 | 4.6 | about 66% reduction, p < 0.0001 |
| Trials completed in under 5 s | 1/108 | 15/108 | descriptive count |
| Total completed trials (summed by this node from Table 1) | 78/108 | 81/108 | original successful-trial comparison p = 0.83 |
| Object drops | 5 | 4 | described in the original as due to unstable grasping |

Source: (Flesher et al., 2021, Science), Table 1, Fig. 2, and main text.

Time statistics summarize only successful trials, not the average time of all trials; the 51.2% time reduction must not be called a doubling of the success rate. The improvement was concentrated in the phases of confirming contact and establishing grasp; the authors estimated that this phase's shortening contributed 88% of the total time improvement. The number of successfully completed trials itself showed no significant change. Some small objects remained difficult to grasp securely because of the robotic-hand structure and overall opening/closing control.

The statistical unit of the ARAT score comparison, the original pooled median, and the authors' stated average 3.5-point improvement must not be mixed. The table here retains the original median; the difference 21 − 17 is not interpreted as the average improvement across all trials.

#### Continuous Object-Transfer Task

Four sessions per feedback condition, five two-minute trials per session, 20 trials per condition in total.

| Metric | Without ICMS | With ICMS | Comparison |
| --- | ---: | ---: | --- |
| Dwell time in object area per transfer (mean ± SD), s | 3.3 ± 1.2 | 2.3 ± 0.4 | p = 0.002 |
| Movement path in object area (mean ± SD), cm per transfer | 44.2 ± 13.1 | 32.4 ± 5.9 | p = 0.0007 |
| Transfers per two minutes (paper main text mean ± SD) | 15.8 ± 3.8 | 17.8 ± 2.4 | p = 0.050, authors judged not significant |
| Total transfers (Table 1) | 315 | 352 | descriptive count |

Source: (Flesher et al., 2021, Science), Fig. 3, Table 1.

Note: dividing the table totals by 20 trials per condition gives a simple mean of 17.6 for the feedback condition, while the main text reports 17.8. Trial-level data were not obtained to check the discrepancy; the main-text and table figures are each retained in their own terms, without correcting the original. For the no-feedback condition, 315/20 = 15.75, consistent with the main text's rounded value.

This task supports that contact feedback reduced exploration and repeated adjustment near the object, but the difference in overall transfer count did not reach the significance criterion the authors used. Significant results must not be selected while ignoring these limitations.

### 2025: Multi-Electrode Tactile Localization

Greenspon et al. studied the localization ability of sensations evoked by multi-electrode versus single-electrode stimulation and assessed cross-time stability. The formal paper was published online on 2024-12-06 and entered the volume issue in June 2025. (Greenspon et al., 2025, Nat Biomed Eng)

| Specific localization metric | Single-electrode stimulation | Multi-electrode stimulation |
| --- | ---: | ---: |
| Failed to evoke a locatable sensation | 30% | 0% |
| Mislocalization among locatable sensations | 42% | 7% |

Source: public main text of that paper's Fig. 4e and Extended Data Fig. 5b,c. The two percentages have different conditional denominators; they are not an overall sensation accuracy rate, nor a robotic-arm grasp success rate. The study also observed projected-field stability of about two years and about seven years in some participants. The original human experiments and complete statistical tables have not been fully reviewed, and the results are not extrapolated as long-term spatial resolution for all electrodes.

### 2025: Artificial Edges and Skin-Motion Sense

Valle et al., in a collaboration involving the University of Pittsburgh and the University of Chicago among others, evoked artificial edges and apparent skin motion through multi-electrode spatial arrangements and temporal patterns. The direction-discrimination experiments in that paper mainly involved the two Chicago participants C1 and C2 and must not be attributed to the 2021 Pittsburgh single-case robotic-arm experiment. (Valle et al., 2025, Science)

| Experiment | C1 | C2 |
| --- | --- | --- |
| Edge-direction discrimination across different fingers | 81%, 89%, 84%; n=150 | 61%, 68%; n=75 |
| Four-direction motion discrimination | 76 ± 14%; n=180 | 78 ± 15%; n=60 |
| Motion-direction discrimination across multiple fingers | 98 ± 2%; n=120 | 75 ± 14%; n=75 |

Source: original paper Fig. 2, Fig. 4, and main text. Here n is the corresponding psychophysical trial count, not the number of participants; the dispersion after means is retained per the original, and this round did not independently review each aggregation method. The paper also reported limited letter-shape discrimination ability, but a limited-category task does not mean arbitrary figures or text can be reliably transmitted.

These studies show that artificial touch can extend from single-point location and intensity to structured spatial and temporal information. However, psychophysical discrimination is not the same as all functions being integrated into a real-time robotic-arm closed loop, nor does it prove restoration of all sensory dimensions of natural touch.

### 2026: Long-Term ICMS Safety and Function Preservation

Greenspon et al. formally published a long-term retrospective analysis in Science Translational Medicine on 2026-07-15. All five spinal cord injury participants came from NCT01894802, involving sites in Pittsburgh and Chicago; implantation spanned about 2–10 years, about 27 years cumulatively. This result preferentially uses the formal version and does not mix in the different electrode-function proportions from the 2025 preprint.

#### Exposure and Sample Attribution

| Metric | C1 | C2 | P2 | P3 | P4 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Implantation months | 63 | 33 | 129 | 65 | 34 |
| Total experiment sessions | 718 | 369 | 1390 | 295 | 225 |
| Sessions with stimulation | 531 | 167 | 1033 | 189 | 83 |
| Cumulative stimulation hours | 325.9 | 50.1 | 169.4 | 65.7 | 12.2 |
| Stimulation pulses (millions) | 69.1 | 38.2 | 51.9 | 11.8 | 2.7 |
| ICMS-related adverse events | 3 | 3 | 25 | 16 | 6 |

Source: (Greenspon et al., 2026, Sci Transl Med), Table 1–2.

Summing the rounded values in the table: 324 implantation months (27 years), 2,003 sessions with stimulation, 623.3 hours of stimulation, 173.7 million pulses. The formal abstract says more than 168 million, and the Results main text says about 173 million. The two are not necessarily contradictory (the former is a lower-bound statement), but the exact aggregation basis is not fully explained; they are not forced into one precise total. Cumulative implantation time also cannot be described as a single participant using it for 27 years, or continuous stimulation around the clock for 27 years.

#### Function Preservation

| Metric | Formally published version result |
| --- | --- |
| Detection-threshold trend | abstract about 3.5 μA increase per year; main text across-electrode slope mean 3.67 ± 11.1 μA/year |
| Electrodes still reliably evoking sensation at end stage | 64 ± 13%, paper abstract |
| Reduction in functional electrodes | about 21%, paper abstract |
| Functional electrode proportion for P2 ten years after implantation | 60% |
| Functional electrode proportion for C1 and P3 at four years | 80% and 75%, respectively |
| Functional electrode proportion for C2 and P4 at most recent observation | 48% and 56%, respectively |

Source: (Greenspon et al., 2026, Sci Transl Med), Abstract, Fig. 2, Results.

"Functional electrode" is defined as an electrode able to evoke a detectable sensation within the study's allowed stimulation upper limit, not motor-recording channel survival, whole-device normal-operation rate, or percentage of sensory restoration. Individual variation in threshold slope is marked, and P4 was excluded from that trend statistic because of insufficient threshold data. Although the functional-electrode proportion declined, the overlapping projected fields kept overall hand coverage somewhat stable; P2's subjective naturalness declined after the eighth year. Ten-year preservation of evoked sensation must not be summarized as no performance decline at all.

#### Safety Results

The five people reported 53 ICMS-related adverse events in total, all of which were sensations that briefly persisted after stimulation stopped; none required medical intervention, no long-term residual effects were seen, and no ICMS-related serious adverse events were reported. Per Table 2, about 62% lasted no more than 10 s and 36% were in the 10–60 s range, with one case falling in the 120 s to 10 min category. Four participants who retained some natural touch showed no decline in residual tactile sensitivity. (Greenspon et al., 2026, Sci Transl Med)

These are long-term evidence under limited sample and controlled stimulation conditions, not adverse-event statistics for all implant surgeries, recording components, and future home-use devices. The long-term study was not randomized, blinded, or a sample large enough to detect rare risks.

## Applications and Translation Status

| Application | Verified scope and limitations |
| --- | --- |
| External robotic-arm reach and grasp | 2021 single-case five-dimensional continuous control |
| Artificial contact feedback | Intracortical microstimulation of somatosensory cortex evoking hand sensation, used in grasp closed loop |
| Improved operation efficiency | Task-time comparison within the same subject with and without artificial touch |
| Structured touch | Multi-electrode localization, edge, and motion psychophysics tasks |
| Long-term sensory writing | Five-person multicenter retrospective observation of stimulation reliability and safety |
| Natural limb movement restoration | This node's robotic-arm control does not prove recovery of the patient's own limb |
| Independent home use | Direct evidence sufficient to confirm long-term unattended home operation of the complete bidirectional system has not been obtained |

Source: (Flesher et al., 2021, Science; Greenspon et al., 2025, Nat Biomed Eng; Valle et al., 2025, Science; Greenspon et al., 2026, Sci Transl Med).

The long-term value of the research lies in combining neural reading with sensory writing and verifying that artificial sensation can play a role in functional tasks. Touch restoration must not be taken to infer that the spinal cord injury itself was repaired.

### Clinical Study and Regulatory Boundaries

The US research registration is [NCT01894802](https://clinicaltrials.gov/study/NCT01894802). Both the 2021 and 2026 original papers confirm the research was conducted under the FDA Investigational Device Exemption (IDE) framework; the latter records that the initial study approval period was one year and was later extended to fifteen years. (ClinicalTrials.gov, 2026, NCT01894802; Flesher et al., 2021, Science; Greenspon et al., 2026, Sci Transl Med)

Fifteen years is the research-permit period, not evidence that all participants completed fifteen years of observation or that fifteen years of safe use was confirmed. The ClinicalTrials.gov search record indicates an update on 2026-05-20, but direct access encountered a verification page; the latest complete recruitment status, planned sample, primary endpoints, and registration results table were not confirmed.

This round did not obtain FDA marketing authorization for the complete bidirectional system. Licensed components, IDE clinical trials, and formal papers cannot replace indication-specific marketing authorization for the complete system. Investigational tactile stimulation should not be used directly by patients for self-experimentation.

## Safety, Reliability, and Applicability Limits

### Observed Adverse Events and Maintenance Matters

The 2026 study explicitly reports that the five implantation surgeries showed no infection, intracranial hemorrhage, neurological deterioration, or new epilepsy attributed to the implantation procedure; however, two participants underwent minor surgical repair because of a loose percutaneous connector, and one of them also had a small debridement of skin around the connector. The authors report these treatments caused no neurological residual effects, systemic infection, or electrode failure. (Greenspon et al., 2026, Sci Transl Med, Materials and Methods)

Therefore "no serious ICMS adverse events reported" must not be written as "no adverse events at all, no secondary surgeries at all." The connector treatments and the 53 stimulation-related persistent-sensation events are different matters and must not be merged into a stimulation-event rate.

### Risks and Evidence Boundaries

| Item | Evaluation |
| --- | --- |
| Surgical invasiveness | Multiple intracortical penetrating arrays and a percutaneous connector require surgical procedures and maintenance |
| Percutaneous connection reliability | Connector loosening and repair have been observed; complete long-term infection and maintenance burden need evaluation with larger samples |
| Stimulation safety | Years of human research exist but support conclusions only under the controlled research conditions; trial stimulation upper limits must not be treated as personal-use safety thresholds |
| Post-stimulation persistent sensation | Transient events observed; all neurophysiological mechanisms cannot be determined from sensation reports alone |
| Electrode function decline | Detection thresholds rise and stimulatable electrodes decrease, with marked individual variation |
| Recording artifacts | Blanking and filtering schemes exist, but electrical and physiological coupling in real control still needs verification |
| Encoding capability | Sensation location and intensity are adjustable, but do not represent restoration of full natural touch or proprioception |
| Motor ability | Robotic-hand overall opening/closing limits fine-object manipulation; tactile feedback cannot remove all mechanical-structure limitations |
| Calibration and independence | The 2021 study retrained the motor decoder daily; long-term unsupervised use cannot be assumed verified |
| Data security | Complete engineering verification materials for neural-data protection, external computing, and stimulation-control permissions were not obtained |

Source: (Flesher et al., 2021, Science; Weiss et al., 2019, J Neural Eng; Greenspon et al., 2026, Sci Transl Med).

The long-term paper is retrospective, all five participants were male, and spinal cord injury severity and residual sensation differed. Stimulation safety cannot be generalized directly to other brain regions, other electrodes, different pulse parameters, or novel home-use continuous-stimulation schemes; the small sample also cannot exclude rare serious risks.

## Version Evolution and Reproduction Materials (As Needed)

| Time | Research event |
| --- | --- |
| 2016 | Original study of human somatosensory cortex microstimulation evoking hand sensation |
| 2018 online / 2019 volume | Bidirectional recording-stimulation artifact handling study |
| 2021 | Controlled trial of five-dimensional robotic-arm operation with artificial-tactile feedback |
| 2022 | Human stimulation-frequency and sensory-adaptation study |
| 2024 online / 2025 volume | Multi-electrode sensory localization and stability study |
| 2025 | Multi-electrode spatiotemporal encoding evoking edge and motion sense |
| 2026 | Formal report of long-term ICMS safety and function preservation in five people |

The 2022 study by Hughes et al. examined the effect of stimulation pulse rate on sensory adaptation, suggesting that sensory encoding depends not only on location and instantaneous intensity but also on subjective changes over time. This round verified only that study's publication information and abstract and does not fill in adaptation parameters that were not fully reviewed. (Hughes et al., 2022, Brain Stimul)

Reviewable materials include the 2021 paper [PMC full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC8715714/) (Fig. 1–3, Table 1, supplementary-material entry), the 2025 [multi-electrode localization study](https://pmc.ncbi.nlm.nih.gov/articles/PMC12176618/), the [edge and motion study](https://pmc.ncbi.nlm.nih.gov/articles/PMC11994950/), and the 2026 [long-term study full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC13633572/) (Table 1–2, Fig. 2, Methods).

This round did not obtain all supplementary materials and complete original human records, did not run research code, and did not complete independent reproduction. Public papers cannot serve as operating instructions for building a human stimulation system on one's own. Exact knowledge-base file paths for device, algorithm, and other nodes were not verified, so no unconfirmed bidirectional links are generated.

## References

| In-text citation | Author / institution, year, and title | Journal / release information | DOI / stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (ClinicalTrials.gov, 2026, NCT01894802) | Cortical Recording and Stimulating Array Brain-Machine Interface | NCT01894802; search record indicates update 2026-05-20 | [Registration](https://clinicaltrials.gov/study/NCT01894802) | Original registration search abstract | Study identity and goal; direct access limited by browser verification |
| (Flesher et al., 2016, Sci Transl Med) | Flesher SN, Collinger JL, Foldes ST et al. Intracortical microstimulation of human somatosensory cortex. | Sci Transl Med 8(361), 361ra141; online 2016-10-13 | [10.1126/scitranslmed.aaf8083](https://doi.org/10.1126/scitranslmed.aaf8083); [PubMed](https://pubmed.ncbi.nlm.nih.gov/27738096/) | Original human study; formal abstract | Artificial touch, location, intensity, and months of observation; full text not fully reviewed |
| (Weiss et al., 2019, J Neural Eng) | Weiss JM, Flesher SN, Franklin R, Collinger JL, Gaunt RA. Artifact-free recordings in human bidirectional brain-computer interfaces. | J Neural Eng; online 2018, 2019 volume | [10.1088/1741-2552/aae748](https://doi.org/10.1088/1741-2552/aae748); [PubMed](https://pubmed.ncbi.nlm.nih.gov/30444217/) | Human engineering study; abstract | Signal blanking and digital filtering; full text not fully reviewed |
| (Flesher et al., 2021, Science) | Flesher SN, Downey JE, Weiss JM et al. A brain-computer interface that evokes tactile sensations improves robotic arm control. | Science 372(6544), 831–836; 2021-05-21 | [10.1126/science.abd0380](https://doi.org/10.1126/science.abd0380); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC8715714/) | Original human functional controlled study; main text, Fig. 1–3, Table 1 | Core architecture, five-dimensional control, ARAT and transfer tasks; single case, supplementary material not fully reviewed |
| (Hughes et al., 2022, Brain Stimul) | Hughes CL et al. Effects of stimulus pulse rate on somatosensory adaptation in the human cortex. | Brain Stimul 15(4), 987–995 | [10.1016/j.brs.2022.05.021](https://doi.org/10.1016/j.brs.2022.05.021); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC10308851/) | Human psychophysical study; abstract | Sensory-adaptation study; unreviewed specific parameters not adopted |
| (Greenspon et al., 2025, Nat Biomed Eng) | Greenspon CM et al. Evoking stable and precise tactile sensations via multi-electrode intracortical microstimulation of the somatosensory cortex. | Nat Biomed Eng, online 2024-12-06, June 2025 volume | [10.1038/s41551-024-01299-z](https://doi.org/10.1038/s41551-024-01299-z); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12176618/) | Multi-institution original human study; relevant main-text passages | Multi-electrode localization and projected-field stability; supplementary tables not fully verified |
| (Valle et al., 2025, Science) | Valle G, Alamri AH, Downey JE et al. Tactile edges and motion via patterned microstimulation of the human somatosensory cortex. | Science 387(6731), 315–322 | [10.1126/science.adq5978](https://doi.org/10.1126/science.adq5978); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC11994950/) | Multi-institution original human study; main-text and figure/table passages | Edge direction and artificial motion sense; psychophysical evaluation not full robotic-arm functional validation |
| (Greenspon et al., 2026, Sci Transl Med) | Greenspon CM et al. Long-term safety and efficacy of intracortical microstimulation in humans. | Sci Transl Med 18(858), eaec3728; 2026-07-15 | [10.1126/scitranslmed.aec3728](https://doi.org/10.1126/scitranslmed.aec3728); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13633572/); [PubMed](https://pubmed.ncbi.nlm.nih.gov/42455900/) | Five-person multicenter original human retrospective study; main text, Table 1–2, Methods | Long-term stimulation exposure, events, functional-electrode proportions; formal version preferred over preprint; some supplementary data not reviewed |
