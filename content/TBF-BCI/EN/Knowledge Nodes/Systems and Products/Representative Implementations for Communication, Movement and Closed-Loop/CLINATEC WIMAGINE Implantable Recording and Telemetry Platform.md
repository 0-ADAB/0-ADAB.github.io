---
publish: true
aliases:
  - WIMAGINE
  - Wireless Implantable Multi-channel Acquisition system for Generic Interface with Neurons
title: CLINATEC WIMAGINE Implantable Recording and Telemetry Platform
description: An epidural cortical EEG recording platform developed by CEA/Leti and CLINATEC, integrating implantable multichannel acquisition, inductive power supply, wireless telemetry, and an external base station to support long-term neural recording and brain-computer interface research.
created: 2026-12-19T06:26:15.406Z
---

# CLINATEC WIMAGINE Implantable Recording and Telemetry Platform

> **One-line introduction:** WIMAGINE is a wireless epidural electrocorticography (ECoG) acquisition platform for long-term neural recording and brain-computer interface (BCI) research, digitizing signals recorded by implanted electrodes and transmitting them to an external computer (Mestais et al., 2015, IEEE TNSRE).

## Quick Understanding

WIMAGINE's implanted end sits at a cranial opening with recording contacts facing the dura. External equipment provides inductive power and receives digitized signals. The implanted end needs no percutaneous wire connection to a computer, but recording still depends on external supporting equipment. The platform provides neural data and is not equivalent to a complete motor-function restoration system containing movement decoding, an exoskeleton, or a spinal cord stimulator (Mestais et al., 2015, IEEE TNSRE; Sauter-Starace et al., 2019, Front Neurosci).

## System Identity and Design Goals

- **Name:** WIMAGINE; the English expansion is in the YAML aliases, based on the 2019 animal-study abstract.
- **Developing organizations:** research teams of the French Alternative Energies and Atomic Energy Commission (CEA), Leti, CLINATEC, and Université Grenoble Alpes.
- **Design goal:** to acquire cortical surface electrical activity over the long term, providing wireless recording capability for neural monitoring and BCI research.
- **Knowledge scope:** implantable recorder, external power and telemetry link, base station, and recording software. Downstream movement decoding and execution devices are described only as application interfaces.
- **Version scope:** based on specific configurations in the 2015 engineering design report, 2019 animal validation, and 2019–2023 public human studies. These documents are not treated as a complete specification for a single firmware version, nor is coverage of all subsequent iterations through 2026-12-08 claimed.

Source: (Mestais et al., 2015, IEEE TNSRE; Sauter-Starace et al., 2019, Front Neurosci; Larzabal et al., 2021, J Neural Eng; Lorach et al., 2023, Nature).

## System Architecture and Key Components

| Module or specification | Function/parameter and unit | Corresponding version and conditions | Source |
| --- | --- | --- | --- |
| Recording array | 64 recording contacts and 5 reference contacts per implant | 2019 animal platform and 2023 human configuration | (Sauter-Starace et al., 2019, Front Neurosci; Lorach et al., 2023, Nature) |
| Electrode material and spacing | Platinum-iridium alloy (90:10), contact spacing 4 and 4.5 mm | Described in animal and human studies | Ibid. |
| Contact diameter | 2.3 mm in the animal paper; 2 mm in the 2023 human paper | Original definitions of each paper retained; reason for the difference not verified | Ibid. |
| Implant packaging | Titanium shell, 50 mm diameter; thickness about 7–12 mm (human paper); 7.5–12 mm in the animal paper | Corresponding to each study's description, respectively | Ibid. |
| Neural acquisition electronics | Application-specific integrated circuit (ASIC), supporting multichannel amplification and digitization; selectable gain and sampling frequency | Engineering design | (Mestais et al., 2015, IEEE TNSRE; Lorach et al., 2023, Nature) |
| Input equivalent noise | Below 1 μV RMS within 0.5–300 Hz; the 2023 paper describes below 0.7 μV RMS | Engineering design summary and human-paper Methods; not in-vivo signal amplitude | Ibid. |
| Inductive power | 13.56 MHz; engineering design report power capability up to 100 mW | Wireless-link capability, not measured continuous implant power consumption | (Mestais et al., 2015, IEEE TNSRE) |
| Wireless telemetry | Medical implant communication service (MICS) band, 402–405 MHz | Data transmission to an external base station | (Sauter-Starace et al., 2019, Front Neurosci) |
| External recording end | Custom base station, telemetry and power antennas, computer; animal experiments used WISCI recording software | 2019 animal experiment, Fig. 2 | Ibid. |

### Actual Acquisition and Transmission Configurations

| Study | Actual acquisition/transmission configuration per implant | Notes |
| --- | --- | --- |
| 2012 engineering prototype | 32/64 channels, 1 kHz/channel, 12 bit | Prototype described in an early conference abstract, not representing later human versions (Charvet et al., 2012, EMBC) |
| 2019 sheep experiment | One group of 16 channels, 976 Hz, 12 bit, four groups recorded in sequence | In the about 250 kb/s wireless mode, each group was recorded for 3 min; this cannot be read as 64 channels transmitted simultaneously (Sauter-Starace et al., 2019, Front Neurosci), Signal Recording |
| 2023 brain–spine interface human study | 32/64 channels, 586 Hz/channel; 64 transmitted channels bilaterally in total | Limited by wireless bandwidth (Lorach et al., 2023, Nature), Methods |

The number of recording contacts, the number of usable acquisition channels, and the number of simultaneously transmitted channels should be recorded separately. Complete firmware, data-packet format, and all optional sampling modes were not obtained, so the unreported maximum synchronous channel count is not inferred.

## Data and Control Flow

1. The external power antenna forms an inductive coupling with the implanted end, providing the energy needed for operation.
2. Epidural contacts acquire cortical electrical activity, and the acquisition electronics perform amplification and digitization.
3. Recording channels and sampling configuration are selected according to the specific study settings, and digital data are sent by wireless telemetry to an external base station.
4. The base station connects to a computer and the recording software receives data; downstream applications separately perform feature extraction, decoding, and execution control.

Source: (Mestais et al., 2015, IEEE TNSRE; Sauter-Starace et al., 2019, Front Neurosci; Lorach et al., 2023, Nature).

WIMAGINE described in this node is a recording system, and the cited studies did not demonstrate that it itself can write artificial sensation into cortex. A feedback control loop formed by external execution devices or other implanted stimulators is not part of WIMAGINE's own recording function.

## Actual Validation and System Performance

### Engineering Validation

The 2015 engineering paper was formally published in IEEE Transactions on Neural Systems and Rehabilitation Engineering (published online ahead of print in 2014). The selectable gain and sampling frequency, input noise, and wireless power metrics in the abstract were verified; the full text was not obtained in this round, so detailed test results such as temperature rise, bit error rate, and packaging lifetime are not supplied (Mestais et al., 2015, IEEE TNSRE).

### 2019 Large-Animal Long-Term Validation

Two adult sheep each received one recorder implant, with observation planned for about 300 days. Awake resting recordings were performed weekly, and somatosensory evoked potential (SSEP) experiments were regularly conducted. The second sheep stopped recording and had the implant removed on day 135 because an accidental impact displaced the device, so it cannot be said that both devices recorded completely for ten months.

Effective bandwidth (EBW) during the valid observation period was about 230 Hz in both animals; bandwidth dropped markedly in the second animal after displacement. The study also found some declines in high-frequency signal power and signal-to-noise ratio. Effective bandwidth is a metric derived from signal and noise spectral estimates and is not equal to sampling rate or electronic filter cutoff frequency. SSEP recordings showed phase reversal consistent with localization of sensory-motor cortex.

Source: (Sauter-Starace et al., 2019, Front Neurosci), Methods, Results, Figs. 7–9. The animal sample size is limited, so human device failure rates cannot be estimated from it.

### 2021 Human Long-Term Signal Stability

Two participants with tetraplegia received bilateral implantation in June 2017 and November 2019, respectively. Resting data were collected before BCI experiments, with observation periods of 32 months and 14 months.

| Assessment item | Result supported by the abstract |
| --- | --- |
| Root-mean-square amplitude (RMS), band power (BP), signal-to-noise ratio (SNR) | Some decline over time |
| Effective bandwidth (EBW), spectral edge frequency (SEF) | Relatively stable |
| Motor-imagery time-frequency representation | Clear task discriminability still observed one month and two years after surgery |

Source: (Larzabal et al., 2021, J Neural Eng), Abstract. Only the abstract was verified in this round; slopes of each metric, statistical significance, channel-level missing data, and complete adverse-event records were not obtained, so corresponding values are not given. The observation period does not mean continuous daily operation, nor is it a guaranteed device lifetime.

## Application and Translation Status

| Research implementation | WIMAGINE's role | Evidence boundary |
| --- | --- | --- |
| 2019 four-limb exoskeleton brain-control study | Provided bilateral epidural ECoG data | Human proof of concept; exoskeleton control results belong to the complete research system (Benabid et al., 2019, Lancet Neurol), Abstract |
| 2023 brain–spine interface | Provided movement-related cortical signals for downstream system decoding | The recorder is not equivalent to a spinal cord stimulator or a complete walking-restoration system (Lorach et al., 2023, Nature), Methods |

The 2015 paper abstract describes design work oriented to requirements for Class III active implantable medical devices (AIMD). The 2019 animal paper also reports clinical-study preparation and design validation. The above information cannot replace a regulator's marketing authorization document. This node does not judge current commercial supply, certification, or trial-registration status.

## Safety, Reliability, and Applicability Limits

- **Surgery and tissue reaction:** Epidural placement does not mean non-invasive. The 2019 animal paper's Figs. 10–11 report dural thickening, calcification, and glial and immune-cell responses in the implanted coverage area; absence of tissue changes cannot be concluded from the abstract's general safety description. The units of the dural-thickness value on the original paper's web page are questionable, so this round does not reproduce that value.
- **Mechanical stability:** The same animal experiment recorded impact, displacement, and signal degradation, indicating that mechanical fixation and electrode contact have real effects on recording (Sauter-Starace et al., 2019, Front Neurosci), Results.
- **Long-term recording:** Human observation supports long-term recording feasibility for specific participants, but is insufficient to give population risk rates or a guaranteed lifetime (Larzabal et al., 2021, J Neural Eng), Abstract.
- **Operating conditions:** Depends on external power and telemetry equipment; different studies used different channel configurations. Complete wireless-link packet-loss rate, end-to-end latency, information security, maintenance intervals, and a summary of human adverse events have not been sufficiently verified, so definite metrics are not supplied.

## Version Evolution and Reproduction Materials

The 2012 conference paper records the early electronics prototype; the 2015 engineering paper reports an integrated recorder oriented to long-term clinical research; the 2019 animal paper publishes long-term validation methods; the 2021 study provides human signal-stability evidence; and the 2023 human study's Methods provides the acquisition configuration when integrating a brain–spine interface. A paper's publication year is not a hardware version number.

The 2019 open-access full text's Figs. 1, 2, and 7–11 can be used to check structure, external equipment, signal evaluation, and histological evidence. This round did not obtain its supplementary materials item by item, nor verify the public status of complete manufacturing drawings, firmware, recording-software source code, or raw data; complete reproduction is not claimed.

## References

| In-text citation | Author/institution, year, and title | Journal/publication information | DOI/stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Charvet et al., 2012, EMBC) | Charvet et al. A wireless 64-channel ECoG recording electronic for implantable monitoring and BCI applications: WIMAGINE. | IEEE EMBC, 2012 | [PubMed 23366009](https://pubmed.ncbi.nlm.nih.gov/23366009/) | Original engineering conference paper | Abstract verified; early prototype acquisition configuration |
| (Mestais et al., 2015, IEEE TNSRE) | Mestais, C. S., Charvet, G., Sauter-Starace, F., et al. WIMAGINE: wireless 64-channel ECoG recording implant for long term clinical applications. | IEEE Trans Neural Syst Rehabil Eng, 23(1), 10–21 | [DOI](https://doi.org/10.1109/TNSRE.2014.2333541); [PubMed 25014960](https://pubmed.ncbi.nlm.nih.gov/25014960/) | Original engineering study | Abstract verified; platform goals, acquisition, and power metrics |
| (Sauter-Starace et al., 2019, Front Neurosci) | Sauter-Starace, F., Ratel, D., Cretallaz, C., et al. Long-Term Sheep Implantation of WIMAGINE®, a Wireless 64-Channel Electrocorticogram Recorder. | Front Neurosci, 13, 847 | [DOI and full text](https://doi.org/10.3389/fnins.2019.00847) | Original animal study | Main-text Methods, Results, and figure captions verified; long-term recording, displacement, and histological changes |
| (Benabid et al., 2019, Lancet Neurol) | Benabid, A. L., Costecalde, T., Eliseyev, A., et al. An exoskeleton controlled by an epidural wireless brain-machine interface in a tetraplegic patient: a proof-of-concept demonstration. | Lancet Neurol, 18(12), 1112–1122 | [DOI](https://doi.org/10.1016/S1474-4422\(19\)30321-7); [PubMed](https://pubmed.ncbi.nlm.nih.gov/31587955/) | Human proof of concept | Abstract and public search text; application identity, does not bear independent device-performance conclusions |
| (Larzabal et al., 2021, J Neural Eng) | Larzabal, C., Bonnet, S., Costecalde, T., et al. Long-term stability of the chronic epidural wireless recorder WIMAGINE in tetraplegic patients. | J Neural Eng, 18(5) | [DOI](https://doi.org/10.1088/1741-2552/ac2003); [PubMed 34425566](https://pubmed.ncbi.nlm.nih.gov/34425566/?dopt=Abstract) | Original human long-term observation | Abstract verified; signal-stability trends in two participants |
| (Lorach et al., 2023, Nature) | Lorach, H., Galvez, A., Spagnolo, V., et al. Walking naturally after spinal cord injury using a brain–spine interface. | Nature, 618, 126–133 | [DOI](https://doi.org/10.1038/s41586-023-06094-5); [PMC10232367](https://pmc.ncbi.nlm.nih.gov/articles/PMC10232367/) | Original human study | WIMAGINE device paragraph in the Methods returned by search verified; direct full-text access limited, not extended to other experimental results |
