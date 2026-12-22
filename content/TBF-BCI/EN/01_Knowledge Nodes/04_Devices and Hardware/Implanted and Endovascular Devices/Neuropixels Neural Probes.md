---
publish: true
aliases:
  - Neuropixels
  - Neuropixels probe
  - Neuropixels 1.0
  - Neuropixels 2.0
  - Neuropixels Ultra
  - High-density CMOS silicon neural probes
title: Neuropixels Neural Probes
description: A family of high-density penetrating silicon neural probes with integrated CMOS electronics, covering site selection, analog front ends, digitization, generational specifications, motion correction, long-term animal recordings, and human intraoperative evidence.
created: 2026-12-19T06:26:15.245Z
---

# Neuropixels Neural Probes

> **In one sentence:** The Neuropixels probe is a family of high-density silicon-based extracellular recording probes developed through cross-institutional research collaboration with support from imec semiconductor technology, combining dense electrode sites, programmable channel selection, and proximal amplification, multiplexing, and digitization electronics to enable large-scale recording of neuronal population activity across multiple brain regions (Jun et al., 2017, Nature; Steinmetz et al., 2021, Science).

## Quick understanding

A Neuropixels probe distributes numerous tiny recording sites along a slender silicon shank, with recording electronics integrated in the base. Researchers can select a subset of the many physical sites to connect to simultaneously active recording channels, obtain extracellular voltage data, and then use signal processing and spike sorting to distinguish neuronal firing.

Taking the standard Neuropixels 2.0 four-shank version as an example, it has 5,120 physical recording sites but only 384 simultaneous recording channels. The 2.0 Quad Base, supplied starting in 2025, retains the 5,120-site geometry while increasing to 1,536 simultaneous recording channels. These two four-shank probes are similar in appearance and total site count but differ in parallel acquisition capability (Steinmetz et al., 2021, Science; Neuropixels, accessed 2026, NP 2.0 Quad Base).

High-density recording does not directly identify neurons near every site. Multiple sites may observe spikes from the same neuron, and a single site may record superimposed signals from multiple neurons. The number of single neurons depends on recording location, tissue, signal quality, and subsequent sorting methods; it is not equal to the number of sites or channels.

## Device definition and function

This node focuses on the named Neuropixels family, not on all silicon microelectrodes, all high-density recording devices, or clinical BCI systems. Its content covers the original 2017 research probe, the 2021 2.0 research version, the 2.0 Quad Base, Ultra, and long-shank variants for large animals.

| Object | Function and knowledge boundary |
| --- | --- |
| Physical recording site | A local conductive electrode located on the probe shank. |
| Recording channel | A simultaneously running signal-processing and data-transmission path. |
| Site-selection switch | Maps specific physical sites to channels, with constraints depending on the model. |
| Shank | The slender silicon structure carrying multiple sites and associated circuitry/interconnects. |
| Probe base | The proximal structure integrating amplification, multiplexing, digitization, and other electronics. |
| Headstage | Connects to the probe and communicates with the accompanying acquisition system; it should not be confused with the ADC on the probe base. |
| Accompanying acquisition hardware and software | Receives and stores data and provides configuration, synchronization, and other functions. |
| Spike sorting | Estimates firing events of different neurons from extracellular waveforms and other features; a downstream method. |
| Michigan-type silicon probe | A historical technical lineage of planar silicon microfabricated neural electrodes, technically related to Neuropixels; traditional passive implementations lack an equivalent on-chip channel-selection and digitization architecture. |
| Complete implanted BCI | Includes modules for neural recording, decoding, output, long-term power supply, connectivity, and safety; it is not equivalent to a Neuropixels probe. |

Source: (Jun et al., 2017, Nature; Steinmetz et al., 2021, Science; Neuropixels Central, accessed 2026, Technology).

This article discusses conventional neural recording families and does not treat them as medical devices approved for long-term human implantation. Some research probes have reference electrodes, test ports, or other features; it should not be inferred from these that they possess validated arbitrary neural-stimulation capability.

### Technical generations and development status

| Version | Representative identity | Main changes |
| --- | --- | --- |
| Neuropixels 1.0 | The probe described in the original 2017 paper by Jun et al. | Single shank, 960 sites, 384 channels, with AP and LFP bands digitized separately. |
| Neuropixels 2.0 | The 2021 paper by Steinmetz et al. | Single-/four-shank configurations, denser longitudinal site layout, lighter headstage, and broadband recording, supporting motion-correction studies. |
| Neuropixels 1.0 NHP | Large-animal variant described in official project materials | Longer shanks and more addressable sites; simultaneous channels still need to be verified for the specific model. |
| Neuropixels Ultra | Ultra-high-density version described in the formal 2025 paper by Ye et al. | Smaller recording sites and denser local sampling. |
| Neuropixels 2.0 Quad Base | Commercial variant announced by the project | Four-shank configuration, with base electronics expanded to 1,536 simultaneous channels. |
| Neuropixels NXT | R\&D project described on the official project page | As of the 2026-12-08 access, still at the prototype-testing and planning stage; not treated as a delivered commercial specification. |

Source: (Jun et al., 2017, Nature; Steinmetz et al., 2021, Science; Ye et al., 2025, Neuron; Neuropixels Central, accessed 2026, Technology; Neuropixels, accessed 2026, NP 2.0 Quad Base).

A probe of the same generation may also have differing shank counts, packaging, geometries, experimental prototypes, and commercial revisions. The specification tables below preserve the source of each paper or official page separately, without merging development versions, commercial versions, and human-study variants.

## Physical structure and operating principle

### High-density silicon microfabrication and proximal electronics

The original Neuropixels 1.0 research used a custom 130 nm CMOS process. It implemented the slender probe shank and the processing-electronics base on the same chip, with sites using porous titanium nitride (TiN) compatible with the corresponding process. The shank connects to the base through high-density thin-film interconnects and selection circuitry. Compared with passive silicon probes, proximal digitization changes the type of signal that the external cable must carry and the way channels are expanded.

| Functional module | Engineering role and limitation |
| --- | --- |
| TiN recording sites | Form the electrochemical interface with tissue; geometric area and surface morphology affect impedance. |
| Silicon shank and thin-film wiring | Maintain the relative geometry and interconnection of sites; limited by mechanics, insulation, and interconnect density. |
| Site-selection and reference circuitry | Establish recording paths according to the actually permitted mapping relationships; changing the configuration changes the sampling locations. |
| Low-noise analog front end | Amplifies extracellular voltages; input range, noise, and frequency response must be evaluated independently. |
| Analog filtering | Limits the frequency range before digitization; the structure differs across generations. |
| Multiplexing and ADC | Convert multi-channel signals into digital samples. |
| Digital output and flexible connection | Carry data, configuration, and related signals; connection integrity and timing must still be ensured. |
| Headstage and acquisition host | Provide the accompanying connection, acquisition, data transmission, and configuration management. |

Source: (Jun et al., 2017, Nature; Steinmetz et al., 2021, Science; Neuropixels Central, accessed 2026, Technology).

Jun et al. compared an active-site design with buffer amplifiers beneath the sites against an implementation without site amplifiers. In the prototypes tested, active amplification beneath the sites provided no corresponding performance advantage and had higher noise and light sensitivity. The paper's term "passive site" does not mean that the entire Neuropixels probe is a passive device: the base still contains active amplification and ADCs. "Active silicon probe" and "an active amplifier at every site" must not be treated as the same structural definition.

### Physical sites and programmable channels

Let the number of physical recording sites be $N_s$ and the number of simultaneously active recording channels be $N_c$. For the standard one-site-to-one-channel mapping mode, the number of site signals that can be acquired independently and in parallel during any one period does not exceed $N_c$. When $N_s>N_c$, a set of sites must be selected within the permitted mapping rules.

| Version and configuration | Total sites | Simultaneous recording channels |
| --- | --- | --- |
| NP 1.0 original single shank | 960 | 384 |
| NP 2.0 standard single shank | 1,280 | 384 |
| NP 2.0 standard four shank | 5,120 | 384 |
| NP 2.0 Quad Base four shank | 5,120 | 1,536 |
| NP Ultra paper version | 6,144 | 384 |

Source: (Jun et al., 2017, Nature; Steinmetz et al., 2021, Science; Ye et al., 2025, Neuron; Neuropixels, accessed 2026, NP 2.0 Quad Base).

The ratio of total physical sites to recording channels describes only one resource relationship; it cannot be inferred that all site combinations can be selected arbitrarily. The hardware switch network and grouping scheme constrain accessible geometries. Switching sites can extend the sampling range across time periods, but data recorded at different times cannot be interpreted as an all-site recording at a single moment.

Steinmetz et al. (2021) also studied connecting multiple sites into the same channel to extend the observation range for neurons with large spikes. This scheme cannot treat each site in a mixed signal as an independent measurement channel, and its applicability depends on the signal and processing conditions described in the original paper.

### Electrode impedance and voltage recording

Neuropixels measures extracellular potential relative to a reference. The geometry and microstructure of the TiN surface affect the effective electrochemical area and frequency-dependent impedance. In a simplified single-ended linear model, the voltage division at the recording input can be expressed as:

$$
H(f)=\frac{Z_{\mathrm{in}}(f)}{Z_{\mathrm{elec}}(f)+Z_{\mathrm{in}}(f)}
$$

where $Z_{\mathrm{elec}}$ is the simplified electrode source impedance, $Z_{\mathrm{in}}$ is the recording input impedance, both in Ω, and $H$ is a dimensionless complex transfer ratio. True differential recording, referencing, cabling, and tissue structure are more complex; this expression serves only to explain the influence of electrode impedance and input loading on signal amplitude and phase.

If two input-referred noise sources are uncorrelated within a given frequency band, the total root-mean-square noise can be approximated by the root of the sum of squares:

$$
v_{\mathrm{n,total}}=\sqrt{v_{\mathrm{n,elec}}^2+v_{\mathrm{n,amp}}^2}
$$

The quantities are expressed in the same units (e.g., µV RMS) and frequency band. This does not apply to unprocessed correlated noise or to cases where physiological background activity is treated directly as independent electronic noise. Ye et al. (2025) discuss, in the STAR Methods probe-noise model, the relationship among impedance, input loading, and noise after electrode area reduction.

In vivo recordings may also involve background activity from other neurons, movement, electromagnetic interference, and reference changes. Input-referred noise in saline, noise from channels containing only amplification, and background noise estimated from in vivo data do not have the same statistical meaning.

### Spatial geometry and single-neuron recording

Extracellular action potentials can appear with different amplitudes and waveforms at multiple adjacent sites. Dense sites provide more spatial observations of the same neural source, supporting the separation of overlapping firings and the estimation of relative position. But site area and spacing do not directly define the true spatial resolution for neurons.

NP 1.0 uses a staggered site geometry; NP 2.0 arranges sites in two longitudinally aligned columns, facilitating relative-motion estimation based on site sequences; NP Ultra further uses small-area, high-density sites, making local spatial waveform sampling denser. Different geometries correspond to different longitudinal coverage under simultaneous-channel limits, and task suitability cannot be judged by site count or pitch alone (Jun et al., 2017, Nature; Steinmetz et al., 2021, Science; Ye et al., 2025, Neuron).

### Frequency bands, sampling, and data volume

The original NP 1.0 version split each recording channel's signal into an action-potential-related AP band and an LFP band, amplifying and digitizing them separately. The version described in the NP 2.0 paper uses a single broadband data stream, with the corresponding frequency components obtained by downstream processing. The two structures differ in hardware filtering, quantization, and storage.

The Nyquist frequency for ideal uniform sampling is $f_s/2$, where $f_s$ is the sampling rate (S/s). The actually usable frequency band is also determined by analog front-end filtering, anti-aliasing performance, input state, and digital processing. A sampling rate of 30 kS/s does not mean that the entire 0–15 kHz signal can be recorded without distortion, nor does it mean that the single-neuron firing rate is 30 kHz.

If each channel is sampled at $f_s$ and each sample is represented by $b$ bits, the ideal raw sample rate for $N_c$ channels is:

$$
R_{\mathrm{raw}}=N_c f_s b
$$

in bit/s. Multi-band data streams should be calculated separately and then summed; the actual bus data rate, file word length, metadata, synchronization channels, and protocol overhead can make the on-disk rate different.

Taking the 14-bit, 384-channel, 30 kS/s example described in the 2021 NP 2.0 paper, the pure sample data rate is 161.28 Mbit/s (calculated), consistent with the approximately 161.3 Mbit/s reported in the paper. The paper also reports an on-disk data rate of about 23 MB/s; the two have different measurement boundaries and cannot be interchanged directly (Steinmetz et al., 2021, Science, Methods). The bit width, gain, and file format of actual commercial versions must be based on the corresponding model and acquisition-system documentation, not automatically inferred from the paper's prototype.

### Motion correction and long-term stability

Relative movement between the probe and brain tissue can cause changes in the amplitude and waveform of spikes at adjacent sites. A high-density, regular site layout can provide spatial information for downstream motion estimation. The NP 2.0 research combined its site arrangement with software methods to demonstrate the possibility of tracking the same neuron across months.

Motion correction is an algorithm that uses recorded data to estimate and correct relative displacement; it is not a probe capability to actively immobilize neurons. Excessive motion, signal loss, waveform changes across channels, tissue-state changes, or algorithmic error can still make neuronal identity impossible to maintain reliably. The continued presence of detectable firing, stability of firing rates in a brain region, stability of the number of sorted units, and cross-day matching of the same neuron are different levels of evidence (Steinmetz et al., 2021, Science; Ye et al., 2025, Neuron).

## Key technical specifications and performance

### Neuropixels 1.0: the original 2017 research

| Parameter or metric | Value/range and unit | Model and test conditions | Nature of value | Source |
| --- | --- | --- | --- | --- |
| Fabrication process | 130 nm CMOS | Original research design | Research structure | (Jun et al., 2017, Nature) |
| Shank count and length | 1 shank, 10 mm | Original design | Research geometry | Ibid. |
| Shank cross-section | 70 × 20 µm | As described in the paper | Research geometry | Ibid. |
| Site count/channel count | 960/384 | Selectable-site version | Research configuration | Ibid. |
| Site material and size | Porous TiN, 12 × 12 µm | Original research device | Research structure | Ibid. |
| Site geometry | 4 staggered columns, nearest-neighbor center distance 25 µm | Text related to Figure 1 | Research geometry | Ibid. |
| AP band and sampling rate | 300 Hz–10 kHz; 30 kS/s | Original recording chain | Research specification | Ibid. |
| LFP band and sampling rate | 0.5–1000 Hz; 2.5 kS/s | Original recording chain | Research specification | Ibid. |
| ADC resolution | 10 bit | Split-band digitization | Research specification | Ibid. |
| AP-band noise | 5.1 ± 0.6 µV RMS | Saline, 384 sites; mean ± SD | Research measurement | Ibid., Figure 1d |
| Site impedance | 149 ± 6 kΩ | Saline, 1 kHz; mean ± SD, 384 sites | Research measurement | Ibid., Figure 1e |
| On-chip base | 6 × 9 mm | Same chip as the shank | Research geometry | Ibid. |

The 2026 Neuropixels Central project page describes the original single-shank 1.0 as discontinued and gives a 70 × 24 µm shank cross-section, differing from the 70 × 20 µm of the 2017 paper. The versions and dimensional conventions of the two sources have not been fully reconciled, so they are preserved separately and not spliced into the specification of a single revision. The discontinuation statement applies only to the original 1.0 model indicated officially and does not automatically extend to NHP, Ultra, or other variants based on 1.0 technology (Neuropixels Central, accessed 2026, Technology).

The 25 µm nearest-neighbor center distance and the 20 µm 1.0 longitudinal pitch used in the comparison in the 2.0 paper are also not distance metrics in the same direction; a source contradiction cannot be claimed on the basis of the two numbers alone.

### Neuropixels 2.0: the 2021 research version

| Parameter or metric | Value/range and unit | Model and test conditions | Nature of value | Source |
| --- | --- | --- | --- | --- |
| Single-/four-shank site count | 1,280/5,120 | Two standard NP 2.0 versions | Research configuration | (Steinmetz et al., 2021, Science) |
| Simultaneous recording channels | 384 | Per standard probe, single or four shank | Research specification | Ibid. |
| Shank length and cross-section | 10 mm; 70 × 24 µm | Probe shank described in the paper | Research geometry | Ibid., Methods |
| Site size and material | 12 × 12 µm; porous TiN | Same version | Research structure | Ibid. |
| Longitudinal site center distance | 15 µm | Sites in the same column | Research geometry | Ibid. |
| Center distance between the two columns | 32 µm | Two columns of sites per shank | Research geometry | Ibid. |
| Center distance between shanks | 250 µm | Four-shank version | Research geometry | Ibid. |
| Site impedance | 148 ± 8 kΩ | 1 kHz; value reported in the paper | Research measurement | Ibid. |
| Broadband recording range and sampling | 0.5 Hz–10 kHz; 30 kS/s | Paper version | Research specification | Ibid. |
| ADC and data stream | 14 bit | Version explicitly reported in the 2021 paper | Research specification | Ibid. |
| AP-band channel noise | 7.2 µV RMS | Excluding electrode noise; 300 Hz–10 kHz measurement convention | Research measurement | Ibid. |
| AP-band total input-referred noise | 8.2 µV RMS | Including electrode noise; 300 Hz–10 kHz | Research measurement | Ibid. |
| Average crosstalk | 0.35%/1.51% | 1 kHz, single-/four-shank versions | Research measurement | Ibid. |
| Base power consumption | 36.5 mW | 2021 paper base | Research specification | Ibid. |
| In-brain shank temperature rise | Below 1°C | Thermal behavior of the in-brain shank as reported by the authors | Research reported value | Ibid. |
| Probe assembly mass | 0.19 g | Including shank, base, PCB, and flex cable | Research specification | Ibid. |
| Combined mass of two probes and headstage | About 1.1 g | Two probes and one headstage | Research specification | Ibid. |

Specific values such as 14 bit, power consumption, noise, and gain in the paper are bound only to that research version. The official NP 2.0 product page confirms the single-/four-shank configurations and site counts, but this review did not verify item by item the bit depth, hardware revisions, and test modes of all commercial datasheets; the table above is not called a general product specification for all current models.

The 5.1 µV RMS of NP 1.0 saline Figure 1d and the 7.2 µV RMS of NP 2.0 excluding electrode noise do not have the same measurement boundary. To compare the electronics noise of the two generations, one should use the same measurement convention and corresponding prototypes within the same paper, rather than calculating an improvement or degradation ratio directly from two heterogeneous values.

### Neuropixels Ultra: the 2025 paper version

| Parameter or metric | Value/range and unit | Model and test conditions | Nature of value | Source |
| --- | --- | --- | --- | --- |
| Physical sites | 6,144 | 768 rows × 8 columns | Research configuration | (Ye et al., 2025, Neuron) |
| Simultaneous recording channels | 384 | NP Ultra paper version | Research configuration | Ibid. |
| Single-site size | 5 × 5 µm | TiN sites | Research geometry | Ibid. |
| Adjacent-site center distance | 6 µm | Grid geometry | Research geometry | Ibid. |
| Site array extent | About 4.6 mm × 48 µm | Spatial coverage described in the paper | Research geometry | Ibid. |
| Self-referenced saline noise difference | 0.26 µV | Compared with NP 1.0, RMS; 95% CI 0.19–0.34 µV | Research statistics | Ibid., Figure 1G |
| In vivo noise estimate | 10.5/12.67 µV | NP 1.0/NP Ultra, MAD-based estimates for low-activity channels | Research measurement | Ibid. |

Although the dense sites in this study had higher single-channel noise, increasing the spatial sampling of the same spike improved some recording and sorting metrics. The saline RMS and in vivo MAD-based estimates here are different, and the two statistics are not compared directly.

The official project page also describes an earlier UHD project that produced an 8 × 816-site (6,528-site) geometry; this number corresponds to a different account and version from the 6,144 sites of Ye et al. (2025), and the two are not unified into one specification. This article takes the formal paper's NP Ultra research version as its main subject; complete specification documents for all early UHD revisions were not obtained (Neuropixels Central, accessed 2026, Technology).

### Neuropixels 2.0 Quad Base and NHP variants

| Parameter or metric | Value/range and unit | Model and test conditions | Nature of value | Source |
| --- | --- | --- | --- | --- |
| Quad Base shank count and length | 4 shanks, 10 mm | Official NP 2.0 QB | Vendor/project nominal | (Neuropixels, accessed 2026, NP 2.0 Quad Base) |
| QB physical sites | 5,120 | Same model | Vendor/project nominal | Ibid. |
| QB simultaneous recording channels | 1,536 | 384 channels per shank | Vendor/project nominal | Ibid.; (Neuropixels Central, accessed 2026, Technology) |
| NHP 25 mm variant | 2,496 sites | 1.0 NHP project long-shank type | Project specification | (Neuropixels Central, accessed 2026, Technology) |
| NHP 45 mm variant | 4,416 sites | 1.0 NHP project long-shank type | Project specification | Ibid. |
| NHP simultaneous recording channels | 384 | Related variants described by the project | Project specification | Ibid. |

The project page states that the QB has been supplied since August 2025. This review checked the product page and project status but did not obtain complete noise, thermal, power-supply, and reliability test reports for specific order versions. For NHP long-shank probes, human indications, tissue safety, or targeting depth are not inferred from shank length and site count.

## Interfaces and conditions of use

- **Electrode and tissue interface:** Verify the shank count, site geometry, materials, reference, and applicable research environment for the specific probe. Different probe geometries, brain-tissue states, and movement conditions affect recording.
- **Hardware connection interface:** Record the corresponding versions of probe, headstage, flex cable, acquisition hardware, and firmware. Different Neuropixels generations and variants cannot be presumed compatible in headstage or other accessories based on appearance.
- **Acquisition system:** Official project materials list PXIe acquisition cards and supporting hardware such as OneBox, as well as acquisition software such as SpikeGLX and Open Ephys; actual channel capability and interfaces must be confirmed according to device version.
- **Calibration:** Project documentation states that probes have calibration files corresponding to their serial numbers; preserve the actual calibration, gain, acquisition version, and conversion convention, and avoid treating raw digital counts directly as true voltage.
- **Reference and timing:** Preserve reference configuration, site mapping, device timestamps, sampling rate, and auxiliary synchronization events. EEG samples, task behavior, stimulus requests, and real physical outputs should have a well-defined temporal relationship.
- **Signal processing:** Preserve raw data, filtering, bad channels, configuration changes, and spike-sorting quality information; keep actual site geometry, data channels, and inferred neuronal positions recorded separately.
- **Mechanical and environmental:** Verify fixation and protection structures, abnormal movement during recording, probe integrity, and the electromagnetic environment. Human use must follow the corresponding approved research protocol; ordinary research models must not be used directly for clinical implantation.

Source: (Steinmetz et al., 2021, Science; Neuropixels Central, accessed 2026, Technology; Chung et al., 2026, J. Neurosurg.). This article does not provide surgical implantation, human handling, probe grinding, device modification, or clinical use procedures.

## Relationship to brain–computer interfaces

Neuropixels primarily serves high-density neural signal readout. Its multi-site and multi-channel architecture can provide data for research on neural population coding, behavior-related neural dynamics, multi-region coordination, and motor-intent decoding. It does not itself perform clinical intent decoding, control of external actuators, or energy management for long-term implanted systems.

| BCI-related use | Observations provided by the probe | Requires independent validation |
| --- | --- | --- |
| Single-unit and multi-unit activity studies | Extracellular spike-related voltages and spatial waveforms | Sorting quality, neuronal identity, and long-term stability. |
| Local field potential studies | Extracellular potentials in the corresponding frequency band | Reference, filtering, tissue origin, and volume conduction. |
| Multi-region neural coding studies | Population activity across depths and different shanks | Anatomical localization, parallel sampling, and task relationship. |
| Neural decoding development | High-throughput neural population data | Independent testing, online performance, and cross-session generalization. |
| Implanted BCI translation research | High-density electrode and proximal electronics technology | Long-term human materials, packaging, connectivity, safety, and clinical usability. |

Source: (Jun et al., 2017, Nature; Steinmetz et al., 2021, Science; Paulk et al., 2022, Nat. Neurosci.; Chang et al., 2026, bioRxiv).

Animal neural coding/decoding and real human closed-loop BCI have different evaluation goals. A high channel count can provide more simultaneous observations, but does not necessarily increase decoding accuracy, information transfer rate, clinical functional recovery, or safety proportionally. Actual performance also depends on the independent information in the signal, individual neural activity, the task, the algorithm, and the use environment.

## Performance validation and research evidence

### The original 2017 high-density neural population recording

Jun et al. (2017) used two probes in awake mice and simultaneously isolated 741 putative single neurons across five brain structures. This number comes from the specific experiments and subsequent spike sorting in the paper, not from a recording yield guaranteed by a single probe. The authors also reported high-quality recordings lasting more than eight weeks in a chronic rat implantation study and presented a 153-day recording case in one mouse.

The study demonstrated that integrated probes can support large-scale multi-region animal recording; it does not mean that each electrode corresponds to one neuron, nor that the identity of the same neuron was maintained throughout the 153 days. A case in which the device was still functional when recording was terminated cannot be interpreted as a maximum lifetime (Jun et al., 2017, Nature, Figures 3–4 and Extended Data Figure 9).

### The 2021 NP 2.0 chronic recording and motion-correction study

| Parameter or metric | Value/range and unit | Model and test conditions | Nature of value | Source |
| --- | --- | --- | --- | --- |
| Scale of chronic implantation study | 21 implantations, 6 laboratories | Mice and rats | Research sample | (Steinmetz et al., 2021, Science) |
| Successfully recorded continuously until experiment end | 20/21 | Termination decided by experimenters | Research observation | Ibid. |
| Long-term individual case | Up to 309 d | Three implantations in one laboratory all recorded beyond 150 d | Research observation | Ibid. |
| Same-neuron tracking | Beyond 2 months | Probe geometry combined with motion-correction methods | Research finding | Ibid. |
| Results related to reuse of recoverable probes | 7/8 recovered in working condition | Using a dedicated device suitable for recovery | Research observation | Ibid. |

The chronic study demonstrates the feasibility of long-term stable recording, but experiment end does not equal device failure. The 21 implantations and 24 recordings should not be treated directly as the same statistical unit. Cross-month neuron-tracking results depend on the algorithms, quality criteria, and data conditions used; they cannot guarantee that all recorded units can be tracked long-term.

### The 2025 Ultra high-density local sampling study

Ye et al. (2025) compared the effects of smaller, denser electrode sites on recording and sorting. Within their data and processing framework, the study reported gains in spike detection and identification from dense spatial sampling, while preserving the engineering cost of increased impedance and noise from smaller electrodes. Specific noise statistics are given in the specification table.

The paper used DARTsort suited to dense spatial recording and included analyses that resampled recorded data or simulated different geometries. Real-device recordings, simulated downsampling comparisons, and algorithmic contributions should be understood separately; the overall improvement cannot be attributed entirely to a single site size, nor can the results be generalized to all brain regions, animals, and sorting software. This article reviewed Figure 1, the main text, and relevant STAR Methods content (Ye et al., 2025, Neuron).

### The 2026 Quad Base population behavior study: preprint evidence

Chang et al. (2026) reported on bioRxiv a 3,072-channel mouse recording using two Quad Base probes, studying goal-directed licking action sequences and population activity across more than 20 brain regions. The study used channel subsampling to compare a standard NP 2.0-style configuration and reported the value of increasing simultaneous channels for discovering some population dynamics structures.

This is preprint evidence obtained as of the 2026-12-08 search and is not marked as a peer-reviewed formal paper. 3,072 is the total number of simultaneously active channels of two probes, not the number of neurons; the data-subsampling analysis is not equivalent to an independent randomized controlled trial using real standard NP 2.0 devices. This article does not treat the preprint results as clinical validation or as a conclusion that has passed TBF evidence admission (Chang et al., 2026, bioRxiv).

### Human intraoperative studies

Paulk et al. (2022) reported using Neuropixels variants during human neurosurgery and obtained more than 200 well-isolated cortical single units simultaneously. The study showed that high-density silicon probes can acquire neuronal population activity under specific human intraoperative research conditions. This is not continuous home use, chronic full implantation, or a clinical neuroprosthesis trial (Paulk et al., 2022, Nat. Neurosci.).

The intraoperative safety case series by Chung et al. was published online in August 2025 and formally in January 2026. The study reported intraoperative recordings in 56 consecutive patients and retained adverse engineering outcomes such as recording failures and device breakage.

| Parameter or metric | Value/range and unit | Model and test conditions | Nature of value | Source |
| --- | --- | --- | --- | --- |
| Study patients | 56 | Consecutive case series undergoing craniotomy for resection | Research sample | (Chung et al., 2026, J. Neurosurg.) |
| Probe breakage | 3 events | All within the first 6 cases; broken parts retrieved | Research observation | Ibid. |
| Failure to obtain at least one putative single unit | 9/56 (16.1%) | 6 cases attributed to electrical noise, 3 with no detected spikes | Research observation | Ibid. |
| Medical/neurological and surgical complications, etc. | No related outcomes listed in the abstract were observed | This case series and its observation convention | Research observation | Ibid. |

In that study the probe was located in tissue planned for resection, a special intraoperative environment; the results cannot be extrapolated to long-term implantation in preserved tissue. Not observing a certain class of complications does not mean its true risk is zero; a 56-case series also cannot establish a safety advantage over other electrodes. The unit of the cross-sectional dimension in the abstract is questionable, and this node does not adopt that value as a specification.

### Evidence and validation hierarchy

| Level | Object evaluated | Insufficient to prove alone |
| --- | --- | --- |
| Device bench | Impedance, noise, gain, crosstalk, power consumption | In vivo recording yield and safety. |
| Acute animal recording | Neural activity at specific sites and under specific tasks | Long-term stability. |
| Chronic animal studies | Functional persistence, motion correction, and recording quality | Evidence of long-term human implantation. |
| Human intraoperative studies | Short-term recordings and observed events in specific surgical settings | Chronic clinical BCI outcomes. |
| Behavioral decoding and online closed loop | Performance of specific tasks and systems | Independent clinical efficacy of the probe itself. |

Source: (Jun et al., 2017, Nature; Steinmetz et al., 2021, Science; Ye et al., 2025, Neuron; Chung et al., 2026, J. Neurosurg.).

## Safety, reliability, and limitations of applicability

| Risk or limitation | Engineering and biological significance |
| --- | --- |
| Silicon shank brittleness and breakage | Geometry, mechanical load, and relative movement can affect integrity; breakage events have been reported in a human intraoperative case series. |
| Tissue penetration and long-term interface changes | Chronic animal recording cannot prove the absence of long-term risk to human tissue. |
| Relative movement and unit drift | Affects waveforms, site positions, and neuronal identity; motion correction cannot recover all lost information. |
| Site and electronics noise | Related to electrode impedance, front end, bandwidth, and reference; dense sites carry independent noise costs. |
| Electromagnetic, optical, and movement interference | Affects extracellular recording; digital output does not eliminate interference prior to the ADC. |
| Electronics thermal load | Base and shank power consumption and tissue temperature rise must be evaluated for the specific device and cannot be generalized. |
| High-throughput data and configuration errors | Errors in site mapping, timing, data format, or bad channels affect result interpretation. |
| Long-term packaging and connectivity constraints | Research probes and headstages cannot be directly regarded as having evidence of long-term human full-implant hermeticity, power supply, and reliability. |
| Levels of research evidence | Animals, intraoperative case series, vendor specifications, and preprints support different claims respectively. |

Source: (Steinmetz et al., 2021, Science; Ye et al., 2025, Neuron; Chung et al., 2026, J. Neurosurg.).

This node has not obtained complete technical manuals, current regulatory labels, or human long-term implantation material and safety test data for all commercial hardware revisions. Human intraoperative use or availability from a research project cannot be used to conclude that a device is approved as a long-term clinical BCI. The specific research version, human study protocol, and permitted uses must be verified independently.

## References

| In-text citation | Author/institution, year, and title | Journal/release information | DOI/stable link | Nature of source | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Jun et al., 2017, Nature) | James J. Jun et al. Fully integrated silicon probes for high-density recording of neural activity | Nature 551, 232–236 | [DOI](https://doi.org/10.1038/nature24636) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC5955206/) | Original device and animal study; main text and figure fragments | 1.0 structure, frequency bands, noise, impedance, and animal recordings; not applied to other revisions. |
| (Steinmetz et al., 2021, Science) | Nicholas A. Steinmetz et al. Neuropixels 2.0: A miniaturized high-density probe for stable, long-term brain recordings | Science 372(6539), eabf4588 | [DOI](https://doi.org/10.1126/science.abf4588) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC8244810/) | Original device and chronic animal study; main text and Methods | 2.0 geometry, 14-bit paper version, noise, power consumption, long-term recording, and motion correction. |
| (Ye et al., 2025, Neuron) | Zhiwen Ye, Andrew M. Shelton et al. Ultra-high-density Neuropixels probes improve detection and identification in neuronal recordings | Neuron 113(23), 3966–3982.e12; 2025-12-03 | [DOI](https://doi.org/10.1016/j.neuron.2025.08.030) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12981004/) | Original research; main text, Figure 1, STAR Methods | Ultra's 6,144 sites, noise comparison, and high-density spatial sampling; early UHD specifications not merged. |
| (Neuropixels Central, accessed 2026, Technology) | Neuropixels Central. Technology | Project technology page, accessed 2026-12-08 | [Official website](https://www.neuropixelscentral.org/technology) | Official project documentation | Status of generations and NHP, UHD, QB, NXT; headstage, calibration, and acquisition systems; dynamic content. |
| (Neuropixels, accessed 2026, NP 2.0 Quad Base) | Neuropixels. Neuropixels 2.0 Quad Base | Official model page, accessed 2026-12-08 | [Official website](https://www.neuropixels.org/probe2-0-qb-multi-shank) | Project/vendor materials | QB four shanks, 5,120 sites, and 1,536 channels; not human safety validation. |
| (Chang et al., 2026, bioRxiv) | Yi-Ting Chang et al. Neuropixels 1536 Channel Quad Base probe reveals brain-wide communication underlying flexible sensorimotor sequences | bioRxiv, 2026-07-27, v1 | [DOI](https://doi.org/10.64898/2026.07.23.740388) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/42619718/) | Preprint; abstract and main-text fragments | Two QBs, 3,072 channels, and animal population study; peer review unconfirmed, evidence admission pending human judgment. |
| (Paulk et al., 2022, Nat. Neurosci.) | Angelique C. Paulk et al. Large-scale neural recordings with single neuron resolution using Neuropixels probes in human cortex | Nature Neuroscience 25, 252–263 | [DOI](https://doi.org/10.1038/s41593-021-00997-0) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/35102333/) | Human intraoperative study; formal abstract | More than 200 single units recorded intraoperatively; not chronic human BCI. |
| (Chung et al., 2026, J. Neurosurg.) | Jason E. Chung et al. Experience and safety of intraoperative Neuropixels: a case series of 56 patients | Journal of Neurosurgery 144(1), 63–73; online 2025-08-29, 2026 volume/issue | [DOI](https://doi.org/10.3171/2025.4.JNS241162) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/40882239/) | Human intraoperative case series; abstract | 56 cases, breakage and recording failures, observed outcomes; tissue planned for resection, questionable abstract dimension unit not adopted. |
