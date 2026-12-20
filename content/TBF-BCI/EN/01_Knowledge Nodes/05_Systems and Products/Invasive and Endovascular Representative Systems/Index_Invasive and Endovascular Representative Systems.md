---
publish: true
title: Invasive and Endovascular Representative Systems
description: Organizes case knowledge around representative research systems, interface systems, and exemplary research implementations of invasive and endovascular brain–computer interfaces.
created: 2026-12-19T06:26:15.355Z
---

# Invasive and Endovascular Representative Systems

## Group Overview

This group is organized around representative systems of invasive and endovascular brain–computer interfaces (BCIs), covering named systems such as BrainGate, Neuralink N1, and Synchron Stentrode, as well as research implementations involving fully implanted interfaces, speech interfaces, bidirectional interfaces, and brain-controlled robotic arms, providing a system-level knowledge entry point for reading specific BCI systems and research cases.

## Core Knowledge Content

> This section drafts the reading scope on the basis of the completed node list (F/Y01, 15 items); node bodies and actual file names have not yet been checked, and entries do not yet establish wikilinks.

- **BrainGate BCI Research System**: Taking the BrainGate BCI research system as the object, to understand the implementation themes related to this research system.

- **Neuralink N1 BCI System**: Organizes case readings of system cases around Neuralink N1, a named BCI system.

- **Synchron Stentrode BCI System**: Around Synchron Stentrode, to understand specific system cases of endovascular BCI.

- **Hochberg et al. 2012 Brain-Controlled Robotic Arm Research Implementation**: Taking the 2012 brain-controlled robotic arm study by Hochberg et al. as the object, to read system implementations related to motor control.

- **Blackrock Neurotech MoveAgain System**: Around Blackrock Neurotech MoveAgain, to understand knowledge related to this named system.

- **Precision Neuroscience Layer 7 Interface System**: Taking the Precision Neuroscience Layer 7 interface system as the object, to read content related to its interface system.

- **Utrecht Fully Implanted BCI (Utrecht BCI)**: Around Utrecht BCI, to understand specific system cases of fully implanted BCI.

- **Johns Hopkins CortiCom BCI System**: Taking Johns Hopkins CortiCom as the object, to read content related to its BCI system.

- **Paradromics Connexus BCI System**: Around Paradromics Connexus, to understand this named BCI system.

- **UCSF BRAVO Speech BCI Research System**: Taking UCSF BRAVO as the object, to read a specific research system for speech BCI.

- **Beinao-1 BCI System**: Around Beinao-1, to understand this BCI system case.

- **University of Pittsburgh Bidirectional BCI Research System**: Taking the University of Pittsburgh's bidirectional BCI research system as the object, to read system implementations related to bidirectional interfaces.

- **Neuracle NEO BCI System**: Around Neuracle NEO, to understand this named BCI system.

- **NeuroXess Triple-F BCI System**: Around NeuroXess Triple-F, to read content related to its BCI system.

- **StairMed Invasive BCI System**: Taking StairMed's invasive BCI system as the object, to read related system cases.

- **Clinatec WIMAGINE BCI System**: A bilateral wireless epidural recording and transmission platform, integrated with the Lorach 2023 brain-spine interface study, read as an epidural recording platform case.

- **Lorach et al. 2023 Brain-Spine Interface Research Implementation**: WIMAGINE integrated with epidural spinal cord stimulation, assisting standing and walking and reporting functional changes after training, read as a closed-loop extension case.

## Knowledge Connections

This group can be read separately by specific research system, named interface system, and specific research implementation, and, together with the endovascular interface, fully implanted interface, speech interface, bidirectional interface, and brain-controlled robotic arm themes explicitly identified in the list, can be used to understand the reading scope of different cases; these editorial reading connections do not constitute technical performance comparisons, nor do they presuppose the research stage, approval status, or commercial availability of each system.

> **Overview:** Invasive and endovascular brain–computer interfaces (BCIs) acquire brain activity through neural interfaces implanted within the cortex, on the cortical surface, or within cerebral blood vessels, and convert it into commands for communication, digital device operation, mechanical assistance, or neuromuscular control. Some systems further use neural stimulation to establish artificial feedback or a brain–spinal cord information pathway. The core differences among systems lie not only in electrode count and signal quality, but also in implantation location, information flow, external actuation, long-term maintenance conditions, and clinical evidence.

This topic is based on the 17 existing Foundation system nodes and covers representative international research platforms, specific research implementations, and clinical translation systems in China and abroad. This article serves as topic curation and catalog navigation; it does not replace the individual system nodes and is not counted as an 18th independent system. The status of the materials involved follows each node's verification record as of 7–8 December 2026; specific parameters, experimental conditions, original papers, and regulatory documents are maintained by the corresponding nodes.

## I. Technology Routes and System Landscape

### 1. By Neural Interface Location

| Interface route | Main signal and structural features | Coverage in this topic |
| --- | --- | --- |
| Intracortical | Electrodes penetrate the brain parenchyma, recording spike-related activity and other local electrical activity; supports research on fine motor and speech decoding | 7 nodes |
| Subdural ECoG (subdural) | Electrodes placed under the dura, close to the brain surface, recording cortical population electrical activity | 4 nodes |
| Micro-ECoG on the cortical surface | High-density thin-film arrays, with emphasis on short-term intraoperative localization and decoding; anatomically overlaps with subdural ECoG | 1 node (Layer 7 listed separately) |
| Epidural ECoG (epidural) | Electrodes located outside the dura mater, avoiding penetration of the brain parenchyma; may be combined with external devices or stimulation systems | 4 nodes |
| Endovascular | Records local cortical field potentials through intravascular electrodes; uses a vascular interventional implantation route | 1 node |

These are node groupings set for ease of browsing, totaling 17, and are not a mutually exclusive global statistical classification of technologies. Layer 7 is listed separately as a short-term high-density cortical-surface platform; the brain-spine interface is assigned to the epidural route by its brain-side reading location, and its spinal cord stimulation belongs to the actuation end. Endovascular interfaces are also implantable interfaces; they are listed separately to highlight the different surgical routes and risk structures. Epidural, subdural, and endovascular routes do not penetrate the brain parenchyma, which is not equivalent to being non-invasive.

### 2. Representative System Index

#### Intracortical Interfaces

| System node | Object and representative value |
| --- | --- |
| [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Blackrock Neurotech MoveAgain System\|Blackrock Neurotech MoveAgain System]] | Product-development direction related to Utah Array technology; evidence for the named product must be kept separate from BrainGate research |
| [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/BrainGate BCI Research System\|BrainGate BCI Research System]] | Multi-institution human research platform; cursor, handwriting, speech, robotic arm, FES, and long-term home use |
| [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Hochberg et al. 2012 Brain-Controlled Robotic Arm Research Implementation\|Hochberg et al. 2012 Brain-Controlled Robotic Arm Research Implementation]] | Specific BrainGate2 implementation; three-dimensional endpoint control, discrete grasping, and assisted drinking |
| [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Neuralink N1 BCI System\|Neuralink N1 BCI System]] | Flexible electrode threads, wireless fully implantable design, and surgical robot; exploration of digital device control and communication |
| [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Paradromics Connexus BCI System\|Paradromics Connexus BCI System]] | High-density penetrating recording, chest-implanted transceiver, and real-time speech communication research |
| [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/University of Pittsburgh Bidirectional BCI Research System\|University of Pittsburgh Bidirectional BCI Research System]] | Motor cortex recording and somatosensory cortex microstimulation; artificial touch improves motor manipulation |
| [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/StairMed Invasive BCI System\|StairMed Invasive BCI System]] | Ultraflexible penetrating electrodes, wireless control, and Chinese dual-target speech research |

#### Subdural and Cortical-Surface Interfaces

| System node | Object and representative value |
| --- | --- |
| [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Precision Neuroscience Layer 7 Interface System\|Precision Neuroscience Layer 7 Interface System]] | Modular high-density micro-ECoG; intraoperative functional mapping, short-term recording and decoding; short-term electrode clearance for Layer 7-T |
| [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Utrecht Fully Implanted BCI (Utrecht BCI)\|Utrecht Fully Implanted BCI (Utrecht BCI)]] | Fully implanted digital switch communication, nighttime care calls, and years of real-world use |
| [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/UCSF BRAVO Speech BCI Research System\|UCSF BRAVO Speech BCI Research System]] | Direct speech decoding, spelling, bilingual production, streaming synthesized speech, and digital avatar |
| [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/NeuroXess Triple-F BCI System\|NeuroXess Triple-F BCI System]] | Wireless fully implantable, split brain-and-chest architecture, hand compensation, and peripheral FES exploration |
| [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Johns Hopkins CortiCom BCI System\|Johns Hopkins CortiCom BCI System]] | Chronic ECoG speech commands, scanning spelling, isolated-word synthesis, and longitudinal stability in ALS |

#### Epidural Interfaces

| System node | Object and representative value |
| --- | --- |
| [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Neuracle NEO BCI System\|Neuracle NEO BCI System]] | Wireless power transfer, pneumatic hand assistance, and registered clinical translation of a named product |
| [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Clinatec WIMAGINE BCI System\|Clinatec WIMAGINE BCI System]] | Bilateral wireless epidural recording, adaptive decoding, and multidimensional exoskeleton control |
| [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Lorach et al. 2023 Brain-Spine Interface Research Implementation\|Lorach et al. 2023 Brain-Spine Interface Research Implementation]] | WIMAGINE integrated with epidural spinal cord stimulation; assistance for standing and walking and rehabilitation |
| [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Beinao-1 BCI System\|Beinao-1 BCI System]] | 128-channel wireless epidural interface, motor and Chinese speech exploration, and multicenter registry study |

#### Endovascular Interfaces

| System node | Object and representative value |
| --- | --- |
| [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Synchron Stentrode BCI System\|Synchron Stentrode BCI System]] | Stent electrode placed via intravenous intervention; digital switch, assisted communication, and long-term vascular safety evaluation |

## II. Common Architecture and Key Technical Divergences

Each system can be abstracted into five functional layers: neural interface, signal acquisition, communication and processing, intention decoding, and control and output. The positions and connections of actual modules vary with system version; the conceptual flow must not be taken as a concrete device wiring diagram.

```mermaid
flowchart TD
    A["Volitional neural activity"] --> B["Implanted neural interface"]
    B --> C["Acquisition and telemetry"]
    C --> D["Feature extraction and decoding"]
    D --> E["Task-specific control"]
    E --> F["Text / speech / digital devices"]
    E --> G["Robots / orthoses"]
    E --> H["Peripheral or spinal stimulation"]
    F --> I["Visual / auditory / available natural feedback"]
    G --> I
    H --> I
    I --> A
    G -. "Optional sensor-based encoding" .-> J["Cortical sensory stimulation"]
    J -. "Artificial tactile percept" .-> A
```

The figure is a cross-system functional abstraction. Solid branches do not imply that every system has all outputs; dashed lines represent direct sensory writing implementations such as the Pittsburgh bidirectional BCI and cannot be generalized to all implanted systems.

| Comparison dimension | Typical differences | Representative nodes |
| --- | --- | --- |
| Recorded signals | Intracortical spike-related features and cortical field-potential features; the two differ in channel count and informational meaning | [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/BrainGate BCI Research System\|BrainGate]], [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/UCSF BRAVO Speech BCI Research System\|UCSF BRAVO]], [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Synchron Stentrode BCI System\|Stentrode]] |
| Connection mode | Percutaneous wired, percutaneous external wireless, wireless fully implantable | [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Hochberg et al. 2012 Brain-Controlled Robotic Arm Research Implementation\|Hochberg 2012]], [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/BrainGate BCI Research System\|BrainGate]], [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Neuralink N1 BCI System\|Neuralink N1]] |
| Power supply and packaging | Implanted battery, external inductive power, split brain-and-chest components | [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Neuralink N1 BCI System\|Neuralink N1]], [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Clinatec WIMAGINE BCI System\|WIMAGINE]], [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/NeuroXess Triple-F BCI System\|NeuroXess Triple-F]] |
| Decoding output | Discrete commands, continuous movement estimation, text or speech generation | [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Utrecht Fully Implanted BCI (Utrecht BCI)\|Utrecht BCI]], [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Hochberg et al. 2012 Brain-Controlled Robotic Arm Research Implementation\|Hochberg 2012]], [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/UCSF BRAVO Speech BCI Research System\|UCSF BRAVO]] |
| Actuation mode | Screen interaction, robotic control, glove assistance, peripheral or spinal cord stimulation | [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/BrainGate BCI Research System\|BrainGate]], [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Neuracle NEO BCI System\|Neuracle NEO]], [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Lorach et al. 2023 Brain-Spine Interface Research Implementation\|Lorach 2023 Brain-Spine Interface]] |
| Information writing | Ordinary external feedback differs from direct cortical sensory writing | [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/University of Pittsburgh Bidirectional BCI Research System\|Pittsburgh Bidirectional BCI]] |
| Model adaptation | Same-session calibration, online adaptation, and reuse of a fixed model across time | [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Hochberg et al. 2012 Brain-Controlled Robotic Arm Research Implementation\|Hochberg 2012]], [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Clinatec WIMAGINE BCI System\|WIMAGINE]], [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Johns Hopkins CortiCom BCI System\|CortiCom]] |

System design trade-offs are multidimensional: an interface closer to the neural signal source does not necessarily mean that the whole system is more suitable for patients; wireless full implantation does not mean the absence of external components, charging needs, or long-term maintenance. Evaluation should combine the specific task, individual condition, and the complete hardware–software chain, rather than simply comparing implantation invasiveness or channel count.

## III. Application Directions and Functional Evolution

### 1. Digital Access and Assisted Communication

Digital switches provide lower-dimensional but practically valuable interaction capabilities, usable for clicking, scanning spelling, and care calls. Continuous cursor and direct handwriting decoding broaden input methods; direct speech decoding further explores generating text, voice, and digital avatars from articulation-related brain activity.

- Digital switches and scanning spelling: [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Utrecht Fully Implanted BCI (Utrecht BCI)|Utrecht BCI]], [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Synchron Stentrode BCI System|Stentrode]], [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Johns Hopkins CortiCom BCI System|CortiCom]].
- Continuous cursor and handwriting: [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/BrainGate BCI Research System|BrainGate]], [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Neuralink N1 BCI System|Neuralink N1]], [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/StairMed Invasive BCI System|StairMed WRS]].
- Direct speech and multimodal expression: [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/UCSF BRAVO Speech BCI Research System|UCSF BRAVO]], [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/BrainGate BCI Research System|BrainGate]], [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Paradromics Connexus BCI System|Connexus]], as well as the Chinese-language studies of Beinao-1 and StairMed.
- When eye-movement assistance or language models are involved, a distinction should be made between neural decoding itself and task improvements brought by other modules. Related examples include [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Synchron Stentrode BCI System|Stentrode]], [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/NeuroXess Triple-F BCI System|NeuroXess Triple-F]], and [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/UCSF BRAVO Speech BCI Research System|UCSF BRAVO]].

This evolution does not require all patients to adopt the highest-dimensional decoding scheme. Utrecht's long-term communication practice shows that a simple switch that is stable and can be initiated autonomously may also have substantial value in daily life.

### 2. External Motor Compensation and Artificial Touch

Motor decoding can replace limited movements through robotic arms, exoskeletons, or other assistive devices. [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Hochberg et al. 2012 Brain-Controlled Robotic Arm Research Implementation|Hochberg 2012]] demonstrated control combining continuous endpoint velocity with discrete grasping, and assistance for a drinking task through programmed actions; [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Clinatec WIMAGINE BCI System|WIMAGINE]] demonstrated multidimensional upper-limb control and triggered preset walking actions, but physical exoskeleton walking depended on suspension support.

The [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/University of Pittsburgh Bidirectional BCI Research System|Pittsburgh Bidirectional BCI]] in turn encodes contact information from the robotic hand as microstimulation of the somatosensory cortex, giving the user artificial touch. This study supports that tactile feedback improves efficiency in specific grasping tasks, but it cannot be taken to mean that full natural somatosensation has been restored.

Mechanical degrees of freedom, neural control dimensions, and the degree of actuator automation are different concepts; complete task success cannot be attributed entirely to neural decoding.

### 3. Assistance for One's Own Limbs and Rehabilitation

[[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Neuracle NEO BCI System|Neuracle NEO]] uses a pneumatic glove to assist the patient's own hand grasp; [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/NeuroXess Triple-F BCI System|NeuroXess Triple-F]] explores peripheral FES and hand assistance; [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/BrainGate BCI Research System|BrainGate]] also includes research on brain-controlled functional electrical stimulation. The [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Lorach et al. 2023 Brain-Spine Interface Research Implementation|Lorach 2023 Brain-Spine Interface]] uses cortical activity to modulate lumbosacral spinal cord stimulation, assisting standing and walking, and reports functional changes after training with stimulation switched off.

Three types of outcomes must be evaluated separately:

| Level | Meaning |
| --- | --- |
| Immediate functional compensation | Being able to perform a previously difficult operation when the device is on |
| Rehabilitation-related change | A change in one's own ability measured after training without device assistance or stimulation |
| Biological repair | Demonstrable repair of neural tissue or conduction pathways; cannot be inferred directly from behavioral improvement |

Beinao-1, NEO, and the brain-spine interface nodes all indicate the need to retain prior treatment, concurrent rehabilitation, residual motor activity, and control conditions, to avoid attributing all clinical changes to the independent efficacy of BCI.

## IV. Representative Evidence and Clinical Translation

The following selects a small number of anchors by evidence use and does not form a performance ranking. Detailed denominators, statistical methods, task conditions, and original references should be consulted in the corresponding system nodes.

| Representative evidence | What it can show | What cannot be inferred from it |
| --- | --- | --- |
| [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Hochberg et al. 2012 Brain-Controlled Robotic Arm Research Implementation\|Hochberg 2012]]: two participants, 203 three-dimensional task trials; one of them succeeded 4/6 times in assisted drinking | Intracortical motor decoding and robotic cooperative control are feasible | Unsupervised, per-joint free control, and efficacy in the general population |
| [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/University of Pittsburgh Bidirectional BCI Research System\|Pittsburgh Bidirectional BCI]]: 2021 single-case with/without ICMS control; median time to successful trials decreased from 20.9 s to 10.2 s | Additional artificial touch improves a specific manipulation efficiency | A doubling of success rate or benefit for all patients |
| [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/UCSF BRAVO Speech BCI Research System\|UCSF BRAVO]]: 2023 single-case text decoding median 78 words/min, WER about 25% | Real-time speech decoding is feasible over a relatively large vocabulary | Equivalent performance for any language, any vocabulary, and real in-home conversation |
| [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Utrecht Fully Implanted BCI (Utrecht BCI)\|Utrecht BCI]]: a single case used at home for about seven years, later discontinued due to functional decline | The practical value of long-term assisted communication and the limitations imposed by disease progression | That the lifetime of all implanted devices is seven years |
| [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Johns Hopkins CortiCom BCI System\|CortiCom]]: 2023 six-command model across three months without recalibration; 2026 25-month longitudinal offline study | A specific task and model can remain usable across time, and signal and decoding changes need to be analyzed separately | The same fixed model running continuously for 25 months |
| [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Lorach et al. 2023 Brain-Spine Interface Research Implementation\|Lorach 2023 Brain-Spine Interface]]: single case, 40 rehabilitation sessions, and walking changes in the non-stimulated state | Immediate assistance from a digital bridge and training-related functional changes | Proven anatomical repair of the spinal cord or population-level efficacy |

### Distinguishing Translation Stages

| Category | Representative objects in the current nodes | Evidence boundary |
| --- | --- | --- |
| Named complete medical device approved for marketing | [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Neuracle NEO BCI System\|Neuracle NEO]]: NEO-ONE SCI was approved for marketing in China on 2026-03-13, for hand-grasp compensation in people with specific cervical spinal cord injury | Authorization is limited to the formal scope of application and does not mean that other research uses are approved |
| Specific interface device approved for marketing | [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Precision Neuroscience Layer 7 Interface System\|Layer 7]]: Layer 7-T received FDA 510(k) clearance for short-term cortical electrodes in 2025 | Does not mean that long-term implantation, wireless communication, and the decoding system as a whole are approved for marketing |
| Registry or pivotal clinical research advancing | [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Beinao-1 BCI System\|Beinao-1]], [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/StairMed Invasive BCI System\|StairMed WRS]], [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/NeuroXess Triple-F BCI System\|NeuroXess Triple-F]], [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Neuralink N1 BCI System\|Neuralink N1]] | Study approval, completion of enrollment, and follow-up do not mean that the trial has reached its endpoint or that the product is already on the market |
| Early human feasibility and investigational systems | [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Paradromics Connexus BCI System\|Connexus]], [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Synchron Stentrode BCI System\|Stentrode]], [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/BrainGate BCI Research System\|BrainGate]], [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/UCSF BRAVO Speech BCI Research System\|UCSF BRAVO]], etc. | Should be determined by the named trial and specific version; not all research configurations should be regarded as commercial products |
| Product development and direct evidence pending | [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Blackrock Neurotech MoveAgain System\|MoveAgain]] | Breakthrough device designation and related research results are not equivalent to validation of the named product or marketing authorization |

This table only organizes the regulatory and research status recorded in the nodes; it is not an independent search of the latest regulatory databases. Clinical maturity and the value of academic evidence are also not entirely the same: research platforms can have important scientific value without yet being commercialized.

## V. Safety, Long-Term Reliability, and Cross-System Evaluation

The effectiveness of long-term implanted systems depends on the joint performance of neural signals, devices, algorithms, and the use environment. Reported negative evidence is part of system understanding, not an exception to be deleted.

| Evaluation question | Evidence entry points in this topic |
| --- | --- |
| Maintenance of percutaneous connections and skin events | [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/BrainGate BCI Research System\|BrainGate]], [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/University of Pittsburgh Bidirectional BCI Research System\|Pittsburgh Bidirectional BCI]] |
| Implanted electrode and communication failure | Electrode thread retraction in [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Neuralink N1 BCI System\|Neuralink N1]]; removal of the first [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Clinatec WIMAGINE BCI System\|WIMAGINE]] case after a communication failure |
| Infection, explantation, and reimplantation | Brain-implant infection events in the [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Lorach et al. 2023 Brain-Spine Interface Research Implementation\|Lorach 2023 Brain-Spine Interface]] |
| Vascular-related safety and lead reliability | Early safety observations for [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Synchron Stentrode BCI System\|Stentrode]] and subsequent disclosures of lead issues in later generations |
| Long-term stimulation and attenuation of sensory function | Long-term ICMS observations, persistent sensory events, and changes in functional electrodes in the [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/University of Pittsburgh Bidirectional BCI Research System\|Pittsburgh Bidirectional BCI]] |
| Disease progression and changes in neural representation | [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Utrecht Fully Implanted BCI (Utrecht BCI)\|Utrecht BCI]], [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Johns Hopkins CortiCom BCI System\|CortiCom]] |
| Erroneous output and shared control | Research on false triggering by perceptual activity in [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/UCSF BRAVO Speech BCI Research System\|UCSF BRAVO]]; multi-device coordination in [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/NeuroXess Triple-F BCI System\|NeuroXess Triple-F]] |

Suggested conditions to be retained consistently in future cross-system comparisons:

- Interface: recording location, number of physical electrodes, number of effective channels, and signal features actually used.
- Performance: task, participant, online or offline, training and testing conditions, denominator, errors, and external assistance.
- Long-term use: implant duration, device-on duration, actual task-use duration, calibration frequency, and caregiving assistance recorded separately.
- Safety: adverse events (AEs), serious adverse events (SAEs), attribution to the device and surgery, loss to follow-up, and explantation recorded separately.
- Translation: specific device model, regulatory region, indication, research stage, and date of evidence verification.

BPS, characters/min, words/min, WER, classification accuracy, task success rate, ARAT, and WISCI II each have different definitions and cannot be directly combined and ranked. Manufacturer disclosures, preprints, peer-reviewed human studies, clinical registries, and regulatory documents serve different purposes; regulatory authorization is also not independent evidence for all performance claims. Not being public or not yet verified does not mean that risks or defects do not exist.

## VI. Knowledge Connections and Further Reading Paths

### 1. Platforms and Specific Implementations

```mermaid
flowchart LR
    A["BrainGate research platform"] --> B["Hochberg 2012 robotic arm"]
    C["WIMAGINE recording platform"] --> D["Lorach 2023 brain-spine interface"]
    E["Utah Array technology"] -. "Related technology" .-> A
    E -. "Related technology" .-> F["MoveAgain development"]
```

The two solid lines indicate relationships between a research platform and a specific implementation; dashed lines indicate shared or related technological foundations, not identical systems. [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/BrainGate BCI Research System|BrainGate]] and [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Hochberg et al. 2012 Brain-Controlled Robotic Arm Research Implementation|Hochberg 2012]], [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Clinatec WIMAGINE BCI System|WIMAGINE]] and [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Lorach et al. 2023 Brain-Spine Interface Research Implementation|Lorach 2023 Brain-Spine Interface]] are appropriately maintained independently, but must be deduplicated when counting clinical subjects or research achievements. [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Blackrock Neurotech MoveAgain System|MoveAgain]] cannot directly inherit BrainGate's human performance or safety data.

### 2. Recommended Reading Order

| Reading goal | Suggested path |
| --- | --- |
| Initially understanding implantable BCI | [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/BrainGate BCI Research System\|BrainGate]] → [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Neuralink N1 BCI System\|Neuralink N1]] → [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Clinatec WIMAGINE BCI System\|WIMAGINE]] → [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Synchron Stentrode BCI System\|Stentrode]] |
| Studying language and assisted communication | [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Utrecht Fully Implanted BCI (Utrecht BCI)\|Utrecht BCI]] → [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Johns Hopkins CortiCom BCI System\|CortiCom]] → [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/UCSF BRAVO Speech BCI Research System\|UCSF BRAVO]] → [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Paradromics Connexus BCI System\|Connexus]] |
| Understanding motor control and closed loops | [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Hochberg et al. 2012 Brain-Controlled Robotic Arm Research Implementation\|Hochberg 2012]] → [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/University of Pittsburgh Bidirectional BCI Research System\|Pittsburgh Bidirectional BCI]] → [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Neuracle NEO BCI System\|Neuracle NEO]] → [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Lorach et al. 2023 Brain-Spine Interface Research Implementation\|Lorach 2023 Brain-Spine Interface]] |
| Learning about domestic systems and clinical translation | [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Neuracle NEO BCI System\|Neuracle NEO]] → [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Beinao-1 BCI System\|Beinao-1]] → [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/StairMed Invasive BCI System\|StairMed WRS]] → [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/NeuroXess Triple-F BCI System\|NeuroXess Triple-F]] |
| Understanding neural interface engineering and product boundaries | [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Precision Neuroscience Layer 7 Interface System\|Layer 7]] → [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Blackrock Neurotech MoveAgain System\|MoveAgain]] → [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Neuralink N1 BCI System\|Neuralink N1]] → [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Invasive and Endovascular Representative Systems/Paradromics Connexus BCI System\|Connexus]] |

### 3. Small-Scope Extension: Future Curation Directions

The existing 17 nodes can already support basic reading and cross-system comparison for this topic. Going forward, priority should be given to organizing existing knowledge around the following questions, rather than immediately adding a large number of platform nodes:

- How do different implantation locations, signal characteristics, and long-term stability affect task selection?
- From discrete switches to continuous movement, direct speech, and bidirectional feedback, how should decoding and actuators divide responsibilities?
- What evidence is required at each stage from laboratory feasibility to long-term independent use to clinical registration?

Foundation nodes such as neural electrodes, ECoG, spike activity, motor decoding, speech decoding, ICMS, FES, and spinal cord stimulation can be linked as needed. Only topics are listed here; it is not assumed that the corresponding files already exist, nor are unverified links created. Visual prostheses, cochlear implants, conventional DBS, and other neuromodulation devices are not currently expanded as the main body of this topic.

## VII. Sources and Maintenance Notes

The direct knowledge sources of this overview are the 17 internal system nodes above; each node retains its original papers, institutional announcements, regulatory records, and its own verification scope. The overview does not duplicate their external reference lists; new clinical results should first update the corresponding system nodes, and then synchronize the summaries and status on this page.

Of the current base nodes, 9 are `draft` and 8 are `needs_review`, and none have been published. Therefore, this page also retains the unpublished draft status; the classification, choice of representatives, and reading paths are curatorial organization, not a unified industry standard that has passed scientific review. This round did not re-verify all external literature, nor did it carry out vault-wide deduplication, actual Obsidian directory checks, or TBF-specific evidence admission review.

Internal wikilinks are targeted at the deliverable file names readable in this round, and the display text uses node names. If the "\_delivered" suffix is uniformly removed upon formal ingestion, the targets should be adjusted synchronously through Obsidian's rename and automatic internal-link update function; do not retain two copies of the body as independent authoritative sources.
