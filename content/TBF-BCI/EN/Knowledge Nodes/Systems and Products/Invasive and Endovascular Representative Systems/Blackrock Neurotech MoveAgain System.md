---
publish: true
type: system
title: "Blackrock Neurotech MoveAgain System"
description: "An implanted brain–computer interface system centered on the Utah electrode array, developed by Blackrock Neurotech for people with paralysis; covers its disclosed design, the evidence boundaries of related human studies, and its U.S. regulatory status."
aliases:
  - "MoveAgain"
  - "MoveAgain Brain Computer Interface (BCI) System"
review_status: needs_review
agent: GPT-6.2
---

# Blackrock Neurotech MoveAgain System

> **One-sentence introduction:** MoveAgain is an implanted brain–computer interface (Brain–Computer Interface, BCI) medical-device system developed by Blackrock Neurotech for people with paralysis; it intends to decode movement intent from neural activity recorded by intracortical electrodes to control external assistive devices. (Blackrock Neurotech, 2021, MoveAgain announcement; Blackrock Neurotech, no date, Our Tech)

## Quick Understanding

The system's main goal is to let people with severely impaired motor ability operate external devices through neural signals without relying on actual movement of the corresponding limb. The developer lists computer cursors, keyboards, mobile devices, wheelchairs, and prostheses as intended control targets, and proposes a design direction of transmitting signals wirelessly. (Blackrock Neurotech, 2021, MoveAgain announcement)

Understanding MoveAgain requires distinguishing two types of evidence: one is developer material directly describing this named medical device; the other is human-experiment results from research systems using related intracortical electrode technology. The latter supports technical feasibility but cannot directly prove the performance or clinical efficacy of MoveAgain's final configuration.

## System Identity and Design Goals

| Item | Verified information |
| --- | --- |
| Formal name | MoveAgain Brain Computer Interface (BCI) System |
| Developer | Blackrock Neurotech (formerly Blackrock Microsystems) |
| Technology category | Implanted, intracortical brain–computer interface (intracortical BCI, iBCI); centered on the Utah electrode array (Utah Array) |
| Target population | People with paralysis and severe motor impairment; formally approved indications not verified |
| Design goal | Improve autonomous operation of external devices and communication, reducing dependence on caregivers; a development goal |
| Version discussed | The system described in the 2021 formal announcement and the official website product positioning as of the verification date; specific model, hardware revision, and software version not obtained |
| Data verification date | 2026-12-07 |

Source: (Blackrock Neurotech, 2021, MoveAgain announcement; Blackrock Neurotech, no date, Our Tech; Blackrock Neurotech, no date, FAQ).

### Boundaries with Related Systems

- **MoveAgain**: The knowledge object of this node, a named clinical medical-device system developed by the manufacturer.
- **Utah Array**: Implanted microelectrode hardware, not the complete MoveAgain system.
- **BrainGate / BrainGate2**: Human BCI research and its trial systems conducted by research teams. Related studies used Blackrock electrodes or acquisition hardware, but should not be regarded as the same object as MoveAgain's commercial product configuration. (Simeral et al., 2021, IEEE Trans Biomed Eng; Rubin et al., 2023, Neurology)
- **NeuroPort Cortical Microelectrode Array System**: A device with a separate U.S. 510(k) regulatory record, number K110010; that record is not a marketing authorization for MoveAgain. (FDA, 2011, K110010)

## System Architecture and Key Components

The following describes only functional components explicitly disclosed by the developer. A technical specification sufficient to reconstruct the complete product-level architecture of MoveAgain was not obtained.

| Module or specification | Function / parameter and unit | Corresponding version and conditions | Source |
| --- | --- | --- | --- |
| Neural interface | Utah electrode array implanted in the brain to acquire neural activity | Core technology confirmed on website; specific array model, quantity, effective channel count, and implantation coordinates not verified | (Blackrock Neurotech, no date, Our Tech) |
| Neural signal acquisition and decoding | Use recorded neural activity to extract movement-intent-related information | Functional-level description in the 2021 announcement; analog front end, sampling rate, features, and decoder version not verified | (Blackrock Neurotech, 2021, MoveAgain announcement) |
| Communication | Design direction of wireless signal transmission to external devices | 2021 announcement; transmitted content, protocol, frequency band, and bandwidth of the wireless link not obtained | (Blackrock Neurotech, 2021, MoveAgain announcement) |
| External actuation and interaction | Intended to support cursor, keyboard, mobile devices, wheelchair, and prostheses | Intended use announced in 2021; does not indicate every device has completed product validation | (Blackrock Neurotech, 2021, MoveAgain announcement) |

The Utah array is a class of implanted array made of silicon-based microelectrodes and can be used for neural recording and stimulation. (Blackrock Neurotech, no date, FAQ) However, the fact that the electrode technology has stimulation capability is not sufficient to prove that MoveAgain has cortical stimulation or sensory-feedback functions.

**Unverified product specifications:** Packaging and percutaneous-interface form, whether fully implanted, power supply and charging method, processor location, device dimensions, implantation lifespan, sampling and quantization parameters, real-time latency, output protocol, and software module interfaces. Specific values from related research systems must not be filled into these product specifications.

## Data and Control Flow

Based on the developer's public functional description, MoveAgain's intended operation can be summarized as:

1. The user generates neural activity related to intended movement.
2. Implanted electrodes acquire the neural activity.
3. A decoding module converts movement-intent-related information into signals usable for control.
4. The system cooperates with external devices through wireless communication to perform the corresponding operation.

Source: (Blackrock Neurotech, 2021, MoveAgain announcement).

The above sequence is a functional-level summary, not a verified physical wiring diagram or software execution flow. The announcement does not state whether decoding occurs on the implanted side or an external computing side, nor whether what is transmitted wirelessly is raw neural signals, processed features, or final control commands.

No calibration protocol, model-training flow, online adaptation mechanism, feedback interface, or failure-handling logic for this product was obtained. Therefore it is not described as a verified bidirectional closed-loop BCI, nor is it specified to use a Kalman filter (Kalman filter), deep learning (deep learning), or any other specific algorithm.

## Actual Validation and System Performance

### Direct Evidence for the Named MoveAgain System

The developer's announcement and website support system positioning, core electrode technology, and intended control functions, but no complete human study report clearly identifying a specific MoveAgain product version, test subjects, experimental configuration, and quantitative results was obtained in this round.

Therefore, cursor-control accuracy, information transfer rate, typing speed, wheelchair-control success rate, continuous operating time, or long-term efficacy data for MoveAgain are not provided here. The following human studies are recorded separately as related technical foundations, not as direct performance metrics of MoveAgain.

### Related Technical Foundation: Early Intracortical Movement-Intent Decoding

Hochberg et al. reported in 2006 results from one tetraplegic participant using an experimental neuroprosthesis. A 96-microelectrode array implanted in primary motor cortex recorded neural firing changes related to intended hand movement; the participant could operate a simulated email and devices through a decoded cursor and perform tasks such as opening and closing a prosthetic hand. The participant's spinal cord injury was about 3 years old. (Hochberg et al., 2006, Nature)

This study is one of the early studies explicitly cited in the 2021 MoveAgain announcement. It supports the feasibility that intracortical movement-related signals remain usable for assistive-device control after severe motor impairment, and does not represent MoveAgain's hardware specifications or product performance. Evidence verification scope was the paper abstract.

### Related Technical Foundation: Home Study of Wireless Intracortical BCI

Simeral et al. (2021) compared wired and wireless configurations of the BrainGate research system in two tetraplegic participants. Each had two 96-channel arrays implanted, connected through a percutaneous pedestal (percutaneous pedestal) to an external head-mounted wireless transmitter. (Simeral et al., 2021, IEEE Trans Biomed Eng)

| Item | BrainGate research configuration or result |
| --- | --- |
| Electrode configuration | Two 96-channel intracortical arrays per participant, 192 recording channels total; a single array is 4 mm × 4 mm |
| Wireless acquisition parameters | 20 kS/s per channel, 12 bit/sample |
| Control configuration | Wired acquisition at 30 kS/s per channel, 16 bit/sample |
| Evaluation task | Screen-target selection and cursor control; compare communication performance under wired and wireless conditions |
| Functional result | The study reported comparable task communication bit rates for the two configurations; participants also used the wireless interface to operate a tablet |
| Extended recording | One participant completed about 24 hours of dual-array neural signal recording at home |

Source: (Simeral et al., 2021, IEEE Trans Biomed Eng), Methods, Results, and Fig. 1.

The communication bit rate here is a cursor-task performance metric, not the data transmission rate of the wireless radio link. The 24-hour recording also does not equal 24-hour continuous independent control or single-battery endurance.

The study supports the feasibility of an external wireless transmission scheme in human research; the sample was small and the system used a percutaneous connection structure, so it cannot confirm the structure, wireless performance, or independent home-use capability of MoveAgain's final product.

## Application and Translation Status

### Target Applications and Evidence Attribution

| Application task | Related evidence and boundary |
| --- | --- |
| Computer and mobile-device operation | An intended use of MoveAgain; related BrainGate studies demonstrated cursor and mobile-device control, but quantitative validation of the named product was not obtained. (Blackrock Neurotech, 2021, MoveAgain announcement; Simeral et al., 2021, IEEE Trans Biomed Eng) |
| Mechanical prosthesis or robotic-arm control | A product-intended direction; this round does not identify early neuroprosthesis experimental capability as a MoveAgain product function. (Blackrock Neurotech, 2021, MoveAgain announcement; Hochberg et al., 2006, Nature) |
| Wheelchair control | A manufacturer-listed intended use; product task success rate, obstacle avoidance, and safety validation not obtained. (Blackrock Neurotech, 2021, MoveAgain announcement) |
| Improvement of daily independence | A design goal; clinical effect of the named system on daily activity ability, quality of life, or caregiver burden not verified. (Blackrock Neurotech, 2021, MoveAgain announcement) |

Therefore, this node mainly concerns assistive-device control and functional substitution, and does not claim to have repaired damaged neural pathways or restored the patient's own limb physiological motor function.

### U.S. Regulation and Clinical Translation

- **2021-11-16:** Blackrock Neurotech announced that the U.S. Food and Drug Administration (Food and Drug Administration, FDA) had granted MoveAgain Breakthrough Device designation. This is developer-disclosed designation information; the original FDA designation letter for MoveAgain was not obtained in this round. (Blackrock Neurotech, 2021, MoveAgain announcement)
- FDA's Breakthrough Devices Program aims to accelerate development, communication, and review processes. Receiving designation is not equivalent to receiving marketing authorization; applicable safety and effectiveness regulatory requirements must still be met. (FDA, 2026, Breakthrough Devices Program)
- FDA records show that the separate NeuroPort Cortical Microelectrode Array System received a K110010 substantial equivalence (substantial equivalence) decision on 2011-02-09. That record cannot be used to infer that MoveAgain has been approved for marketing. (FDA, 2011, K110010)
- As of 2026-12-07, the manufacturer's website still describes MoveAgain as a future medical device; this round found no entry named MoveAgain in the public list of Breakthrough Devices with marketing authorization. No marketing-authorization document for the named system was obtained, so it is not listed as an FDA-approved product. This search does not exclude records under different names or undisclosed regulatory progress. (Blackrock Neurotech, no date, Our Tech; Blackrock Neurotech, no date, FAQ; FDA, 2026, Breakthrough Devices Program)

### Related Clinical Studies and Home-Use Exploration

In 2022, Blackrock Neurotech and the University of Pittsburgh Rehabilitation Neural Engineering Laboratory (Pitt RNEL) announced a collaboration plan to develop a streamlined home research system and expand participant recruitment and home-study scope. The announcement distinguished researcher-supervised home experiments from previous limited participant autonomous portable-system use, and does not confirm that MoveAgain has been commercially deployed. (Blackrock Neurotech, 2022, Pitt home-research collaboration announcement)

The BrainGate2 study registration number is NCT00912041. A University of California, Davis recruitment page states its purpose is to obtain preliminary safety information and verify the feasibility of assistive-device control by people with tetraplegia. The page was updated in May 2026 and shows active recruitment. This registration cannot be used as an exclusive product trial registration for MoveAgain. (UC Davis, 2026, BrainGate2 recruitment record)

This round encountered browser verification when directly accessing the ClinicalTrials.gov study page, so current clinical-trial information is based on research-institution recruitment pages and registration numbers in papers. A MoveAgain-specific trial registration number, formal indications, regulatory filing stage, or commercial delivery time was not verified.

## Safety, Reliability, and Limitations of Use

### Safety Results Observed in Related Research

Rubin et al. analyzed interim safety from the BrainGate feasibility study. The study included 14 adult participants implanted between 2004 and 2021, with etiologies including spinal cord injury, amyotrophic lateral sclerosis (amyotrophic lateral sclerosis, ALS), and brainstem stroke. Reported results were: (Rubin et al., 2023, Neurology)

| Metric | Study result |
| --- | --- |
| Cumulative participant implantation time | 12,203 person-days (14 participants total) |
| Device-related adverse events (AE) | 68 events |
| Device-related serious adverse events (SAE) | 6 events |
| Common events | Skin irritation or local discomfort around the percutaneous pedestal |
| Main serious safety outcomes | No death, permanent disability worsening, or device removal required for safety events attributed to the study device; no intracranial infection reported |

Source: (Rubin et al., 2023, Neurology), Abstract, Results, and Discussion.

The study authors classified it as Class IV evidence (Class IV evidence). This is not randomized controlled validation and cannot exclude rare risks. The data belong to the BrainGate research system, and implantation times and hardware configurations differed among participants, so they cannot serve as adverse-event rates or safety conclusions for the MoveAgain product.

### MoveAgain Product-Level Evidence Gaps

| Item to verify | Impact on applicability |
| --- | --- |
| Surgical and long-term implantation risks, packaging method, and adverse events | Cannot confirm long-term human safety of the named product |
| Long-term neural signal stability and recalibration burden | Cannot determine sustained-use performance and required maintenance frequency |
| Wireless communication interruption, power supply, and failure recovery | Cannot determine long-term usability and safe response of external execution devices |
| Home-environment adaptation and assistive-device control validation | Cannot confirm use conditions without researcher assistance |
| Data storage, access permissions, communication security, and privacy measures | Cannot evaluate the product's specific data-protection design |

The above are product-level information still to be verified, not MoveAgain malfunctions or adverse events that have occurred. FDA's 2021 guidance document for implanted BCIs offers recommendations on non-clinical testing and clinical study design; that document is general regulatory guidance, not a test conclusion for MoveAgain. (FDA, 2021, Implanted BCI Guidance)

## References

| In-text citation | Author / institution, year, and title | Journal / release information | DOI / stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Blackrock Neurotech, 2021, MoveAgain announcement) | Blackrock Neurotech. 2021. Blackrock Neurotech's MoveAgain Brain-Computer Interface System Receives Breakthrough Device Designation from the FDA. | Manufacturer website press release, 2021-11-16 | [official announcement](https://blackrockneurotech.com/insights/blackrock-neurotechs-moveagain-brain-computer-interface-system-receives-breakthrough-device-designation-from-the-fda/) | Developer formal announcement; full text | System name, intended use, functional-level architecture, and developer disclosure of Breakthrough Device designation; no complete product validation data. See announcement body and footnote 1. |
| (Blackrock Neurotech, no date, Our Tech) | Blackrock Neurotech. Our Tech. | Manufacturer website technology page; verified 2026-12-07 | [Our Tech](https://blackrockneurotech.com/our-tech/) | Developer technical introduction; web body | Featured technology / The Utah Array section states core electrode and development positioning; other ecosystem products are not confirmed MoveAgain components. |
| (Blackrock Neurotech, no date, FAQ) | Blackrock Neurotech. FAQ. | Manufacturer website; verified 2026-12-07 | [FAQ](https://blackrockneurotech.com/faq/) | Developer description; web body | What is the Utah Array and What is Blackrock's Clinical System support basic array structure and product positioning; not a product specification. |
| (FDA, 2026, Breakthrough Devices Program) | U.S. Food and Drug Administration. Breakthrough Devices Program. | FDA website; includes data through Q3 FY2026, verified 2026-12-07 | [FDA Breakthrough Devices Program](https://www.fda.gov/medical-devices/how-study-and-market-your-device/breakthrough-devices-program) | Regulatory formal description; web body | Program nature, review process, public disclosure rules, and list of marketed authorizations; not a designation letter or marketing authorization for MoveAgain. |
| (FDA, 2011, K110010) | U.S. Food and Drug Administration. 2011. 510(k) Premarket Notification: NeuroPort Cortical Microelectrode Array System. | K110010; decision date 2011-02-09 | [FDA database record](https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K110010) | Regulatory database record | Verify device name, applicant, and substantial-equivalence decision; not applicable to inferring MoveAgain's regulatory status. |
| (Hochberg et al., 2006, Nature) | Hochberg LR et al. 2006. Neuronal ensemble control of prosthetic devices by a human with tetraplegia. | Nature, 442(7099), 164–171 | [DOI: 10.1038/nature04970](https://doi.org/10.1038/nature04970); [PubMed](https://pubmed.ncbi.nlm.nih.gov/16838014/) | Original human study; abstract | Early study cited by the manufacturer announcement; supports single-participant neuroprosthesis feasibility, not a MoveAgain product trial. |
| (Simeral et al., 2021, IEEE Trans Biomed Eng) | Simeral JD et al. 2021. Home Use of a Percutaneous Wireless Intracortical Brain-Computer Interface by Individuals With Tetraplegia. | IEEE Transactions on Biomedical Engineering, 68(7), 2313–2325 | [DOI: 10.1109/TBME.2021.3069119](https://doi.org/10.1109/TBME.2021.3069119); [PMC full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC8218873/) | Original human study; relevant full-text sections | Methods, Results, Fig. 1: wireless and wired configurations, two participants' tasks, and extended recording. Supports only that BrainGate research system. |
| (Rubin et al., 2023, Neurology) | Rubin DB et al. 2023. Interim Safety Profile From the Feasibility Study of the BrainGate Neural Interface System. | Neurology, 100(11), e1177–e1192 | [DOI: 10.1212/WNL.0000000000201707](https://doi.org/10.1212/WNL.0000000000201707); [PMC full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC10074470/) | Human feasibility study interim safety analysis; relevant full-text sections | Abstract, Results, Discussion: 14 participants and safety outcomes; authors rate Class IV evidence, does not support direct MoveAgain safety conclusions. |
| (Blackrock Neurotech, 2022, Pitt home-research collaboration announcement) | Blackrock Neurotech. 2022. Blackrock Neurotech and University of Pittsburgh to Expand Reach of Brain-Computer Interface Trials with In-Home System. | Manufacturer website press release, 2022-06-21 | [collaboration announcement](https://blackrockneurotech.com/insights/blackrock-neurotech-and-university-of-pittsburgh-to-expand-reach-of-brain-computer-interface-trials-with-in-home-system/) | Developer collaboration announcement; web body | Home-research expansion plan and previous portable-study background; does not represent named product marketing or full implementation of the plan. |
| (UC Davis, 2026, BrainGate2 recruitment record) | University of California, Davis. BrainGate2: Feasibility Study of an Intracortical Neural Interface System for Persons With Tetraplegia. | Research-institution trial recruitment page; NCT00912041, updated May 2026 | [UC Davis recruitment record](https://clinicaltrials.ucdavis.edu/trial/NCT00912041); [ClinicalTrials.gov registration entry](https://clinicaltrials.gov/study/NCT00912041) | Research-institution trial record; web body | Verify study purpose, number, and recruitment status; direct registry access limited by browser verification; not a MoveAgain-specific trial. |
| (FDA, 2021, Implanted BCI Guidance) | U.S. Food and Drug Administration. 2021. Implanted [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Domain Boundaries and Classification/Brain-Computer Interface (BCI)\|Brain-Computer Interface (BCI)]] Devices for Patients with Paralysis or Amputation – Non-clinical Testing and Clinical Considerations. | FDA/CDRH final guidance, May 2021; FDA-2014-N-1130 | [FDA guidance web page](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/implanted-brain-computer-interface-bci-devices-patients-paralysis-or-amputation-non-clinical-testing) | Regulatory guidance; verified website description | Supports general regulatory background for non-clinical testing, clinical feasibility, and pivotal study design of implanted BCIs; not used to infer MoveAgain passed specific tests. |
