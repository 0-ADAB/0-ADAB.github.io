---
publish: true
type: question
title: How are safety limits for long-term neural stimulation determined?
description: Synthesizes tissue, electrochemical, neural-function, and device risks of long-term neural electrical stimulation, distinguishing empirical damage models, chronic animal studies, cumulative human exposure, and device-specific safety controls, and clarifying the evidence requirements for establishing and continuously updating the safe operating envelope.
aliases: []
review_status: needs_review
agent: GPT-6.2
---

# How are safety limits for long-term neural stimulation determined?

> **Core question:** When a brain–computer interface (BCI) stimulates the nervous system through electrodes over the long term, how should the acceptable stimulation range be determined? How should single-pulse parameters, repeated exposure, tissue damage, device degradation, human clinical observations, and risk control be integrated, rather than claiming safety on the basis of a single current or charge threshold?

## Why Does It Matter?

Sensory writing and closed-loop neuromodulation need to produce sufficiently reliable neural responses during repeated use, but stimulation intensity, frequency, duty cycle, and cumulative exposure may alter the risks to tissue and electrodes. Being able to elicit perception does not mean that the stimulation modality has passed long-term safety validation.

Long-term animal studies have found that, with the same charge per phase, continuous and intermittent stimulation can produce different degrees of neuronal loss; a human study formally published in 2026 supports the preliminary safety of a specific intracortical microstimulation protocol in somatosensory cortex over years of implantation, while recording events such as transient after-sensations. (McCreery et al., 2010, J Neural Eng; Greenspon et al., 2026, Sci Transl Med)

Therefore, long-term safety limits should be a multidimensional evidence-based envelope corresponding to device structure, tissue site, stimulation pattern, clinical use, and actual conditions of use, rather than a fixed numerical value for one stimulation parameter.

## Scope and Operational Definitions

This node focuses on long-term neural electrical stimulation with implanted BCIs, especially intracortical microstimulation (ICMS) of somatosensory cortex. Studies of large cortical-surface electrodes and other neural stimulation devices serve as references for mechanisms and risk management. This article does not elaborate on surgical infection, wireless heating, packaging aging, or specific patient stimulation prescriptions; these risks still need to be addressed in whole-device evaluation.

| Term | Definition used in this node |
| --- | --- |
| Charge per phase | The absolute value of the current integral during one stimulation phase |
| Charge density per phase | Charge per phase divided by the specified electrode area |
| Current density | Distribution of current relative to cross-sectional area or interface area; the average cannot describe all local peaks |
| Duty cycle | The proportion of time stimulation is on within a specified time window; pulse and train scales must be distinguished |
| Cumulative exposure | Records of exposure such as actual stimulation counts, on-time, charge, and its distribution |
| Charge injection capacity | The ability to inject charge under specified electrode, waveform, and electrochemical evaluation conditions |
| Stimulation-induced damage | Tissue, neural-function, or material damage related to stimulation exposure |
| Adverse event (AE) | An unfavorable event occurring during a study or treatment; attribution to stimulation and severity are evaluated separately |
| Safe operating envelope | The justified permitted configurations and exposure conditions for a specific device; an operational term for this node |
| Residual risk | Risk remaining after risk controls are implemented |

Based on Cogan et al., 2016, J Neural Eng; McCreery et al., 2010, J Neural Eng; ISO, 2019, 14971. The above are evidence-organization definitions, not verbatim standard definitions. A safe operating envelope is not a promise of zero risk.

## Current Understanding and Main Explanations

### 1. Single-pulse parameters are only part of safety evaluation

For an ideal rectangular constant-current pulse:

$$
Q=|I|\tau,\qquad D=\frac{Q}{A}
$$

Here $I$ is current amplitude, $\tau$ is single-phase duration, and $A$ is the geometric area of the exposed electrode. With μA and μs, the product is in pC; dividing by 1000 gives nC. If $Q$ is expressed in μC and $A$ in cm², then $D$ has units of μC/cm².

For non-rectangular waveforms, the integral of the actual current should be used; peak amplitude and the full phase width cannot simply be multiplied. The geometric area used in tissue-damage models and the effective area used in electrochemical characterization also cannot be interchanged at will. (Cogan et al., 2016, J Neural Eng)

| Dimension | Content to record | Limitation when used alone |
| --- | --- | --- |
| Charge per phase | Actual waveform and phase duration | Does not describe spatial distribution or repeated exposure |
| Charge density per phase | Specified geometric area and charge | The average does not represent local peaks |
| Electrode potential | Interfacial potential relative to a defined reference electrode | Depends on material, solution, and measurement conditions |
| Frequency and timing | Pulse repetition rate, stimulation trains, intervals | Different intervals may produce different physiological effects |
| Cumulative exposure | Actual stimulation on-time, pulses, and charge | The same total does not imply the same temporal distribution |
| Multichannel exposure | Individual channels and spatial overlap in tissue | The total cannot describe local tissue exposure |

This table is an engineering synthesis of Cogan et al., 2016, J Neural Eng and FDA, 2021, Implanted BCI Guidance and does not imply that a dose formula capable of converting all dimensions into one exists.

### 2. Different damage mechanisms and observation endpoints should be distinguished

| Risk mechanism | Possible consequences | Corresponding evidence |
| --- | --- | --- |
| Excessive neural activation | Excitability changes, neuronal loss, abnormal discharges | Animal histology, neurophysiology, and clinical events |
| Electrochemical reactions at the electrode interface | Metal dissolution, local chemical environment changes, and material damage | Potential, material analysis, and in vivo interface testing |
| Local current concentration | High local exposure of tissue near the electrode | Structure, field distribution, and tissue evaluation |
| Loss of control of stimulation output | Unintended intensity, duration, or channels | Output measurement, fault testing, and risk control |
| Combined effects of implantation and stimulation | Chronic foreign-body response, device degradation, and functional changes | Chronic studies with appropriate non-stimulation controls |

(Cogan et al., 2016, J Neural Eng; McCreery et al., 2010, J Neural Eng; FDA, 2021, Implanted BCI Guidance)

Electrode impedance, detection threshold, histology, and clinical symptoms reflect different objects. Stability of a single measure does not guarantee that other endpoints are normal; an abnormal change does not necessarily prove that stimulation caused tissue damage. Attribution should be based on specific observations and controls.

### 3. Electrochemical reversibility and tissue safety are not the same conclusion

Charge balance usually means that positive and negative charges cancel within one stimulation cycle, but it does not mean that every phase is within safe interfacial conditions. The review by Cogan et al. discussed risks related to metal dissolution, oxygen reduction, pH changes, and water electrolysis, and noted that in vivo charge injection capacity may be lower than that measured in saline in vitro.

(Cogan et al., 2016, J Neural Eng)

Therefore, electrode material and interface stability, tissue biological tolerance, and neural functional safety should be justified separately. The ability of a material to tolerate a given injected charge does not mean that neural tissue necessarily tolerates the same long-term stimulation; being within a given electrochemical potential range is also not sufficient evidence of no tissue damage.

### 4. Chronic safety must specify actual exposure, not only implantation duration

The time a device is present in the human body includes periods without stimulation. Actual stimulation exposure also requires distinguishing the on-time of each stimulation, number of pulses, stimulated electrodes, frequency, and charge level. For multi-electrode systems, the cumulative pulse count across all channels cannot be interpreted directly as exposure of a single neural site.

Long-term human studies can provide evidence on clinical tolerance, perceptual thresholds, and device status; chronic animal histology can supplement evidence on tissue damage that is difficult to obtain directly in humans. Each has limitations and cannot substitute for the other. (McCreery et al., 2010, J Neural Eng; Greenspon et al., 2026, Sci Transl Med)

## Key Research and Evidence

### 1. Classic large-electrode studies and Shannon's empirical model

McCreery et al. (1990) studied electrical stimulation damage with platinum electrodes of different sizes on the cortical surface of adult cats. The study used balanced biphasic current pulses, 400 μs per phase, 50 Hz, and 7 hours of continuous stimulation, and found that charge per phase and charge density jointly influenced the neural injury threshold. (McCreery et al., 1990, IEEE TBME)

Shannon (1992) proposed an empirical model based on related injury data. The expression given in the review by Cogan et al. (2016) is:

$$
\log_{10}D=k-\log_{10}Q
$$

Here $Q$ is in μC/phase and $D$ is in μC/cm²/phase. $k$ is an empirical parameter; the review notes that existing applications often used 1.5–2.0, but it is not a universal safety constant.

Substituting $D=Q/A$, for a model boundary with fixed area and fixed $k$:

$$
Q=\sqrt{10^k A}
$$

This is an algebraic derivation from the above empirical relationship, not a new tissue-safety experiment. If the units of charge and density are changed, the numerical value of $k$ must change accordingly. Values calculated in nC cannot be substituted directly into an empirical equation established in μC.

(Shannon, 1992, IEEE TBME; Cogan et al., 2016, J Neural Eng)

The original study addressed a limited set of surface large-electrode stimulation conditions. Frequency, stimulation-train duty cycle, electrode material, local current distribution, and differences in neural tissue are not fully represented by this equation. It cannot be used as direct safety certification for new penetrating microelectrodes or multichannel long-term sensory feedback.

This round verified the IEEE abstract of the original study, the PubMed abstract of Shannon, and the relevant main text of Cogan's review.

### 2. Chronic animal studies with microelectrodes: duty cycle alters damage expression

McCreery, Pikov, and Troyk (2010) studied activated iridium microelectrodes chronically implanted in sensorimotor cortex of 7 adult cats. After 450–1282 days of implantation, experimental sessions of 30 days, 8 hours per day, at 50 Hz were conducted.

| Original experimental condition | Observation in the original study |
| --- | --- |
| 2 nC/phase, 100 μC/cm², continuous stimulation | No change in neuronal density detected in surrounding tissue |
| 4 nC/phase, 200 μC/cm², 100% stimulation-train duty cycle | Neuronal loss in an area of at least 150 μm around the electrode tip |
| Same charge per phase and density, 50% stimulation-train duty cycle | Neuronal loss extent about 60 μm; obvious neuronal loss also seen around non-stimulated electrodes |

(McCreery et al., 2010, J Neural Eng)

The total on-time in the 50% condition was less than in the continuous-stimulation condition; therefore, the contributions of intermittent structure and cumulative stimulation time cannot be independently distinguished from this. Damage also occurred around non-stimulated electrodes, indicating that implantation mechanical injury and the long-term foreign-body interface need to be distinguished from additional stimulation effects.

This study is chronic animal evidence in which histological damage was clearly present. It does not prove that all stimulation below 2 nC/phase is safe, nor that all clinical stimulation reaching 4 nC/phase necessarily damages tissue. The experimental subjects, electrodes, tissue site, frequency, and duration are all conditions for inference. This round verified the publisher abstract and did not reanalyze all histological sections or statistical data.

### 3. Microelectrode damage thresholds cannot be copied directly from large-electrode models

Cogan et al. (2016) integrated animal, clinical, and modeling data and noted that penetrating microelectrode data do not directly follow the charge–density relationship established by the Shannon model for large electrodes. The authors' Fig. 5 discusses an empirical damage boundary of about 4 nC/phase, while explicitly cautioning against overinterpreting this value; frequency, duty cycle, and stimulated tissue all affect damage expression.

(Cogan et al., 2016, J Neural Eng)

Therefore, both large-electrode empirical density values and microelectrode empirical charge-per-phase values should be limited to their intended uses. About 4 nC/phase cannot be taken as a universal clinical ceiling, nor can microelectrode stimulation above a given large-electrode empirical density value be automatically judged to have caused damage.

This round verified the Shannon model, microelectrode, and conclusion-related text of the PMC review; not all historical studies included in the review were rechecked item by item.

### 4. Formal 2026 human long-term ICMS study: safety observations and actual exposure

Greenspon et al. (2026) published a long-term retrospective analysis of the early feasibility study NCT01894802, including 5 participants with spinal cord injury, all using microelectrode arrays implanted in somatosensory cortex.

| Metric | Reported in the formal version |
| --- | --- |
| Participants | 5 |
| Implantation duration | About 2–10 years |
| Cumulative implanted years | 27 years |
| Cumulative stimulation pulses in the abstract | More than 168 million |
| Cumulative stimulation in main-text Results | About 623 hours, 173 million pulses, 1724 mC charge |
| ICMS-related adverse events | 53 events, all sensations persisting after stimulation ended |
| ICMS-related serious adverse events | None observed |
| Detection threshold | Abstract reports an increase of about 3.5 μA/year |
| Electrodes still reliably eliciting touch | 64 ± 13% (reported in the abstract) |
| Proportion of usable electrodes in one participant implanted for 10 years | 60% |

(Greenspon et al., 2026, Sci Transl Med, Abstract, Results and Discussion)

The formal abstract and main text use different levels of precision for cumulative pulses; this node retains both figures and their sources without assigning them to different cohorts on its own. Actual stimulation duration was far shorter than cumulative implanted years; 27 years cannot be interpreted as 27 continuous years of stimulation.

Some participants in the study still retained residual natural touch. Using monofilament tactile thresholds, the authors found no decline in residual tactile sensitivity; they also found no clear relationship between the amount of stimulation an electrode received and its performance or longevity metrics. Transient after-sensations were recorded as adverse events because they may create a false sense of contact and may also indicate post-stimulation neural activity requiring attention. The study did not directly prove that every after-sensation was an epileptic seizure.

This evidence supports the preliminary safety and sensory-channel effectiveness of a specific protocol over years of use, but it still involves only 5 people, and exposure differed across electrodes. The authors also noted the need for larger studies. The absence of observed serious events does not mean that low-probability events, microscopic tissue changes, or risks in other brain regions can be ruled out.

This round verified the formal 2026 PubMed abstract and the Results, Discussion, and Safety assessments text returned by PMC; Table 1, Table 2, and supplementary materials were not checked item by item. Older data from the 2025 preprint, such as cumulative 24 years, were not used.

### 5. Statistical boundaries of zero serious events

Even when many pulses are recorded in a long-term trial, each pulse cannot be treated as an independent human safety sample. Stimulation within a participant shares electrodes, tissue, and clinical state, and adverse events may be related to cumulative exposure or temporal distribution.

If only to illustrate the uncertainty of zero events in a small sample, assume $n$ independent individuals, the same observation period, the same event probability, and complete follow-up; then the probability of zero events is:

$$
P(X=0)=(1-p)^n
$$

Its one-sided 95% exact upper confidence limit can be obtained as $1-0.05^{1/n}$. For a hypothetical 5 independent individuals, the calculated value is about 45.1%. This is only a statistical example within this node, not a true risk estimate for the Greenspon study: follow-up durations, stimulation amounts, and event conditions are not identical, and a fixed-period binomial model cannot be applied directly.

Risk reporting should specify whether the denominator is patients, implanted person-years, actual stimulation hours, electrodes, or pulses; where necessary, multiple denominators should be reported together, with an explanation of how repeated events and observation time were handled.

### 6. FDA and related standards' requirements for safety justification

The FDA 2021 guidance on implanted BCIs, III.L(5), printed page 22, recommends providing scientific justification for output parameters such as maximum current, charge density, current density, charge per phase, frequency, and duration for the intended use and stimulation duration, based on relevant literature and appropriate animal studies.

III.L(4) addresses measurement of actual stimulation output; III.N addresses non-clinical animal studies. Printed page 26 states that chronic in vivo evaluation of the complete device can provide more comprehensive information for long-term safety than acute or partial system testing, and recommends evaluating tissues and explanted components.

(FDA, 2021, Implanted BCI Guidance)

The official scope of ISO 14708-3:2017 applies to active implantable medical devices that stimulate the central or peripheral nervous system, and its public description distinguishes type testing from routine production testing. The official introduction to ISO 14971:2019 states that risk management should cover the device lifecycle and requires objective risk acceptability criteria, without specifying a uniform risk level for all devices. (ISO, 2017, 14708-3; ISO, 2019, 14971)

This round checked the original page images of printed pages 22 and 26 of the formal FDA PDF; for ISO, only official scope and status were verified, and the paid full texts of the standards were not obtained, so specific numerical values, mandatory test clauses, or unverified FDA-recognized versions are not cited.

### 7. How should the safe operating envelope be established and updated?

The following is a targeted evidence-review framework, not a clinical stimulation procedure or a unified product acceptance standard.

| Step | Evidence to be developed |
| --- | --- |
| Clarify intended use | Stimulation site, target function, patient population, expected frequency of use, and duration in years |
| Describe configuration | Electrode material, area, location, waveform, channel combination, and device version |
| Determine efficacy requirements | Minimum perceptible or functionally relevant stimulation range; distinguished from damage endpoints |
| Evaluate interface | Actual waveform, electrode potential, electrochemistry, and material stability |
| Evaluate tissue | Appropriate animal controls, chronic exposure, histology, and functional evaluation |
| Evaluate abnormalities | Risk controls for out-of-range output, continuous output, sensing or control failure, etc. |
| Clinical observation | Adverse events, post-stimulation symptoms, neural function, and actual exposure |
| Long-term reassessment | Threshold changes, usable channels, device versions, patient status, and new evidence |
| Residual risk | State acceptance criteria, expected benefits, and uncertainties that could not be ruled out |

Based on Cogan et al., 2016, J Neural Eng; McCreery et al., 2010, J Neural Eng; Greenspon et al., 2026, Sci Transl Med; FDA, 2021, Implanted BCI Guidance; ISO, 2019, 14971.

For stimulation systems with automatic adjustment, it must be verified that actual output always remains constrained by the justified parameters and exposure range. When detection thresholds rise, continually increasing output should not be regarded as necessarily reasonable compensation; perceptual function, device status, and remaining safety margin should be reassessed. Stopping or modifying a clinically necessary device must be decided by a professional team.

## Current Best-Supported Answer

1. **Long-term safety limits are a device-specific multidimensional envelope.** Electrodes, tissue, waveform, frequency, duty cycle, cumulative exposure, and multichannel relationships all need to be specified.
2. **Classic empirical models can be used only under their corresponding conditions.** The Shannon model and empirical microelectrode thresholds cannot serve as unified safety limits for all long-term neural stimulation.
3. **Tissue damage, electrochemical stability, and neural functional safety require different evidence.** Charge balance, normal impedance, or usable perception cannot independently prove comprehensive safety.
4. **Direct human studies support conditional long-term feasibility.** The 2026 ICMS study reported no serious stimulation-related events observed during years of implantation, but transient after-sensations, threshold changes, and reduced usable channels occurred, and the sample was limited.
5. **Safety justification should be updated with actual use and evidence.** Combine bench testing, chronic animal studies, human validation, output limits, and abnormal-condition handling, and specify residual risk and boundaries of applicability.

Based on McCreery et al., 2010, J Neural Eng; Cogan et al., 2016, J Neural Eng; Greenspon et al., 2026, Sci Transl Med; FDA, 2021, Implanted BCI Guidance.

This round is insufficient to propose unified safe current, charge density, stimulation duration, or lifetime pulse totals across stimulation sites, materials, and uses.

## Evidence Quality and Limits of Inference

- For the 1990 animal large-electrode study and the Shannon model, abstracts and relevant original review text were verified; historical empirical relationships are not equivalent to current standard limits.
- For the 2010 chronic microelectrode animal study, the publisher abstract was verified; not all histological images, statistical methods, and individual electrode results were rechecked.
- The 2016 review supports multifactorial safety mechanisms and the limitations of empirical models; its historical evidence scope cannot replace current device-specific validation.
- For the formal 2026 human study, the abstract and main-text retrieved text were verified, but supplementary data were not rechecked; participants were few, and cumulative pulse counts cannot substitute for independent clinical samples.
- FDA guidance is non-binding U.S. regulatory advice for a specific implanted BCI context; for ISO, only public scope and status were verified, and full standard texts were not checked.
- This round focuses on tissue and functional safety of electrical stimulation and does not systematically cover non-invasive stimulation, radiofrequency thermal safety, long-term infection, implant materials, or all neuromodulation indications.
- Verification date: 2026-12-08. Targeted search rather than systematic review; does not constitute clinical stimulation parameter recommendations or device safety certification.

## Open Questions

- Can reliable long-term multidimensional damage prediction models be established for different neural tissues and electrode configurations?
- How can multichannel local exposure and post-stimulation abnormal activity be accurately recorded in actual closed-loop use?
- Can a validated predictive relationship be established among detection thresholds, electrode interface metrics, and microscopic tissue damage?
- With cumulative exposure matched, how large is the independent effect of different stimulation timings on chronic tissue and neural function?
- How can uncertainty about rare adverse events and long-term risk be further constrained through larger human follow-up and appropriate animal evidence?

## References

| In-text citation | Authors/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (McCreery et al., 1990, IEEE TBME) | McCreery DB, Agnew WF, Yuen TG, Bullara L. Charge density and charge per phase as cofactors in neural injury induced by electrical stimulation | IEEE Transactions on Biomedical Engineering 37(10), 996–1001 | https://doi.org/10.1109/10.102812 | Original animal study | IEEE and PubMed abstracts; interaction of surface-electrode charge and density |
| (Shannon, 1992, IEEE TBME) | Shannon RV. A model of safe levels for electrical stimulation | IEEE Transactions on Biomedical Engineering 39(4), 424–426 | https://doi.org/10.1109/10.126616 | Empirical model | PubMed abstract; formula and conditions separately verified in the Cogan review |
| (McCreery et al., 2010, J Neural Eng) | McCreery D, Pikov V, Troyk PR. Neuronal loss due to prolonged controlled-current stimulation with chronically implanted microelectrodes in the cat cerebral cortex | Journal of Neural Engineering 7(3), 036005 | https://doi.org/10.1088/1741-2560/7/3/036005 | Original chronic animal experiment | Publisher abstract; 7 cats, charge, duty cycle, and histological results |
| (Cogan et al., 2016, J Neural Eng) | Cogan SF, Ludwig KA, Welle CG, Takmakov P. Tissue damage thresholds during therapeutic electrical stimulation | Journal of Neural Engineering 13(2), 021001 | https://doi.org/10.1088/1741-2560/13/2/021001 | Review of mechanisms and damage thresholds | Relevant PMC main text; Shannon model, microelectrodes, and electrochemical limitations |
| (Greenspon et al., 2026, Sci Transl Med) | Greenspon CM, Hobbs TG, Verbaarschot C, et al. Long-term safety and efficacy of intracortical microstimulation in humans | Science Translational Medicine 18(858), eaec3728, 2026-07-15 | https://doi.org/10.1126/scitranslmed.aec3728 | Long-term human early feasibility study | Formal-version abstract and PMC main-text retrieved text; 5 people, cumulative exposure and adverse events; not a universal safety threshold |
| (FDA, 2021, Implanted BCI Guidance) | FDA. Implanted [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Domain Boundaries and Classification/Brain-Computer Interface (BCI)\|Brain-Computer Interface (BCI)]] Devices for Patients with Paralysis or Amputation – Non-clinical Testing and Clinical Considerations | Final guidance, 2021-05-20, FDA-2014-N-1130 | https://www.fda.gov/media/120362/download | Regulatory guidance | Scope, III.L(4–5), III.N; checked page images of printed pages 22 and 26; non-binding recommendations |
| (ISO, 2017, 14708-3) | ISO 14708-3:2017. Implants for surgery — Active implantable medical devices — Part 3: Implantable neurostimulators | Second edition, 2017-04; official page confirmed in 2026 | https://www.iso.org/standard/60539.html | International standard | Official scope and status; full-text clauses not verified |
| (ISO, 2019, 14971) | ISO 14971:2019. Medical devices — Application of risk management to medical devices | Third edition, 2019-12; official page confirmed in 2025 | https://www.iso.org/standard/14971 | International standard | Official introduction and status; lifecycle risk management, does not provide a uniform risk limit; full text not verified |
