---
publish: true
title: Brain Interface Applications of Visual Neuroprostheses
description: The application requirements, scientific foundations, implementation approaches, human evidence, and clinical translation limitations of providing artificial visual information to people with severe visual impairment through direct stimulation of the visual cortex.
created: 2026-12-19T06:26:15.566Z
---

# Brain Interface Applications of Visual Neuroprostheses

> **One-sentence introduction:** A visual cortical prosthesis (VCP) delivers electrical stimulation information directly to the visual cortex to provide artificial vision to some people with severe visual impairment, assisting target localization, shape discrimination, and other vision-related tasks; human studies have verified the feasibility of some functions, but this does not warrant the conclusion that natural vision has been fully restored (Beauchamp et al., 2020, Cell; Fernández et al., 2021, J Clin Invest).

## Quick Understanding

A visual neuroprosthesis can provide artificial input at different levels of the visual pathway. This node focuses on approaches that directly stimulate the brain's visual cortex: external camera equipment acquires environmental information, which after image processing and stimulation encoding evokes visual phenomena perceivable by the user in the visual cortex. Early human experiments demonstrated that direct stimulation of the visual cortex can evoke phosphenes, that is, visual percepts not directly produced by corresponding external light stimulation (Brindley & Lewin, 1968, J Physiol; Fernández et al., 2021, J Clin Invest).

This type of technology belongs to neural interfaces that write sensory information into the brain. Its core function does not require first decoding motor intention or visual conscious content, so it should not be assumed by default to be equivalent to a brain–computer interface (BCI) based mainly on decoding brain activity, nor should the system be assumed to have bidirectional neural information transmission.

At present, the following need to be judged separately: whether the system can evoke discriminable visual percepts, whether it can express environmental information, whether it can improve task performance, and whether it brings sustained changes in natural visual function. These are distinct research goals.

## Application Requirements and Applicable Scenarios

| Target group or scenario | Functional requirement | Evidence and applicability boundary |
| --- | --- | --- |
| Acquired severe visual impairment with lesions in pre-cortical pathways such as the retina or optic nerve | Obtain artificial visual input while usable visual cortex function remains | Intracortical stimulation has been validated in people with no light perception due to long-term optic neuropathy; cannot be extrapolated to all causes of blindness (Fernández et al., 2021, J Clin Invest) |
| Target localization and object discrimination | Perceive high-contrast boundaries, target direction, and simple shapes | Controlled human-task evidence under artificial vision conditions exists (Beauchamp et al., 2020, Cell; Fernández et al., 2021, J Clin Invest) |
| Orientation and mobility assistance | Use environment-related information to help identify obstacles and determine direction of travel | A clinical translation goal; ICVP studies are evaluating basic visual-guidance tasks, and the research goal itself is not a validated independent navigation capability (NINDS, verified 2026-12-07, ICVP trial description; Rush, 2026, ICVP study announcement) |
| Visual neural coding research | Study the relationship between stimulation location, temporal patterns, and visual percepts | Animal and human experiments exist; animal results are not directly equivalent to clinical benefit in blind populations (Chen et al., 2020, Science; Beauchamp et al., 2020, Cell) |

### Applicable Population and Knowledge Boundary

The functional prerequisite of a visual cortical prosthesis is that the stimulation target and related downstream visual networks still have usable function. Applicability should be judged case by case according to the cause of blindness, history of visual development, residual visual function, brain structure, and other study inclusion requirements.

For example, the U.S. phase I feasibility study of the intracortical visual prosthesis (ICVP) requires no light perception or only faint light perception in both eyes, and normal or near-normal vision during at least the first ten years of life; it excludes conditions such as no light perception or only light perception since birth. These are the inclusion and exclusion criteria of that trial, not unified clinical indications for all visual prostheses (NINDS, verified 2026-12-07, ICVP trial description).

This node takes functional substitution as its main application goal. Retinal prostheses, optic nerve stimulation, gene therapy, optogenetics, and non-invasive visual rehabilitation are only adjacent technologies and are not developed here. Artificially evoked vision from cortical stimulation is evaluated separately from sustained natural vision improvement after device deactivation.

## Scientific and Technical Foundations

### Visual Spatial Mapping and Phosphenes

The early visual cortex has retinotopic organization, with different cortical areas corresponding to different visual-field locations. Stimulating a specific location may evoke a phosphene located in a specific visual-field region. The percept produced by stimulation may be a local light point, or may have multiple components or more complex forms (Brindley & Lewin, 1968, J Physiol).

The relationship among electrode location, visual-field location, and evoked percept must be determined experimentally; actual perceived shape cannot be inferred solely from the arrangement of electrodes in the array.

### Multielectrode Stimulation and Visual Coding

Activating multiple cortical-surface electrodes simultaneously does not necessarily form multiple mutually independent phosphenes. Human studies found that under some simultaneous-stimulation conditions percepts fuse, making it difficult to form the intended shape; applying dynamic stimulation in spatial order can improve discrimination of certain shapes (Beauchamp et al., 2020, Cell).

Intracortical microstimulation (ICMS) uses penetrating microelectrodes to activate local neural tissue. A 2020 non-human primate study implanted a 1024-channel device in V1 and V4, supporting the technical feasibility of expressing location and shape information through multielectrode stimulation; this channel count cannot be interpreted as the actual visual resolution discriminable in humans (Chen et al., 2020, Science).

### From Environmental Information to Artificial Vision

Four levels of information need to be distinguished:

- Environmental image: the image actually acquired by the camera equipment.
- Feature representation: information such as spatial locations, boundaries, and brightness changes selected after image processing.
- Stimulation commands: electrodes and stimulation timing determined according to the calibration relationship.
- Perceptual result: visual information actually reported by the user or demonstrated through behavioral discrimination.

The pixel count of the camera equipment, the number of implanted electrodes, the number of electrodes able to evoke sensation, and functional visual resolution are different metrics. They cannot be directly equated, and reading or navigation ability cannot be predicted from electrode count alone. The above information levels are a functional summary made in this node based on published implementations (Fernández et al., 2021, J Clin Invest; Vivani, 2026, Orion study announcement).

## Implementation Approaches and Interaction Tasks

### Representative Implementation Approaches

| Implementation approach | Existing implementations | Main tasks and boundaries |
| --- | --- | --- |
| Visual cortical surface stimulation | Orion uses a cortical-surface electrode array, with an external video-processing device wirelessly controlling the implanted stimulator | Target localization, motion-direction-related tests, and low-vision functional evaluation; early feasibility study data exist and cannot be directly taken as commercially clinically available (Vivani, 2026, Orion study announcement) |
| Dynamic cortical stimulation | Stimulate multiple electrodes in spatial order to form discriminable shapes | Human letter-like shape discrimination; not equal to continuous reading of ordinary text (Beauchamp et al., 2020, Cell) |
| Penetrating cortical microelectrode array | A 96-electrode array implanted near the V1/V2 border of the occipital lobe, combined with a camera-encoding prototype | Phosphenes, simple figure discrimination, and high-contrast target localization; single-case study (Fernández et al., 2021, J Clin Invest) |
| Multimodule wireless intracortical stimulation | ICVP uses a wireless floating microelectrode array (WFMA) | Multichannel artificial vision and long-term feasibility studies; successful implantation does not mean functional validation is complete (NINDS, verified 2026-12-07, ICVP trial description; Rush, 2026, ICVP study announcement) |

### Typical Use Flow

The following flow is a functional summary of research implementations, not a clinical operating specification for any specific system:

1. Assess residual vision, visual cortex status, and study applicability conditions.
2. Complete implantation, recovery, and individualized sensory calibration.
3. Acquire environmental images and select the visual information needed for the task.
4. Generate stimulation commands according to the actual location and nature of evoked percepts.
5. The user discriminates targets through artificial visual percepts and combines them with behaviors such as head scanning to complete tasks.
6. Check encoding effects, training changes, and safety through repeated testing.

Some basic experiments directly use preset stimulation patterns without a camera; such experiments should be distinguished from camera-driven environmental-perception tasks. For specific implementations, see dynamic stimulation experiments and visual coding prototype studies (Beauchamp et al., 2020, Cell; Fernández et al., 2021, J Clin Invest).

## Application Evaluation and Actual Evidence

### Evaluation Dimensions

The following are evaluation suggestions organized according to this application's goals and the verified studies, and do not represent a unified clinical evaluation standard.

| Evaluation goal | Suggested indicators and controls | Interpretation boundary |
| --- | --- | --- |
| Sensation elicitation | Detection threshold, phosphene location, size, stability, no-stimulation control | Sensation detection is not equivalent to target recognition |
| Visual spatial ability | Visual-field coverage, location discrimination, shape discrimination, spatial resolution | Array channel count cannot replace actual perceptual measurement |
| Online task performance | Target localization accuracy, reaction time, motion-direction discrimination, task success rate | Target size, distance, contrast, candidate locations, feedback conditions, and auxiliary cues should be reported |
| Real function | Orientation and mobility tasks, daily activity performance, low-vision functional evaluation | Laboratory high-contrast tasks cannot replace real-environment navigation evaluation |
| User experience and long-term use | Training burden, device usage time, functional stability, adverse events, user reports | Benefits during the experiment cannot be directly extrapolated to long-term independent use |
| Natural vision change | Independent visual-function measurement and follow-up after device is off or removed | Natural disease course, measurement variability, and other intervention factors should be considered |

Evaluation examples include human shape discrimination, camera-driven localization, and Orion low-vision functional evaluation (Beauchamp et al., 2020, Cell; Fernández et al., 2021, J Clin Invest; Vivani, 2026, Orion study announcement).

### Representative Studies

| Study | Subjects and tasks | Reported results | Evidence boundary |
| --- | --- | --- | --- |
| (Brindley & Lewin, 1968, J Physiol) | Human cortical-surface electrical stimulation study | Single electrodes evoked local visual percepts; some electrodes evoked multiple light points or other forms | Foundational sensation-elicitation evidence; not functional vision restoration |
| (Beauchamp et al., 2020, Cell) | 3 sighted epilepsy patients and 2 blind participants; dynamic visual cortex stimulation | Blind participants could recognize letter-like shapes in specific tasks; the paper reported a maximum presentation and recognition rate of up to 86 shapes per minute | The rate for a specific shape task, not natural text-reading speed, nor does it mean all participants performed the same |
| (Chen et al., 2020, Science) | Monkey visual cortex V1/V4; 1024-channel device | Supported spatial and shape perception under multielectrode stimulation | Animal experiment, cannot directly serve as evidence of human clinical efficacy |
| (Fernández et al., 2021, J Clin Invest) | 1 participant blinded for 16 years by toxic optic neuropathy, age 57; 96-electrode array, implanted for 6 months | Evoked discriminable phosphenes and recognized some letters and object boundaries; camera-driven prototype supported high-contrast target localization | Single case, controlled environment, and short-term observation, insufficient to prove general clinical benefit |

### Example of a Camera-Driven Task

In a later stage of the study, Fernández et al. used a head-mounted camera and image-encoding prototype for target-localization experiments. The participant was about 50 cm from a display and localized a high-contrast white square by head scanning. In a task with four candidate locations, the square was 14 × 14 cm, and 150 trials were completed over 5 days; the paper reported 100% localization accuracy (Fernández et al., 2021, J Clin Invest), see the original Figure 9 and corresponding Results section.

This result is limited to a single trained participant and the above task. The 150 trials cannot be interpreted as 150 independent subjects, nor can accuracy be used to derive natural vision, complex-scene object recognition, or independent walking ability.

### Independent Evidence of Natural Vision Change

A 2026 case report describes a participant with severe visual impairment whose natural visual function improved after beginning an intracortical electrical stimulation study in the occipital cortex, with part of the improvement retained after electrode removal (Alfaro et al., 2026, Brain Commun).

This study is a single-case observation; temporal sequence alone is insufficient to establish a definite causal relationship between electrical stimulation and recovery of natural visual function. This result should be evaluated independently of artificial visual function while the device is on, and should not be used as a treatment-effect prediction for all blind people.

## Current Maturity and Translation Conditions

The following are named systems and research progress verified as of December 7, 2026, not a complete global clinical-trial list.

### Orion Visual Cortical Prosthesis

The U.S. Orion early feasibility study registration number is NCT03344848; it is designed for participants with only faint light perception or no light perception in both eyes, and evaluates surgical and device safety, reliability, and the practicality of artificial vision (ClinicalTrials.gov, verified 2026-12-07, NCT03344848).

A sponsor-affiliated company disclosed on January 29, 2026 that 6 participants received implants between January 2018 and January 2019, the study ended in March 2025; it reported improvements in on-screen target detection and motion detection with the system on, and stated that final Functional Low-vision Observer Rated Assessment (FLORA) results were positive or mildly positive (Vivani, 2026, Orion study announcement).

In October 2026, Neuromodulation included a conference abstract for this study (abstract number 2200151). This round obtained only its publication information and abstract search excerpts; a complete data report has not been obtained. The above specific results come from company disclosures and are not independently confirmed conclusions of clinical efficacy.

### ICVP Intracortical Visual Prosthesis

The U.S. ICVP phase I feasibility trial registration number is NCT04634383. The study uses a wireless floating microelectrode array to evaluate artificial visual percepts and functional performance (NINDS, verified 2026-12-07, ICVP trial description).

On October 29, 2026, Rush University Medical Center announced that the third participant had completed implantation, using 34 stimulation modules with a total of 544 electrodes (Rush, 2026, ICVP study announcement). This is implantation progress disclosed by the research institution and does not provide complete postoperative visual-function results for that participant.

### Translation Judgment

Existing literature supports the human feasibility of some cortical visual stimulation; larger-sample studies, appropriate controls, long-term functional evaluation, and real-use validation are still needed to judge the actual scope of application.

This round did not independently verify the latest regulatory database records of each system, nor complete a review of trial registration history and all result data. Therefore, research implants, trial completion, conference reports, or company-announced development progress are not described as commercial marketing authorization or routine clinical treatment capability.

## Safety, Ethics, and Real-World Limitations

### Reported Safety Evidence

The 2021 single-case 96-electrode study reported no complications during implantation and explantation, and no seizures observed during the study. These are observations under specific six-month study conditions and cannot prove the general long-term safety of implantation (Fernández et al., 2021, J Clin Invest).

A 2025 study on scalp electroencephalography (EEG) during cortical visual prosthesis testing involved two blind participants with implanted intracortical visual stimulators and reported two events in which seizures occurred during direct cortical stimulation and were recorded by scalp EEG (Stephan et al., 2025, Artif Organs). This result supports evaluating stimulation-related seizure risk and monitoring requirements in specific studies, and is not suitable for direct conversion into an overall incidence rate.

The Orion company's published early feasibility study results reported one serious adverse event, namely a seizure; the company stated that no further seizures or serious adverse events were observed after adjusting the stimulation pattern (Vivani, 2026, Orion study announcement). The complete adverse-event record has not been independently verified, so other risks cannot be excluded on this basis.

### Real-World Limitations

- **Perceptual limitations:** The relationship between electrical stimulation patterns and perceived figures is not a fixed one-to-one mapping; actual discriminability must be verified (Beauchamp et al., 2020, Cell).
- **Coverage and functional limitations:** The visual ability produced by local cortical stimulation differs from the visual-field range, spatial resolution, and temporal continuity required for daily tasks; each must be measured individually rather than substituted by electrode count.
- **Safety and maintenance:** Implantation, long-term stimulation, device failure, and device removal all require independent evaluation. This round did not verify materials sufficient to quantify all related risks.
- **Usage burden:** Further evaluation of training time, wearing comfort, long-term calibration, environmental adaptability, and home-use support is recommended; this round does not provide unverified costs or general usage rates.

### Ethics and Application Review Recommendations

Human studies should clearly distinguish artificial vision, restoration of natural vision, and independent living ability, and explain expected benefits, surgical risks, study withdrawal, and follow-up medical support. Users' autonomous choices should be respected, and accepting an implant should not be made a prerequisite for obtaining other accessibility services. If the system contains camera equipment or neural data recording modules, data processing, privacy protection, and access rights should also be reviewed.

The above are ethics and research review recommendations for this application, not ethical incidents that have occurred, nor do they constitute clinical operating specifications.

## References

| In-text citation | Author/institution, year, and title | Journal/publication information | DOI/stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Brindley & Lewin, 1968, J Physiol) | Brindley GS, Lewin WS. 1968. The sensations produced by electrical stimulation of the visual cortex. | Journal of Physiology, 196(2), 479–493 | [DOI](https://doi.org/10.1113/jphysiol.1968.sp008519) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/4871047/) | Foundational human study | Verification scope: journal and PubMed abstract search excerpts; supports phosphenes and their location and form; complete experimental records not reviewed. |
| (Beauchamp et al., 2020, Cell) | Beauchamp MS et al. 2020. Dynamic Stimulation of Visual Cortex Produces Form Vision in Sighted and Blind Humans. | Cell, 181(4), 774–783.e5 | [DOI](https://doi.org/10.1016/j.cell.2020.04.033) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC7331799/) | Original human study | Verification scope: abstract and PMC full-text search excerpts, including participant composition; supports dynamic stimulation and shape recognition; not a natural-reading-ability trial. |
| (Chen et al., 2020, Science) | Chen X, Wang F, Fernandez E, Roelfsema PR. 2020. Shape perception via a high-channel-count neuroprosthesis in monkey visual cortex. | Science, 370(6521), eabd7435 | [DOI](https://doi.org/10.1126/science.abd7435) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/33273097/) | Original animal study | Verification scope: PubMed abstract and institutional bibliography; supports V1/V4 multichannel stimulation and shape perception; full-text statistics not reviewed, not extrapolated to humans. |
| (Fernández et al., 2021, J Clin Invest) | Fernández E et al. 2021. Visual percepts evoked with an Intracortical 96-channel microelectrode array inserted in human occipital cortex. | Journal of Clinical Investigation, 131(23), e151331 | [DOI](https://doi.org/10.1172/JCI151331) · [journal full text](https://jci.org/articles/view/151331) | Original human study | Verification scope: research design in the Abstract, Introduction, Results (Figures 1, 9), Discussion, and Methods of the formal journal webpage; supports single-case stimulation, target localization, and six-month observation; does not support general efficacy. |
| (Stephan et al., 2025, Artif Organs) | Stephan K et al. 2025. The Role of Scalp EEG Recordings During Cortical Visual Prosthesis Testing. | Artificial Organs, 49(9) | [DOI](https://doi.org/10.1111/aor.15023) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/40421717/) | Human study and safety-monitoring discussion | Verification scope: journal and PubMed abstract and full-text search excerpts; supports two seizure events; not all cases and risk statistics reviewed. |
| (Alfaro et al., 2026, Brain Commun) | Alfaro A, Soo L, Waclawczyk D, Morollón R, Grani F, Fernandez E. 2026. The unexpected sight: improvement of visual function following intracortical microstimulation of the human occipital cortex. | Brain Communications, 8(1), fcaf504 | [DOI](https://doi.org/10.1093/braincomms/fcaf504) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/41788163/) | Human case report | Verification scope: journal and PubMed abstract search excerpts; supports a case of natural vision improvement after device deactivation and removal, cannot establish definite causality. |
| (ClinicalTrials.gov, verified 2026-12-07, NCT03344848) | ClinicalTrials.gov. Early Feasibility Study of the Orion Visual Cortical Prosthesis System. | U.S. clinical trial registration, NCT03344848 | [Trial registration](https://clinicaltrials.gov/study/NCT03344848) | Formal trial registration | Verification scope: registration-page search excerpts; direct page access restricted, latest status and complete result records not verified. Supports trial design only. |
| (NINDS, verified 2026-12-07, ICVP trial description) | National Institute of Neurological Disorders and Stroke. A Phase I Feasibility Study of an Intracortical Visual Prosthesis (ICVP) for People With Blindness. | U.S. NIH/NINDS trial description; NCT04634383 | [NINDS](https://www.ninds.nih.gov/health-information/clinical-trials/phase-i-feasibility-study-intracortical-visual-prosthesis-icvp-people-blindness) · [Trial registration](https://clinicaltrials.gov/study/NCT04634383) | Official research description | Verification scope: NINDS page search excerpts, including inclusion and exclusion criteria; does not prove current recruitment status or efficacy. |
| (Vivani, 2026, Orion study announcement) | Vivani Medical, Inc. 2026. Vivani Subsidiary Cortigent Presents Promising 6-Year Early Feasibility Study Results for the Orion System at NANS 2026. | Company announcement, 2026-01-29 | [Announcement text](https://investors.vivani.com/investors/news-events/press-releases/detail/212/vivani-subsidiary-cortigent-presents-promising-6-year-early) · [October 2026 conference abstract entry](https://www.neuromodulationjournal.org/article/S1094-7159%2826%2900300-4/fulltext) | Disclosure by a sponsor-affiliated company; with conference abstract entry | Verification scope: announcement Results Summary; conference abstract only publication information and search excerpts verified. Supports company-reported study progress, results, and safety events, not independent efficacy evidence. |
| (Rush, 2026, ICVP study announcement) | Rush University Medical Center. 2026. Surgeons Take Major Step Toward Artificial Vision. | Research institution announcement, 2026-10-29 | [Announcement text](https://www.rush.edu/news/surgeons-take-major-step-toward-artificial-vision) | Formal research institution announcement | Verification scope: announcement text; supports the third implantation and the report of 34 modules and 544 electrodes, no complete postoperative visual-function data provided. |
