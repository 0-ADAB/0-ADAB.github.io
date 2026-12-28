---
publish: true
aliases:
  - How does closed-loop latency affect control performance?
title: How does closed-loop latency affect control performance?
description: Synthesizes system latency and sensory feedback delay in continuous motor-control BCIs and their relationships to decoding error, control gain, and user adaptation, explaining existing experimental results, control-theoretic interpretations, and limits of inference.
created: 2026-12-19T06:26:15.810Z
---

# How does closed-loop latency affect control performance?

> **Core question:** When users continuously control a cursor or other motor effector through a brain–computer interface (BCI) and rely on sensory feedback to correct movements, how does latency in the control loop affect task completion time, movement trajectories, and error-correction ability? Under what conditions can these effects be mitigated?

## Why Does It Matter?

The real-world performance of continuous motor-control BCIs depends not only on whether neural decoding is accurate but also on whether users can receive the results of their actions in time to make the next correction after issuing a control command. Latency may prevent users from correcting movements that deviate from the target in time, increasing task duration. Animal BCI experiments that directly manipulate system latency and human closed-loop simulation experiments both support this understanding, but the magnitude of the latency effect depends on system configuration and control error. (Willett et al., 2013, J Neural Eng; Marathe & Taylor, 2015, J Neural Eng)

Therefore, evaluating a decoder solely on offline decoding error may fail to predict its online control performance. Parameters such as the decoding time window and update rate need to be evaluated in the context of feedback control tasks in which users actually participate. (Cunningham et al., 2011, J Neurophysiol)

## Scope and Operational Definitions

### Objects of Discussion

This node focuses primarily on continuous motor-control BCIs involving user participation, drawing direct evidence mainly from intracortical BCI (iBCI) cursor or simulated-arm reaching tasks, with human closed-loop simulation studies and general control theory as supporting evidence.

It does not directly address stimulus synchronization accuracy in evoked-potential experiments, selection dwell time in discrete spelling tasks, text-generation latency in speech decoding, or therapeutic time windows for closed-loop neural stimulation; results from continuous motor-control experiments cannot be applied directly to those tasks.

### Measurement Boundaries of Latency

During continuous control, neural signals undergo acquisition, processing, and decoding to form control commands; the effector produces movement; and the user receives sensory feedback and generates subsequent neural control commands. What different studies call "latency" may correspond to different start and end events in this process. (Wilson et al., 2010, IEEE Trans Biomed Eng; Willett et al., 2017, J Neural Eng)

| Quantity | Operational definition used in this node | Interpretive boundary |
| --- | --- | --- |
| System latency | The time from an identifiable change in system input to the causally corresponding change in application output | Wilson et al. measured from analog-to-digital converter input to application output; this excludes the physiological processing time for the user to subsequently generate a corrective command. |
| Processing latency | The time from when data become available for processing to when the corresponding output command is generated | Measuring computation time alone cannot represent full system latency. |
| Output latency | The time from emission of an output command to actual execution by the output device | Visual display refresh, communication, and device response may affect this quantity. |
| Visual feedback processing delay | The time from presentation of visual feedback to recording a neural corrective command related to that feedback | Golub et al. estimated this quantity from changes in neural control direction after the cursor became visible again; it differs from purely hardware delay. |
| Added pure delay | A fixed time shift artificially inserted by the experiment through buffering or similar mechanisms | Added 0 ms does not mean the entire system has no latency. |

The measurement definitions for system and output latency in the table follow the methods paper by Wilson et al.; neural feedback processing delay follows the experiment of Golub et al.; added pure delay follows the experimental design of Willett et al. (Wilson et al., 2010, IEEE Trans Biomed Eng; Golub et al., 2012, Annu Int Conf IEEE Eng Med Biol Soc; Willett et al., 2013, J Neural Eng)

It is also necessary to distinguish the decoder update interval, the neural integration window, and latency jitter. The integration window or update interval is an algorithmic timing parameter and does not necessarily equal the measured latency from neural input to visible output; timing fluctuations under different configurations also need to be measured independently. (Wilson et al., 2010, IEEE Trans Biomed Eng; Cunningham et al., 2011, J Neurophysiol)

### Evaluation Framework for Control Performance

This node focuses on the following online task metrics:

- Target acquisition time: the time required to complete one reach, measured according to the original experiment's success criterion.
- Movement trajectory quality: including trajectory straightness, smoothness, and direction reversals; the specific algorithms should follow each study's definitions.
- Error correction and target-holding ability: including the ability to correct deviations, avoid overshooting the target, and maintain position within the target.

These metrics come from the task settings of continuous cursor or simulated-arm control studies; completion times or trajectory metrics from different studies are not pooled directly into a unified effect size. (Willett et al., 2013, J Neural Eng; Marathe & Taylor, 2015, J Neural Eng; Willett et al., 2017, J Neural Eng)

## Current Understanding and Main Explanations

### 1. Latency delays feedback-based movement corrections

When changes in effector state are not transmitted to the user in time, or the user's new control commands do not act on the effector in time, a time gap may exist between the state on which corrective actions are based and the actual state. Willett et al. listed low-pass filtering, the simulated-arm controller, and the display buffer as sources of latency in their system and noted that latency impedes timely movement correction. (Willett et al., 2013, J Neural Eng)

In the presence of decoding error, the increase in task completion time may be markedly larger than the artificially inserted latency itself. Human simulation experiments show that the magnitude of the effect also depends on the spectral characteristics of the error and on speed gain, rather than being determined by latency alone. (Marathe & Taylor, 2015, J Neural Eng)

### 2. Pure delay increases phase lag but does not necessarily destabilize the closed loop

In the classical continuous-time linear time-invariant (LTI) negative-feedback model, let the original open-loop transfer function be $L_0(s)$; after inserting a fixed pure delay $\tau$ in the loop:

$$
L(s)=L_0(s)e^{-s\tau}
$$

When $s=j\omega$, the pure-delay term has the following frequency response:

$$
|e^{-j\omega\tau}|=1,\qquad
\Delta\phi(\omega)=-\omega\tau
$$

Here, $s$ is the Laplace complex variable, $j$ is the imaginary unit, $\tau$ is the delay (s), $\omega$ is the angular frequency (rad/s), and $\Delta\phi$ is the additional phase change (rad). A fixed pure delay does not change the open-loop magnitude but does increase phase lag.

For a system that is originally closed-loop stable, has a single relevant gain crossover frequency, and satisfies the conventional phase-margin criterion, if the original phase margin is $\phi_m$ (rad) and the gain crossover frequency is $\omega_{gc}$ (rad/s), the delay margin corresponding to this criterion is:

$$
\tau_{\mathrm{margin}}=\frac{\phi_m}{\omega_{gc}}
$$

The above relationships indicate that, under these model conditions, added delay consumes phase margin; the same delay produces a larger phase change at higher angular frequencies. (University of Michigan CTMS, undated, Control Frequency)

These are general control-theoretic results, not a unified latency limit measured from BCI user experiments. Actual BCI users may adjust control strategies or predict state, and systems may also have sampling, nonlinearities, and time-varying dynamics. Therefore, real BCIs cannot be judged to have become unstable solely from the above formulas or from trajectory reversals. (Golub et al., 2012, Annu Int Conf IEEE Eng Med Biol Soc; Willett et al., 2017, J Neural Eng)

### 3. Latency interacts with decoding error, smoothing, and gain

Stronger temporal smoothing may reduce rapidly varying command noise but also introduces dynamic lag. Smoothing filters generally cannot be equivalent to the same fixed pure delay at all frequencies, and should therefore be discussed separately from artificially inserted pure delay. (Willett et al., 2013, J Neural Eng)

In the human simulation task of Marathe and Taylor, even with the same error magnitude, errors with a larger low-frequency component were harder to correct than rapidly varying high-frequency errors; when low-frequency error and delay coexisted, lowering speed gain could instead shorten target acquisition time. This is a result under specific experimental conditions and does not mean that lowering gain is generally beneficial. (Marathe & Taylor, 2015, J Neural Eng)

### 4. User prediction and adaptation can partially compensate for latency effects

The internal forward model is one mechanism proposed to explain compensation for sensory feedback delay: users may use issued control commands and system dynamics to estimate the current effector state not yet presented by sensory feedback. Golub et al. obtained neural population activity evidence supporting this explanation in non-human primate BCI experiments; the study was not a direct observation of the neural implementation of the internal model. (Golub et al., 2012, Annu Int Conf IEEE Eng Med Biol Soc)

Unlike users' internal prediction, future intention decoding estimates in the decoding algorithm the movement intention the user is about to generate. Willett et al. validated the compensatory effect of this method in a specific animal BCI system, but the prediction lead time still needs to consider system dynamics and decoding performance, and prediction cannot be regarded as eliminating actual hardware latency. (Willett et al., 2013, J Neural Eng)

## Key Research and Evidence

### 1. Direct manipulation of system latency: Willett et al. (2013)

- **Subjects and task:** One rhesus macaque controlled a simulated arm on a screen through primary motor cortex activity to perform a target-reaching task.
- **Experimental design:** Latency related to low-pass filtering and display buffering was manipulated, and current-intention decoding was compared with future-intention decoding. Figure 7 included conditions with added pure delays of 0, 100, 200, and 300 ms; the original system's intrinsic decoding and electronics latency was estimated at 80 ms on average (Fig. 2 legend). Therefore, added pure delay cannot be interpreted directly as total loop latency.
- **Results:** The authors reported that future-intention decoding improved movement speed, straightness, and smoothness; in an experiment with the controller latency set to 200 ms, Fig. 5 showed that best performance occurred near a prediction lead of about 200 ms.
- **Support and limitations:** Provides direct BCI evidence for latency manipulation and predictive compensation. A single animal, a specific simulated arm, and decoder configuration limit extrapolation; latency definitions in different figures cannot be conflated.

(Willett et al., 2013, J Neural Eng; abstract and legends for Figs. 1, 2, 5–7)

### 2. Interaction between latency and error characteristics: Marathe and Taylor (2015)

- **Subjects and task:** Human participants drove an on-screen cursor with wrist movements to perform a target-reaching task, using a closed-loop BMI simulator rather than direct control through implanted electrodes.
- **Experimental design:** Simulated decoding error was added in real time, comparing three noise power distributions, four relative error magnitudes, four visual feedback delays, and two speed gains.
- **Results:** Slowly varying errors were harder to correct; when error was present, the effect of delay on task time could be far larger than the delay itself; when low-frequency error and delay coexisted, lowering speed gain could improve target acquisition time.
- **Support and limitations:** Shows that latency effects are condition-dependent and provides experimental evidence for a counterintuitive effect of speed gain. A simulator cannot replace actual neural-signal decoding and human trials of implanted BCIs.

(Marathe & Taylor, 2015, J Neural Eng; abstract)

### 3. Physiological feedback processing time and its compensation: Golub et al. (2012)

In one non-human primate implanted with a multielectrode array in motor cortex, the researchers estimated visual feedback processing latency during a cursor-control task and obtained a value of about 130 ms. The temporal relationships in neural population activity supported the interpretation that the animal used predictions of the current cursor state for control.

This value corresponds to visual feedback processing time in the experiment; it is not device decoding time and does not constitute a design target for all BCIs. The study mainly provides evidence for a compensation mechanism rather than estimating the performance loss caused by adding each unit of latency. (Golub et al., 2012, Annu Int Conf IEEE Eng Med Biol Soc; abstract, III-A)

### 4. Differences between offline and online evaluation of timing parameters: Cunningham et al. (2011)

The study used a closed-loop neural prosthesis simulator with healthy humans and validated it in rhesus macaques performing a real closed-loop BMI. The object of study was the neural-activity time-bin width of a Kalman filter.

The authors reported that offline analysis supported bin widths of 100–300 ms, whereas online results from the human simulator supported shorter bins of 25–50 ms, which was also validated in monkey BMI experiments. In the discussion, the authors explicitly noted that longer integration times and slower cursor updates were coupled in their experimental implementation, so their respective contributions could not yet be determined independently.

Therefore, the study supports the importance of online evaluation but cannot interpret 25–50 ms as measured end-to-end latency or as a cross-task uniform optimum. (Cunningham et al., 2011, J Neurophysiol; abstract, Discussion)

### 5. Adaptation of control strategies in real human BCIs: Willett et al. (2017)

Three participants in the BrainGate2 pilot clinical trial used a velocity decoder with exponential smoothing to perform a two-dimensional cursor target-acquisition task. The study varied control gain and smoothing parameters and modeled neural control strategies. Results supported the ability of users to adapt to different decoding dynamics, for example by reducing neural modulation at higher gain and strengthening speed suppression under stronger smoothing. Figure 4 indicates that one participant showed no significant speed-suppression component.

This study provides evidence of strategy adaptation in real human iBCIs and highlights individual differences; however, it is not an experiment that independently manipulated pure delay, and a human pure-delay dose–effect relationship cannot be derived from it. (Willett et al., 2017, J Neural Eng; abstract and legends for Figs. 3–4)

## Current Best-Supported Answer

1. **Under the experimental conditions of existing continuous reaching tasks, additional latency impairs closed-loop control performance.** Direct BCI experiments and human simulation studies support that latency increases control difficulty and affects completion time and trajectory quality, but they have not established an effect size generalizable across devices. (Willett et al., 2013, J Neural Eng; Marathe & Taylor, 2015, J Neural Eng)
2. **The effect of latency depends on the entire feedback control system.** Fixed pure delay increases phase lag in applicable linear models; in actual tasks, the effect is also influenced by decoding-error characteristics, gain, smoothing, and user strategy. Therefore, latency and control performance cannot be reduced to a fixed linear relationship. (University of Michigan CTMS, undated, Control Frequency; Marathe & Taylor, 2015, J Neural Eng)
3. **Latency effects can be compensated under specific conditions.** Users may predict state and adapt strategies; future-intention decoding also improved BCI control with latency in animal experiments. Current evidence does not support the view that all latency can be fully compensated. (Golub et al., 2012, Annu Int Conf IEEE Eng Med Biol Soc; Willett et al., 2013, J Neural Eng; Willett et al., 2017, J Neural Eng)
4. **Engineering evaluations should report latency measurement boundaries, jitter, and actual closed-loop performance together.** A single processing time, update interval, or offline accuracy cannot substitute for real-time control evaluation of the whole system. (Wilson et al., 2010, IEEE Trans Biomed Eng; Cunningham et al., 2011, J Neurophysiol)

## Evidence Quality and Limits of Inference

- **Direct causal evidence and supporting evidence:** Willett et al. (2013) directly altered latency in an animal BCI, whereas Marathe and Taylor (2015) altered latency in a human simulator. The latter can examine multifactorial interactions but is not an independent, same-condition replication of the former's real BCI experiment.
- **Extrapolation to humans:** Key latency evidence in Golub et al. (2012) and Willett et al. (2013) came from single non-human primate subjects. Willett et al. (2017) provide adaptation evidence from three real human BCI users but did not directly establish a quantitative relationship between pure delay and human control performance.
- **Evaluation definitions:** Added pure delay, intrinsic device latency, visual feedback processing time, and neural time-bin width represent different measurement objects. The millisecond values reported in these studies must not be compared directly, added together, or used as a unified safety threshold.
- **Theory and experiment:** The phase-margin relationship relies on explicit control-model assumptions and cannot replace empirical stability and performance evaluation with a user in the loop.
- **Source coverage:** This node uses a targeted search, not a systematic review or meta-analysis. Some studies were verified only through abstracts, figure legends, or indexed main-text paragraphs, so unverified sample details, exact effect sizes, and statistical test parameters are not reported further. Existing results cannot be extrapolated directly to EEG-based classification BCIs, speech BCIs, complex robotic-arm operation, or long-term clinical functional benefit.

## Open Questions

The following are questions that the current evidence in this node cannot yet adequately answer; this does not imply that no research exists in the relevant field:

- The quantitative sensitivity of real human BCIs to added pure delay and individual differences across populations, effector dynamics, and task-accuracy requirements.
- Given the same mean latency, how the magnitude and temporal structure of latency jitter affect continuous control performance.
- How much latency user adaptation and predictive decoding can compensate during long-term use, and when trade-offs arise between prediction error and feedback correction.

## References

| In-text citation | Authors/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Wilson et al., 2010, IEEE Trans Biomed Eng) | Wilson JA, Mellinger J, Schalk G, Williams JC. 2010. A procedure for measuring latencies in brain-computer interfaces. | IEEE Transactions on Biomedical Engineering, 57(7), 1785–1797. | [DOI](https://doi.org/10.1109/TBME.2010.2047259) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/20403781/) | Original methods study | Verified bibliographic details, abstract, and the Output Latency and System Latency and System Jitter sections in the PMC indexed main text; supports measurement definitions but does not provide a unified control threshold. |
| (Willett et al., 2013, J Neural Eng) | Willett FR, Suminski AJ, Fagg AH, Hatsopoulos NG. 2013. Improving brain-machine interface performance by decoding intended future movements. | Journal of Neural Engineering, 10(2), 026011. | [DOI](https://doi.org/10.1088/1741-2560/10/2/026011) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/23428966/) | Original animal BCI study | Verified PubMed abstract, legends for Figs. 1–7, and relevant paragraphs of the PMC indexed main text; direct latency manipulation and predictive compensation; single-animal study. |
| (Marathe & Taylor, 2015, J Neural Eng) | Marathe AR, Taylor DM. 2015. The impact of command signal power distribution, processing delays, and speed scaling on neurally-controlled devices. | Journal of Neural Engineering, 12(4), 046031. | [DOI](https://doi.org/10.1088/1741-2560/12/4/046031) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/26170261/) | Original human closed-loop simulation study | Verified bibliographic details and structured abstract; supports the interaction of latency, error spectrum, and gain; not a real implanted human BCI. |
| (Golub et al., 2012, Annu Int Conf IEEE Eng Med Biol Soc) | Golub MD, Yu BM, Chase SM. 2012. Internal models engaged by brain-computer interface control. | 2012 Annual International Conference of the IEEE Engineering in Medicine and Biology Society, 1327–1330. | [DOI](https://doi.org/10.1109/EMBC.2012.6346182) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/23366143/) | Original animal conference study | Verified IEEE and PubMed abstracts and section III-A of the PMC indexed main text; supports a visual feedback processing delay of about 130 ms and the internal-model interpretation. |
| (Cunningham et al., 2011, J Neurophysiol) | Cunningham JP, Nuyujukian P, Gilja V, Chestek CA, Ryu SI, Shenoy KV. 2011. A closed-loop human simulator for investigating the role of feedback control in brain-machine interfaces. | Journal of Neurophysiology, 105(4), 1932–1949. | [DOI](https://doi.org/10.1152/jn.00503.2010) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/20943945/) | Original human simulation and animal BCI study | Verified abstract and Methods and Discussion sections of the journal indexed main text; supports offline/online differences in time binning, but did not independently separate integration window and update interval. |
| (Willett et al., 2017, J Neural Eng) | Willett FR, Pandarinath C, Jarosiewicz B, et al. 2017. Feedback control policies employed by people using intracortical brain-computer interfaces. | Journal of Neural Engineering, 14(1), 016001. | [DOI](https://doi.org/10.1088/1741-2560/14/1/016001) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/27900953/) | Original human iBCI study | Verified PubMed abstract and legends for Figs. 1–4; supports gain, smoothing, and user strategy adaptation; not a pure-delay manipulation experiment. |
| (University of Michigan CTMS, undated, Control Frequency) | University of Michigan, Control Tutorials for MATLAB and Simulink (CTMS). Undated. Introduction: Frequency Domain Methods for Controller Design. | University online teaching material for control engineering. | [CTMS original page](https://ctms.engin.umich.edu/CTMS/?example=Introduction\&section=ControlFrequency) | Control theory teaching material | Verified the paragraphs on gain margin, phase margin, and pure-delay relationships in the original site's index; the formulas apply only to control models satisfying the stated conditions and are not BCI experimental data. |
