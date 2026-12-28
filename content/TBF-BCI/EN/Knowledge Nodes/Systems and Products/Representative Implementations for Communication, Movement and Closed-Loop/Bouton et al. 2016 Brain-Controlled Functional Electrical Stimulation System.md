---
publish: true
title: Bouton et al. 2016 Brain-Controlled Functional Electrical Stimulation System
description: A research system that combines intracortical neural recording, nonlinear movement decoding, and surface electrical stimulation of the forearm to verify finger and wrist movements and functional grasping in a participant with chronic cervical spinal cord injury.
created: 2026-12-19T06:26:15.404Z
---

# Bouton et al. 2016 Brain-Controlled Functional Electrical Stimulation System

> **One-line introduction:** This system converts neural activity in primary motor cortex into surface electrical stimulation commands for forearm muscles in real time, enabling a participant with tetraplegia from cervical spinal cord injury to voluntarily control some finger and wrist movements (Bouton et al., 2016, Nature).

## Quick Understanding

When the participant attempts or imagines a target movement, implanted electrodes record neural activity, a computer identifies the movement class, and controls a stimulation cuff worn on the right forearm. The actual movement is produced by the participant's own muscles. When performing combined grasping tasks, the participant also uses residual shoulder and elbow movement to change the hand's position in space. Therefore, this system validates reconstruction of distal upper-limb function under assisted conditions, not brain-controlled reconstruction of all joints of the entire upper limb (Bouton et al., 2016, Nature, Figs. 1, 4).

## System Identity and Design Goals

The original paper calls the complete system a neural bypass system (NBS) and the peripheral stimulation subsystem a neuromuscular electrical stimulator (NMES). The node title uses a descriptive name and does not treat NBS as the sole product name.

- Developing organizations: a collaborative research team from the Battelle Memorial Institute and The Ohio State University, among others, in the United States.
- Design goal: to use intracortical recording to directly control paralyzed forearm muscles, restoring intentional wrist and hand movements and some daily functions.
- Research identity: human study registration NCT01997125; the original Methods records obtaining an Investigational Device Exemption (IDE) from the U.S. Food and Drug Administration (FDA) and institutional ethics review approval.
- Version scope: only the implementation reported in the 2016 Nature paper is discussed; results from the same year's later rhythmic-movement study or other technical iterations are not merged. Data verification date: 2026-12-08.

Source: (Bouton et al., 2016, Nature, author affiliations, Methods).

## System Architecture and Key Components

| Module or specification | Function/parameter and unit | Corresponding version and conditions | Source |
| --- | --- | --- | --- |
| Intracortical microelectrode array | A single Utah array, 96 recording channels, electrode length 1.5 mm | Blackrock Microsystems; left primary motor cortex hand area | (Bouton et al., 2016, Nature), Fig. 1, Methods |
| Neural acquisition | Neuroport; 30 kHz sampling per channel, analog high-pass 0.3 Hz, low-pass 7.5 kHz | Original study hardware configuration | Ibid., System architecture |
| Computing and software | External personal computer, MATLAB 2012a | Processes a batch of data and updates control every 100 ms | Ibid., Signal processing |
| Neural features | Mean wavelet power (MWP); db4 wavelet scales 3–6, about 234–3750 Hz | Forms a 96-dimensional feature every 100 ms | Ibid. |
| Neural decoding | Gaussian radial basis function kernel and non-smooth support vector machine | One decoder for each trained movement | Ibid., Task methods and algorithm training |
| Stimulation cuff | 130 surface electrodes; hydrogel contact pads 12 mm diameter; electrode center spacing 22 mm along the long axis of the forearm and 15 mm transversely | Flexible cuff on the right forearm; not a peripheral implantable stimulator | Ibid., Stimulation, Fig. 1 |
| Stimulation parameters | Constant-current monophasic rectangular pulses, 50 Hz, 500 μs, 0–20 mA | Intermittent research stimulation; original authors recommend biphasic pulses for long-term continuous stimulation | Ibid., Stimulation |
| Experimental movement measurement | Bumblebee2 stereo camera, colored finger sleeves, computer-vision classifier | Evaluation of actual movement in the individual movement task | Ibid., Individual movement task |

The 130 surface electrodes do not equal 130 independent control degrees of freedom. The original paper used spatial stimulation patterns calibrated for target movements; the total number of electrodes is not interpreted as the number of muscles simultaneously driven independently. The implanted array uses a percutaneous connector, and the complete system includes external computing and stimulation equipment; it is not a fully implanted wireless system (Bouton et al., 2016, Nature, Methods).

## Data and Control Flow

### Localization and Neural Information Processing

Preoperative functional magnetic resonance imaging (fMRI) was used to help locate hand-movement-related cortex; postoperative computed tomography was registered with preoperative images to confirm array position.

Acquired signals underwent stimulation-artifact detection and segment rejection before wavelet decomposition. Coefficients at the selected scales underwent temporal smoothing, baseline drift removal, and per-channel and per-scale normalization; finally the normalized coefficients at the four scales were averaged to obtain one MWP feature per channel. The smoothing window was 1 s and the baseline-drift estimation window 15 s; Fig. 2 notes that smoothing itself introduces about 0.5 s of delay, which is not the end-to-end latency of the complete system.

Source: (Bouton et al., 2016, Nature, Methods, Fig. 2).

### Training and Online Control

1. At the start of each session, stimulation patterns are calibrated so specific electrode combinations produce the target movement.
2. In the initial training stage, preset stimulation is presented according to prompts while neural signals of the participant's attempted movement are collected; later training uses real-time decoding control and updates the decoder based on the most recent three training blocks.
3. Each movement decoder outputs a score in parallel, ranging from −1 to 1. When several scores are greater than zero, the movement with the highest score is selected; when no score is positive, the corresponding movement stimulation is not enabled.
4. The stimulator delivers the calibrated stimulation pattern for that movement. Some tasks allow graded stimulation intensity, adjusting the stimulation level with three calibrated intensities and a piecewise linear mapping; the six individual movement tests did not use this feature.

Source: (Bouton et al., 2016, Nature, Methods, Stimulation, Task methods and algorithm training, Individual movement task).

### Feedback and Control Boundaries

The system uses visual task prompts and the participant's perception of movement outcome; the original study's participant retained some upper-limb proprioception. The stereo camera is mainly used for actual-movement evaluation; it cannot be concluded from this that automatic joint-angle or grasp-force feedback control was achieved. The original study also did not validate a bidirectional interface that writes artificial sensation through cortical stimulation (Bouton et al., 2016, Nature, Methods).

## Actual Validation and System Performance

### Study Participant and Experimental Conditions

A single 24-year-old man with cervical spinal cord injury for about four years, with non-spastic C5/C6 tetraplegia. Detailed neurological classification was C5, American Spinal Injury Association Impairment Scale (AIS) A, with bilateral motor partial preservation down to C6. The participant could still voluntarily flex the elbow and retained limited active extension of the right wrist; finger proprioception was impaired, but some proximal joint proprioception was preserved. In the 15 months after implantation there were up to three experimental sessions per week, each usually 3–4 hours (including preparation time), and stimulation was used intermittently rather than continuously (Bouton et al., 2016, Nature, Methods).

### Individual Movements and Functional Tasks

Six target movements included thumb extension, wrist flexion, wrist extension, middle-finger flexion, thumb flexion, and hand opening. Training contained seven blocks, each with three repetitions of each movement; in testing each movement was prompted five times (Bouton et al., 2016, Nature, Fig. 2, Methods).

| Validation task | Measured result | Corresponding conditions and metric | Source |
| --- | --- | --- | --- |
| Overall six-movement performance | 70.4 ± 1.0% | Agreement rate of actual movement in video frames with prompts; mean ± standard deviation, permutation test P < 0.01 | (Bouton et al., 2016, Nature), Extended Data Fig. 3 |
| Single-movement accuracy | 93.1 ± 0.5% (wrist flexion) to 97.3 ± 0.3% (thumb flexion) | Includes target and non-target state judgment; not target-movement detection rate | Ibid. |
| Single-movement sensitivity | 32.9 ± 3.8% (thumb extension) to 81.9 ± 2.6% (wrist extension) | Proportion of frames with correct movement during target-movement prompts | Ibid. |
| Single-movement specificity | 94.8 ± 0.5% (wrist flexion) to 99.8 ± 1.0% (thumb flexion) | Proportion of frames correctly excluding target movement during non-target prompts or rest | Ibid. |
| Grasp–pour–stir combined task | 3 successes in 5 attempts within 10 min; successful trials took 42 ± 10 s | Using cylindrical grasp and precision pinch, with residual shoulder-elbow movement; mean ± standard deviation | (Bouton et al., 2016, Nature), Fig. 4, main text |

Video movement evaluation used a 1.2 s time shift to account for reaction and system lag. The high single-movement accuracies above are affected by correct identification of non-target states, cannot replace sensitivity, and cannot serve as the overall accuracy of the six-class decoder.

### Standardized Upper-Limb Function Assessment

The study used the Graded and Redefined Assessment of Strength, Sensibility and Prehension (GRASSP). The system-off baseline was obtained at about 8 months after implantation, and the system-on assessment at about 8–9 months. The repeated assessments were motor-related subitems, not all sensory subitems; the study retrained decoders for different tasks.

The paper's main text reports strength performance improving from a C6-equivalent level to C7–C8, and grasp-related subitems improving from C7–C8 to C8–T1 and from C5 to C6, respectively. Fig. 3 uses slightly different interval descriptions for some baselines and strength endpoints, and clearly distinguishes qualitative from quantitative grasp. One should refer directly to that figure and the main text rather than converting intervals into precise scores or changes in neurological injury level (Bouton et al., 2016, Nature, Fig. 3, main text).

These results reflect assisted performance with the device on, and do not prove a change in the neurological level of injury or that equivalent function is retained after the device is off.

## Application and Translation Status

This study supports the feasibility of assisted wrist and hand movement via intracortical recording and surface stimulation in a specific participant with chronic cervical spinal cord injury. Performing daily-life-related object manipulation in the laboratory is not equivalent to verified long-term independent living ability.

The original study involved a U.S. investigational device exemption and ethics approval; that approval is not commercial marketing authorization. This round addresses the historical study configuration and does not judge current trial status, regulatory authorization, or sales. A single-case experiment cannot establish population clinical efficacy or overall superiority or inferiority relative to other stimulation systems (Bouton et al., 2016, Nature, Discussion, Methods).

## Safety, Reliability, and Applicability Limits

| Item | Observed facts and evidence boundaries | Source |
| --- | --- | --- |
| Muscle fatigue | Fatigue sometimes appeared after repeated stimulation lasting about 3–4 s | (Bouton et al., 2016, Nature), main text |
| Stimulation artifact | After rejecting obvious artifacts, residual effects related to amplifier saturation recovery remained; MWP could increase 2–8 times during stimulation; pre-stimulation and during-stimulation data were included in training to improve control | Ibid., Methods, Extended Data Fig. 2 |
| Signal stability | Mean-subtracted MWP under rest conditions decreased initially and stabilized after about 150 days post-implant; this does not mean the decoder needs no retraining or that all single neurons are stable | Ibid., Methods, Extended Data Fig. 6 |
| Combined-movement interference | Objects were often dropped during initial transfer; residual shoulder-elbow movement was accompanied by changes in neural features, and adding combined-movement data to training improved task performance | Ibid., Fig. 4, main text |
| Insufficient stimulation coverage | Stimulation coverage of thumb opposition, elbow extensors, and intrinsic hand muscles limited some functional assessment performance | Ibid., Fig. 3 caption |
| Operational burden | Each session requires stimulation calibration, including external equipment and experimental preparation; calibration-free independent home use has not been validated | Ibid., Methods |
| Human safety | Involves cranial surgery and a percutaneous connector; the main text obtained in this round did not provide a summary table sufficient to systematically assess all adverse events, so absence of adverse events cannot be concluded | Ibid., Methods |

Stimulation parameters record only the historical study configuration and do not constitute clinical practice recommendations. Long-term continuous stimulation safety, implant lifetime, skin-risk incidence, and population adverse-event probability cannot be determined directly from this study.

## Version Evolution and Reproduction Materials

The original paper's Methods provides acquisition, feature processing, stimulation, and training methods. Figs. 1–4 support system composition, individual movements, standardized functional assessment, and combined-movement validation, respectively. Extended Data Figs. 2, 3, 6, and 7 address stimulation artifacts, individual-movement performance, signal changes, and example stimulation patterns, respectively.

The author's publicly uploaded full text includes Methods and extended data descriptions. This round did not obtain item by item the independent supplementary videos, Supplementary Table 1, or complete source code or raw data; complete reproduction of the system is not claimed.

- [Author's publicly uploaded full text](https://www.researchgate.net/publication/301247939_Restoring_cortical_control_of_functional_movement_in_a_human_with_quadriplegia)
- [Original study registration entry](https://clinicaltrials.gov/study/NCT01997125) (registration number checked against the paper's Methods; current registration details not fully obtained)

## References

| In-text citation | Author/institution, year, and title | Journal/publication information | DOI/stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Bouton et al., 2016, Nature) | Bouton, C. E., Shaikhouni, A., Annetta, N. V., et al. (2016). Restoring cortical control of functional movement in a human with quadriplegia. | Nature, 533(7602), 247–250; published online 2016-04-13; PMID 27074513 | [DOI: 10.1038/nature17435](https://doi.org/10.1038/nature17435); [PubMed](https://pubmed.ncbi.nlm.nih.gov/27074513/); [Author's public full text](https://www.researchgate.net/publication/301247939_Restoring_cortical_control_of_functional_movement_in_a_human_with_quadriplegia) | Original human study, single-participant functional validation | Literature identity checked against publisher search records and PubMed; full text verified via the HTML text of the author-uploaded ResearchGate version, direct publisher full-text access failed; mainly supports Figs. 1–4, Methods, and extended data figure descriptions, does not support population efficacy or complete long-term safety conclusions. |
