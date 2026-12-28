---
publish: true
aliases:
  - FES+iBCI system
title: Ajiboye et al. 2017 Brain-Controlled Upper-Limb Functional Restoration System
description: A research system combining an intracortical brain-computer interface, functional electrical stimulation, and a motorized upper-limb support device, validated in a single participant with chronic high cervical spinal cord injury for volitional reaching and grasping.
created: 2026-12-19T06:26:15.395Z
---

# Ajiboye et al. 2017 Brain-Controlled Upper-Limb Functional Restoration System

> **One-sentence introduction:** This system used an intracortical brain-computer interface (iBCI) to control functional electrical stimulation (FES) and a motorized upper-limb support device, enabling a participant with tetraplegia to use their own upper limb to perform reaching and grasping tasks (Ajiboye et al., 2017, Lancet).

## Quick Understanding

The system's actuators are the participant's own muscles and joints, not an external robotic arm. The researchers obtained control commands from motor cortex recordings and then coordinated peripheral muscle stimulation with movement of the upper-limb support device. The participant observed the movement outcome visually and actively adjusted the control process. This implementation validated functional restoration under assisted conditions and does not mean the spinal cord injury itself was repaired (Ajiboye et al., 2017, Lancet).

## System Identity and Design Goals

- **Original name:** FES+iBCI system; the node's Chinese name is a descriptive name and does not represent a formal commercial product name.
- **Development entity:** The cross-institutional research team of Ajiboye et al., including Case Western Reserve University and the Functional Electrical Stimulation Research Center at the Cleveland Veterans Affairs Medical Center, among others.
- **Version and scope:** The research prototype reported in the 2017 paper, an implementation within the BrainGate2 pilot clinical trial; the trial registration number listed in the original paper is NCT00912041.
- **Design goal:** Provide voluntary upper-limb motor control for patients with chronic high cervical spinal cord injury, without using preserved effective voluntary arm movement as the main command source.

This node describes only the historical configuration above; the data verification date is 2026-12-08, and it does not judge the current status of subsequent systems or trials. The above identity and goals are based on the original paper's author affiliations, Introduction, and Methods (Ajiboye et al., 2017, Lancet).

## System Architecture and Key Components

| Module or specification | Function / parameter and unit | Corresponding version and condition | Source |
| --- | --- | --- | --- |
| Intracortical microelectrode arrays | 2, each 96 channels; located in the hand area of the precentral gyrus motor cortex | 2017 participant T8 configuration | (Ajiboye et al., 2017, Lancet), Methods |
| Peripheral stimulation electrodes | 36 percutaneous electrodes, including 4 current-return electrodes | Right upper limb, configuration after two implantations | (Ajiboye et al., 2017, Lancet), Methods |
| External stimulator | Charge-balanced biphasic constant-current stimulation; 20 mA, 12.5 Hz, pulse width 0–200 μs | Stimulation parameters used in the study, not a general prescription | (Ajiboye et al., 2017, Lancet), Methods |
| Neural decoder | Linear transformation; inputs are threshold-crossing counts and high-frequency spectral power (250–3000 Hz), feature time window 20 ms | Online control; calibrated daily | (Ajiboye et al., 2017, Lancet), Methods |
| Mobile arm support (MAS) | Gravity support and humeral abduction/adduction | Also received cortical decoding commands | (Ajiboye et al., 2017, Lancet), Fig. 1 |
| Movement-measurement devices | Joint goniometers and support-device orientation sensors | Experimental movement measurement and visual display | (Ajiboye et al., 2017, Lancet), Fig. 1 |

The arrays were used for recording, not sensory stimulation. The stimulation patterns converted a small number of decoded control variables into coordinated multi-electrode stimulation. The prototype contained external devices and was not a fully implanted wireless system. Specific power supply, communication protocols, and end-to-end latency were not verified in the main text obtained this round and are not filled in.

## Data and Control Flow

1. **Acquisition and characterization:** Extract unsorted threshold-crossing activity and high-frequency spectral power from the intracortical arrays; the former is not equivalent to spike-sorted firing sequences.
2. **Calibration and decoding:** Recalibrate the linear decoder at the start of each session to handle day-to-day recording changes.
3. **Control-variable conversion:** Virtual-arm experiments used joint-velocity commands; real upper-limb experiments converted decoder output into changes in stimulation-pattern activation levels, or support-device movement commands. Stimulation patterns coordinated pulse widths across multiple electrodes.
4. **Execution and feedback:** Muscle stimulation produced contraction and the support device assisted shoulder movement; the participant obtained visual feedback via a screen or direct observation.

The above flow is based on "FES+iBCI System Architecture and Neural Decoding," "Session Overview," and Fig. 1–2 in Methods (Ajiboye et al., 2017, Lancet).

**Closed-loop boundary:** The participant-mediated visual-feedback control is not the same as automatic joint-error feedback control. The paper's Discussion explicitly states that this implementation did not deploy the automatic feedback controller it discussed and did not restore proprioception. Therefore the joint-measurement device must not be described as having achieved automatic joint closed-loop control, nor the system called a bidirectional interface with direct sensory neural writing (Ajiboye et al., 2017, Lancet).

## Actual Validation and System Performance

### Study Subject and Experiment Conditions

A single participant T8, 53 years old at implantation, injury level C4, ASIA A, about eight years post-injury at enrollment. They retained a small amount of nonfunctional voluntary shoulder-girdle movement on the right but lacked effective voluntary shoulder, elbow, and hand function, and had no sensation below the shoulder. The paper reports experimental data after two FES implantations, including 26 virtual-arm versus real-stimulated-arm comparison sessions and functional-task experiments. Target-acquisition experiments used a common visual-display condition to reduce differences in visual presentation (Ajiboye et al., 2017, Lancet), Methods.

### Online Task Results

| Validation task | Measured result | Condition and interpretation | Source |
| --- | --- | --- | --- |
| Single-joint target acquisition | Success rate 80%–100% | Held within target-angle tolerance for 500 ms, task time limit 8–12 s; not neural-decoding classification accuracy | (Ajiboye et al., 2017, Lancet), Results, Fig. 3 |
| Multi-joint target acquisition | Real stimulated arm's mean target-acquisition performance lower than virtual arm | Still better than random-movement baseline and residual voluntary movement condition | (Ajiboye et al., 2017, Lancet), Results |
| Drinking coffee | 11/12 successes; about 20–40 s each | Single experimental session, using a straw; one failure due to cup dropping | (Ajiboye et al., 2017, Lancet), Fig. 4 |
| Volitional feeding | Completed multiple fork-and-mouth food transfers | Functional demonstration; standardized feeding success rate not inferred from it | (Ajiboye et al., 2017, Lancet), Results |
| Comparison with FES off | Unable to perform meaningful reaching and hand movements | Supports that observed function depended on system operation rather than significant voluntary motor recovery | (Ajiboye et al., 2017, Lancet), Fig. 4C |

The virtual arm and the real stimulated arm differed in training experience and dynamic conditions, so the performance difference between them cannot be attributed entirely to the decoding algorithm. The above results support only online feasibility for this participant, configuration, and task conditions and cannot be extrapolated as an expected success rate for patients in general (Ajiboye et al., 2017, Lancet), Discussion.

## Applications and Translation Status

The validated use is assisting voluntary reaching, grasping, and some activities of daily living (ADL) after high cervical spinal cord injury. The original study was a human proof of concept; the registration number serves only to identify research background and does not mean the prototype had marketing authorization.

The paper discussed future translation directions such as a fully implanted stimulation system and improved control techniques. These are subsequent development concepts and are not counted as implemented functions of this version. Current evidence cannot prove long-term independent home use, population-level clinical efficacy, or commercial deployment; this round did not separately verify the current status of regulatory authorization and registration records (Ajiboye et al., 2017, Lancet), Discussion.

## Safety, Reliability, and Applicability Limits

| Item | Study evidence and limitations |
| --- | --- |
| Adverse events | Four minor device-related adverse events were reported during the study, no serious device-related adverse events; the original paper states all were handled and resolved. A single-case observation cannot prove general safety. |
| Muscle fatigue and control error | Failure causes observed included stimulation insufficient to overcome fatigue, target overshoot, unintended inter-joint movement, and decoding errors. |
| Sensory feedback | The participant relied on continuous visual observation; lack of proprioception limited effective control without vision. |
| Calibration and training | Decoder recalibrated daily, and periodic muscle stimulation training was used to improve muscle condition; the system cannot be considered calibration-free. |
| Implantation and long-term reliability | The percutaneous-electrode and external-device research configuration cannot be equated with a long-term fully implanted system; long-term failure rates, home-maintenance burden, and privacy-security metrics were not verified this round. |

Source: (Ajiboye et al., 2017, Lancet), Methods, Results, Discussion. Reporting no serious device-related events and proving no risk exists are different conclusions.

## Version Evolution and Reproduction Materials

The original paper's Fig. 1 gives the system framework and stimulation-pattern examples, Fig. 2 the experimental timeline, and Fig. 3–4 the movement and functional-task results. The PMC full-text page provides a supplementary-methods PDF and an experiment-video entry for further checking specific muscle configurations and experimental procedures. This round verified only those entries and the main text's description of supplementary materials, did not check supplementary file contents item by item, and does not claim to have obtained complete source code, raw data, or directly reproducible engineering designs.

- [Original research full text and supplementary-material entry (PMC5516547)](https://pmc.ncbi.nlm.nih.gov/articles/PMC5516547/)

## References

| In-text citation | Author / institution, year, and title | Journal / release information | DOI / stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Ajiboye et al., 2017, Lancet) | Ajiboye, A. B., Willett, F. R., Young, D. R., et al. (2017). Restoration of reaching and grasping movements through brain-controlled muscle stimulation in a person with tetraplegia: a proof-of-concept demonstration. | The Lancet, 389(10081), 1821–1830. PMID: 28363483; PMC: PMC5516547. | [DOI: 10.1016/S0140-6736(17)30601-3](https://doi.org/10.1016/S0140-6736\(17\)30601-3); [PMC author-manuscript full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC5516547/) | Original human study; single-subject proof of concept | Verified published author-manuscript main text Methods, Results, Discussion, and figure captions; publisher title and PMC author-manuscript title differ slightly, recorded under the formally published title. Supports this version's architecture, task results, and observed limitations, not population-level clinical efficacy conclusions. |
