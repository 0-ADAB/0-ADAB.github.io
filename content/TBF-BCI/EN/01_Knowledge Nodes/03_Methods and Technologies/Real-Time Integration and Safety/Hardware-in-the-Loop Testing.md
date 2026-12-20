---
publish: true
aliases:
  - Hardware-in-the-loop testing
  - HIL
  - HIL simulation
  - Hardware-in-the-loop simulation
  - Semi-physical simulation
title: Hardware-in-the-Loop Testing
description: Couple real brain–computer interface hardware with real-time virtual objects, phantoms, and independent measurement systems to verify closed-loop behavior, physical interfaces, real-time performance, and risk control, and to assess model credibility and the scope of applicability of test evidence.
created: 2026-12-18T18:07:53.590Z
---

# Hardware-in-the-Loop Testing

> **In a sentence:** Hardware-in-the-loop (HIL) testing makes a real device under test interact bidirectionally with a real-time simulated controlled object, evaluating the actual hardware, software, interfaces, and closed-loop response under controlled nonclinical conditions (Stanslaski et al., 2022, J Med Device; FDA, 2023, PCLC Guidance).

## Quick Understanding

The key to HIL is not connecting real equipment to a computer, nor sending old neural data to a controller, but letting the device's actual output affect the simulated input at the next moment, so that the real device operates in a test environment with causal feedback. Taking aDBS as an example, the simulator generates neural activity with pathological oscillations; the actual implantable neurostimulator acquires the simulated signal, executes its real algorithm, and produces stimulation output; an independent measurement device feeds the actual output back to the neural dynamics model, altering subsequent simulated neural activity. In this way, the intended effect of stimulation on model state, recording artifacts from actual stimulation, actuation latency, and device anomalies can be observed simultaneously.

HIL verifies the behavior of actual equipment in a **specified simulated object, physical interface, and scenario**. Even excellent performance cannot establish that the simulated object accurately represents all patients, much less replace clinical therapeutic effectiveness, tissue safety, or complete regulatory validation.

## Method Objectives and Applicability

It applies to EEG/ECoG/intracortical recording BCIs, brain-controlled robots, and approved closed-loop neural stimulation systems. The actual subject under test may be an acquisition front end, an embedded controller, a stimulator, a telemetry device, or a complete combination of devices. This article is bounded to nonhuman benches and does not provide human stimulation connections, clinical control parameters, methods for modifying implanted devices, or procedures for bypassing protections.

| Verification level | Real part | Simulated part and main purpose |
| --- | --- | --- |
| Model-in-the-loop (MIL) | Real controller not necessary | Controller model and plant model; verify the concept and mathematical behavior |
| Software-in-the-loop (SIL) | Actual or near-deployment software implementation | Virtual plant and interfaces; check implementation against the algorithm |
| Processor-in-the-loop (PIL) | Implementation executing on the target processor | Plant or peripheral interfaces may still be virtual; check numerical behavior and execution on the target platform |
| Hardware-in-the-loop (HIL) | Specified real device or hardware subsystem | Real-time plant model and corresponding interfaces; check actual I/O and feedback |
| Physical bench | Actual device, load, and measurement | May omit a dynamic plant model; check physical performance |
| Recorded playback | Real device or algorithm receiving prerecorded sequences | Usually the input does not change with current output; this is open-loop or fixed-input testing |

These categories illustrate verification scope and are not mutually exclusive tiers uniformly prescribed by regulators. An HIL system may include real electrodes and a saline phantom, a virtual neural network, and physical measurement instruments; alternatively, only digital interfaces may be included in real hardware. The system under test (SUT) boundary and the chains actually included must be declared; one cannot claim that parts not included have been verified.

## Basic Principles

### 1. Closed-Loop Plant and Causality

Let the state of the simulated physiological or mechanical plant be $\mathbf x_k$, the actual control action produced by the device under test be $\mathbf u_k$, and the environmental disturbance be $\mathbf w_k$:

$$
\mathbf x_{k+1}=F_\theta(\mathbf x_k,\mathbf u_k,\mathbf w_k),\qquad
\mathbf y_k=H_\theta(\mathbf x_k,\mathbf u_{k-1})+\mathbf v_k.
$$

$\theta$ denotes model parameters; $\mathbf y_k$ is the simulated observation available to the device, and $\mathbf v_k$ is measurement noise. A real device includes sensing, computing, a state machine, and an actuation chain. Its output enters the plant model only after independent measurement and interface conversion:

$$
\mathbf u_k=M_{\rm out}(u_{\rm physical},t_k),\qquad
y_{\rm physical}=M_{\rm in}(\mathbf y_k).
$$

$M_{\rm in}$ and $M_{\rm out}$ describe digital–physical interfaces, measurement, and dimensional conversions, rather than assuming that actual output equals the software command. The interface itself may introduce noise, gain errors, delay, saturation, and sampling aliasing. If the simulator directly uses the controller's internal command and ignores the actual actuation, the real physical output path has not been verified.

For motor BCIs involving user participation, real intention and user adaptation are difficult to simulate fully. A virtual user model can be used to test defined kinematics, input changes, and control behavior, but it cannot directly predict a real user's learning, cognitive load, or long-term functional performance.

### 2. Fundamental Difference Between HIL and Recorded Playback

Fixed playback can be expressed as $y_k=r_k$, where $r_k$ is determined before testing and is independent of the control output in this run. It is suitable for comparing features, models, and outputs under identical inputs and can reproduce problems that have occurred, but it cannot test whether changes in the controlled plant caused by control produce new anomalies. HIL, in contrast, satisfies a condition in which plant state depends on the output in the current run. In practice, playback can be retained as an independent control while a dynamic model is used to test feedback.

For example, neural-stimulation recording artifacts can be tested with fixed segments to evaluate removal algorithms, but when actual stimulation changes and affects the front end, detector, and next control decision, a test environment that responds to output is required. The HIL study by Stanslaski et al. coupled a neural model with real saline electrodes, demonstrating the engineering significance of such feedback paths (Stanslaski et al., 2022, J Med Device).

### 3. Real-Time Numerical Simulation and Interface Timing

For a continuous model

$$
\frac{d\mathbf x}{dt}=f_\theta(\mathbf x,\mathbf u,t)
$$

real-time simulation must complete state advancement within a specified physical time. A pedagogical expression of explicit Euler is

$$
\mathbf x_{k+1}=\mathbf x_k+h f_\theta(\mathbf x_k,\mathbf u_k,t_k)
$$

where $h$ is the integration step size (s). This equation is only the simplest example of numerical discretization and cannot serve as a unified solver for actual neural dynamics models. Numerical stability, error, stiffness, event switching, and input-hold methods all affect model output. Step-size convergence and computation deadlines need independent checks; simply shortening the step size may instead cause a real-time system to time out.

If the complete computation and I/O time per step is $C_k$, then under simplified single-task fixed-step conditions, $C_k>h$ indicates that the step missed its real-time deadline. Real systems also involve scheduling, buffering, and other processes, so complete events must be recorded. The simulation clock must not pause waiting for a real device without that pause being recorded; otherwise simulated time separates from physical time and may mask preexisting control instability.

In multirate systems, model integration, device sampling, feature updates, control updates, and independent measurements may not be synchronized. Each rate, interpolation or hold semantics, and the event order should be explicit. Delays among all participants should be measured independently rather than treating the simulation step as the latency of the entire loop.

### 4. Additional Latency and Closed-Loop Fidelity

The HIL test bench itself may introduce additional latency absent from the real system. This can be abstracted as

$$
L_{\rm measured}=L_{\rm SUT}+L_{\rm fixture}
$$

Such a decomposition is valid only when the defined event chains do not overlap, are separable, and match. If the interface and device pipelines interact and latency depends on load or model state, the complete chain must be measured directly; averages cannot be mechanically subtracted.

For a linear system, a pure delay $L$ appears in the frequency domain as $e^{-j\omega L}$, introducing a phase lag $-\omega L$. Model computation or interface latency may therefore alter closed-loop stability; oscillations seen in HIL may originate from the test bench rather than the device under test. FDA's guidance on physiologic closed-loop control particularly emphasizes that HIL integration of models and devices should not unnecessarily alter test fidelity, for example by introducing extra latency (FDA, 2023, PCLC Guidance).

### 5. Signal Phantoms, Real Interfaces, and Dimensions

| Test interface | Typical evaluation | Limitations |
| --- | --- | --- |
| Digital data stream | Data parsing, timestamps, sequences, and model behavior | Does not include the analog front end and actual ADC |
| Validated analog neural-signal interface | Gain, frequency response, saturation, reference, and sampling | Real input dimensions and isolation boundaries must be explicit |
| Electrode/saline phantom | Partial electrical coupling, stimulation–recording mutual interference | Cannot reproduce all physiological and electrochemical properties of living tissue |
| Nonhuman actuation load | Independent measurement of actual output, actuation timing, and protective behavior | Not equivalent to human physiological effects |
| Virtual plant or environment | Controllable states, movement, and disturbances | Fidelity is constrained by model assumptions |

Scaling, sign, channel mapping, quantization, bandwidth, and test-instrument calibration should be checked. The amplitude generated by the test-bench signal source is not necessarily the amplitude actually observed by the device under test, especially with complex loads and reference paths. Physical interfaces and actual-output monitoring should be designed and implemented by a laboratory with appropriate capabilities under safe nonhuman conditions.

### 6. Model Credibility and Context of Use

FDA's 2023 guidance on credibility of computational modeling and simulation organizes evidence according to risk; actual model evidence depends on the context of use (COU) and the consequences of erroneous model conclusions (FDA, 2023, CM\&S Credibility). A model cannot be considered credible merely because it is complex, fits well, or comes from the literature.

It is recommended to specify:

- Question: Which specific device-validation question is the model intended to answer?
- Scope of applicability: Coverage of patients, states, inputs, control, time, and disturbances.
- Model risk: The degree to which test conclusions depend on the model, and the possible consequences of erroneous conclusions.
- Verification: Whether the equations, code, and numerical solution are implemented correctly.
- Validation: Whether the model agrees with appropriate independent experiments or clinical observations for the intended use.
- Uncertainty: Parameters, structure, measurement, interindividual variability, and the scope of extrapolation.

For example, a neural model generating beta oscillations only shows apparent consistency with a class of phenomena; it cannot establish that its medication state, patient motor symptoms, or treatment response are all credible. A model used to test whether a device can correctly identify simulated states has different evidentiary requirements from one used to predict human therapeutic efficacy.

### 7. Disturbances and Scenario Coverage

One value of HIL is the ability to repeatedly alter virtual plant states and the nonclinical interface environment to observe device behavior under normal, boundary, and abnormal conditions. Natural physiological variability, model-parameter uncertainty, faults, and external disturbances should be distinguished. Not all model changes are faults, and a device should not unconditionally interpret states outside the training distribution as abnormal.

A scenario can be defined as $\mathcal S=(\theta,\mathbf x_0,\mathbf w,\mathcal C)$, including model parameters, initial state, disturbance timing, and system configuration. For sampling across multiple scenarios, the design distribution or coverage rationale must be explicit. The fraction of faults found by random sampling applies only to that test set and cannot be interpreted as a clinical failure rate without a credible real-world probability model.

## Implementation Workflow and Key Parameters

### 1. Phased Development

1. Fix the intended use, system boundary, and risk-relevant requirements, and determine the questions HIL is to answer.
2. Select an independently validated simulated plant and its context of use, and document equations, parameters, version, initial state, and scope of applicability.
3. Confirm the algorithm, numerical behavior, and model interface through MIL/SIL or another suitable approach.
4. Have a qualified team build the real device, nonhuman simulated load, real-time plant, and independent measurement chain; verify dimensions, channels, and actual-output feedback.
5. Establish test-bench additional error and timing characteristics through baseline tests; compare the real device with a reference implementation.
6. Conduct normal, boundary, abnormal, and long-duration scenario verification according to risk and use. Humans must not be used as a fault-injection environment.
7. Preserve complete test evidence, failure scenarios, changes, and regressions, and state which conclusions still require animal, human, or other independent validation.

The above is an engineering synthesis formed from the FDA PCLC and CM\&S guidance publication pages and the original HIL research; it is not a clause-by-clause standard requirement.

### 2. Test Configuration Checklist

| Category | Information to record |
| --- | --- |
| SUT | Hardware serial number, firmware, software, models, runtime configuration, accessories |
| Plant | Equations, source, parameter ranges, applicable scenarios, validation data, and uncertainty |
| Real-time simulation | Solver, step size, input hold, task period, timeouts, and restarts |
| Interfaces | Signal units, sampling, quantization, gain, bandwidth, channels, and test-bench error |
| Time | Clock sources, real input/output markers, synchronization, and measurement uncertainty |
| Scenarios | Initial state, disturbances, duration, random seed, trial order |
| Results | Actual inputs and outputs, simulation state, device events, errors, recovery, and the complete denominator |
| Review | Requirements, risks, acceptance criteria, deviations, versions, and evidence IDs |

### 3. Layered Test Matrix

| Scenario | Independent observation and determination question |
| --- | --- |
| Baseline and fixed input | Do actual acquisition and output agree with known references? |
| Dynamic feedback | Does actual output correctly change plant state and produce the expected feedback? |
| Varying neural or behavioral state | Do features, control, and model state conform to the design? |
| Simulated device or data anomaly | Do predefined risk controls act on actual output? |
| Physical coupling and interference | Recording validity, feature contamination, and erroneous state changes |
| Computational load and long-term operation | Deadlines, data staleness, loss, and clock drift |
| Model and software changes | Re-verify affected requirements, timing, and risk behavior |

Fault scenarios are used only in approved nonhuman tests. This article does not provide fault-inducing wiring for implanted devices, hazardous output, or real patient control parameters. Passing conditions for specific risk states are determined by the controlled design; neither shutting down output nor maintaining output is assumed safe by default.

## Performance Evaluation and Quality Control

### 1. Numerical and Physical Interface Verification

Against an independent reference $y_i^{\rm ref}$ and actual observation $y_i$, one can report

$$
RMSE=\sqrt{\frac1N\sum_i(y_i-y_i^{\rm ref})^2}.
$$

The dimensions vary with the output. Numerical error, physical-interface error, and time-alignment error must be distinguished. If the model uses the same data for calibration and validation, the error cannot represent independent predictive ability. For model convergence, compare whether the target quantity is stable under different reasonable step sizes or solution methods; do not merely compare the appearance of one trajectory.

### 2. Real-Time Performance and Control Performance

Record actual end-to-end latency, additional simulation latency, update intervals, P95/P99, deadline violations, dropped samples, and staleness. Events with no output at timeout must not be removed from the denominator. For continuous control, one can report trajectory error, steady-state deviation, recovery or settling time (with a defined tolerance band), overshoot, and so on; steady-state metrics are not necessarily applicable to nonstationary or event-based control.

If integral absolute error

$$
IAE=\int_0^T |r(t)-y(t)|dt
$$

is used to evaluate tracking, its unit is the unit of the controlled quantity times s; comparisons require consistent targets, durations, and initial conditions. Low IAE cannot substitute for risk-relevant events or actual clinical efficacy.

### 3. Fault Coverage and Acceptance Criteria

A requirement–risk–scenario–evidence matrix should be established. If $M_{\rm pass}$ of $M$ predefined cases satisfy all relevant acceptance conditions, then $M_{\rm pass}/M$ is the case pass fraction, not the coverage of all possible faults. Each high-consequence failure should be analyzed separately and not offset by a high overall pass rate.

Important evidence includes detection and output timing, actual physical behavior during anomalies, state transitions, recovery, test-bench failures, and measurement uncertainty. If the monitoring path is unavailable, evidence should be marked insufficient rather than defaulting to the real device having passed.

### 4. Independent Verification of the Test Bench

Device anomalies, plant-model error, simulation scheduling anomalies, and test-instrument anomalies should be distinguished. Independently recording the actual output and simulated state received by the plant model can help localize errors. After test-bench upgrades, interface conversions, or model version changes, the impact on measurements must be re-evaluated. The purpose of benchmarking is not to prove that the test bench can generate pretty curves, but to prove that it is sufficient to answer the question under test in the specified context.

## Relationship to Brain–Computer Interfaces

HIL can combine "closed-loop online debugging," "fault detection and graceful degradation control," "latency measurement and clock synchronization verification," and "electrical stimulation safety testing" into device-level nonclinical evidence. For recording BCIs, the main focus is input semantics, front-end behavior, decoding, and actual control; for bidirectional sensory interfaces, further attention is given to stimulation–recording mutual interference; for aDBS, combining a real stimulator with a responsive pathology model can expose feedback problems that fixed-input playback is unlikely to detect.

However, HIL output is not equivalent to physiological ground truth: accurate simulated neural states, accurate stimulator actuation, and clinical symptom improvement are three distinct propositions. The conclusions a model can support must be specified in independent validation and risk analysis.

## Representative Research and Reproducibility Information

### 1. Closed-Loop Bench for Adaptive Implantable Neurostimulators

(Stanslaski et al., 2022, J Med Device) built an HIL using an actual Summit RC+S research device, electrodes in saline, and a real-time computational model. The model simulated anterior thalamic nucleus epilepsy-related activity and Parkinson's disease subthalamic nucleus beta oscillations at 11–35 Hz; the device recorded the synthetic signal and produced actual output, and independent acquisition fed the stimulation effect back to the model.

In the open-loop Epileptor example in Fig. 4 of the original article, RC+S data were sampled at 250 Hz, and the device recorded LFP power in a 20 Hz ± 2.5 Hz band and updated the relevant power measure at 5 Hz intervals. These parameters belong to the paper's specific test configuration, not human stimulation recommendations, system end-to-end latency, or optimal settings for all aDBS. The study examined the device's algorithm behavior under ambient noise, stimulation artifacts, and simulated physiological feedback.

The official PubMed page includes the abstract and figure captions (Fig. 1–4, etc.), and the model, hardware, and above configuration were verified. Direct access to the PMC full text was subject to verification restrictions, so complete experimental data, model parameters, and all performance results were not checked item by item; the authors' code was not run. Reduction of simulated pathological activity cannot be interpreted as a human epilepsy control rate or Parkinson's disease symptom improvement rate.

### 2. Reference to Other HIL for Physiological Closed-Loop Control

(Fluid Resuscitation HIL Study, 2019, PMID 31071014) combined a real physical device with computational physiological and disturbance models to evaluate fluid-resuscitation control algorithms, illustrating that HIL can repeatedly evaluate real physiological closed-loop controllers under controlled conditions. It is not a BCI study, and its physiological model or treatment parameters cannot be transferred. The PubMed abstract was verified; the authors, volume/issue, and all conditions were not checked further, so the record is identified by the unique PMID.

### 3. Model Credibility and Regulatory Materials

(FDA, 2023, PCLC Guidance) is guidance on design and nonclinical validation of medical devices with automated physiological closed-loop control; (FDA, 2023, CM\&S Credibility) proposes a risk-oriented framework for evaluating model credibility. The official HTML publication pages and searchable text were verified; the guidance PDFs were not read page by page. FDA's recognition page for IEC 60601-1-10 states that it applies to medical electrical equipment and systems that control physiological variables (FDA, Recognition 19, PCLC Standard). Not all feedback-based BCIs involving users fall within this scope.

## Limitations and Failure Conditions

- When the plant model omits important dynamics or fails to cover real patient states, HIL may reach overly optimistic conclusions.
- Additional latency, sampling, and interface errors can alter closed-loop behavior, creating spurious faults or masking real ones.
- Fixed playback cannot establish feedback stability; digital-interface testing also cannot replace analog front-end and actual-actuation verification.
- The pass rate of simulated cases is not a clinical safety probability; untested scenarios cannot be considered covered.
- Real electrode–saline phantoms cannot fully represent living tissue, electrochemistry, and long-term physiological effects.
- HIL cannot replace clinical, tissue, EMC, biocompatibility, or complete device validation.

To be supplemented: the actual device risk and requirements matrix, independent validation data for simulation models, complete raw HIL results and test-bench uncertainty, full texts of formal standards and guidance, and cross-device reproducibility benchmarks. This article did not build or run a real HIL bench and reports no independently measured performance.

## Related Nodes

Closed-loop online debugging; fault detection and graceful degradation control; latency measurement and clock synchronization verification; electrical stimulation safety testing; software versioning and model traceability; stimulation and recording timing coordination. Actual archive locations and wikilink targets were not verified, so plain text is retained.

## References

| In-text citation | Author/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Stanslaski et al., 2022, J Med Device)|Stanslaski S, Farooqi H, Sanabria DE, Netoff TI. Fully Closed Loop Test Environment for Adaptive Implantable Neural Stimulators Using Computational Models|16(3):034501|<https://doi.org/10.1115/1.4054083>|Original research on HIL for neural stimulation|<https://pubmed.ncbi.nlm.nih.gov/35646224/> Abstract and figure captions; direct PMC access restricted; not reproduced |
| (Fluid Resuscitation HIL Study, 2019, PMID 31071014)|Evaluation of Fluid Resuscitation Control Algorithms via a Hardware-in-the-Loop Test Bed|2019 PubMed record|<https://pubmed.ncbi.nlm.nih.gov/31071014/>|Original research on non-BCI physiological closed-loop control|Abstract; physical device and computational plant; authors and volume/issue to be confirmed |
| (FDA, 2023, PCLC Guidance)|FDA. Technical Considerations for Medical Devices with Physiologic Closed-Loop Control Technology|2023-09|<https://www.fda.gov/regulatory-information/search-fda-guidance-documents/technical-considerations-medical-devices-physiologic-closed-loop-control-technology>|Regulatory guidance|Official publication page and searchable HIL description; PDF not verified page by page |
| (FDA, 2023, CM\&S Credibility)|FDA. Assessing the Credibility of Computational Modeling and Simulation in Medical Device Submissions|2023-11|<https://www.fda.gov/regulatory-information/search-fda-guidance-documents/assessing-credibility-computational-modeling-and-simulation-medical-device-submissions>|Regulatory guidance|Official publication page; risk-oriented model credibility, not an actual validation report |
| (FDA, Recognition 19, PCLC Standard)|FDA. Recognized consensus standards: IEC 60601-1-10|Official recognition record, retrieved 2026-12-08|<https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfstandards/detail.cfm?standard__identification_no=41533>|Regulatory recognition record|Official scope; control of physiological variables; complete standard clauses not obtained |
