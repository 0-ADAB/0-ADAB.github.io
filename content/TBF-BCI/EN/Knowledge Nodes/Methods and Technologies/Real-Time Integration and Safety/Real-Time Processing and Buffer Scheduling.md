---
publish: true
type: method
title: Real-Time Processing and Buffer Scheduling
description: Causal processing, buffer management, multi-rate tasks, and real-time scheduling for continuous neural data streams; verifies the relationship among computational throughput, deadlines, data freshness, and closed-loop execution.
aliases:
- Real-time processing
- Buffer scheduling
- Real-time task scheduling
- Streaming signal processing
- Real-time streaming processing
review_status: needs_review
agent: GPT-6.2
---

# Real-Time Processing and Buffer Scheduling

> **One-sentence introduction:** Real-time processing and buffer scheduling turn continuous neural data into features and control results that are usable within specified time limits, maintaining data integrity and closed-loop function through bounded buffers, task scheduling, and timing monitoring (Wilson et al., 2010, IEEE TBME; Liu & Layland, 1973, J ACM).

## Quick understanding

Real-time behavior in a neural interface is not synonymous with how fast the computer runs. A model may process a large number of samples per second and still miss a control deadline because of batch accumulation, queuing, communication, display refresh, or contention for inference resources. Real-time tasks require both correct computation and completion at a time that is meaningful for the application. Soft real time tolerates some lateness but loses utility; hard real time requires completion within a specified deadline, where a violation has unacceptable consequences or breaches system requirements. Using a real-time operating system or achieving a high average processing speed alone does not justify claiming a hard real-time guarantee.

**Physical sampling → driver/transport → buffering → causal preprocessing → feature window → decoding → control command → actual feedback**. This node mainly discusses the management of time resources from data entry into the system to task output; independent physical event measurement and cross-device clock mapping are maintained by "[[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Real-Time Integration and Safety/Latency Measurement and Clock Synchronization Verification|Latency Measurement and Clock Synchronization Verification]]".

## Method objective and applicable conditions

Applicable to online processing of EEG, ECoG, SEEG, intracortical multichannel recordings, and other time-series modalities. Different tasks have different deadlines: ERP event alignment values time markers and windows, continuous motor control values data age and output updates, and state estimation for aDBS must combine physiological time scales with safety constraints. This document does not provide general deadlines for human stimulation or medical control, nor output prescriptions after overload. Any fault testing that carries physical danger must be performed in an approved, output-isolated environment without humans.

| Layer | Input | Output and verification focus |
| --- | --- | --- |
| Acquisition | Device sampling and clock | Samples with units, sequence numbers, and actual sampling times |
| Data transport | Sample blocks and interfaces | Unambiguous ordering, missing data, and arrival times |
| Buffering | Producers and consumers at different rates | Bounded capacity, age, and overflow evidence |
| Processing | Data and internal state | Causal, continuous features and decoding results |
| Scheduling | Task periods, deadlines, and resources | Response time, deadlines, and load evidence |
| Execution | Control commands and device state | Actual execution and risk-related behavior |

## Basic principles

### 1. Data rate and actual bandwidth

If there are $C$ channels, each sampled at $f_s$ (Hz), and each sample is encoded with $b$ bits, the ideal uncompressed net payload data rate is

$$
R_{\rm payload}=Cf_sb.
$$

If different channels or streams have different sampling rates, they should be summed separately; the actual link also includes overhead such as packet headers, sequence numbers, timestamps, padding, checksums, and retransmissions. Example: 128 channels at 1 kHz per channel with 16-bit samples produce 2.048 Mbit/s, that is, 256,000 B/s of net payload. This is a mathematical example, not a device specification. If converted to float32, the same waveform in memory requires at least twice the data space of the original payload; multiple copies, derived features, and logging further increase memory traffic. Physical transport bandwidth, disk write rate, memory bandwidth, and CPU processing throughput cannot be interchanged directly.

A data stream should preserve the true sampling sequence numbers, channel identities, and clock segments. Packet arrival times include transport and queuing delays and cannot unconditionally substitute for sampling instants. LSL provides multimodal stream timestamps and synchronization mechanisms, but it does not automatically remove delays internal to the source device or guarantee application processing deadlines (Kothe et al., 2025, Imaging Neurosci).

### 2. Data blocks, feature windows, and update intervals

Under regular sampling, a block containing $B$ samples corresponds to a nominal duration of $B/f_s$, and the first-to-last sample interval is $(B-1)/f_s$. If the feature window contains $N$ samples and advances by a stride of $H$ samples, then

$$
T_w=N/f_s,\quad T_u=H/f_s.
$$

With continuous sampling, how long an event waits for the next block delivery depends on its position within the block. With no other delays and uniformly distributed event phases, the ideal mean wait is about half a block period; internal buffering in real devices may add further delay. Each feature window represents a segment of historical data, not an independent instantaneous observation. The first output may require filling the window, after which overlapping updates are possible; one must not mechanically add the entire window length to each processing delay, nor claim that every 10 ms output has completely independent new data just because it is produced that often.

| Parameter | Role | Trade-off |
| --- | --- | --- |
| Block length | Adjusts the interaction frequency between driver and processing | Large blocks reduce fixed call overhead but increase waiting |
| Window length | Determines the temporal support of statistical features | Long windows are stable but may slow the response to state changes |
| Stride | Controls update frequency | Small strides increase computation and yield highly correlated features |
| Batch size | Parallel inference or data transfer | May improve throughput but increases waiting for the first item |
| Deadline | Specifies when a task must finish | Must derive from use and risk, not from hardware marketing |

### 3. Causal streaming filtering and state

A causal FIR filter can be written as $y[n]=\sum_{j=0}^{M}h_jx[n-j]$. Block-wise processing must retain the historical samples needed by the previous block; an IIR filter also needs its recursive state carried forward. Resetting the filter state on every block may produce periodic boundary transients. For a symmetric linear-phase FIR filter of length $M+1$, the group delay is $M/(2f_s)$ seconds; filter computation time and group delay are different quantities. Offline bidirectional filtering depends on future samples and cannot directly replace online causal processing.

Downsampling requires suitable anti-aliasing filtering and must preserve the output sampling clock and the mapping to original samples. Resampling phase, data gaps, reference changes, channel failures, and filter initialization should all have explicit state. Missing samples must not default to genuine zeros; interpolated values are estimates, not observations. Implementations such as FFT overlap-save must distinguish valid convolution outputs and boundaries, so that computational optimization does not inadvertently introduce non-causal samples.

For the mathematical example of a moving average, if there are no missing values and the window length is fixed:

$$
S_k=S_{k-1}+x_k-x_{k-N},\qquad \bar x_k=S_k/N.
$$

Incremental updates can reduce repeated computation, but accumulated numerical error and missing-data state still need to be checked. Other features may not have a simple incremental form. A reference implementation and a streaming implementation should be compared under identical causal inputs and initial states, rather than forcing agreement with an offline pipeline that uses future information.

### 4. Bounded buffering and queuing

Buffers decouple production rate from consumption rate, but they cannot permanently compensate for insufficient consumption capacity. Let the arrivals in the $k$-th time interval be $a_k$, the service capacity be $s_k$, and the backlog at the start of the interval be $q_k$. In the simplified model that counts arrivals first and then serves them:

$$
q_{k+1}=\min(B_{\max},\max(0,q_k+a_k-s_k)).
$$

The corresponding amount that cannot be accommodated is $d_k=\max(0,q_k+a_k-s_k-B_{\max})$. This expression assumes that arrivals and service within the same discrete time interval can be aggregated in the order above; instantaneous bursts, concurrent reads and writes, and overflow mechanisms in real systems may differ and require actual logs. A long-term average arrival rate $\lambda$ below the service rate $\mu$ is an important stability condition for many queuing models, but it does not guarantee that a finite buffer will never overflow. Bursts, blocking, and long processing tails can still cause violations.

In a stable, conservative queuing system using the same statistical boundary, Little's law is $L=\lambda W$, where $L$ is the long-term average number of items in the system and $W$ is the average sojourn time (using the effective arrival rate at which items actually enter the system). It is not a formula for the maximum waiting time. If packets are dropped or traffic varies over time, the boundary and statistical assumptions should be checked.

| Buffering strategy | Characteristics | Questions to verify |
| --- | --- | --- |
| FIFO | Consumed in arrival or defined order | Backlog causes stale data to enter new decisions |
| Ring buffer | Fixed capacity, cyclic indices | Overwriting, read–write races, sequence numbers, and integrity |
| Double buffering | Alternating writes and processing | Ownership handoff and processing timeout |
| Bounded message queue | Decouples modules | Full queues, blocking, and message timeliness |
| Latest-state cache | Suitable for partially replaceable state | Intermediate events may be lost; unsuitable for all commands |
| Separate recording queue | Separates archiving from control | Low control latency does not imply that raw data are preserved intact |

Overflow policies must distinguish data types: continuous samples, irreplaceable events, commands, state snapshots, and audit logs have different semantics. One cannot uniformly prescribe dropping the oldest or newest data, blocking acquisition, retransmitting, or holding the last output; for control carrying risk to humans, the actual behavior under anomalies is determined by the approved risk controls.

### 5. Producer–consumer and concurrent state

Single-producer single-consumer (SPSC) queues should be distinguished from multi-producer/multi-consumer queues. The ordering of indices, validity flags, and data writes in a ring structure must be verified against the applicable memory model and concurrent implementation. Lock-free does not mean that every task has bounded waiting; wait-free does not mean that the system, including drivers, caches, and scheduling, has no latency. For real-time paths, attention should be paid to resource contention, dynamic allocation, garbage collection, page faults, I/O blocking, GPU synchronization, and background threads. Any optimization must be compared in terms of actual timing and numerical results, not judged solely by the name of a language or framework.

Logging and visualization usually need not be completed synchronously on the control-critical path, but if they are asynchronous, their bounded capacity, failure flags, and audit integrity should be verified. Safety-related events must not be lost without a record. Shared resources should be prevented from blocking critical tasks through design and testing; raising thread priority cannot eliminate all driver and hardware delays.

### 6. Task scheduling models

Represent a periodic task or one with a minimum inter-arrival time as $\tau_i=(C_i,T_i,D_i)$, where $C_i$ is the worst-case execution-time bound used in the analysis, $T_i$ is the period or minimum inter-arrival time, and $D_i$ is the relative deadline. Utilization is defined as

$$
U=\sum_{i=1}^{n}\frac{C_i}{T_i}.
$$

In the classic Liu and Layland model, the assumptions are a single processor, independent periodic tasks, preemption, deadlines equal to periods, fixed execution times, and no additional blocking or scheduling overhead. Fixed-priority rate-monotonic (RM) scheduling assigns higher priority to shorter periods, and its sufficient schedulability utilization bound is

$$
U\le n(2^{1/n}-1).
$$

As $n$ grows, this approaches $\ln2\approx0.693$. Utilization above the bound does not mean the task set is definitely unschedulable; this is a sufficient condition. Under the same ideal assumptions, earliest deadline first (EDF) can meet task deadlines when $U\le1$ (Liu & Layland, 1973, J ACM). These results cannot be directly generalized to multicore systems, shared buses, non-preemptive GPUs, arbitrary relative deadlines, and blocking.

For example, in a purely teaching task set with $C/T$ ratios of 2/10, 4/20, and 5/25 (all in ms), $U=0.6$, and the three-task RM bound is about 0.7798, so the sufficient condition of the ideal model is satisfied. This does not prove that a real BCI is schedulable, because the $C_i$ values entered may be only average measured values rather than reliable upper bounds.

In simplified response-time analysis for fixed-priority, independent periodic or sporadic tasks with an applicable blocking bound and relative deadlines not exceeding periods, one can iteratively estimate

$$
R_i^{(m+1)}=C_i+B_i+\sum_{j\in hp(i)}
\left\lceil\frac{R_i^{(m)}}{T_j}\right\rceil C_j.
$$

$B_i$ is the applicable blocking upper bound and $hp(i)$ is the set of higher-priority tasks. If the iteration converges and $R_i\le D_i$, this provides schedulability evidence under the model assumptions; in practice, release jitter, system overhead, and other resources must be considered. This formula is an exposition of the classical engineering model, not an independent formal proof or a device-configuration recommendation from this round.

The official documentation for Linux SCHED\_DEADLINE states that it combines EDF with a constant bandwidth server (CBS), with parameters including runtime, deadline, and period; schedulability of multiprocessor global EDF cannot be guaranteed merely by total utilization being less than the number of cores (Linux, Deadline Task Scheduling). The actual running kernel, privileges, configuration, CPU affinity, drivers, and workload must all be verified independently.

### 7. Data age and end-to-end deadlines

If a decision is made at $t_{\rm use}$ and the latest valid physical sample used has time $t_s$, then the age is $A=t_{\rm use}-t_s$. When queues are complete but persistently backlogged, $A$ still grows; even if inference is very fast, the result may not suit the control purpose. For multimodal features, the time range of each stream and its oldest/newest valid data should be stored separately; the timestamp of the fastest stream alone must not be used to represent overall freshness.

CPU response time, the time from algorithm output to physical execution, and physiological feedback time should be recorded separately. The difference between the independent actual feedback instant $t_o$ and the specified input event $t_0$ is $L=t_o-t_0$. Stages of the same event can be decomposed under non-overlapping conditions; P99 values from different trials cannot simply be added to obtain an overall P99.

### 8. Deterministic bounds for bursty traffic and buffer capacity

Average utilization cannot describe bursty traffic. Using ideas from deterministic network calculus, in a hypothetical lossless queue with explicit measurement boundaries, let the cumulative arrivals over any time interval of length $\tau$ be at most $\alpha(\tau)=b+r\tau$, where $b$ is the burst size (samples or bytes) and $r$ is the sustained arrival rate; the service curve is $\beta(\tau)=R[\tau-T]^+$, where $R$ is the guaranteed service rate and $T$ is the service startup or blocking time bound. If $R\ge r$ and the above constraints hold over all time intervals, then the backlog upper bound is

$$
B_{\rm bound}=\sup_{\tau\ge0}[\alpha(\tau)-\beta(\tau)]=b+rT.
$$

Under corresponding assumptions such as FIFO and fluid queues, the horizontal deviation gives the waiting bound $W_{\rm bound}=T+b/R$. Here $W$ is the delay bound of the defined queue and excludes sampling, feature computation, and execution outside the queue. The above is a teaching derivation based on arrival/service curves; it is not claimed that any target hardware already satisfies these deterministic constraints.

For example, a synthetic stream at 256,000 B/s with a maximum burst of 8,192 B, a guaranteed service rate of 512,000 B/s, and a service latency bound of 20 ms yields an ideal backlog bound of 13,312 B and a queue delay bound of 36 ms. Actual packet granularity, DMA, cache alignment, multiple producers, and measurement error must be accounted for separately. If only an average service rate of 512,000 B/s has been measured, that result cannot be used as a deterministic capacity guarantee. A larger buffer may absorb backlog, but it does not automatically improve the freshness of control data.

### 9. Multi-rate pipelines, backpressure, and state consistency

- Distinguish the time bases and data ownership of the acquisition thread, feature thread, inference task, control task, and archival task. An asynchronous pipeline can improve throughput, but each result must carry the original sample range, sequence number, state version, and generation time.
- When the input rate changes or a consumer blocks, backpressure may propagate upstream. If hardware sampling cannot be paused, blocking reads do not necessarily prevent loss; actual losses should be confirmed from device sequence numbers, driver status, and data-quality flags.
- Multimodal synchronization can use an explicit time watermark to distinguish "time ranges known to be no longer arriving" from "data that may still arrive late." Waiting for a slow modality can improve data completeness but increases staleness. Handling of late data must be defined in the protocol; late-arriving data must not rewrite commands already executed in the past.
- Save the input version and filter state of inference. Even if model outputs return in a different order from submission, verify whether each output still belongs to the current session and a valid state. Archived completed results should be separated from the results actually used in real time.

### 10. CPU/GPU computation and scheduling measurements

GPU kernel calls may return asynchronously; measuring only the host function return time underestimates true completion time. Measure the event chain from input availability to the point where the computation result is available to downstream processing, and record asynchronous queues, data transfers, synchronization points, and parallel load independently. First-time model loading, compilation, cache warm-up, and dynamic memory allocation differ from steady-state execution; they should be reported separately according to actual use, and first use or reconnection scenarios must not be silently omitted.

In scheduling verification, priority inversion refers to a higher-priority task being blocked because a lower-priority task holds a resource. Blocking bounds in response-time analysis must come from actual resource protocols and verifiable conditions; running priority is not evidence of a blocking bound. The choice of any operating-system scheduling policy requires independent verification of paths not fully controlled by that policy, such as interrupts, drivers, and peripherals.

## Implementation workflow and key parameters

1. Define the use, observable input/output events, updates, and risk-related deadlines, and clarify whether formal hard real-time guarantees are required.
2. Establish the actual data rates and task graph, recording producers, consumers, data contracts, sampling times, and state dependencies.
3. Design bounded buffers and explicit missing-data semantics; independently verify causal algorithms, block boundaries, and numerical state.
4. Establish representative loads and worst-case evidence for computation, I/O, and shared resources; check the applicability of the scheduling model.
5. Test actual latency, data integrity, backlog, and anomalous behavior in real-time replay and non-human HIL.
6. Pin software and model versions, and retain configurations, raw measurements, violations, and regressions; operating conditions for human devices are determined by professional protocols.

| Recorded object | Parameters |
| --- | --- |
| Acquisition | Channels, units, actual sampling rate, block length, clock, and sequence numbers |
| Buffering | Capacity, data type, read/write semantics, overflow/missing data, peak occupancy |
| Processing | Filter state, window, stride, causality, batch size, version |
| Scheduling | Task releases, priority/policy, period, deadline, execution and blocking evidence |
| Resources | CPU/GPU, memory, drivers, communication, background load, and runtime environment |
| Output | Decisions, commands, actual execution, data age, and event correspondence |
| Anomalies | Timeouts, missing outputs, dropped packets, state transitions, recovery, and versions |

## Performance evaluation and quality control

### 1. Throughput, backlog, and deadlines

Report the actual net input rate, effective output rate, buffer occupancy distribution, maximum observed backlog, loss/duplication/out-of-order events, and continuous failure duration. If $N_l$ of $N$ expected tasks are late and $N_a$ are uncompleted, define the violation ratio under mutually exclusive rules as $(N_l+N_a)/N$. Counting only the average duration of completed tasks introduces selection bias. Timing performance should at least report the median, P95/P99, maximum observed value, run duration, number of tasks, and measurement uncertainty. The maximum measured execution time is not a proven WCET.

### 2. Verification matrix

| Condition | Evaluation |
| --- | --- |
| Baseline data | Consistency with the reference implementation, state initialization |
| Block boundaries and missing data | Truly valid samples, continuity of filtering and features |
| High load and bursts | Queues, deadlines, and data age |
| Long-running operation | Resource growth, clock changes, and intermittent failures |
| Non-clinical anomalies | Outputs and state comply with predetermined risk controls |
| Software changes | Numerical, performance, and safety-related regressions |

Retesting should use the actual deployment hardware and configuration. Synthetic loads can support engineering boundary judgments, but their representativeness relative to actual data and devices must be stated. Offline model accuracy, real-time throughput, actual closed-loop control performance, and clinical safety are not substitutes for one another.

### 3. Reproducible stress testing and causal replay

For synthetic waveforms or approved historical recordings, establish known input indices and event ground truth, and run a single-sample reference, actual block processing, and the deployment configuration separately under the same algorithm state. For each event, save the physical sampling time, driver enqueue, processing start/end, dequeue, model output, and actual execution time. Compare numerical errors, missing-data masks, and time boundaries, and avoid validating a system against itself using identical but erroneous timestamps. At minimum, cover steady load, scheduled bursts, startup and reconnection, long-running operation, and background resource contention; high-risk outputs must use an approved non-human test environment.

If only $N_c$ of $N$ expected events complete, latency quantiles must be reported together with $N_c/N$. For a time limit $D$, one can also report the empirical cumulative completion function $F_D=N_{\rm completed\ by\ D}/N$, retaining incomplete events in the denominator. Specific deadlines and acceptance criteria depend on the use. All the above tests are design recommendations; no physical experiments were executed.

## Relationship to brain–computer interfaces

Brain-controlled cursors, communication, robotic arms, and closed-loop stimulation all depend on causal data and feedback within specified times. Long-window estimation and low-latency output can coexist, but it must be clear how old the data used for each decision are. For synchronized stimulation recordings, blanking and unavailable intervals also change the amount of valid data processed; fixed sampling windows must not obscure this issue. For optical and hemodynamic BCIs, physiological response times and imaging reconstruction timing are independent of computational scheduling.

## Representative studies and reproducibility information

(Wilson et al., 2010, IEEE TBME) measured acquisition, processing, and feedback latencies under several [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/BCI2000|BCI2000]] configurations. A publicly searchable text excerpt gives, as an example, that with 16 channels at 512 Hz, the Matlab processing latency was 22.39 ms and that of [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/BCI2000|BCI2000]] was 8.02 ms. These are processing latencies of specific implementations at the time, not complete end-to-end times, and do not represent the general performance of modern Matlab or [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/BCI2000|BCI2000]]. The paper uses whether processing and feedback update of one data block can finish before the next block is ready as its relatively lenient real-time definition; this should not be interpreted as a formal hard real-time proof. Rechecking PubMed and PMC searchable text on 2026-12-09 confirmed the two processing latencies for 16 channels at 512 Hz; the tables were not recomputed item by item.

(Liu & Layland, 1973, J ACM) is a classic theoretical study of single-processor hard real-time scheduling. The NASA literature record, DOI, and abstract were verified; the theoretical model and example calculations above are for teaching, and the original proofs were not verified page by page. The official Linux scheduling documentation provides the modern implementation and its applicable limitations; the specified kernel was not run.

(Kothe et al., 2025, Imaging Neurosci) introduces LSL multimodal acquisition and time synchronization. The formal paper identity and abstract-related information were verified; this round did not measure LSL throughput or clock accuracy and provides no cross-device guarantee.

## Applicability limits and failure conditions

- High average computational speed does not prove the absence of deadline violations; shared resources and tail latencies may become bottlenecks.
- Unbounded queues mask overload while increasing data age; dropping, blocking, or retransmission must be validated according to data semantics and risk.
- Sampling, windowing, updating, filter delay, and actual execution are distinct timing quantities.
- Classical scheduling bounds rely on ideal assumptions and cannot be taken as certification for multicore GPUs or medical systems.
- Simulation and replay cannot replace real deployment and clinical validation.

To be completed: measured load on the target hardware, task WCET/blocking evidence, real long-duration operation and buffer-overflow benchmarks, model and software versions, formal safety and real-time requirements. No physical tests or independent code runs were performed.

## Related nodes

Latency measurement and clock synchronization verification; closed-loop online debugging; fault detection and degraded-mode control; hardware-in-the-loop testing; software version and model traceability. Archiving and bidirectional links are pending verification.

## References

| Cited in text | Authors/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Wilson et al., 2010, IEEE TBME)|Wilson JA, Mellinger J, Schalk G, Williams JC. A procedure for measuring latencies in brain-computer interfaces|57(7), 2010|<https://pubmed.ncbi.nlm.nih.gov/20403781/>; <https://pmc.ncbi.nlm.nih.gov/articles/PMC3161621/>|Original engineering study|Abstract and searchable HTML text; block-processing and latency examples, not recomputed |
| (Liu & Layland, 1973, J ACM)|Liu CL, Layland JW. Scheduling Algorithms for Multiprogramming in a Hard-Real-Time Environment|20:46–61|<https://doi.org/10.1145/321738.321743>; <https://ntrs.nasa.gov/citations/19730036159>|Classical theoretical study|Literature record and abstract; ideal single-processor model, proofs not verified page by page |
| (Linux, Deadline Task Scheduling)|Linux kernel contributors. Deadline Task Scheduling|Official documentation, 6.19 and current page checked|<https://docs.kernel.org/6.19/scheduler/sched-deadline.html>|Software technical documentation|EDF/CBS and multicore limitations; system not run |
| (Kothe et al., 2025, Imaging Neurosci)|Kothe C et al. The lab streaming layer for synchronized multimodal recording|2025|<https://doi.org/10.1162/IMAG.a.136>|Methods and software study|Formal paper identity and abstract; synchronization and device bias, no throughput tests performed |
