---
publish: true
type: concept
title: "Feedback Control and Stability"
description: "Feedback control and stability examines the ability of a closed-loop system to maintain a target state under disturbances, noise, and delay, and the criteria for doing so; this page defines loop gain, gain margin, phase margin, and the sensitivity function, gives the arithmetic relation by which delay consumes phase margin, and explains why open-loop decoding accuracy cannot be used to infer closed-loop stability. On the BCI side, it distinguishes the human forward-model loop from the artificial decoding loop and uses noninvasive cursor control, invasive decoder adaptation, and delay simulation studies to show that interface delay, user nonstationarity, and decoder parameter drift are the main sources of instability, whereas existing BCI studies almost never report stability margins in the control-theoretic sense."
aliases:
  - feedback control and stability
  - Feedback Control and Stability
  - closed-loop stability
  - closed-loop stability
review_status: needs_review
agent: DeepSeek-V4.1-Flash
---

## One-Sentence Definition

Feedback control and stability examines whether a closed loop that returns part of the system's output to its input and uses it to revise actions (feedback control) can still maintain a target state without diverging in the presence of disturbances, noise, and delay (stability); control theory characterizes this property using the frequency characteristics of the loop gain and the corresponding criteria (the Nyquist criterion, gain margin, and phase margin).

## Quick Understanding

An open-loop system only needs to "compute accurately" to work; a closed-loop system must also keep "the loop from fighting itself." Whether a closed loop is stable depends not on whether one particular action is correct, but on whether repeatedly feeding back the error leads to overcorrection and ever slower correction, and ultimately to oscillation or divergence. In a brain-computer interface (BCI), this loop is "neural signal → decoding → device action → visual or proprioceptive feedback → user adjustment." Delay, the decoder mapping, and the user's state all alter the loop's gain and phase, so stability is not an intrinsic property of a device but a joint property of the human-machine coupling.

## Conceptual Definition and Boundaries

- This page discusses only loop-stability criteria and margins. It does not develop state-space modeling (see [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/State-Space Model|State-Space Model]]) or the quantitative decomposition of delay and update rate (see [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Latency and Closed-Loop Bandwidth|Latency and Closed-Loop Bandwidth]]).
- Two senses of stability: asymptotic stability (convergence back to an equilibrium point after a disturbance) and bounded-input bounded-output stability. Control theory mainly determines closed-loop stability in the frequency domain using the Nyquist criterion and stability margins, and notes that a small margin means parameter drift or additional delay may push the system across the instability boundary (Åström & Murray, 2008, Ch. 9). In the time domain there are two other routes to a criterion: the Routh–Hurwitz criterion (determined from the coefficients of the characteristic polynomial) and Lyapunov stability (determined from an energy-like function in state space).
- Stability does not equal performance. A system can be stable yet respond slowly and have a large steady-state error, or it can respond quickly yet have very little margin under disturbances. Margins measure "how far there is to go before instability," whereas performance measures "how fast and how accurately the task is done"; the two must be evaluated separately.
- Division of labor with neighboring concepts: [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Latency and Closed-Loop Bandwidth|Latency and Closed-Loop Bandwidth]] discusses the quantitative limits that delay places on update rate and bandwidth; this page discusses how delay consumes phase margin and the criteria and consequences of insufficient margin. [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Shared Control|Shared Control]] and [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Human-Machine Co-adaptation|Human-Machine Co-adaptation]] discuss the allocation of authority and mutual adaptation between human and machine; this page discusses the dynamical consequences of that allocation.

## Core Principles and Key Properties

### Loop Gain and Stability Margins

Let the open-loop transfer function be L(s); closed-loop stability is determined by the locations of the roots of 1 + L(s) = 0. In engineering practice one usually does not solve for the roots directly but examines two quantities:

- Phase margin (phase margin, PM): how far the phase at the crossover frequency ω<sub>c</sub> (|L(jω<sub>c</sub>)| = 1) is from −180°, PM = 180° + ∠L(jω<sub>c</sub>).
- Gain margin (gain margin, GM): how far the magnitude at the frequency ω<sub>180</sub>, where the phase reaches −180°, is below 1; GM = 1/|L(jω<sub>180</sub>)|, commonly expressed in decibels as −20log|L(jω<sub>180</sub>)|.

Textbooks use the Nyquist criterion to explain why these two quantities suffice to determine closed-loop stability (Åström & Murray, 2008, Ch. 9). The practical value of this criterion is that it does not require an exact internal model, only the shape of the loop's frequency response.

### Disturbance Rejection, Noise Amplification, and the Sensitivity Function

When disturbances enter at the output, the closed-loop sensitivity function S(s) = 1/(1 + L(s)) determines the residual disturbance: the larger the low-frequency loop gain, the smaller S and the smaller the steady-state error. The cost appears at the other end—the complementary sensitivity function T = L/(1 + L) approaches 1 at high frequencies, so measurement noise passes to the actuator nearly unchanged; loop gain therefore cannot be increased without limit. This trade-off of "suppressing disturbances at low frequencies and guarding against noise at high frequencies" is a fixed structural feature of feedback design (a defining relation); how its frequency-domain shape interacts with margin constraints is discussed in Chapter 9 of the textbook.

This trade-off has a direct counterpart in BCI: increasing the decoder output gain makes the cursor more sensitive to neural modulation (low-frequency gain rises), while amplifying residual noise and occasional misclassifications as well (the high-frequency pathway widens), manifesting as increased cursor jitter. This counterpart is a structural analogy and is not yet supported by dedicated gain-sweep experiments.

### The Phase Cost of Delay

A pure delay T is represented in the frequency domain as e<sup>−jωT</sup>: its magnitude is always 1, and its phase lag is −ωT (radians), that is, −(360°/2π)·ωT (degrees). Delay therefore does not change the magnitude of the loop gain; it only consumes phase margin, and consumes it faster at higher frequencies. From the relation between PM and ω<sub>c</sub>, the upper limit on tolerable additional delay is approximately T<sub>max</sub> ≈ PM(rad)/ω<sub>c</sub>: a 45° margin (0.785 rad) at ω<sub>c</sub> = 10 rad/s allows only about 79 ms of additional delay; conversely, a 100 ms delay consumes about 57° (1 rad) at the same crossover frequency, already exceeding the common 45° margin. These are arithmetic conclusions drawn directly from e<sup>−jωT</sup> and the definition of margin and do not depend on any particular device or study; the same relation is treated together with update-rate and window-length constraints in [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Latency and Closed-Loop Bandwidth|Latency and Closed-Loop Bandwidth]].

### Open-Loop Decoding Accuracy Cannot Be Used to Infer Closed-Loop Stability

The offline cross-validation accuracy of a decoder describes only the quality of the mapping "infer intention from given neural activity"; it does not describe the loop behavior of "how the user corrects after a wrong guess, and how the correction signal enters the decoder again." Once the loop is closed, the decoder mapping becomes part of the loop gain, so parameter changes are equivalent to gain changes; delay additionally consumes phase. Better offline metrics therefore do not imply greater online stability—the two rest on different evidence bases: closed-loop performance depends on user delay and the decoder's reliance on an intention prior (Kowalski et al., 2013, Neural Comput), as well as on whether decoder parameters require ongoing adaptation and recalibration (Dangi et al., 2014, Neural Comput).

## Relation to Brain-Computer Interfaces

Two nested feedback loops exist in BCI.

1. The human body's own forward-model loop. The central nervous system uses forward models to combine the current state with motor commands, predict the next state, and support planning, control, and learning (Wolpert & Miall, 1996, Neural Netw). This loop is not an ideal linear system in any of six respects—nonlinearity, nonstationarity, delay, redundancy, uncertainty, and noise—and therefore cannot be precisely described by a single linear time-invariant model (Franklin & Wolpert, 2011, Neuron).
2. The BCI artificial loop. Neural signals are acquired, decoded, and mapped to device actions, then presented to the user visually or haptically. Decomposed by loop structure, the gain of this loop is jointly determined by the decoder mapping and display scaling, and its delay is the sum of acquisition-window length, decoding computation, and display refresh (see [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Latency and Closed-Loop Bandwidth|Latency and Closed-Loop Bandwidth]] for the segment-by-segment quantification). Here "gain" and "delay" are structural decompositions, not conclusions of any empirical study.

Once the two loops are connected in series, the human is both controller and controlled object: the user adjusts their own neural modulation based on cursor behavior, and the decoder maps that modulation back into action. Stability therefore depends on the joint frequency characteristics of the human-machine coupling rather than on either component alone; the same decoder used by different users, or the same user under different states of attention and fatigue, may produce different equivalent loop gains.

In experimental and clinical BCI, "instability" is usually not reported as a margin but appears as behavioral signs: overshoot after target arrival, repeated path crossings of the target, prolonged dwell time, the user being forced to slow down deliberately, and the need for frequent recalibration. These signs are observable consequences of insufficient stability margin, but a quantitative correspondence between them and margin has not yet been established; directly attributing a particular instance of instability to "insufficient margin" is currently an inference.

## Key Studies and Evidence

| Study | Participants and task | Key manipulation or design | Relation to stability | What it cannot support |
| --- | --- | --- | --- | --- |
| Wolpaw & McFarland (2004) | Users with severe motor impairment (including spinal cord injury) control a 2D cursor through point-to-point movement using EEG sensorimotor rhythms | Noninvasive, continuous closed-loop cursor control | Shows the movement time, precision, and accuracy achievable by a human-machine closed loop under constrained conditions, at levels comparable to those reported for invasive methods in nonhuman primates | Did not report stability margins or quantify delay sensitivity |
| McFarland et al. (2008) | Similar users, 2D cursor movement plus peripheral four-target selection | Trigger target selection with another EEG feature | Shows that the closed-loop task can be extended to a "move—select" sequence, approaching the key components of mouse operation | Did not answer how delay during the selection phase affects loop behavior |
| Arvaneh et al. (2015) | 24 healthy participants perform P300 spelling | Shorten the feedback interval by progressively reducing flashes per character (minimum 4–6 flashes per row or column); half of the participants receive feedback | Spelling performance improves when the feedback interval is sufficiently short, and offline analysis shows improved target versus nontarget ERP separability | The manipulation is a feedback interval on the order of seconds rather than millisecond-scale delay and cannot be used for phase-margin calculation |
| Kowalski et al. (2013) | Computational model and a human–simulated-subject closed-loop platform | Introduce a nonzero sensorimotor delay on the user side; compare ReFIT-PPF, which relies on an intention-velocity prior, with Joint RSE, which jointly estimates neural parameters and intention | User delay substantially degrades ReFIT-PPF performance, while Joint RSE is less affected; the difference arises from reliance on the intention-velocity prior | Conclusions come from a simulation platform and were not validated in implanted human systems |
| Dangi et al. (2014) | Three rhesus macaques, 2D cursor center-out task | Compare a continuous closed-loop decoder adaptation that updates incrementally on each trial (RML) with the existing CLDA algorithm, which updates parameters on an intermediate timescale | Reaches higher online performance faster and requires subsequent recalibration, showing that decoder parameters drift over the course of use | Animal experiment; did not measure closed-loop frequency responses or margins |

Two integrated judgments:

- These studies all report closed-loop results in terms of behavioral performance or online performance; not one reports stability in terms of frequency response, gain margin, or phase margin. The control-theoretic concepts remain an explanatory framework here, not a measurement result.
- The only study that directly addresses "user delay—loop coupling" is Kowalski et al. (2013), and it was conducted on a simulation platform; extrapolation from simulation to implanted systems lacks empirical support.

## Scope Conditions and Uncertainties

- Linear time-invariant premise. Gain margin and phase margin have strict meaning only for linear time-invariant systems. The human closed loop contains nonlinear, nonstationary, and learning components, so margins can only be locally linearized approximations; attributing instability in clinical BCI to "insufficient margin" is currently inference rather than measurement.
- Humans cannot be precisely identified. Human transfer characteristics vary with attention, fatigue, learning, and strategy, and it is difficult to apply a standard excitation signal to a person within the closed loop. Within the literature retrieved for this round, no study reporting the closed-loop phase margin or gain margin of BCI was found, so control-theoretic conclusions can only be tested indirectly through behavioral metrics.
- Levels of evidence. Kowalski et al. (2013) is a simulation study, Dangi et al. (2014) is an animal experiment, Arvaneh et al. (2015) is a P300 study in healthy participants, and Wolpaw & McFarland (2004) and McFarland et al. (2008) are noninvasive user studies; none directly measures closed-loop stability margins.
- Timescales cannot be extrapolated. The P300 feedback interval is on the order of seconds, whereas latency in the cursor-control loop is on the order of hundreds of milliseconds; conclusions from the former cannot be used to calculate margins for the latter.
- Mixed terminology. "Stability" in the BCI literature often means "performance does not drift over time" (decoder stability, electrode stability), which is not the same concept as the control-theoretic stability discussed on this page; the context must be used to distinguish them when reading.

## Related Nodes

- [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Latency and Closed-Loop Bandwidth|Latency and Closed-Loop Bandwidth]]: Quantitative decomposition of how delay limits update rate and bandwidth.
- [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/State-Space Model|State-Space Model]]: Formal foundations of time-domain modeling and Lyapunov stability.
- [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Discrete and Continuous Control|Discrete and Continuous Control]]: How update rate and controller implementation affect loop behavior.
- [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Shared Control|Shared Control]]: How the allocation of authority between human and machine changes the distribution of loop gain between them.
- [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Human-Machine Co-adaptation|Human-Machine Co-adaptation]]: Long-term stability when user and decoder adjust to each other.
- [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Bidirectional Brain-Computer Interface|Bidirectional Brain-Computer Interface]]: The closed loop when stimulation serves as a feedback channel.
- [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Neurofeedback|Neurofeedback]]: The training paradigm in which neural signals themselves serve as the feedback quantity.
- [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Sense of Agency and Body Ownership|Sense of Agency and Body Ownership]]: Effects of feedback congruency and delay on the subjective sense of control.
- [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Speed-Accuracy Trade-off in Human-Machine Interaction|Speed-Accuracy Trade-off in Human-Machine Interaction]]: The behavioral trade-off between speed and accuracy in closed-loop tasks.
- [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Operant Conditioning|Operant Conditioning]]: The behavioral foundation of how users learn loop behavior.

## 关键文献与资料

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| (Åström & Murray, 2008, Ch. 9) | Åström, K. J., & Murray, R. M. — Feedback Systems: An Introduction for Scientists and Engineers | Princeton University Press, 2008, Chapter 9 Loop Analysis (Nyquist criterion, stability margins) | 10.1515/9781400828739 | Control theory textbook (Crossref and publisher information verified) | Supports the definitions of the Nyquist criterion and gain/phase margins and their use as criteria; derivations were not checked page by page here, formulas are transcribed using standard textbook statements, and chapter number was checked against the official preface |
| (Wolpert & Miall, 1996) | Wolpert, D. M., & Miall, R. C. — Forward Models for Physiological Motor Control | Neural Networks, 1996, 9(8): 1265–1279 | 10.1016/S0893-6080(96)00035-4 | Theoretical review | Supports "a forward model uses the current state and motor commands to predict the next state"; does not address stability criteria or frequency responses |
| (Franklin & Wolpert, 2011) | Franklin, D. W., & Wolpert, D. M. — Computational mechanisms of sensorimotor control | Neuron, 2011, 72(3): 425–442 | 10.1016/j.neuron.2011.10.006 | Review | Supports that "sensorimotor control faces nonlinearity, nonstationarity, delay, redundancy, uncertainty, and noise," and mechanisms such as optimal feedback control; provides no human closed-loop frequency-response data |
| (Wolpaw & McFarland, 2004) | Wolpaw, J. R., & McFarland, D. J. — Control of a two-dimensional movement signal by a noninvasive brain-computer interface in humans | PNAS, 2004, 101(51): 17849–17854 | 10.1073/pnas.0403504101 | Original experimental study | Supports achievable performance of noninvasive 2D cursor point-to-point control and its comparability to invasive monkey results; did not report stability margins |
| (McFarland et al., 2008) | McFarland, D. J., Krusienski, D. J., Sarnacki, W. A., & Wolpaw, J. R. — Emulation of computer mouse control with a noninvasive brain-computer interface | Journal of Neural Engineering, 2008, 5(2): 101–110 | 10.1088/1741-2560/5/2/001 | Original experimental study | Supports that 2D cursor movement and target selection can be achieved together; did not answer the relation between delay and stability |
| (Arvaneh et al., 2015) | Arvaneh, M., Ward, T. E., & Robertson, I. H. — Effects of feedback latency on P300-based brain-computer interface | IEEE EMBC 2015, 2015: 2315–2318 | 10.1109/EMBC.2015.7318856 | Original experimental study (24 healthy participants) | Supports that "spelling performance improves significantly only when the feedback interval is sufficiently short"; the manipulation involves intervals on the order of seconds and cannot be extrapolated as millisecond-scale latency or margin evidence |
| (Kowalski et al., 2013) | Kowalski, K. C., He, B. D., & Srinivasan, L. — Dynamic analysis of naive adaptive brain-machine interfaces | Neural Computation, 2013, 25(9): 2373–2420 | 10.1162/NECO\_a\_00484 | Computational modeling and closed-loop simulation study | Supports that "a nonzero sensorimotor delay on the user side substantially degrades the performance of decoders that rely on an intention-velocity prior"; conclusions are based on simulation and were not validated in implanted systems |
| (Dangi et al., 2014) | Dangi, S., Gowda, S., Moorman, H. G., Orsborn, A. L., So, K., Shanechi, M., & Carmena, J. M. — Continuous closed-loop decoder adaptation with a recursive maximum likelihood algorithm allows for rapid performance acquisition in brain-machine interfaces | Neural Computation, 2014, 26(9): 1811–1839 | 10.1162/NECO\_a\_00632 | Original method study (three rhesus macaques) | Supports that "continuous closed-loop adaptation can achieve higher online performance in less time"; did not measure margins, and the comparison was with an existing algorithm that updates on an intermediate timescale |
