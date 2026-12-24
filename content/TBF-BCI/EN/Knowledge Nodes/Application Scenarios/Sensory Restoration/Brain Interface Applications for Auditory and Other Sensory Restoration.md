---
publish: true
type: application
title: "Brain Interface Applications for Auditory and Other Sensory Restoration"
description: "Neural interface applications for auditory, olfactory, gustatory, and vestibular sensory disorders, focusing on central auditory neuroprostheses and distinguishing sensory elicitation, information delivery, actual functional benefit, and natural sensory restoration."
aliases: []
review_status: needs_review
agent: GPT-6.2
---

# Brain Interface Applications for Auditory and Other Sensory Restoration

> **One-sentence introduction:** Sensory-restoration neural interfaces provide artificial sensory information to people with impaired sensory function by stimulating auditory or other sensory pathways. Among these, auditory brainstem implantation has a clinical evidence basis for specific indications, while direct auditory cortex stimulation, artificial olfaction, and taste still require separate evaluation of sensory-elicitation and functional-reconstruction evidence (FDA, 2000, P000015; Patel et al., 2022, J Neurosci; Holbrook et al., 2019, Int Forum Allergy Rhinol; Mazzola et al., 2017, Ann Neurol).

## Quick Understanding

The goal of sensory-restoration interfaces is to give users functionally meaningful sensory information. Depending on the site of damage, artificial input can act on peripheral sensory nerves, the brainstem, the midbrain, or the cerebral cortex. For example, cochlear implants stimulate the auditory nerve, auditory brainstem implants stimulate the cochlear nucleus, and auditory midbrain implants target the inferior colliculus of the midbrain (NIDCD, 核验于2026-12-07, Cochlear Implants; FDA, 2000, P000015; Lim et al., 2009, Trends Amplif).

The term brain interface in this node includes interfaces that input sensory information directly into the central nervous system. Cochlear implants and vestibular neuroprostheses are adjacent peripheral nerve interfaces and are not automatically classified as direct brain–computer interfaces (BCI) merely because their signals are ultimately processed by the brain. Sensory-stimulating interfaces also do not necessarily possess brain-activity decoding or bidirectional information-transfer capability.

To understand this application, three goals should be examined separately: whether a reproducible sensation is elicited, whether information related to the external environment that can be discriminated is conveyed, and whether the user obtains functional benefit in specific tasks or daily life. Artificial sensation during device operation is not equivalent to restoration of natural sensation that persists after the device is switched off.

## Application Needs and Applicable Scenarios

| Scenario | Main functional need | Evidence and applicability boundary |
| --- | --- | --- |
| Severe hearing loss | Acquire environmental sounds and speech information | The cochlear implant is the clinical reference for a peripheral auditory neuroprosthesis; its efficacy cannot be directly extrapolated to central stimulation devices (NIDCD, 核验于2026-12-07, Cochlear Implants) |
| Auditory nerve injury or insufficient benefit from a cochlear implant | Provide artificial input at a more central auditory pathway | Auditory brainstem implantation has clinical studies and approval records for specific indications; midbrain implantation has early human studies (FDA, 2000, P000015; Garcia et al., 2024, Otolaryngol Head Neck Surg; Lim et al., 2009, Trends Amplif) |
| Difficulty understanding speech in noise | Improve intelligibility of target speech | Auditory cortex stimulation studies provide single-case experimental evidence; they have not shown replacement of lost peripheral auditory input (Patel et al., 2022, J Neurosci) |
| Olfactory dysfunction | Detect and discriminate odor-related information | Olfactory bulb stimulation has sensory-elicitation studies; environmental odor coding and long-term use still need validation (Holbrook et al., 2019, Int Forum Allergy Rhinol; Henderson et al., 2026, Neuromodulation) |
| Gustatory dysfunction | Acquire taste information from food | Insular electrical stimulation studies report taste perception, but participants were mainly patients undergoing presurgical epilepsy evaluation rather than people with taste loss (Mazzola et al., 2017, Ann Neurol) |
| Bilateral vestibular hypofunction | Improve head-motion information input, balance, and gait | Peripheral vestibular nerve stimulation has small-sample long-term-use studies, which also reported hearing impairment (Chow et al., 2021, N Engl J Med) |

### Knowledge Boundaries

This node focuses on central auditory neuroprostheses, while also covering reconstruction evidence for olfaction, taste, and vestibular sensation. Cochlear implants and peripheral vestibular implants are used to illustrate the scope of adjacent technologies; specific product architectures and complete clinical treatment guidelines are not expanded here.

Vision, skin touch, and proprioception already have separate topics and are not repeated here. Interoception, pain modulation, and temperature-sensation reconstruction are not the main objects of this round's empirical review; omission does not mean relevant research does not exist.

The primary functional goal is sensory substitution; studies of auditory cortex stimulation enhancing residual sound processing belong to adjacent sensory-enhancement applications. Research participants in whom sensation is elicited and the population expected to receive sensory-restoration treatment must be described separately.

## Scientific and Technical Basis

### Auditory Pathways and Stimulation Targets

| Target | Corresponding interface | Basic principle |
| --- | --- | --- |
| Auditory nerve | Cochlear Implant (CI) | Uses intracochlear electrodes to activate available auditory nerve fibers and deliver acoustic information centrally |
| Cochlear nucleus | Auditory Brainstem Implant (ABI) | Bypasses cochlear and auditory-nerve peripheral input to provide artificial auditory signals at the brainstem |
| Inferior Colliculus (IC) | Auditory Midbrain Implant (AMI) | Expresses auditory-related information through midbrain stimulation |
| Auditory cortex | Direct cortical electrical stimulation | Elicits sound perception or alters perception of existing acoustic input in human experiments |

Source: official cochlear-implant introduction, ABI approval record, AMI research review, and human auditory cortex experiments (NIDCD, 核验于2026-12-07, Cochlear Implants; FDA, 2000, P000015; Lim et al., 2009, Trends Amplif; Fenoy et al., 2006, Brain Res).

Tonotopic organization is one important basis for artificial auditory coding, but pitch, loudness, and temporal cues obtained at different stimulation locations need to be evaluated jointly. Early AMI studies showed that providing these cues alone is still insufficient to guarantee open-set speech recognition (Lim et al., 2009, Trends Amplif).

The effects of direct auditory cortex stimulation are not all auditory enhancement: studies have observed both sound elicitation and auditory suppression in different regions, indicating that stimulation target and functional organization influence perceptual outcomes (Fenoy et al., 2006, Brain Res).

### Coding Issues in Olfaction and Taste

The Olfactory Bulb (OB) is an important structure for olfactory information processing. An olfactory neural interface needs to establish a verifiable relationship between external odor information, stimulation patterns, and subjective odor perception. A 2026 systematic review of olfactory bulb and tract stimulation summarized animal and human studies and discussed translational requirements such as electrode placement and long-term biocompatibility (Henderson et al., 2026, Neuromodulation).

Direct stimulation of the insula can elicit some gustatory and olfactory perceptions, and the related regions overlap with oral somatosensory representation. This suggests taste, smell, and oral sensation need to be distinguished in evaluation; a single subjective report cannot support inference of selective, stable taste coding (Mazzola et al., 2017, Ann Neurol).

### Vestibular Motion Information

A vestibular neuroprosthesis can use head-movement measurements to modulate stimulation signals, delivering head-rotation-related information to vestibular nerve branches innervating the semicircular canals. Its functional goals include improving performance related to gaze stability, posture, and gait, not merely eliciting a subjective sensation of movement (Chow et al., 2021, N Engl J Med).

Vestibular sensation and proprioception are different sensory sources; both may participate in balance control, but functional changes produced by vestibular nerve stimulation cannot be classified as restoration of limb position sense.

## Implementation and Interaction Tasks

### Representative Implementations

| Route | Information source and output | Existing tasks and conditions of use |
| --- | --- | --- |
| CI | Environmental acoustic signals processed to drive intracochlear electrodes | Sound and speech perception; requires appropriate clinical evaluation and auditory rehabilitation (NIDCD, 核验于2026-12-07, Cochlear Implants) |
| ABI | External sound processed to drive cochlear-nucleus stimulation | Sound detection, closed-set and open-set speech recognition; outcomes vary with etiology and study population (Garcia et al., 2024, Otolaryngol Head Neck Surg) |
| AMI | Acoustic information converted to inferior-colliculus stimulation | Early human studies evaluating auditory psychophysics and speech tasks, plus a trial registration for a dual-probe array (Lim et al., 2009, Trends Amplif; ClinicalTrials.gov, 核验于2026-12-07, NCT02984202) |
| Auditory cortex stimulation | Intracranial electrodes directly stimulate auditory-related regions | Eliciting sound or altering existing sound perception; experimental stimulation cannot yet be regarded as a mature microphone-driven auditory prosthesis (Fenoy et al., 2006, Brain Res; Patel et al., 2022, J Neurosci) |
| Olfactory bulb stimulation | Human experiments directly testing the relationship between electrical stimulation and olfactory reports | Sensory elicitation and repeated testing; daily-use validation driven by an external odor sensor was not completed in that study (Holbrook et al., 2019, Int Forum Allergy Rhinol) |
| Insular stimulation | Intracranial stimulation during clinical monitoring | Reports of taste, smell, and other perceptions and functional localization; not equivalent to a usable taste prosthesis (Mazzola et al., 2017, Ann Neurol) |
| Vestibular implant | Head-rotation measurement drives vestibular nerve stimulation | Long-term wear, balance, gait, and quality-of-life evaluation; a peripheral nerve interface (Chow et al., 2021, N Engl J Med) |

### Typical Interaction Flow

The following is a functional flow summarized from cochlear-implant, auditory-implant, and vestibular-prosthesis studies and does not represent that all sensory prostheses have realized these steps (NIDCD, 核验于2026-12-07, Cochlear Implants; Lim et al., 2009, Trends Amplif; Chow et al., 2021, N Engl J Med).

1. Clarify functional goals, site of sensory impairment, and available neural pathways.
2. Acquire environmental sound, head motion, or other information to be delivered.
3. Convert the input signal into stimulation coding suited to the specific interface.
4. Calibrate sensation location, quality, threshold, and discriminability for the user.
5. Evaluate information transfer and functional role of artificial sensation in real tasks.
6. Evaluate training needs, stability, and safety based on use outcomes.

Environmental odor capture and coding for olfactory prostheses is a design goal requiring further validation. Existing short-term olfactory bulb stimulation studies cannot prove this flow has been fully realized (Henderson et al., 2026, Neuromodulation).

## Application Evaluation and Actual Evidence

### Evaluation Dimensions

The following metrics are evaluation suggestions organized from application goals and representative literature, not unified clinical standards across sensory modalities.

| Sensory type | Suggested evaluation metrics | Key controls and interpretation boundaries |
| --- | --- | --- |
| Auditory | Sound detection, pitch and loudness discrimination, word and sentence recognition, speech intelligibility in noise | Distinguish presence of lip-reading, quiet versus noise, closed-set versus open-set tasks |
| Olfaction | Odor detection, intensity, quality discrimination, odor identification, repeatability | Exclude non-olfactory cues from nasal stimulation; distinguish real odor input from preset stimulation |
| Taste | Perception quality, intensity, correct discrimination rate, distinction from oral somatosensation | Subjective perception is not equivalent to identifying foods or restoring taste function |
| Vestibular sensation | Balance, gait, gaze stability, vertigo and quality-of-life scales | Compare baseline and stimulation conditions while evaluating hearing and other adverse events |
| Long-term real use | Calibration and maintenance burden, device usage time, daily function, user reports, and safety | Laboratory performance does not directly represent long-term independent-use ability |

Evaluation examples can be found in auditory brainstem implant systematic reviews, olfactory bulb and insular stimulation studies, and vestibular implant clinical studies (Garcia et al., 2024, Otolaryngol Head Neck Surg; Holbrook et al., 2019, Int Forum Allergy Rhinol; Mazzola et al., 2017, Ann Neurol; Chow et al., 2021, N Engl J Med).

### Auditory Reconstruction: Human and Pooled Evidence

**Auditory brainstem implantation.** The systematic review by Garcia et al. searched studies published 1990–2021, included 36 studies, and extracted data from 662 patients with tumor etiology and 267 with nontumor etiology. Among studies including tumor-etiology patients, weighted means were 39.2% for closed-set word recognition, 23.4% for open-set word recognition, and 21.5% for open-set sentence recognition. The review also used its constructed Auditory Perception Ranking scale for Speech Perception in adults and children (APROSPER) for pooled comparison (Garcia et al., 2024, Otolaryngol Head Neck Surg).

These values are cross-study pooled results reported by the review, not individual probabilities of benefit, nor direct comparisons under uniform experimental conditions. This round verified only the abstract and does not judge overall superiority of ABI over other prostheses based on pooled values.

**Auditory midbrain implantation.** The 2009 review by Lim et al. documented 5 patients implanted with a single-probe, 20-electrode AMI and summarized preliminary surgical, psychophysical, and speech outcomes for the first 3 patients. The study reported substantial individual variation, and even the best-performing participant at that time had not achieved open-set speech recognition independent of lip-reading (Lim et al., 2009, Trends Amplif).

This conclusion is limited to the early configurations reported in that paper and is not used to assert a performance ceiling for later AMI systems.

**Auditory cortex stimulation.** Patel et al., in a neurosurgical patient undergoing intracranial electrode monitoring, found that stimulating the left planum temporale (PT) improved speech perception in noise. The study supports involvement of this region in acoustic-scene processing and provides experimental evidence of sensory enhancement, but is not a clinical trial of completely deaf patients understanding speech through artificial cortical input (Patel et al., 2022, J Neurosci).

The original paper also has an erratum (DOI: 10.1523/JNEUROSCI.1096-22.2022); this round did not fully re-check the erratum content and therefore does not cite its specific percentage improvement.

### Other Senses: Human Studies

| Study | Participants and task | Reported results and limitations |
| --- | --- | --- |
| (Weiss et al., 2016, Cereb Cortex) | 50 olfactory-intact volunteers; electrical stimulation of regions related to nasal olfactory mucosa | Did not elicit conscious olfactory perception; the study also reported brain-activity changes. Shows neural activity changes do not necessarily produce subjective smell. The stimulation site differs from olfactory bulb stimulation and cannot be used to deny all olfactory prosthesis approaches. |
| (Holbrook et al., 2019, Int Forum Allergy Rhinol) | 5 participants with prior sinus surgery and intact olfaction; electrical stimulation via the ethmoid region | 3 reported olfactory perception; related reports could be reproduced after experimentally induced anosmia, but cortical evoked-potential recordings did not provide objective support. Cannot be extrapolated to environmental odor identification in long-term anosmic patients. |
| (Mazzola et al., 2017, Ann Neurol) | 221 patients undergoing presurgical evaluation for refractory epilepsy, 651 insular stimulations | Among 550 stimulations producing clinical responses, 15 elicited taste perception (2.7%). This proportion uses number of stimulations as denominator, not patient benefit rate; the study was not a taste-function restoration trial. |
| (Chow et al., 2021, N Engl J Med) | 8 participants with adult-onset bilateral vestibular hypofunction; unilateral implant, head-rotation-related stimulation | At 6 months some balance, gait, and patient-reported measures improved; 6 completed 1-year evaluation; 7 had reduced hearing on the implanted side. Small-sample functional evidence; does not prove general safety or replacement of all vestibular function. |

### Functional Benefit and Risks of Vestibular Prostheses

In the study by Chow et al., the Dynamic Gait Index (DGI, 0–24 points) had a baseline median of 12.5 and a 6-month median of 22.5; the median of paired individual changes was 10.5 points, 95% confidence interval 1.5–12.0. This median paired change and the difference between group medians at the two time points are different statistics. The study also reported hearing loss on the implanted side (Chow et al., 2021, N Engl J Med).

This evidence indicates evaluation of sensory restoration cannot focus only on the target sense or a single functional indicator; effects on adjacent sensory systems should also be examined.

### Evidence Synthesis

Existing evidence supports that central auditory stimulation can provide useful auditory information in specific individuals, and supports electrical elicitation of some olfactory and gustatory perceptions and functional validation of peripheral vestibular stimulation. Different modalities differ markedly in study populations, information coding, and outcome metrics, and cannot be described with one maturity grade or one success rate.

This round did not obtain sufficient clinical material to confirm that olfactory, gustatory, and direct auditory cortex prostheses achieve long-term independent sensory reconstruction in broad target populations. This is a limitation of this round's verification scope, not a claim that all relevant research is absent.

## Current Maturity and Translation Conditions

The following are representative materials verified as of 2026-12-07, not a complete list of clinical and regulatory status in all countries or regions.

### Auditory Implants With Specific Regulatory Approval

The original U.S. FDA premarket approval (PMA) record P000015 shows that the Nucleus 24 Auditory Brainstem Implant System was approved in 2000, originally for patients at least 12 years old with diagnosed neurofibromatosis type 2 (NF2), aiming to provide useful hearing through cochlear-nucleus stimulation (FDA, 2000, P000015).

The above describes only that original approval record and cannot replace current full labeling, subsequent supplemental approvals, and individual indication review. Regulatory status in other countries, etiologies, or systems must be verified separately.

The cochlear implant is a related mature clinical technology, but its peripheral stimulation mechanism differs from central auditory interfaces (NIDCD, 核验于2026-12-07, Cochlear Implants).

### Midbrain, Cortical, and Other Sensory Interfaces

- AMI has early human studies. Registration NCT02984202 describes safety, reliability, and performance objectives of a novel dual-probe AMI for deaf NF2 patients; this round did not verify the trial's latest recruitment status, completion, or result data (Lim et al., 2009, Trends Amplif; ClinicalTrials.gov, 核验于2026-12-07, NCT02984202).
- Auditory cortex stimulation has human functional-localization and sensory-modulation studies, but this round did not verify commercial approval records for a direct-cortex auditory prosthesis (Fenoy et al., 2006, Brain Res; Patel et al., 2022, J Neurosci).
- The 2026 systematic review of olfactory bulb and tract stimulation included research retrieved through 2025-12-31 and still treats electrode selection, placement, and clinical translation requirements as important issues; technical prospects in the review are not described as achieved therapy (Henderson et al., 2026, Neuromodulation).
- Current included evidence for taste is mainly human sensory functional localization; vestibular evidence includes long-term wear and functional-outcome studies. This round did not independently verify the latest commercial regulatory status of either (Mazzola et al., 2017, Ann Neurol; Chow et al., 2021, N Engl J Med).

Further translation requires reliable mapping between external information and artificial sensation for each sensory modality, with clear target populations, stimulation specificity, long-term functional benefit, and safety. Approval or history of actual use of one class of auditory implant cannot serve as translation evidence for other sensory prostheses.

## Safety, Ethics, and Real-World Limits

### Reported Risks and Experimental Limits

- Auditory cortex stimulation does not always produce useful sound perception; some stimulation sites can cause auditory suppression (Fenoy et al., 2006, Brain Res).
- The small-sample olfactory bulb stimulation experiment by Holbrook et al. reported participants were generally tolerant with only mild discomfort; short-term experimental results cannot replace chronic implant safety data (Holbrook et al., 2019, Int Forum Allergy Rhinol).
- The vestibular implant study observed reduced hearing on the implanted side, indicating improvement in the target sense may be accompanied by impairment of other sensory function (Chow et al., 2021, N Engl J Med).
- Implant-surgery risks, stimulation-related adverse reactions, device failure, infection, and long-term tissue reactions should be evaluated per specific system. This round did not systematically verify adverse-event incidence for each device and does not provide universal safety thresholds.

### Use and Evaluation Limits

Auditory studies need to retain conditions such as residual hearing, lip-reading, hearing aids, and training; olfactory and gustatory studies need to distinguish chemosensory from other somatosensory cues; vestibular studies need to retain gait, balance, and hearing measurements. For regimens lacking real-use data, research-task performance is not written as home-use effectiveness.

This round has not completed dedicated evidence verification on long-term maintenance cost, cross-population accessibility, stability of sensory coding, and natural sensory changes after device discontinuation.

### Ethics and Application Review Recommendations

It is recommended to clearly inform users of the implant purpose, expected sensory quality, functions that may not be achieved, known risks, and uncertainties, and to review device-exit and long-term follow-up arrangements. Autonomous choices of deaf people and people with other sensory impairments should be respected, and sensory reconstruction should not be made a prerequisite for obtaining social support or accessibility services. Systems involving environmental sound recording should also evaluate privacy protection for users and people around them.

The above are application review recommendations of this node, not ethical events reported in the literature, nor do they constitute clinical-indication judgments or operating standards.

## References

| In-text citation | Author / institution, year, and title | Journal / release information | DOI / stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (NIDCD, 核验于2026-12-07, Cochlear Implants) | National Institute on Deafness and Other Communication Disorders. Cochlear Implants. | Official NIH/NIDCD educational webpage | [Official webpage](https://www.nidcd.nih.gov/health/cochlear-implants) | Official professional education | Verification scope: official webpage search excerpt; supports cochlear-implant target and auditory-rehabilitation background; does not replace product labeling or individual efficacy evidence. |
| (FDA, 2000, P000015) | U.S. Food and Drug Administration. Nucleus 24 Auditory Brainstem Implant System. | U.S. original PMA record P000015 | [FDA approval record](https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpma/pma.cfm?id=P000015) | Official regulatory record | Verification scope: FDA database search excerpt, direct page access limited; supports original approval target, NF2 and age conditions; current full labeling or all supplemental approvals not verified. |
| (Fenoy et al., 2006, Brain Res) | Fenoy AJ et al. 2006. Hearing suppression induced by electrical stimulation of human auditory cortex. | Brain Research | [DOI](https://doi.org/10.1016/j.brainres.2006.08.013) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC3816378/) | Human primary study | Verification scope: PubMed abstract and PMC full-text search excerpts; supports sensory elicitation and suppression at different auditory cortex sites; complete experimental statistics not verified. |
| (Lim et al., 2009, Trends Amplif) | Lim HH, Lenarz M, Lenarz T. 2009. Auditory midbrain implant: a review. | Trends in Amplification, 13(3), 149–180 | [DOI](https://doi.org/10.1177/1084713809348372) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/19762428/) | Development review and summary of early human studies | Verification scope: PubMed bibliographic information, complete abstract, and related figure captions; supports AMI target, configuration, early cases, and speech-recognition boundaries. |
| (Weiss et al., 2016, Cereb Cortex) | Weiss T et al. 2016. From Nose to Brain: Un-Sensed Electrical Currents Applied in the Nose Alter Activity in Deep Brain Structures. | Cerebral Cortex, 26(11), 4180–4191 | [DOI](https://doi.org/10.1093/cercor/bhw222) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC5066827/) | Human primary study | Verification scope: PubMed abstract and journal full-text search excerpts, including Fig. 1 related results; supports no elicited smell and brain-activity changes. Different from olfactory bulb stimulation approach. |
| (Mazzola et al., 2017, Ann Neurol) | Mazzola L et al. 2017. Gustatory and olfactory responses to stimulation of the human insula. | Annals of Neurology | [DOI](https://doi.org/10.1002/ana.25010) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/28796326/) | Human functional-localization study | Verification scope: journal and PubMed abstract search excerpts; supports study sample, stimulation counts, taste responses, and multimodal localization; does not support clinical taste restoration. |
| (Holbrook et al., 2019, Int Forum Allergy Rhinol) | Holbrook EH, Puram SV, See RB, Tripp AG, Nair DG. 2019. Induction of smell through transethmoid electrical stimulation of the olfactory bulb. | International Forum of Allergy & Rhinology, 9(2), 158–164; published online 2018-11-27 | [DOI](https://doi.org/10.1002/alr.22237) | Human pilot study | Verification scope: publisher complete abstract Methods, Results, Conclusion; supports 3/5 subjective olfactory reports, reproducible observation after experimental anosmia, and objective-evidence gap; full text not obtained. |
| (Chow et al., 2021, N Engl J Med) | Chow MR et al. 2021. Posture, Gait, Quality of Life, and Hearing with a Vestibular Implant. | New England Journal of Medicine | [DOI](https://doi.org/10.1056/NEJMoa2020457) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/33567192/) | Human early clinical study | Verification scope: journal abstract and full-text result search excerpts; supports 8 participants, 6-month and 1-year evaluations, DGI statistics, and hearing risk; not all appendices and event tables fully re-checked. |
| (Patel et al., 2022, J Neurosci) | Patel P et al. 2022. Improved Speech Hearing in Noise with Invasive Electrical Brain Stimulation. | Journal of Neuroscience, 42(17), 3648–3658 | [DOI](https://doi.org/10.1523/JNEUROSCI.1468-21.2022) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/35347046/) · [Erratum](https://doi.org/10.1523/JNEUROSCI.1096-22.2022) | Human case study | Verification scope: PubMed complete abstract, related figure captions, and erratum record; supports planum temporale stimulation improving speech perception in noise; single case, erratum and effect sizes not fully re-checked. |
| (Garcia et al., 2024, Otolaryngol Head Neck Surg) | Garcia A et al. 2024. Auditory Brainstem Implant Outcomes in Tumor and Nontumor Patients: A [[TBF-BS/EN/04_Evidence and Reasoning/Research Design/Systematic Review\|Systematic Review]]. | Otolaryngology–Head and Neck Surgery, 170(6), 1648–1658 | [DOI](https://doi.org/10.1002/ohn.662) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/38329219/) | Systematic review | Verification scope: PubMed complete abstract search scope, number of included studies, sample, and pooled results; full text not obtained for heterogeneity and bias review. |
| (Henderson et al., 2026, Neuromodulation) | Henderson D et al. 2026. Electrical Stimulation of the Olfactory Bulb and Tract: A [[TBF-BS/EN/04_Evidence and Reasoning/Research Design/Systematic Review\|Systematic Review]] of Preclinical and Clinical Studies. | Neuromodulation; published 2026 | [DOI](https://doi.org/10.1016/j.neurom.2026.05.009) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/42429716/) | Systematic review | Verification scope: journal and database abstract, full-text search excerpts; supports scope of olfactory bulb and tract stimulation studies, search through 2025-12-31, and translation issues; included studies and bias assessment not fully verified. |
| (ClinicalTrials.gov, 核验于2026-12-07, NCT02984202) | ClinicalTrials.gov. Auditory Midbrain Implant Study. | Clinical trial registration NCT02984202 | [Registration page](https://clinicaltrials.gov/study/NCT02984202) | Formal trial registration | Verification scope: registration-page search excerpts of objectives and dual-probe AMI description; not evidence of trial completion, current recruitment status, or efficacy. |
