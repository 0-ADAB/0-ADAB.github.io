---
publish: true
type: method
title: "Code-Modulated Visual Evoked Potential Paradigm (c-VEP)"
description: "Modulate candidate visual stimuli with pseudorandom codes or other deterministic time sequences, and identify the target the user is attending to via spatiotemporal templates of code-correlated visual evoked potentials or a response-prediction model."
aliases:
  - "Code-Modulated Visual Evoked Potential Paradigm"
  - "Encoded Visual Evoked Potential Paradigm"
  - "Code-modulated visual evoked potential paradigm"
  - "c-VEP paradigm"
  - "cVEP paradigm"
review_status: needs_review
agent: GPT-6.2
---

# Code-Modulated Visual Evoked Potential Paradigm (c-VEP)

> **In one sentence:** The code-modulated visual evoked potential paradigm (c-VEP) uses visual stimuli with different temporal encodings to evoke distinguishable EEG responses and identifies the candidate target the user is attending to through template matching or a response-prediction model. (Bin et al., 2011, J Neural Eng; Thielen et al., 2015, PLoS One)

## Quick Understanding

Each selectable target switches between bright and dark states according to a pre-designed binary sequence. Different targets may use cyclic shifts of the same sequence or different code sequences. When the user fixates on one target, the system records the corresponding visual evoked EEG, compares candidate targets with time-aligned templates, and identifies the sequence that best matches the recording.

Unlike SSVEP paradigms that mainly identify by frequency and phase, c-VEP encodes targets by the structure of the entire time sequence. The stimulus code is not a digital signal that can be read bit by bit directly from scalp EEG; the temporal response of the visual system, nonlinearity, and noise alter the waveform, so a neural response template or a validated encoding model is required. (Wei et al., 2016, PLoS One; Thielen et al., 2015, PLoS One)

## Method Objectives and Applicability

### Inputs, Outputs, and Scope

This node focuses on discrete visual selection from scalp electroencephalography (EEG), covering binary pseudorandom codes, cyclic shifts, different code families, and reconvolution response prediction. Broad-band visual evoked potentials (BBVEPs) overlap with c-VEP research; it is not assumed that all broadband stimuli are the same code paradigm.

| Item | Content |
| --- | --- |
| Stimulus input | Number of candidates, complete code table, sequence length, symbol rate, bright/dark mapping, start index, repetition rules |
| Neural input | EEG synchronized with stimulus timing, typically including visual-related channels over occipital and parieto-occipital areas |
| Calibration input | Known attended target and corresponding code sequence, or an explicitly validated calibration-free strategy |
| Output | Code-template similarity, target identity, selection confidence, or rejection output |
| Necessary prerequisites | The actual stimulus sequence is reproducible; the user can perform the visual task; neural responses and candidate codes are distinguishable in the model used |

c-VEP does not require each selection to last exactly one complete code period; full-period templates, short-window discrimination, accumulation over multiple periods, and dynamic stopping are all implementation choices.

### Boundaries with Adjacent Paradigms

| Paradigm | Distinguishing information | Methodological feature |
| --- | --- | --- |
| c-VEP | Code sequence, shifts, and corresponding temporal neural response | Depends on encoding mapping and time synchronization |
| SSVEP frequency/phase encoding | Fundamental frequency, harmonics, and phase of periodic stimuli | Harmonics references or individual templates commonly used |
| P300 stimulus selection | Target/nontarget event-related responses and group membership | Emphasizes discrimination of task-relevant events |
| Single-trial transient VEP measurement | Response evoked by a single visual event | Need not include multi-target selection or a code table |

A periodically repeated pseudorandom code also has a defined spectral-line structure; therefore "code modulation" does not mean the stimulus is absolutely aperiodic or that the EEG has no spectral peaks at all. Its distinction from traditional SSVEP encoding depends on the encoding design and target-discrimination rule. (Wei et al., 2016, PLoS One)

## Basic Principles

### Visual Response and Temporal Encoding

Changes in the brightness or pattern of a visual stimulus over time can produce visual evoked potentials (VEP). Multi-target c-VEP systems exploit the response-time structure evoked by different visual inputs so that the attended target and candidate templates have exploitable similarity differences. Actual EEG contains the attended target, other stimuli, background neural activity, and artifacts, and cannot be treated as a noiseless codeword. (Wei et al., 2016, PLoS One; Thielen et al., 2015, PLoS One)

A stimulus code may appear as irregular binary changes within one period while repeating at a fixed period. One symbol is not necessarily one flash: consecutive identical symbols may form a longer bright or dark segment, and reconvolution methods often model distinct flash-event types rather than simply assuming each bit produces an independent response of identical shape.

### Maximum-Length Sequences and Periodic Autocorrelation

A maximum-length sequence (m-sequence) is a periodic binary sequence generated by an $m$-stage linear feedback shift register (LFSR) with an appropriate primitive feedback polynomial from a nonzero initial state. The period length is:

$$
L=2^m-1
$$

$m$ is the number of register stages and $L$ is the number of symbols. For example, $m=6$ gives 63 bits and $m=7$ gives 127 bits. Not any feedback tap produces a maximum period; the implementation must save the polynomial, tap direction, shift rule, initial state, and output bit, or save the actual code sequence directly.

Let the binary code be $b[n]\in\{0,1\}$ and the bipolar representation $a[n]=2b[n]-1$. The normalized periodic autocorrelation of an ideal m-sequence is:

$$
R_{aa}[d]=\frac1L\sum_{n=0}^{L-1}a[n]a[(n+d)\bmod L]
=\begin{cases}1,&d=0\pmod L\\-1/L,&d\neq0\pmod L\end{cases}
$$

This property applies to the mathematical conditions of a complete period, bipolar coding, and a genuine maximum-length sequence; it cannot be applied directly to incomplete windows, uncentered 0/1 correlations, or EEG filtered by the visual-system response. Balance also only means that within one complete m-sequence period the two symbol counts differ by one.

m-sequences and their cyclic shifts are classic c-VEP stimulus encodings. Wei et al. used a 63-bit m-sequence with several shifts and directly examined the effects of code length and shift interval on recognition; Thielen et al. used modulated Gold codes to establish different candidate encoding schemes. (Wei et al., 2016, PLoS One; Thielen et al., 2015, PLoS One)

### Cyclic Shifts and Number of Targets

For a base sequence $b_0[n]$, define target $k$ as:

$$
b_k[n]=b_0[(n-d_k)\bmod L]
$$

$d_k$ is the delay in symbols. If each symbol lasts $q$ frames, the display refresh rate is $F_r$ (Hz), and there are no dropped frames:

$$
F_b=\frac{F_r}{q},\quad T_c=\frac{L}{F_b},\quad
\tau_k=\frac{d_k}{F_b}
$$

$F_b$ is the symbol rate (bit/s, referring here only to stimulus symbols, not communication ITR), $T_c$ is the period duration (s), and $\tau_k$ is the relative shift time (s).

If equally spaced shifts $d_k=kD$ are chosen, with $D$ an integer number of symbols, and the minimum interval between adjacent candidates on the ring is required to be at least $D$, then $ND\le L$, allowing at most $\lfloor L/D\rfloor$ targets. This upper bound corresponds only to the stated ring-interval constraint; in theory there can be up to $L$ unique shifts, but that is not the number of targets that can be reliably identified in practice.

For example, with $L=63$, $D=4$, $F_r=60$ Hz, and $q=1$, the period is 1.05 s and a 4-symbol shift corresponds to about 66.67 ms; this equally spaced scheme accommodates 15 candidates satisfying the ring minimum interval. Increasing the shift interval can improve separation for some actual templates but reduces the available number of shifts; increasing code length can lengthen full-period discrimination time. Wei et al.'s experiments showed this interactive constraint between code length and shift magnitude. (Wei et al., 2016, PLoS One)

### Why Low Stimulus-Code Correlation Does Not Imply Low EEG-Response Correlation

To understand this, under a single-channel, linear time-invariant (LTI) approximation, express the convolution of stimulus input $u_k[n]$ with the neural impulse response $h[\ell]$ as:

$$
y_k[n]=\sum_{\ell=0}^{Q-1}h[\ell]u_k[n-\ell]+\epsilon[n]
$$

$u$ is stimulus intensity or an event indicator mapped onto the EEG time grid; $h$ is a finite-time response kernel, $Q$ is the number of kernel samples; if $u$ is dimensionless, $h,y,\epsilon$ use EEG potential units (e.g., μV). The definition of $n-\ell$ must include pre-stimulus history; a periodic steady-state model may use periodic extension, but the stimulus-onset phase generally cannot be treated as steady-state cycling without validation.

Under the ideal conditions of a complete period, circular convolution, and the same response kernel, the discrete Fourier transform gives:

$$
Y_k[p]=H[p]U_k[p],\qquad
R_{y_jy_k}[d]\propto
\operatorname{IDFT}\!\left(|H[p]|^2U_j[p]^*U_k[p]\right)[d]
$$

where $p$ is the frequency index, the asterisk is complex conjugation, and IDFT is the inverse discrete Fourier transform; the proportionality depends on normalization conventions. The spectrum of stimulus-code cross-correlation is reweighted by $|H[p]|^2$. If the visual system attenuates certain frequencies, or nonlinearity, position-dependent responses, and noise occur, the ideal cross-correlation properties of the stimulus code cannot be transferred directly to neural responses.

This is a mathematical explanation based on the LTI assumption and does not claim the real visual system is fully linear. Thielen et al. predicted EEG for new stimulus sequences by superposing responses to different flash types and actually evaluated the explained variance of the predictions, providing experimental evidence and limitations for related models. (Thielen et al., 2015, PLoS One)

### Template Generation: Cyclic Shifts and Individual Calibration

If all targets use different cyclic shifts of the same code, and the stimulus has reached a stable periodic response with responses across positions and fixation conditions identical or sufficiently similar, then cyclic shifts of the reference target's mean response can serve as templates for the other targets.

Let the EEG of the $i$-th complete period for the reference target be $X_i\in\mathbb R^{C\times T}$, where $C$ is the number of channels and $T$ the number of samples per period; calibrate over $M$ periods:

$$
\bar X_0=\frac1M\sum_{i=1}^M X_i
$$

A spatial filter vector $w$ can be learned to produce a one-dimensional template $r_0=w^\top\bar X_0$. If the EEG sampling rate is $F_s$, a symbol shift $d_k$ corresponds to $d_k F_s/F_b$ EEG samples; when this is non-integer, appropriate interpolation or resampling must follow the actual time axis, and rounding errors must not be allowed to accumulate by arbitrarily rounding per target.

Under the above assumptions:

$$
r_k(t)=r_0\big((t-\tau_k)\bmod T_c\big)
$$

The test window and template use the same start index, filtering, and sampling grid; compute the signed correlation $s_k=\operatorname{corr}(w^\top X,r_k)$ and select $\hat k=\arg\max_k s_k$. If arbitrary cyclic shifts are allowed to search for the maximum correlation, the temporal encoding used to distinguish targets may be eliminated; if each target is a different code rather than a shift, simple cyclic shifting cannot generate the corresponding template.

Bin et al. used multichannel CCA for target recognition; Wei et al. described in detail an implementation using reference-target period averaging, CCA spatial filtering, and cyclic-shift correlation templates. (Bin et al., 2011, J Neural Eng; Wei et al., 2016, PLoS One)

### Reconvolution Response Model

Rather than arbitrarily shifting one complete template, the reconvolution method estimates short responses from stimulus events and then combines them according to the event structure of a new code sequence to predict a template. Let $z_e[n]$ be the binary indicator sequence of stimulus event type $e$ (e.g., distinguished by flash duration), and $h_{c,e}[\ell]$ the temporal response for channel $c$:

$$
\hat x_c[n]=\sum_{e=1}^{E}\sum_{\ell=0}^{Q-1}
h_{c,e}[\ell]z_e[n-\ell]
$$

Constructing a design matrix $Z$ from all event types and their time lags gives $X^\top\approx ZH$. A general regularized least-squares estimate is:

$$
\hat H=\arg\min_H\|X^\top-ZH\|_F^2+\lambda\|H\|_F^2
$$

where $Z$ has dimension $T\times EQ$, $H$ is $EQ\times C$, and $\lambda\ge0$ is a regularization parameter; this formula is an example of general linear response estimation and does not claim to reproduce all specific optimization steps of Thielen et al.'s paper. If the stimulus sequence is insufficient to distinguish different event responses, the design matrix may be collinear and kernel estimates unstable.

Once $\hat H$ is obtained, construct $Z_k$ for a new target and generate $\hat X_k^\top=Z_k\hat H$ as the matching template. This approach can reduce the calibration that must be collected per target, but requires the model to generalize to new codes and event combinations. Prediction-waveform explained variance, target classification, and online communication performance must be evaluated separately. (Thielen et al., 2015, PLoS One; Thielen et al., 2021, J Neural Eng)

## Implementation Workflow and Key Parameters

### Codebook, Presentation, and Acquisition

1. **Define targets and codebook:** Save the complete bit sequence, shifts, symbol-to-intensity mapping, code period, and actual positions for each candidate. For m-sequences check maximum period and no repeated codes; when using multiple code families check cross-correlation and event statistics.
2. **Display implementation:** Generate frame sequences according to refresh rate and frames per bit, saving the loop start, repetition scheme, and real triggers. If the code sequence contains consecutive bright/dark bits, record their duration distribution.
3. **Synchronization verification:** A photodiode or equivalent independent measurement of the actual light-intensity sequence is recommended to check dropped frames, screen scanning timing, trigger delays, and EEG clock drift.
4. **Acquire EEG:** Cover visual-related channels, preserving electrodes, reference, sampling rate, filtering, and event indices. Record eye movements/EOG, visual ability, and fatigue as appropriate.
5. **Calibration:** Form reference periods or all-target templates with known targets; when using reconvolution, design training codes that adequately cover event types and estimate response kernels and spatial processing.
6. **Testing:** Evaluate new periods, different sessions, uncalibrated targets, or unseen codes (per the target claim) on independent data; choose a fixed window or dynamic stopping.
7. **Online decision:** Record target scores, thresholds, rejection outputs, actual selection time, feedback, mis-selections, and corrections.

(Wei et al., 2016, PLoS One; Thielen et al., 2015, PLoS One; Thielen et al., 2021, J Neural Eng)

### Main Codebook Selection Schemes

| Scheme | Calibration idea | Main limitation |
| --- | --- | --- |
| Single m-sequence cyclic shifts | One reference template and its time shifts | Assumes responses transfer across positions; shifts and code length limit available targets |
| Multiple different sequences or Gold codes | Measured or predicted template per class | Actual neural separability between codes must be verified |
| Event-response prediction | Estimate event kernels, then synthesize each code template | Kernel identifiability, linear superposition, and generalization limits |
| No prior label calibration/online adaptation | Estimated or updated by an explicit algorithm during use | Cannot be equated with no learning, no error, or no need for any prior |

Gold codes are a family of sequences with controlled periodic correlation properties; correlation values differ across generation methods and code families. The two-valued periodic autocorrelation formula for m-sequences cannot be applied directly to all Gold-code cross-correlations, still less used to derive EEG classification performance. (Thielen et al., 2015, PLoS One; Thielen et al., 2021, J Neural Eng)

### Concrete Parameter Example: Wei et al. 2016

| Parameter | Original study configuration |
| --- | --- |
| Population | 10 healthy volunteers, mean age 23±3 years |
| Display | 60 Hz LCD, 60 cm distance |
| Stimuli | 63-bit m-sequence in most experiments; code-length experiments used 15, 31, 63, 127 bits |
| Shift experiment | 5 targets, testing shifts of 2, 4, 6, 8, 10 bits |
| Recording | 16-channel cap, with P7, P3, Pz, P4, P8, O1, O2 selected for analysis; 1000 Hz |
| Reference | Left mastoid, Fz ground |
| Preprocessing | Epoch segmentation, detrending, 2–30 Hz eighth-order IIR bandpass |
| Calibration | 200 reference stimulus periods per subtask |
| Evaluation | Offline classification per single period; some experiments presented only one actual target and compared against virtual shift templates |

(Wei et al., 2016, PLoS One; Materials and Methods, Table 1, Figures 1–3)

In that study a 63-bit code at 60 Hz with one frame per symbol corresponds to 1.05 s and 1050 EEG samples. The authors found that increasing shift improved recognition over a certain range, with no significant further gain beyond 4 bits; this is a result for that layout, participants, and method, not the optimal shift for all c-VEP schemes.

### Parameter Table and Engineering Trade-offs

| Parameter | Unit/description | Trade-off |
| --- | --- | --- |
| Sequence length $L$ | symbols/period | Period time, available shifts, model separability |
| Refresh rate $F_r$, symbol rate $F_b$ | Hz, symbols/s | Actual waveform implementation, visual response band |
| Shift $d_k$ or codebook | symbols, complete sequences | Number of candidates and template correlation |
| Actual stimulus brightness and position | intensity/contrast, viewing angle, spacing | Visual response, interference from peripheral targets |
| EEG sampling rate $F_s$ | Hz, clock and event synchronization | Alignment precision, analyzable frequency band |
| Calibration amount | periods or seconds per target/code | Template quality and usage cost |
| Response kernel length $Q/F_s$ | s, event types | Reconvolution model complexity, overlapping-response fitting |
| Discrimination time | s, number of code periods, dynamic stopping threshold | Selection latency, accuracy, rejection rate |

## Performance Evaluation and Quality Control

### Evaluating Actual Stimuli and Neural Responses

Compute separately the consistency between actually presented and planned codes, the candidate EEG template correlation matrix, repeat-period consistency, predicted-response fitting error, and final selection performance. Good autocorrelation of the planned code cannot substitute for light-output testing or EEG-template testing.

For a single channel or a predetermined spatial projection, the explained variance of a prediction model can be:

$$
EV=1-\frac{\operatorname{var}(x-\hat x)}{\operatorname{var}(x)}
$$

where the test signal $x$ must have nonzero variance and $\hat x$ is the same-window signal predicted by a model trained only on training data; EV is dimensionless and can be negative. It may differ from $R^2$ defined using residual sums of squares when there is bias. The report should specify the actual definition, evaluation window, and whether evaluation was on independent unseen codes; goodness of fit must not be interpreted directly as target-selection accuracy. (Thielen et al., 2015, PLoS One)

### Selection Accuracy and ITR

Selection accuracy is $P=n_{\rm correct}/n_{\rm selections}$. Under classic equal-probability candidates and uniformly distributed errors:

$$
B=\log_2N+P\log_2P+(1-P)\log_2\frac{1-P}{N-1},\qquad
ITR=\frac{60B}{T_{\rm sel}}
$$

$N>1$ is the number of candidates, $P$ is accuracy between 0 and 1, $T_{\rm sel}$ is the actual mean selection time (s), ITR is in bit/min, and boundaries follow $0\log 0=0$. Symbol rate $F_b$ and communication ITR are different quantities: 60 symbols/s does not mean the user can communicate 60 bit/s. (Bin et al., 2011, J Neural Eng; Thielen et al., 2015, PLoS One)

Also report correct characters/min, actual completion time, idle false triggers, rejections, corrections, and user acceptability. If dynamic stopping is used, record the true duration distribution and specify whether it includes gaze shifts, intervals, feedback, and processing delays.

### Reproducibility and Leakage Prevention

- Under a cyclic-shift codebook, deriving different target templates from the same reference period is the design itself; but the same EEG period must not be used for both template training and testing.
- Adjacent overlapping segments of continuous recording may share data and filter-boundary information; grouping by continuous run or trial before splitting is recommended.
- If unseen-code generalization is claimed, the corresponding code condition must be held out and it must be stated whether other targets' spatial positions changed at the same time; holding out only new periods of the same code is not equivalent to unseen-code prediction.
- If zero training is claimed, distinguish no user pre-label calibration, use of another person's model, online unlabeled adaptation, and a completely static model that is never updated; report actual data and model-update methods during the usage period.
- For shift decoding, check start index, shift direction, non-integer-sample interpolation, and synchronization error; arbitrary time alignment may erase category information.
- Record visual controls and possible photoelectric coupling artifacts, and check whether the model recognizes brain responses rather than device synchronization crosstalk.

## Relationship to Brain–Computer Interfaces

c-VEP can serve as a visual task for multi-candidate discrete control and spelling input. Early and modern studies demonstrated different implementations of cyclic-shift templates, multi-code stimuli, and predictive templates, showing that broadband temporal structure can be exploited for high-speed selection. (Bin et al., 2011, J Neural Eng; Thielen et al., 2015, PLoS One)

Reducing calibration burden is an important implementation direction. Reconvolution can predict templates across codes with similar event-response models, and further no-pre-calibration methods can build or update models using online data. No pre-calibration does not mean the visual system requires no adaptation, no prior assumptions, or that all users can control it without error. (Thielen et al., 2021, J Neural Eng)

The performance evidence in this node comes mainly from visual spelling and experimental selection; it does not imply that all people with severe motor disabilities or limited eye movement are suited to conventional direct-gaze c-VEP, still less equating communication rate with clinical efficacy.

## Representative Studies and Reproducibility Information

### Bin et al. 2011: Cyclic-Shift Pseudorandom Codes

(Bin et al., 2011, J Neural Eng) modulated 32 targets with time-shifted binary pseudorandom sequences and used CCA-based multichannel recognition. In the online test, 5 participants averaged 108±12 bit/min ITR, with the best individual at 123 bit/min. This node verified the PubMed abstract and DOI; the full text sufficient to confirm all original display parameters, code length, and the ITR time denominator was not obtained, so this study is not supplemented with code lengths or configurations from later studies.

### Thielen et al. 2015: Broad-Band VEP Based on Response Prediction

(Thielen et al., 2015, PLoS One) used modulated Gold codes and a linear combination of responses to different flash events to predict EEG for seen and unseen codes. The abstract reported that the model explained about 50% of response variance on average, with a maximum of 66%; in the online test, 12 participants used a 6×6 matrix, with mean accuracy 86%, trial length 3.21 s, reported ITR 48 bit/min, and about 9 symbols/min. The separate summary results of the abstract are retained here; the mean accuracy and mean duration are not substituted into a formula to forcibly replace the paper's reported ITR.

Data and code: [full paper and Data Availability](https://doi.org/10.1371/journal.pone.0133797), [authors' declared MATLAB implementation](https://github.com/thijor/Reconvolution), [processed data declared in the paper](https://doi.org/10.17026/dans-zth-37cr), [NEMAR data entry](https://www.nemar.org/dataset/nm000196). The older paper had ethical restrictions on public release of raw data; the scope of later archives should be checked against their specific versions and usage conditions. This node did not download or run the code.

### Wei et al. 2016: Specificity of Visual and Code Parameters

(Wei et al., 2016, PLoS One) examined stimulus size, color, neighbor spacing, code length, and shifts on different days. There were 10 healthy participants; some sub-experiments had only an actual central target, with virtual shift templates used for recognition. The results show that both visual layout and sequence structure affect recognition; virtual multi-template detection results cannot be taken directly as online selection performance for the same number of real parallel flickering targets. Detailed parameters are in the previous section, and Methods, Results, and Figures 4–8 of the original paper can be consulted.

### Thielen et al. 2021: Reducing and Eliminating Pre-Calibration

(Thielen et al., 2021, J Neural Eng) compared traditional full-target templates, all-class response models, single-class training, and zero-prior-training strategies, and conducted online spelling tests. The archive description of the study data states 30 healthy participants, 8 EEG electrodes, 512 Hz, and a 20-target offline calculator task; the online keyboard task and offline target configuration must not be conflated. (NEMAR, 2026, nm000214)

The study supports the communication feasibility of c-VEP without prior label calibration under specific experimental conditions. This node verified the abstract and the archive's description of the four training regimes, but has not fully verified item-by-item accuracy, the online participant subset, and all duration conventions for each regime, so corresponding specific performance values are not written in.

[[TBF-BS/EN/04_Evidence and Reasoning/Evidence Quality/Reproducibility|Reproducibility]] entry: [paper on PubMed](https://pubmed.ncbi.nlm.nih.gov/33690182/), [NEMAR data v1.0.3](https://www.nemar.org/dataset/nm000214?v=v1.0.3).

## Applicability Limits and Failure Conditions

- **The codebook-to-EEG mapping is not an identity relation:** Low stimulus-code correlation does not guarantee low EEG-template correlation; the actual visual response model must be validated.
- **Cyclic-shift assumption:** Target position, visual eccentricity, different bright segments, and stimulus-onset processes can make one base template unsuitable for all targets. Per-target measured responses or a validated prediction model should be checked.
- **Synchronization and display:** Dropped frames, trigger offsets, loop-index errors, non-integer sampling, and cross-device changes affect temporal encoding; nominal refresh rate cannot replace actual light-output verification.
- **Model limitations:** Linear superposition cannot cover all visual nonlinearity and adaptation effects; when extrapolating from training codes to new sequences, independent prediction and selection results should decide.
- **Visual ability and fatigue:** Conventional gaze-based multi-target stimuli are affected by visual conditions and attention stability; use by users with limited eye movement requires dedicated validation. Flicker discomfort and photosensitivity risks are the responsibility of the study protocol's screening and withdrawal mechanisms.
- **Real control:** Forced selection during no-intention periods produces output; idle and false triggers should be evaluated separately. Offline ITR, online copy spelling, and long-term free input are not the same outcome.

This node provides no optimal code length, code family, refresh rate, or shift applicable across devices and populations, and does not describe zero-pre-calibration studies as completely requiring no training data or never needing user adaptation.

## Related Nodes

Associated topics (filenames and wikilinks to be verified): visual evoked potentials, broad-band visual evoked potentials, maximum-length sequences, linear feedback shift registers, Gold codes, canonical correlation analysis, reconvolution, SSVEP frequency/phase encoding paradigm, P300 stimulus selection paradigm.

## 关键文献与资料

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| (Bin et al., 2011, J Neural Eng) | G. Bin; X. Gao; Y. Wang; Y. Li; B. Hong; S. Gao. 2011. A high-speed BCI based on code modulation VEP | Journal of Neural Engineering, 8(2), 025015 | [DOI](https://doi.org/10.1088/1741-2560/8/2/025015) | Original study; PubMed abstract | 32 targets, shifted codes, CCA, 5-person online ITR; full timing not verified |
| (Wei et al., 2016, PLoS One) | Q. Wei; S. Feng; Z. Lu. 2016. Stimulus Specificity of Brain-Computer Interfaces Based on Code Modulation Visual Evoked Potentials | PLOS ONE, 11(5), e0156416 | [DOI](https://doi.org/10.1371/journal.pone.0156416) | Original study; relevant full-text sections | Table 1, Methods 2–4, Results; stimulus parameters, cyclic-shift templates, offline limitations |
| (Thielen et al., 2015, PLoS One) | J. Thielen; P. van den Broek; J. Farquhar; P. Desain. 2015. Broad-Band Visually Evoked Potentials: Re(con)volution in Brain-Computer Interfacing | PLOS ONE, 10(7), e0133797 | [DOI](https://doi.org/10.1371/journal.pone.0133797) | Original study; abstract and relevant full-text passages | Gold codes, linear generative model, explained variance, and 12-person online results |
| (Thielen et al., 2021, J Neural Eng) | J. Thielen; P. Marsman; J. Farquhar; P. Desain. 2021. From full calibration to zero training for a code-modulated visual evoked potentials for brain-computer interface | Journal of Neural Engineering, 18, 056007 | [PubMed](https://pubmed.ncbi.nlm.nih.gov/33690182/) · [DOI](https://doi.org/10.1088/1741-2552/abecef) | Original study; abstract and data description | Reduced calibration, zero prior training, and online spelling; full performance table not verified |
| (NEMAR, 2026, nm000214) | NEMAR. c-VEP dataset from Thielen et al. (2021), v1.0.3 | Data archive; verified on 2026-12-09 | [version page](https://www.nemar.org/dataset/nm000214?v=v1.0.3) | Data archive documentation; page | Sample, sampling, targets, training regimes; not an independent replication study |
