---
publish: true
title: Artificial Tactile Feedback in Neural Prostheses
description: For people with upper-limb loss and spinal cord injury, the functional requirements, implementation approaches, human evidence, and translation limitations of conveying prosthesis contact and grasping-related information through neural interfaces.
created: 2026-12-19T06:26:15.562Z
---

# Artificial Tactile Feedback in Neural Prostheses

> **One-sentence introduction:** Artificial tactile feedback in neural prostheses aims to convey information about contact between the prosthesis and objects to the user through neural stimulation, in order to support grasping and object manipulation; human studies have verified partial sensation elicitation and functional benefits in specific tasks (Raspopovic et al., 2014, Sci Transl Med; Flesher et al., 2021, Science).

## Quick Understanding

Artificial tactile feedback requires not only that the prosthesis detect contact, but also that the user obtain sensory information related to that contact. In a bidirectional brain–computer interface (bidirectional BCI), neural activity in the motor cortex can be used to control a robotic arm, while electrical stimulation of the primary somatosensory cortex can provide tactile feedback driven by sensors on the robotic hand. In this way, in addition to observing the robotic hand, the user can use artificially evoked touch to participate in grasping control (Flesher et al., 2021, Science).

Three validation goals need to be distinguished: whether discriminable sensations can be evoked, whether the sensations can convey actual contact information, and whether that information can improve task performance. Even if an artificial sensation is described as natural touch, it does not mean that a complete cutaneous sensory system, or the ability to sense naturally after device deactivation, has been restored.

## Application Requirements and Applicable Scenarios

| Target group or scenario | Functional requirement | Representative human evidence |
| --- | --- | --- |
| Upper-limb dysfunction after cervical spinal cord injury | Manipulate objects with a brain-controlled robotic arm and obtain contact- and grasping-related sensations | A single-case bidirectional BCI study observed reduced task time under artificial tactile conditions (Flesher et al., 2021, Science) |
| Upper-limb amputation | Perceive prosthetic hand contact, regulate grip force, and discriminate object properties | Peripheral nerve stimulation studies verified the feasibility of conveying artificial sensation through residual-limb nerves (Raspopovic et al., 2014, Sci Transl Med; Tan et al., 2014, Sci Transl Med) |
| Home and community use | Use sensory feedback for daily manipulation and evaluate the prosthesis-use experience | A home-use study of two upper-limb amputee participants reported changes in usage behavior and self-efficacy (Graczyk et al., 2018, Sci Rep) |
| Sensory neuroprosthesis research | Improve the spatial and temporal information-expression capacity of artificial touch | Human cortical stimulation studies have explored the perception of edge orientation, shape, and movement across the skin surface (Valle et al., 2025, Science) |

### Knowledge Boundary

This node focuses on artificial cutaneous tactile feedback for upper-limb neural prostheses, including cortical-stimulation-type BCI, as well as peripheral nerve interfaces with the same functional requirements.

A peripheral nerve interface is not equivalent to a direct brain–computer interface. A system in which a myoelectric-signal-controlled prosthetic hand stimulates peripheral nerves belongs to related neural prosthesis technology, but should not be classified as a BCI that directly reads brain activity merely because it has bidirectional information transmission.

This node mainly concerns sensory function substitution and functional recovery during device use, and does not treat assisted manipulation performance as repair of nerve injury. Joint position sense and limb movement sense fall primarily within the scope of proprioceptive reconstruction and motor feedback; pure visual cues, restoration of pain sensation, and general rehabilitation training are not developed here.

## Scientific and Technical Foundations

### Tactile Information and Object Manipulation

When grasping an object, cutaneous sensation can provide contact- and grasping-related information. In human experiments with a cortical bidirectional BCI, artificial touch supplemented visual feedback, and the improvement mainly occurred in the time required to grasp an object, rather than in enhanced decoding of motor commands alone (Flesher et al., 2021, Science).

For artificial tactile systems, the following three levels should be distinguished:

- **Physical measurement quantity:** Force, torque, or other contact-related signals recorded by prosthetic hand sensors.
- **Stimulation encoding:** Converting measured quantities into electrode selection, stimulation intensity, frequency, or spatiotemporal stimulation patterns.
- **Evoked percept:** The location, intensity, and quality of sensation actually reported by the user or demonstrated through discrimination-task performance.

Experimental calibration is needed among the three; sensor measurements cannot be directly regarded as subjective sensory quantities. The bidirectional BCI of Flesher et al. used robotic hand torque signals to modulate stimulation current amplitude, but its torque measurements, stimulation amplitudes, and sensation intensities remain different physical or psychophysical variables (Flesher et al., 2016, Sci Transl Med; Flesher et al., 2021, Science).

### Site of Action of Neural Stimulation

**Peripheral nerve stimulation (PNS).** The residual neural afferent pathways of upper-limb amputees can be activated by electrical stimulation, so that sensation is localized to the missing hand. Human studies have used intrafascicular electrodes and non-penetrating nerve-cuff electrodes respectively to evoke artificial touch (Raspopovic et al., 2014, Sci Transl Med; Tan et al., 2014, Sci Transl Med).

**Intracortical microstimulation (ICMS).** For sensory afferent deficits caused by spinal cord injury, the primary somatosensory cortex (S1) can be stimulated directly, bypassing the damaged afferent pathways. A 2016 single-case study evoked sensations localized to the hand in the hand cortical representation area and observed an adjustable relationship between stimulation amplitude and sensation intensity (Flesher et al., 2016, Sci Transl Med).

The choice between the two routes depends on the lesion site and residual pathways, and does not mean that they are interchangeable in any patient.

### Somatotopic Localization and Sensory Coding

Somatotopic organization makes it possible that stimulating a specific cortical area evokes a sensation localized to a specific body part. A projected field (PF) refers to the distribution range of an artificial sensation on the body surface as reported by the user.

Single-electrode stimulation can express local contact; the spatial arrangement of multiple electrodes and the temporal order of stimulation can also be used to express more complex tactile features. A 2025 study used multielectrode patterned stimulation to explore edge and skin-surface movement sensations. This result supports further increasing the information-expression capacity of artificial touch, but does not mean that natural tactile coding has been fully reproduced (Flesher et al., 2016, Sci Transl Med; Valle et al., 2025, Science).

## Implementation Approaches and Interaction Tasks

### Closed-Loop Functional Flow

The following is a functional flow summarized from published neural prosthesis studies, not the complete technical architecture of a specific named system (Raspopovic et al., 2014, Sci Transl Med; Flesher et al., 2021, Science).

1. Acquire movement-related brain activity or muscle electrical activity to generate prosthesis control commands.
2. The prosthetic hand or robotic arm performs reaching, grasping, releasing, and other actions.
3. Prosthesis sensors measure contact-related physical quantities.
4. According to the calibrated encoding relationship, convert sensor output into peripheral nerve or somatosensory cortex stimulation.
5. The user obtains artificial sensation and combines it with vision and available natural sensation to adjust subsequent actions.

### Representative Implementation Routes

| Route | Verified implementation approach | Tasks and applicability boundaries |
| --- | --- | --- |
| Intrafascicular stimulation | Prosthetic hand sensing information drives multichannel intrafascicular electrodes of the median and ulnar nerves | A single amputee participant performed grip-force regulation and object-property discrimination; cannot directly prove the effectiveness of afferent pathways after spinal cord injury (Raspopovic et al., 2014, Sci Transl Med) |
| Nerve-cuff stimulation | Non-penetrating peripheral nerve-cuff electrodes evoke sensations localized to the missing hand through different stimulation patterns | Two amputee participants reported different tactile qualities and stable responses (Tan et al., 2014, Sci Transl Med) |
| Cortical bidirectional BCI | Motor cortex recording for robotic arm control; robotic-hand contact-related signals drive S1 microstimulation | A single tetraplegic participant performed grasping and object-transfer tasks (Flesher et al., 2021, Science) |
| Multielectrode spatiotemporal stimulation | Combine multiple stimulation channels according to the spatial distribution of projected fields and control temporal order | Human edge and movement tactile discrimination experiments; not equivalent to a complete high-resolution tactile system in clinical use (Valle et al., 2025, Science) |

### Calibration and Conditions of Use

Calibration of artificial feedback can include projected-field location, stimulation detection threshold, subjective intensity, and discriminability of different encoding patterns. A specific system should verify whether sensor locations match evoked-sensation locations, and the task difference between stimulation on and off (Flesher et al., 2016, Sci Transl Med; Flesher et al., 2021, Science).

Clinical implementation also requires independent evaluation of implantation method, device connectivity, residual motor capacity, training, and follow-up requirements. This node does not provide general stimulation dosage or implantation operating specifications.

## Application Evaluation and Actual Evidence

### Evaluation Dimensions

The following are evaluation suggestions summarized from representative studies, not an established unified clinical evaluation standard.

| Evaluation dimension | Indicators or tasks that can be used | Interpretation boundary |
| --- | --- | --- |
| Sensation elicitation | Detection threshold, sensation location, intensity, naturalness, cross-session consistency | Detecting stimulation does not equal accurately identifying object contact |
| Information discrimination | Grip-force level, contact location, edge orientation, object-property discrimination | Information genuinely obtained from artificial feedback should be distinguished from visual or auditory cues |
| Online function | Success rate, completion time, time spent in grasping phase, object-transfer performance | Task difficulty, decoder, and feedback control conditions should be retained |
| User experience | Prosthesis wearing and usage time, self-efficacy, subjective experience | Positive feedback from individual cases cannot be extrapolated to an overall increase in usage rate |
| Long-term reliability | Threshold changes, proportion of usable stimulating electrodes, stability of projected fields, adverse events | Electrode usability does not mean the system has long-term independent-use capability |

Relevant evaluation examples can be found in the force and object-property tasks of Raspopovic et al., the sensation-elicitation and online-function studies of Flesher et al., the home-use study of Graczyk et al., and the long-term stimulation observation of Greenspon et al. (Raspopovic et al., 2014, Sci Transl Med; Flesher et al., 2016, Sci Transl Med; Flesher et al., 2021, Science; Graczyk et al., 2018, Sci Rep; Greenspon et al., 2026, Sci Transl Med).

### Representative Human Studies

| Study | Subjects, tasks, and configuration | Reported results | Evidence limitations |
| --- | --- | --- | --- |
| (Raspopovic et al., 2014, Sci Transl Med) | 1 upper-limb amputee participant; intrafascicular stimulation of the median and ulnar nerves; real-time prosthetic hand grasping | Without visual and auditory feedback, grip force could be regulated and 3 force levels used; ability to discriminate object hardness and shape was reported | Single case; this round relies only on the abstract and does not supplement unverified accuracy rates or experimental parameters |
| (Tan et al., 2014, Sci Transl Med) | 2 upper-limb amputee participants; non-penetrating nerve-cuff electrodes | Stable, reproducible sensory responses observed over 16 and 24 months respectively; participants reported different sensations such as pressure and light touch and showed grasping-control benefits | Two-case observation; sensory stability duration cannot be equated with continuous home-use time |
| (Flesher et al., 2016, Sci Transl Med) | 1 long-term spinal cord injury participant; microstimulation of the hand somatosensory cortex | Artificial sensations localized to the hand; some had natural tactile features such as pressure, with intensity adjustable via stimulation amplitude | Mainly supports sensation elicitation and encoding feasibility, not independent proof of real-use benefit |
| (Graczyk et al., 2018, Sci Rep) | 2 upper-limb amputee participants; peripheral nerve sensory prosthesis in a home environment; phases with and without artificial sensation compared | The study reported changes in usage behavior during the sensory-feedback phase and higher self-efficacy scores in both participants after the with-sensation phase ended | Non-randomized small-sample phase comparison; interpretation limited by order, learning, and individual differences |
| (Flesher et al., 2021, Science) | 1 participant with tetraplegia due to cervical spinal cord injury; motor cortex decoding, S1 microstimulation; adapted Action Research Arm Test (ARAT) | With artificial touch added, median time in successful trials decreased from 20.9 s to 10.2 s (a 51.2% reduction, Wilcoxon rank-sum test p < 0.0001) | Vision retained in both conditions; single-case repeated-trial statistics, not an overall treatment effect in an independent patient sample |
| (Valle et al., 2025, Science) | 2 spinal cord injury participants; multielectrode spatiotemporal patterned ICMS | Evoked sensations related to edges and movement across the skin surface, with corresponding discrimination and manipulation tasks explored | Validation of specific stimulation patterns and experimental tasks; does not prove restoration of complete texture, temperature, or natural hand sensation |

### Interpretation of Bidirectional BCI Functional Benefits

The 2021 study used robotic hand torque measurements to control stimulation current and matched the sensory localization of the corresponding electrodes to robotic-hand contact locations. The participant used a five-degree-of-freedom velocity decoder to perform adapted ARAT and object-transfer tasks. The paper noted that shortening of the grasping phase accounted for 88% of the overall time reduction; a separately tested decoder did not show better motor-decoding advantage on stimulation experiment days (Flesher et al., 2021, Science); see the original Figure 1, Table 1, and Results section.

This evidence supports that, in this participant and under these experimental conditions, artificial touch can improve a robotic-arm manipulation task that originally relied on vision. It does not support the conclusions that all spinal cord injury patients can obtain the same proportion of improvement, that artificial touch has replaced all natural sensation, or that original hand sensation has recovered after the system was deactivated.

## Current Maturity and Translation Conditions

As of December 7, 2026, the materials verified in this round support the following application scope:

- **Sensation elicitation and encoding:** Human studies exist for peripheral nerve and cortical stimulation, able to express some contact-related sensations (Tan et al., 2014, Sci Transl Med; Flesher et al., 2016, Sci Transl Med; Valle et al., 2025, Science).
- **Online functional validation:** Direct human evidence exists for prosthetic-hand manipulation by amputees and brain-controlled robotic-arm manipulation by people with spinal cord injury (Raspopovic et al., 2014, Sci Transl Med; Flesher et al., 2021, Science).
- **Real-use studies:** Small-sample home-use studies exist for peripheral nerve sensory prostheses. This evidence cannot be directly transferred to conclusions about home use of cortical bidirectional BCI (Graczyk et al., 2018, Sci Rep).
- **Long-term stimulation observation:** A 2026 study reported long-term ICMS safety and sensation-elicitation observations in multiple spinal cord injury participants, but its main evidence is not equivalent to the long-term daily manipulation effect of a complete brain-controlled prosthesis (Greenspon et al., 2026, Sci Transl Med).

The 2021 Flesher et al. paper records that the study was conducted under a U.S. Food and Drug Administration (FDA) Investigational Device Exemption (IDE) and registered on ClinicalTrials.gov (NCT01894802) (Flesher et al., 2021, Science). This is a research condition reported by the paper, not commercial marketing authorization or indication approval. This round did not independently query the current status of the trial or the regulatory approval of specific products.

Further translation requires evaluating sensory discriminability across patients, long-term device reliability, independent wearing and maintenance capability, functional benefit in real use, and safety risks. This round did not verify evidence sufficient to estimate the overall probability of benefit in a broad target population, and assigns no unified clinical maturity level.

## Safety, Ethics, and Real-World Limitations

### Long-Term Stimulation Evidence

Greenspon et al. formally published the long-term ICMS study on July 15, 2026. The study involved 5 spinal cord injury participants, with a total implantation duration of 27 person-years and cumulatively more than 168 million stimulation pulses. The abstract reported no serious adverse events and no direct negative effect of stimulation on electrode state; sensation detection thresholds rose over time at approximately 3.5 μA per year; the proportion of electrodes still reliably evoking touch was 64 ± 13%, and one participant still had 60% usable electrodes after 10 years of implantation (Greenspon et al., 2026, Sci Transl Med).

These data describe long-term observations under the specific cortical implantation and stimulation conditions of that study, not safety proof for all neural stimulation devices. Total implantation duration is not each participant's usage duration; the number of stimulation pulses is not the number of independent subjects. This round relied on excerpts from the abstract and search content of the formally published version, and did not verify the complete adverse-event table or statistical details.

### Real-World Use Limitations

- The location, quality, and intensity of artificial sensation need calibration for each user; evoking pressure or light touch does not mean other tactile properties can all be expressed (Flesher et al., 2016, Sci Transl Med; Valle et al., 2025, Science).
- Long-term use requires accounting for changes in sensation detection thresholds and usable electrodes (Greenspon et al., 2026, Sci Transl Med).
- Improvement in experimental tasks does not necessarily translate into independent home use, improved quality of life, or cost-effectiveness; the relevant home studies currently have only small-sample representative evidence in this node (Graczyk et al., 2018, Sci Rep).
- For potential risks such as implant surgery, infection, tissue damage, hardware failure, and uncomfortable sensations, specific incidence rates and handling provisions should be verified for the corresponding devices and clinical protocols. This round did not conduct a dedicated systematic search of these risks and gives no unverified incidence rates.

### Ethics and Application Review Recommendations

For systems involving humans, it is recommended to review informed consent, the right to stop stimulation, rules for access to and storage of neural data, handling of device failure, and long-term follow-up arrangements. Participants should be clearly informed of the difference between device-assisted function and restoration of natural sensation, and the sustainability of use, maintenance costs, and support conditions after withdrawal from the study should be evaluated. These are application review recommendations, not ethical incidents reported in this round's literature.

## References

| In-text citation | Author/institution, year, and title | Journal/publication information | DOI/stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Raspopovic et al., 2014, Sci Transl Med) | Raspopovic S et al. 2014. Restoring natural sensory feedback in real-time bidirectional hand prostheses. | Science Translational Medicine, 6(222), 222ra19 | [DOI](https://doi.org/10.1126/scitranslmed.3006820) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/24500407/) | Original human study | Verified PubMed bibliographic information and abstract; supports peripheral nerve fascicle stimulation, force levels, and object discrimination; single case, full-text experimental details not verified. |
| (Tan et al., 2014, Sci Transl Med) | Tan DW et al. 2014. A neural interface provides long-term stable natural touch perception. | Science Translational Medicine, 6(257), 257ra138 | [DOI](https://doi.org/10.1126/scitranslmed.3008669) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/25298320/) | Original human study | Verified PubMed abstract and PMC full-text search excerpts; supports sensory qualities and stability in two amputees; does not represent around-the-clock use. |
| (Flesher et al., 2016, Sci Transl Med) | Flesher SN et al. 2016. Intracortical microstimulation of human somatosensory cortex. | Science Translational Medicine, 8(361), 361ra141 | [DOI](https://doi.org/10.1126/scitranslmed.aaf8083) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/27738096/) | Original human study | Verified PubMed bibliographic information and abstract; supports cortical stimulation evoking touch and intensity modulation; single case. |
| (Graczyk et al., 2018, Sci Rep) | Graczyk EL et al. 2018. Home Use of a Neural-connected Sensory Prosthesis Provides the Functional and Psychosocial Experience of Having a Hand Again. | Scientific Reports, 8, 9866 | [DOI](https://doi.org/10.1038/s41598-018-26952-x) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC6026118/) | Human home-use study | Verification scope: journal and PMC full-text search excerpts, including usage behavior and self-efficacy results, Figure 4D; full-text page access restricted, two cases, non-randomized phase comparison. |
| (Flesher et al., 2021, Science) | Flesher SN et al. 2021. A brain-computer interface that evokes tactile sensations improves robotic arm control. | Science, 372(6544), 831–836 | [DOI](https://doi.org/10.1126/science.abd0380) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC8715714/) | Original human study | Verified relevant PMC full-text passages, Figure 1 caption, Table 1 results, and discussion; supports sensor–stimulation mapping, research conditions, task time, and controls; single case. |
| (Valle et al., 2025, Science) | Valle G et al. 2025. Tactile edges and motion via patterned microstimulation of the human somatosensory cortex. | Science, 387(6731), 315–322 | [DOI](https://doi.org/10.1126/science.adq5978) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC11994950/) · [NIH research note](https://www.nih.gov/news-events/nih-research-matters/creating-artificial-sense-touch) | Original human study | Verification scope: PubMed abstract excerpts, PMC full-text search excerpts, and NIH research note; supports multielectrode patterned stimulation and edge and movement perception; full-text experimental statistics not verified. |
| (Greenspon et al., 2026, Sci Transl Med) | Greenspon CM et al. 2026. Long-term safety and efficacy of intracortical microstimulation in humans. | Science Translational Medicine, 18(858), eaec3728 | [DOI](https://doi.org/10.1126/scitranslmed.aec3728) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/42455900/) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13633572/) | Long-term observation of human early feasibility trial | Verification scope: abstract and full-text search excerpts of the formally published version; supports stimulation exposure, threshold changes, and usable-electrode proportion. Uses formal-version data, differing in observation duration from the 2025 preprint; complete safety tables and statistical definitions pending full-text review. |
