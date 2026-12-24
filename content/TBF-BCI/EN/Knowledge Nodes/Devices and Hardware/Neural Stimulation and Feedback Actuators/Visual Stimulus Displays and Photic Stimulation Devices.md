---
publish: true
type: hardware
title: "Visual Stimulus Displays and Photic Stimulation Devices"
description: "Display and photic-stimulation hardware for visual evoked potentials and brain–computer interfaces, covering display physics, photometry, timing calibration, optoelectronic synchronization, stimulation-coding interfaces, and photosensitivity risks."
aliases:
- Visual stimulus display
- Visual stimulator
- Photic stimulation device
- 视觉诱发电位刺激器
- 视觉刺激呈现设备
review_status: needs_review
agent: GPT-6.2
---

# Visual Stimulus Displays and Photic Stimulation Devices

> **One-sentence introduction:** Visual stimulus displays and photic stimulation devices are hardware that present controlled spatial patterns, luminance, color, or temporal changes to the visual system, providing external input with definable physical properties in visual evoked potential recording and visual brain–computer interfaces (Šuštar Habjan et al., 2025, Doc. Ophthalmol.; Wang et al., 2017, IEEE Trans. Neural Syst. Rehabil. Eng.).

## Quick understanding

A visual brain–computer interface can present multiple visual targets via a display or dedicated light-emitting device. When a user gazes at or attends to a target, the recording system measures brain activity related to the visual stimulus or cognitive process, and a decoder identifies the target. The display performs the physical stimulus presentation and does not perform EEG acquisition or decoding.

The digital image received by a display is not the same as the optical stimulus that actually reaches the eye. Panel refresh, pixel response, backlight modulation, display processing delay, viewing distance, and ambient light all change the spatiotemporal properties of the stimulus. Especially in BCIs that depend on phase or event timing, the difference between when a software command occurs and when the actual light output occurs can become a systematic error (Elze & Tanner, 2012, PLoS One; Šuštar Habjan et al., 2025, Doc. Ophthalmol.).

## Device definition and function

This node mainly describes non-implanted display and light-emitting devices that provide external visual input through the ocular visual pathway, including research displays, LED stimulation arrays, projection devices, and dedicated flash stimulators. Head-mounted displays are discussed as a category of optical interface, without expanding into complete virtual-reality systems.

| Object | Function and boundary |
| --- | --- |
| Visual stimulus display | Presents stimuli as programmable two-dimensional or other spatial patterns. |
| LED photic stimulation device | Uses light-emitting units and associated drivers to form temporal changes in luminance or color. |
| Dedicated flash stimulator | Produces controlled short light output, which may include full-field stimulation devices. |
| Projection device or head-mounted display | Forms visual images via a projection surface or near-eye optical system; actual optical output must be verified. |
| Photodiode | Converts incident light into an electrical signal, used to measure true stimulus timing, etc.; is not a light-emitting stimulator. |
| Visual stimulus generation software | Generates patterns, codes, and event requests; cannot replace actual optical-output calibration. |
| EEG, eye-tracking, and other recording hardware | Measure physiological or behavioral state; have responsibilities distinct from visual presentation. |
| Optogenetic stimulation devices | Achieve cellular or neural modulation through light acting on photosensitive molecules, etc.; are not conventional visual-pathway stimulation hardware here. |
| Optical neural-recording probes | Acquire signals related to optical neural activity; are not equivalent to devices that provide visual stimulation to the eye. |

Sources: (Šuštar Habjan et al., 2025, Doc. Ophthalmol.; Mu et al., 2020, IEEE EMBC; Wang et al., 2017, IEEE Trans. Neural Syst. Rehabil. Eng.).

This node does not discuss direct retinal or visual-cortex implanted stimulation, laser therapy, photobiomodulation therapy, or the complete operating procedures of clinical intermittent photic testing. An ordinary visualization interface assumes the corresponding functions discussed in this node only when its output is defined as an experimental stimulus or feedback.

## Physical structure and working principles

### Composition of display and light-emitting hardware

| Component | Role |
| --- | --- |
| Graphics and video input | Receives image frames, pixel values, and temporal order. |
| Display control and buffering | Processes video signals, timing, and possible scaling and resampling. |
| Pixels or light-emitting units | Convert digital or analog drive into spatial light output. |
| Backlight and optical modulation structure | Provide and regulate illumination in non-self-emissive displays; not all display technologies have a backlight. |
| Optical components | Include polarizers, diffusers, projection optics, or near-eye optics as selected by design. |
| LED drive and timing control | Regulate emission state in dedicated photic stimulators; output optical waveform is constrained by the emitting device and drive response. |
| Digital event and synchronization interface | Conveys stimulation-related events to recording systems such as EEG. |
| Optical measurement accessories | Photodiodes, luminance meters, or spectral measurement devices, etc., used to independently characterize output. |

Sources: (Elze & Tanner, 2012, PLoS One; Šuštar Habjan et al., 2025, Doc. Ophthalmol.; VPixx, accessed 2026, VIEWPixx LCD Series).

### Main display technologies

| Technology | Imaging mechanism | Key temporal and optical characteristics |
| --- | --- | --- |
| Cathode-ray tube (CRT) | Electron beam scans to excite phosphors to emit light. | Scan position and phosphor decay determine local optical waveform; position-dependent timing exists. |
| Liquid-crystal display (LCD) | Liquid crystal and polarizing structures modulate backlight transmission. | Pixel transition time, gray-level dependence, backlight modulation, and line-by-line updating can affect actual light output. |
| Organic light-emitting diode display (OLED) | Organic electroluminescent structures in pixels emit light directly. | Emissive-material response and whole-device drive, brightness management, and scanning must be evaluated separately. |
| Independent LED array | Multiple light-emitting diodes produce local light output through electronic drive. | Timing control is not necessarily constrained by video refresh; diffusion, spectrum, angle, and channel timing still require calibration. |
| Projection display | Forms a projected image via a light source and spatial light-modulation system. | Optical path, internal processing, color subframes, and modulation technology can change temporal characteristics. |
| Head-mounted display (HMD) | Forms an image in the field of view via near-eye display panels and optical components. | Need to consider field of view, eye position, optical distortion, display latency, and the device's actual refresh mode. |

Sources: (Elze & Tanner, 2012, PLoS One; Šuštar Habjan et al., 2025, Doc. Ophthalmol.; Mu et al., 2020, IEEE EMBC; Fisher et al., 2026, Epilepsia). Display technology category does not directly determine whether a specific model is suitable for EEG research; electronic drive and internal processing can differ among panels of the same type. Fast OLED pixel response also does not prove that whole-device input-to-emission latency approaches zero.

LCD backlights can use continuous illumination or temporal modulation; some research displays use a scanning backlight to control the actual emission time of local pixels. Nominal gray-to-gray transition time, optical duration, and display latency are different metrics. Although independent LED arrays can use timing control different from video displays, the error between actual light output and trigger must still be considered.

### Photometric quantities, spectrum, and contrast

| Quantity | Unit | Meaning and boundary |
| --- | --- | --- |
| Luminous flux | lm | Light flux weighted by the specified visual spectral sensitivity. |
| Luminous intensity | cd | Luminous flux per unit solid angle in a specified direction. |
| Luminance | cd/m² | Luminous intensity per unit projected area in a specified direction; suitable for characterizing a display surface. |
| Illuminance | lx | Luminous flux per unit receiving area; related to source distance, direction, and geometry. |
| Irradiance | W/m² | Radiant power per unit receiving area, without photopic visual weighting. |
| Spectral distribution | wavelength and corresponding spectral quantity | Describes the distribution of optical energy with wavelength; cannot be replaced by a color name alone. |
| Time-integrated luminance | cd·s/m² | Integration of luminance over a specified flash duration, usable for describing dedicated flash stimulation. |

Sources: (Šuštar Habjan et al., 2025, Doc. Ophthalmol.; Elze & Tanner, 2012, PLoS One). These quantities cannot be directly converted without considering measurement geometry, spectral weighting, and temporal definitions. A display's nominal luminance is not equal to ocular irradiance, still less to the actual retinal dose.

For a periodic pattern with bright and dark luminance levels, Michelson contrast is defined as:

$$
C_M=\frac{L_{\max}-L_{\min}}{L_{\max}+L_{\min}}
$$

$L_{\max}$ and $L_{\min}$ are the maximum and minimum luminance (cd/m²) under specified conditions, and the denominator is positive. $C_M$ is dimensionless and can be expressed as a percentage. For the luminance difference of a small target relative to a more uniform background, Weber contrast can also be used:

$$
C_W=\frac{L_t-L_b}{L_b}
$$

$L_t$ is the target luminance and $L_b$ is the nonzero background luminance. The two definitions apply to different scenarios and one value cannot be directly treated as the other. Clinical visual evoked potential standards use explicit pattern-contrast and mean-luminance definitions (Šuštar Habjan et al., 2025, Doc. Ophthalmol.).

Display input code values generally do not have a naturally linear relationship with luminance. The actual display transfer function is affected by hardware mode, color management, brightness settings, and display processing. So-called gamma calibration is used to describe or correct the relation from input code value to actual luminance; RGB values alone cannot establish that stimulus optical luminance has been calibrated. Stimuli with different spectra, even with identical photometric luminance, do not imply the same effect on various photosensitive mechanisms.

### Spatial size and visual angle

Visual angle is a common expression of the spatial scale of a visual stimulus. For a planar target located at the center of gaze and approximately perpendicular to the line of sight, the physical width $w$ and the eye-to-plane distance $d$ have the following geometric relation:

$$
\theta=2\arctan\left(\frac{w}{2d}\right)
$$

$\theta$ is in rad; to express it in degrees, multiply by $180/\pi$. This formula applies only to the corresponding planar geometry; near-eye optics, off-axis targets, and projection distortion require corresponding optical or geometric models. Display resolution (pixel count) is not a visual angle, and pixel pitch and viewing distance must also be distinguished. Clinical VEP standards describe stimulus size by visual angle rather than a fixed screen pixel count (Šuštar Habjan et al., 2025, Doc. Ophthalmol.).

For multi-target visual BCIs, target spacing, visual eccentricity, eye position, and visual-field coverage affect the conditions under which stimuli are observed. A display can generate multiple logical targets, but that does not mean luminance, timing, and visual response are identical at all positions.

### Refresh, light output, and stimulus frequency

The nominal refresh rate $f_r$ (Hz) corresponds to an ideal frame period:

$$
T_r=\frac{1}{f_r}
$$

For example, the ideal frame periods at 60 Hz and 120 Hz are approximately 16.67 ms and 8.33 ms, respectively. This is a theoretical temporal quantity calculated from refresh rate, not the actual pixel response time, nor equal to display end-to-end latency.

The frequency of a visual stimulus describes the periodic change in the actual stimulus optical quantity or pattern state, while panel refresh rate describes the nominal frequency at which a device updates images. For frame-by-frame presentation, the image sequence is constrained by discrete temporal sampling, display transfer function, quantization, and true refresh timing. Frequencies need not all be integer divisors of the refresh rate: different codes can approximately express targets through frame-by-frame luminance or other time series, but the actual optical waveform can still contain harmonics, extra frequency components, and phase errors. This article explains these engineering constraints only and does not provide a directly runnable human flicker-stimulation generation program.

A distinction must also be made between the number of pattern reversals and a complete optical cycle. For example, in an alternating sequence composed of two complementary patterns, one reversal represents only one state change, while a complete cycle includes the process of returning to the initial state. When reporting stimulation rate, state whether reversals per second, cycles per second, or another event count is used.

In steady-state visual evoked potential (SSVEP) tasks, the stimulus-related frequency components and harmonics in the EEG are physiological responses. The display's actual optical spectrum can likewise have harmonics or unintended modulation; the two cannot be conflated (Wang et al., 2017, IEEE Trans. Neural Syst. Rehabil. Eng.; Elze & Tanner, 2012, PLoS One).

### Optical response and synchronization error

When a pixel transitions from one state to another, luminance can undergo rising, falling, overshoot, and settling processes. Response speed can differ among gray-level transition directions. Nominal response time must be checked against the manufacturer's thresholds and transition conditions; the fastest black-to-white transition result cannot be generalized to all gray levels and colors.

Event time can be divided into stages such as software generation, video submission, device receipt, actual local screen emission, arrival of light at the eye, and the recording device receiving the event marker. Let $t_{\mathrm{light}}$ denote the true optical event time at a specified measurement point and $t_{\mathrm{marker}}$ denote the corresponding marker time in the recording system:

$$
\Delta t=t_{\mathrm{light}}-t_{\mathrm{marker}}
$$

Both must be converted to a common time base. $\Delta t$ is a relative time difference, in s or ms; a positive value means the optical event occurs later than the recording marker. Fixed offsets, jitter between trials, and cross-clock drift are different forms of error.

For an ideal periodic signal at frequency $f$, the absolute phase difference corresponding to a time difference is $2\pi f|\Delta t|$ (rad); the specific sign depends on the phase and delay definitions. This relation is used only to understand the effect of timing error on frequency-phase measurement and does not represent EEG neural conduction delay.

A photodiode can measure light output over time at a specified screen position; its sensing area, bandwidth, and readout chain must also be checked. For displays with a scanning process, optical time references can differ among screen positions. A synchronization marker at a single corner cannot unconditionally prove that the whole screen reaches target luminance at the same instant (Šuštar Habjan et al., 2025, Doc. Ophthalmol.; VPixx, accessed 2026, Sending Triggers with Pixel Mode).

## Key technical specifications and performance

### Specification and calibration metrics

| Parameter or metric | Unit/expression | Verification conditions and significance |
| --- | --- | --- |
| Display technology and model version | type, model | Distinguish panel, backlight, firmware, and external video configuration. |
| Native resolution, pixel pitch | pixels, mm | Together with viewing distance determine spatial sampling conditions. |
| Actual refresh and frame interval | Hz, ms | Distinguish input refresh, internal refresh, resampling, and actual light output. |
| Pixel response time | ms | Specify gray-level transition, optical threshold, and backlight operating mode. |
| Optical duration | ms | Specify luminance waveform and emission state, not merely frame period. |
| Input-to-optical-output latency | ms | Specify input event, screen position, output threshold, and statistical method. |
| Event-marker offset and jitter | ms | Distinguish fixed delay, trial-to-trial fluctuation, and device clock error. |
| Spectrum and luminance range | nm, cd/m² | Retain measurement geometry, settings, background, and instrument information. |
| Actual contrast, gray-level response | dimensionless, curve | Compute from true luminance, not digital code values. |
| Spatial uniformity of luminance | % or spatial map | Specify calculation method, viewing direction, and measurement points. |
| Temporal waveform and spectrum | photometric units, Hz | Evaluate intended modulation, unintended modulation, harmonics, and amplitude/phase changes. |
| Multi-channel independence | count, crosstalk amount | Evaluate for LED arrays or multi-target regions. |
| Environmental, thermal, and use stability | temperature, time | Consider ambient light, warm-up, aging, and luminance drift. |

Sources: (Elze & Tanner, 2012, PLoS One; Šuštar Habjan et al., 2025, Doc. Ophthalmol.; VPixx, accessed 2026, VIEWPixx LCD Series).

### Commercial research display: VIEWPixx /EEG

VPixx's official hardware documentation and model-comparison table describe the VIEWPixx /EEG for visual research and EEG synchronization. The following data use only this model's column or entries explicitly applying to it, without mixing in VIEWPixx /3D or the discontinued VIEWPixx 12-bit.

| Parameter or metric | Value/range and unit | Model and test conditions | Nature of value | Source |
| --- | --- | --- | --- | --- |
| Display resolution | 1920 × 1080 | VIEWPixx /EEG | Manufacturer specification | (VPixx, accessed 2026, Side-by-side comparison) |
| Refresh rate | 120 Hz | At the above resolution | Manufacturer specification | Ibid. |
| Pixel response time | typical 1 ms | Black to white, /EEG model | Manufacturer specification | Ibid. |
| Backlight technology | white LED | /EEG model | Manufacturer structure description | Ibid. |
| Scanning backlight | default operating mode | /EEG model | Manufacturer function description | Ibid. |
| Color depth | 8-bit color mode | /EEG as described in official hardware manual | Manufacturer specification | (VPixx, accessed 2026, VIEWPixx LCD Series) |
| Digital-marker to emission time difference | marker 6 ms early | /EEG, 120 Hz, as described in Pixel Mode documentation | Manufacturer-reported timing | (VPixx, accessed 2026, Sending Triggers with Pixel Mode) |

The 1 ms is a response metric under specific pixel-transition conditions, while the 6 ms is a timing relation between a specific event marker and actual screen illumination; the two are not contradictory. Neither should be rewritten as the response time of the entire BCI. Specific measurement points, firmware, external video processing, and trigger configuration must be verified in the actual experimental device. The above materials do not include independent third-party test reports covering all display performance of this model.

### Stimulus metric system in clinical visual electrophysiology standards

The International Society for Clinical Electrophysiology of Vision (ISCEV) 2025 VEP standard covers three basic recording paradigms: pattern reversal, pattern onset/offset, and flash-evoked. These paradigms respectively require control of visual angle, contrast, mean luminance or time-integrated luminance, event timing, and recording time base.

| Hardware quantity of standard concern | Applicable stimulus | Engineering significance |
| --- | --- | --- |
| Pattern visual angle and check size | Pattern reversal and onset/offset | Determine true visual spatial scale, not replaced by a fixed pixel count. |
| Michelson contrast and mean luminance | Pattern stimuli | Avoid non-target luminance changes when pattern state changes. |
| Optical flash intensity and temporal characteristics | Flash stimuli | Distinguish instantaneous luminance from time-integrated luminance. |
| True display latency and time zero | All visual displays | Allow VEP peak times to be correctly interpreted and compared across experiments. |

Source: (Šuštar Habjan et al., 2025, Doc. Ophthalmol., Table 1, Visual display units, Calibration). This clinical standard targets specified transient VEP examinations, is not a unified hardware specification for SSVEP BCIs, and does not constitute a safety protocol for ordinary users to conduct flash stimulation themselves. Therefore this article does not transcribe clinical stimulus configuration parameters.

## Interfaces and conditions of use

- **Optical and human interface:** Record stimulus visual angle, viewing conditions, target position, color, and actual luminance; verify visual correction, eye position, and the device's optical path. The same pixel pattern does not have the same visual scale at different viewing distances.
- **Video and electrical interface:** Record display model, firmware, and actual operating mode. Input resolution and refresh rate should be distinguished from device internal processing; display enhancement, resampling, and other processing can change temporal characteristics.
- **LED drive interface:** For independent emitting units, distinguish electrical commands from actual light output, record optical measurement results corresponding to each channel, and do not interpret current values or duty cycles directly as ocular light dose.
- **Trigger synchronization:** Distinguish software events, digital markers, photoelectric measurements, and EEG sampling time; determine the reference position and definition of the actual optical event.
- **Optical calibration:** Photometry, spectrum, and temporal waveform correspond to different measurement tools and evaluation goals. A single luminance-meter reading cannot replace verification of fast temporal waveforms; a photodiode's relative output does not automatically equal absolute luminance.
- **Joint recording:** Display drivers, power supplies, light-emitting devices, and their control lines can affect EEG recordings. Device periodic electromagnetic interference, eye movements, blinks, and genuine neural responses must be independently distinguished.
- **Data and versioning:** Record stimulus software version, display configuration, time markers, actual optical-calibration information, and abnormal events; after device replacement, firmware updates, or display-mode changes, re-verify the relevant characteristics.
- **Safety and personnel conditions:** Visual stimulation research must assess risks of photosensitive seizures and visual discomfort based on population and task, with professional supervision and appropriate stopping mechanisms.

Source: (Elze & Tanner, 2012, PLoS One; Šuštar Habjan et al., 2025, Doc. Ophthalmol.; VPixx, accessed 2026, Sending Triggers with Pixel Mode; Fisher et al., 2026, Epilepsia).

## Relation to brain–computer interfaces

### Visual input paradigms and hardware requirements

| BCI paradigm or function | Display device responsibility | Main hardware evaluation focus |
| --- | --- | --- |
| SSVEP BCI | Provide visual stimuli with target-related temporal characteristics. | Actual optical frequency, phase stability, harmonics, and differences among targets. |
| Coded-modulation visual evoked potential (c-VEP) | Present target-related temporally coded patterns. | Actual state transitions, timing consistency, pattern fidelity. |
| P300 and other event-related potential BCIs | Present task-related visual events and targets. | True event onset, marker synchronization, and target visibility. |
| Motor-imagery neurofeedback | Present decoding results or task feedback. | Feedback update latency, readability, and consistency with action feedback. |
| Vision-related clinical electrophysiology | Provide specified pattern or flash stimuli. | Standard-defined optical quantities, synchronization, and consistency; need not constitute a BCI. |

SSVEP benchmark studies support the application of frequency and phase coding and multi-target visual presentation; P300 and c-VEP are classified here only at the level of hardware responsibility, without expanding into algorithms or claiming a general performance advantage for any display technology. Motor-imagery feedback can use a display without relying on periodic visual stimulation (Wang et al., 2017, IEEE Trans. Neural Syst. Rehabil. Eng.; Šuštar Habjan et al., 2025, Doc. Ophthalmol.).

The number of logical targets on a display is not the number of reliably distinguishable EEG targets. BCI accuracy and information transfer rate are also affected by individual response, gaze and attention, recording signal-to-noise ratio, coding strategy, task duration, and decoding algorithms, and cannot be estimated from resolution or refresh rate alone.

### Distinction between visual stimulation and feedback

Visual stimuli in reactive BCIs can be used before decoding to evoke or modulate target-related brain activity; visual feedback in motor BCIs can show actions, cursors, or device states after decoding. In a complete closed-loop system, the same display can simultaneously serve stimulation, task instructions, and feedback, and the temporal relations among the various event types should be recorded.

A display producing images is not equivalent to a stimulus being presented as defined by the experiment; normal optical measurement of a stimulus also does not mean the user has produced sufficiently reliable neural responses.

## Performance validation and research evidence

### Independent measurement study of LCD temporal properties

Elze and Tanner (2012) measured the photometric and temporal properties of different LCD panels, noting that manufacturer-provided display specifications are insufficient to support precise selection and control in most vision-science experiments. The study supports the necessity of independently measuring actual pixel transitions, luminance changes, and display temporal properties.

The study targeted LCD technology and models of its time and cannot be directly generalized into performance conclusions for current OLEDs or all research-grade LCDs. This article verified the paper's abstract and bibliographic information and did not review model-by-model measured curves item by item, so it does not supply specific response times or manufacturer rankings (Elze & Tanner, 2012, PLoS One).

### Comparative study of LCD and independent LED stimulation

Mu et al. (2020) compared LCD display, transparent LED, and frosted-diffuser LED for SSVEP decoding performance. The abstract reports that LCD and frosted LED achieved similar mean accuracy, and both significantly outperformed transparent LED; the study also reports a strong correlation between EEG frequency-domain amplitude and decoding accuracy.

This result suggests that the optical structure of emitting units and stimulus presentation conditions can affect BCI performance and does not support a fixed performance ranking for all LCDs or LEDs. The original study's complete sample size, device configuration, accuracy effect sizes, and optical-calibration data were not verified item by item in this node, so precise figures are not supplied (Mu et al., 2020, IEEE EMBC).

### Multi-target SSVEP dataset study

Wang et al. (2017) published a benchmark SSVEP dataset based on 40 visual targets, using joint frequency and phase modulation (JFPM) for target coding. The following are dataset configurations explicitly reported by the same paper and are not recommended human stimulation parameters.

| Parameter or metric | Value/range and unit | Model and test conditions | Nature of value | Source |
| --- | --- | --- | --- | --- |
| Participants | 35 healthy individuals | 8 experienced, 27 inexperienced | Study sample | (Wang et al., 2017, IEEE Trans. Neural Syst. Rehabil. Eng.) |
| Visual targets | 40 | Virtual spelling keyboard, JFPM coding | Study task configuration | Ibid. |
| EEG channels | 64 | Same dataset | Study acquisition configuration | Ibid. |
| Recording blocks per participant | 6 | Each block contained trials for 40 targets | Dataset structure | Ibid. |

This dataset is suitable for studying decoding and target-recognition methods on common existing EEG data, but offline algorithm results cannot replace physical calibration of a new display or real online task performance. The dataset abstract reports stimulus frequencies, phase coding, and single-trial presentation duration; these are not combined here into a reusable human stimulation protocol, nor is 40 targets written as the inherent maximum recognition capability of a given display.

### Temporal relation between markers and actual display

VPixx's technical documentation on Pixel Mode explains the phenomenon that digital events on specific research displays precede actual illumination. The nominal time difference for the VIEWPixx /EEG is given in the previous table. It follows that precise generation of digital events and synchronization with actual optical events remain two separate evaluation goals. This evidence is a manufacturer technical note, not an independent measurement by this node.

### Validation hierarchy

| Validation level | Measurement or evaluation object | Evidence that cannot be directly substituted |
| --- | --- | --- |
| Video interface and frame-event check | Frame sequence, event submission, and display state | True emission. |
| Photoelectric temporal measurement | True optical waveform, offset, repeatability, and non-target modulation | Absolute photometry and all screen positions. |
| Photometric and spectral measurement | Luminance, color, contrast, and spectrum | EEG neural response. |
| Human physiological study | EEG responses to specific stimuli and populations | Safety across all devices and populations. |
| Online BCI task evaluation | Recognition, feedback, and task-completion performance | Standalone device performance. |

Sources: (Elze & Tanner, 2012, PLoS One; Šuštar Habjan et al., 2025, Doc. Ophthalmol.; Wang et al., 2017, IEEE Trans. Neural Syst. Rehabil. Eng.; VPixx, accessed 2026, Sending Triggers with Pixel Mode).

## Safety, reliability, and applicability limitations

| Risk or limitation | Mechanism and evaluation boundary |
| --- | --- |
| Visually evoked seizures | Certain flashes, patterns, and color changes can induce seizures in susceptible individuals, not limited to those with known epilepsy. |
| Photosensitive EEG response | Photoparoxysmal response (PPR) is an EEG phenomenon and is not equivalent to an already occurred clinical seizure. |
| Visual fatigue and discomfort | Prolonged visual tasks, optical stimulation, and individual conditions can affect tolerance and task performance. |
| Optical exposure | Risk varies with spectrum, luminance or radiant quantity, optical geometry, and duration, etc.; ordinary display specifications are insufficient alone for risk assessment. |
| Unintended optical modulation | Backlights, display processing, and image content can produce unintended temporal changes. |
| Trigger and display abnormalities | Dropped frames, resampling, marker loss, or clock drift can distort recording conditions. |
| Optical-calibration drift | Ambient light, display settings, device aging, and version changes can affect output. |
| Vision and attention conditions | Target visibility, visual-pathway function, and attentional state limit applicable populations and actual recognition results. |

Sources: (Fisher et al., 2022, Epilepsia; Fisher et al., 2026, Epilepsia; Šuštar Habjan et al., 2025, Doc. Ophthalmol.; Elze & Tanner, 2012, PLoS One).

The Epilepsy Foundation review by Fisher et al. (2022) distinguishes photoparoxysmal EEG responses from visually evoked seizures and discusses risks related to visual flashes, spatial patterns, and color changes. The formally published 2026 updated consensus further addresses clinical, media, public-space, and regulatory risk management, explicitly discussing new displays and virtual-reality scenarios. General visual-media recommendations, clinical photic-stimulation diagnostic standards, and BCI experimental protocols are not the same set of safety rules.

Increasing display refresh rate, lowering one luminance metric, using diffused LEDs, or using non-flickering patterns cannot each serve as an independent universal safety guarantee. Human visual-stimulation research should be evaluated in light of individual risk, actual optical waveform, device intended use, and ethical and professional requirements. This article does not provide seizure-provocation test settings, high-intensity stimulation doses, or procedures for conducting human stimulation oneself.

Complete photobiological safety assessment reports for the research displays above were not obtained, and current certifications of specific head-mounted devices and LED stimulators were not verified. Therefore this node makes no definitive commitment about safety class, patient suitability, or long-term use for unverified devices.

## References

| In-text citation | Author/organization, year, and title | Journal/release information | DOI/stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Šuštar Habjan et al., 2025, Doc. Ophthalmol.) | M. Šuštar Habjan et al. ISCEV standard for clinical visual evoked potentials (2025 update) | Documenta Ophthalmologica 151(2), 97–112 | [DOI](https://doi.org/10.1007/s10633-025-10042-1) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12436483/) | Professional society standard; full text | Pattern and flash stimulus metrics, display time zero, optical and recording calibration; clinical transient VEP, not a BCI stimulation protocol. |
| (Elze & Tanner, 2012, PLoS One) | Tobias Elze, Thomas G. Tanner. Temporal properties of liquid crystal displays: implications for vision science experiments | PLoS ONE 7(9), e44048 | [DOI](https://doi.org/10.1371/journal.pone.0044048) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/22984458/) | Independent display-measurement study; abstract and bibliographic information | LCD photometric and temporal properties, limits of manufacturer specifications; model-by-model measured curves not verified item by item. |
| (Mu et al., 2020, IEEE EMBC) | Jing Mu, David B. Grayden, Ying Tan, Denny Oetomo. Comparison of [[TBF-BCI/EN/Knowledge Nodes/Neural Signals/Event-Related and Evoked Signals/Steady-State Visual Evoked Potential (SSVEP)\|Steady-State Visual Evoked Potential (SSVEP)]] with LCD vs. LED Stimulation | 2020 IEEE EMBC, 2946–2949 | [DOI](https://doi.org/10.1109/EMBC44109.2020.9175838) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/33018624/) | Comparative original study; abstract | SSVEP accuracy comparison of LCD, transparent and frosted LED; effect sizes and complete device configuration not verified. |
| (Wang et al., 2017, IEEE Trans. Neural Syst. Rehabil. Eng.) | Yijun Wang, Xiaogang Chen, Xiaorong Gao, Shangkai Gao. A Benchmark Dataset for SSVEP-Based Brain-Computer Interfaces | IEEE Transactions on Neural Systems and Rehabilitation Engineering 25(10), 1746–1752 | [DOI](https://doi.org/10.1109/TNSRE.2016.2627556) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/27849543/) | Original dataset study; abstract | 35 people, 40 targets, 64 channels, and JFPM; not independent display validation. |
| (VPixx, accessed 2026, VIEWPixx LCD Series) | VPixx Technologies. VIEWPixx LCD Series | Official hardware documentation, verified 2026-12-08 | [Official documentation](https://docs.vpixx.com/hardware/viewpixx-series) | Manufacturer manual | Research display structure and /EEG model functions; not independent measurement. |
| (VPixx, accessed 2026, Side-by-side comparison) | VPixx Technologies. Side-by-side comparison | Official model-comparison table, verified 2026-12-08 | [Official documentation](https://docs.vpixx.com/vocal/side-by-side-comparison) | Manufacturer specifications | /EEG resolution, refresh rate, typical black-white response, and backlight; other models not mixed in. |
| (VPixx, accessed 2026, Sending Triggers with Pixel Mode) | VPixx Technologies. Sending Triggers with Pixel Mode | Official synchronization technical note, verified 2026-12-08 | [Official documentation](https://docs.vpixx.com/vocal/sending-triggers-with-pixel-mode) | Manufacturer technical note | Time difference of digital markers relative to illumination; actual combination requires separate verification. |
| (Fisher et al., 2022, Epilepsia) | Robert S. Fisher et al. Visually sensitive seizures: An updated review by the Epilepsy Foundation | Epilepsia 63(4), 739–768 | [DOI](https://doi.org/10.1111/epi.17175) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/35132632/) | Expert review; abstract and text snippets | Visually evoked seizures, photoparoxysmal responses, and risks; not universal experimental safety limits. |
| (Fisher et al., 2026, Epilepsia) | Robert S. Fisher et al. Visually-provoked seizures: Consensus of the Epilepsy Foundation Working Group | Epilepsia 67(2), 565–581; published online 2025-11-24, formally published 2026 | [DOI](https://doi.org/10.1111/epi.18702) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/41283196/) | Expert consensus; abstract | Clinical and media, public-space risk management; not a BCI individual stimulation safety protocol. |
