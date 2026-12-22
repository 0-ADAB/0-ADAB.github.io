---
publish: true
aliases:
  - EEG cap
  - EEG headgear
  - EEG electrode cap
title: EEG Caps and Headset Fixation Devices
description: Caps, frames, and interfaces for scalp EEG electrode placement, contact maintenance, and mechanical fixation, covering layout, fitting, reliability, and research validation.
created: 2026-12-19T06:26:15.315Z
---

# EEG Caps and Headset Fixation Devices

> **One-sentence introduction:** EEG caps and headgear (EEG cap and headgear) are hardware used to arrange and maintain the position, contact, and mechanical stability of scalp EEG electrodes, supporting repeatable multi-channel EEG recordings (Ng et al., 2022, Sensors; Scrivener & Reader, 2022, Brain Behav.).

## Quick Understanding

An EEG cap pre-sets multiple electrode positions and adapts to the head through elastic fabric, frames, or other fixation structures. Its main responsibility is to keep electrodes at appropriate positions and contact states, not to amplify EEG independently. A correctly sized cap does not guarantee every electrode accurately corresponds to its intended position; head shape, wearing method, and operator can all affect placement and data quality (Scrivener & Reader, 2022, Brain Behav.; Ng et al., 2022, Sensors).

## Device Definition and Function

| Object | Function and boundary |
| --- | --- |
| Cap | Uses fabric or mesh structures to maintain electrode layout. |
| Electrode holder | Fixes electrodes and may be embedded or detachable. |
| Headset / frame | Uses a mechanical frame and adaptation structures to maintain specific electrode positions. |
| Straps and cable management | Reduce overall slippage, electrode pull, and local movement. |
| EEG electrodes | Establish the skin-potential sensing interface; electrochemical and readout characteristics are not equivalent to cap performance. |
| Portable amplifier | Performs electrical conditioning and digital acquisition; may be integrated into head-mounted equipment but is a different functional module. |

This node focuses on the mechanical and tissue interface of non-invasive EEG and does not expand on electrode-material electrochemistry or amplifier internal circuits. Source: (Ng et al., 2022, Sensors; Brain Products, consulted 2026, actiCAP; Niso et al., 2023, NeuroImage).

## Physical Structures and Operating Principles

### Layout and Standard Positions

The international 10–20 system (international 10–20 system) defines electrode positions using head anatomical landmarks and proportional distances measured along the scalp; the 10–10 system further increases position density. Position names are used for communication and repeatable recording and are not direct anatomical coordinates of intracranial neural sources (ACNS, 2016, Guideline 2).

Common localization landmarks include the nasion, the inion-related landmark, and the left and right preauricular points. Cz is one of the central reference positions at the vertex. An actual cap should be checked relative to these landmarks rather than determining positions solely from cap appearance or head circumference (Scrivener & Reader, 2022, Brain Behav.).

A distinction should be made between physical electrode position, acquisition channels, and the recording montage: the fixation structure defines electrode layout, while the reference and channel combination define the potential differences recorded. The number of electrodes also does not necessarily equal the number of independent recording channels.

### Mechanical Structures

| Structure | Engineering role |
| --- | --- |
| Elastic fabric cap | Uses material deformation to adapt to head shape and distribute fixation force; local stretching may change positions. |
| Mesh sensor structure | Distributes multiple electrode support points; contact depends on actual geometry and elastic conditions. |
| Rigid or semi-rigid frame | Maintains a specific mechanical layout, usually needing adaptation to head circumference, curvature, and local contact. |
| Electrode holders and removable parts | Maintain electrode orientation and position, facilitating replacement or reuse across caps of different sizes. |
| Straps, connections, and strain-relief structures | Reduce overall movement and the force cables exert on individual electrodes. |

Source: (Brain Products, consulted 2026, actiCAP; Niso et al., 2023, NeuroImage; Ng et al., 2022, Sensors).

### Contact Methods and Mechanical Constraints

Gel electrodes establish contact via a conductive medium; dry electrodes usually rely on direct contact and their mechanical shape to pass through or avoid hair. Multi-pin dry electrodes can improve contact opportunities in hair-covered areas, but fixation force and local pressure need to balance signal quality and comfort. Semi-dry solutions use limited electrolyte and should still be evaluated by their fluid-supply and fixation structures (Ng et al., 2022, Sensors).

Average contact pressure can be expressed as $p=F/A$, where $F$ is normal contact force (N), $A$ is actual contact area (m²), and $p$ is in Pa. This is a uniformly-loaded approximation and cannot describe local pressure peaks caused by pin tips, edges, or head-shape mismatch. Equal cap tension does not mean equal contact pressure at each electrode, nor can safe wearing duration be inferred from it.

### Layout Error and Spatial Interpretation

A cap's nominal positions, actual scalp positions, and anatomical positions projected onto the brain surface belong to different levels. Individual head shape and brain morphology differences cause spatial variability even with a fixed cap. For studies depending on accurate spatial localization, individual position recording and coordinate registration should be considered; standard names cannot be taken directly as precise cortical locations (Scrivener & Reader, 2022, Brain Behav.).

## Key Technical Specifications and Performance

### Metric System

| Parameter | Unit / expression | Verification conditions |
| --- | --- | --- |
| Applicable head circumference and sizes | cm | Verify manufacturer size definitions, age, and head-shape fitting range. |
| Electrode positions and count | standard labels, count | Specify layout version, reference, and auxiliary electrodes. |
| Positioning error and repeatability | mm, angle | State reference coordinate system, localization method, and repeated-wear conditions. |
| Contact impedance | Ω, kΩ | State frequency, measurement circuit, and electrode type. |
| Channel reliability | % | Specify bad-channel criteria, task, and data processing. |
| Contact force and pressure | N, Pa | Record local contact area and loading conditions; do not replace peaks with averages. |
| Setup and cleaning time | min | Specify electrode count, operator experience, and completion criteria. |
| Comfort | scale score | State scoring direction, wear duration, and participant conditions. |
| Mass, durability | g, cycles | Distinguish cap from whole device; a specific washing or fatigue-test protocol is required. |

Source: (Ng et al., 2022, Sensors; Scrivener & Reader, 2022, Brain Behav.; Brain Products, consulted 2026, actiCAP).

### Representative Products: actiCAP slim and actiCAP snap

The following data come from the same manufacturer's official specification table. The two structures are listed separately; the maximum electrode count of the whole series is not treated as the channel count achievable by any cap with any host.

| Parameter or metric | Value / range and unit | Model and test conditions | Nature of value | Source |
| --- | --- | --- | --- | --- |
| Fixation method | embedded, non-removable electrodes | actiCAP slim | Manufacturer structure description | (Brain Products, consulted 2026, actiCAP) |
| Fixation method | electrodes removable from snap holders | actiCAP snap | Manufacturer structure description | Ibid. |
| Available electrode count | 32–160 | slim, limited by size and amplifier | Nominal series range | Ibid. |
| Available electrode count | 8–160 | snap, limited by size and amplifier | Nominal series range | Ibid. |
| Head circumference coverage | 34–64 cm | both series, high-density configurations may be limited | Nominal | Ibid. |
| Snap holder height | 2 mm | snap holder | Nominal | Ibid. |
| Snap electrode height | typical 5.5 mm, max 6 mm | electrode part | Nominal | Ibid. |
| Slim electrode height | typical 7.5 mm, max 8 mm | electrode part | Nominal | Ibid. |
| Electrode type | active gel Ag/AgCl | both series | Manufacturer description | Ibid. |

The manufacturer explicitly states the product is not a medical device and is not for use in MR scan rooms. Size, fixation structure, and electrode electrical performance should be understood separately; cap elastic modulus, long-term stretch fatigue, and pressure-distribution tests were not obtained and are not filled in here.

### Multicenter Study: 64-Channel Gel and Multi-Pin Dry Electrode Caps

| Parameter or metric | Value / range and unit | Model and test conditions | Nature of value | Source |
| --- | --- | --- | --- | --- |
| Sample | 115 volunteers, 6 countries | multicenter, multi-operator design | Research configuration | (Ng et al., 2022, Sensors), abstract |
| Channel count | 64 | two commercial EEG cap types; shared eego EE-225 amplifier | Research configuration | Ibid., 2.1 |
| Dry cap average channel reliability | 81% | overall result of two layouts | Measured | Ibid., abstract |
| Dry cap setup time | 62% less than gel cap | shared study protocol | Measured comparison | Ibid., abstract |
| Extended 10–20 layout reliability | gel 98±3%, dry 89±10% | layout corresponding to Fig. 4 | Measured | Ibid., results |
| Equidistant layout reliability | gel 99±0%, dry 72±17% | layout corresponding to Fig. 4 | Measured | Ibid., results |

The study mainly observed recording performance in the 1–40 Hz range and cannot be extrapolated to arbitrary broadband, movement tasks, or all dry-electrode products having the same quality. The study reported no statistical difference on selected signal metrics, while the dry cap had lower channel reliability; these are not contradictory.

## Interfaces and Conditions of Use

- **Human fitting:** Select size by head circumference and head geometry, and verify anatomical landmarks, local contact, and cap slippage; head circumference is only one fitting condition (Scrivener & Reader, 2022, Brain Behav.).
- **Electrode interface:** Holders should match electrode structure; gel, dry, and active electrodes cannot be judged compatible merely by similar appearance (Brain Products, consulted 2026, actiCAP; Ng et al., 2022, Sensors).
- **Amplifier interface:** Verify actual channel configuration, reference electrode, connectors, and active-electrode power; different amplifiers from the same manufacturer may support different maximum channel counts (Brain Products, consulted 2026, actiCAP).
- **Maintenance interface:** Cleaning, disinfection, and reuse should follow specific materials and manufacturer requirements; caps and electronic electrodes may have different cleanable methods. Gel residue and dry state affect the next contact (Ng et al., 2022, Sensors).
- **Spatial and data interface:** Preserve cap model, size, layout version, actual channel positions, and bad-channel information; spatially sensitive studies should retain necessary individual coordinates (Scrivener & Reader, 2022, Brain Behav.).

## Relationship to Brain–Computer Interfaces

An EEG cap belongs to the mechanical and tissue interface of EEG brain–computer interfaces (brain–computer interface, BCI). Its layout determines which scalp locations' signals can be obtained, and contact stability affects usable channels and repeatable-recording conditions. Tasks such as motor imagery, visually evoked potentials, and event-related potentials have different spatial-coverage needs, and task suitability cannot be determined by cap electrode count alone (Niso et al., 2023, NeuroImage; Ng et al., 2022, Sensors).

Fast fitting and fewer cleaning steps may reduce reuse burden; but the setup efficiency of a dry structure does not automatically translate into higher classification accuracy. A practical BCI needs simultaneous evaluation of electrode contact, task-related signals, usable channels, and user comfort.

## Performance Validation and Research Evidence

### Multicenter Contact and Signal Validation

Ng et al. (2022) compared 64-channel gel and multi-pin dry electrode caps under a shared acquisition protocol, recording impedance, resting EEG, evoked activity, setup time, and comfort. The dry solution had shorter average setup time but a lower proportion of usable channels; the gel cap had better overall comfort scores. The study emphasized the influence of operator experience. These conclusions are limited to the two cap types and protocol of that study and are not a ranking of all products.

### Positioning Variability of a Fixed Cap

Scrivener and Reader (2022) estimated electrode positions from gel artifacts in existing simultaneous EEG-fMRI data from 20 participants. Using a fixed 64-channel, 10–10 layout cap, they reported cross-participant mean standard deviations of position coordinates of 3.94 mm in x, 5.55 mm in y, and 7.17 mm in z, with greater variability in the parieto-occipital region.

This result describes cross-individual positioning variability, not same-person repeated-wear error, nor manufacturer manufacturing tolerance. The study supports recording individual electrode coordinates when accurate anatomical localization is needed (Scrivener & Reader, 2022, Brain Behav.).

## Safety, Reliability, and Limitations of Use

| Risk or limitation | Mechanism and boundary |
| --- | --- |
| Local pressure and skin irritation | Excessive fixation force or small contact area may reduce comfort; actual wear duration and skin condition must be considered. |
| Gel drying and bridging | Changes in electrolyte state may alter impedance; gel connection between adjacent positions can cause signal mixing. |
| Hair and head-shape differences | May cause insufficient contact or uneven cap deformation. |
| Movement and pull | Relative electrode movement and cable forces affect recordings. |
| Positioning deviation | Fixed position labels do not guarantee accurate actual scalp or cortical coordinates. |
| Cleaning and aging | Mechanical and electrical performance after repeated cleaning and use must be verified by model; unlimited reuse should not be assumed. |
| Combined-equipment compatibility | MRI, stimulation devices, and other environments require dedicated suitability verification; a standard cap cannot automatically be considered compatible. |

Source: (Ng et al., 2022, Sensors; Scrivener & Reader, 2022, Brain Behav.; Brain Products, consulted 2026, actiCAP).

The public scope of IEC 80601-2-26 addresses the safety and essential performance of electroencephalographs and is insufficient alone to demonstrate a given cap's biocompatibility, cleaning lifespan, or contact-pressure safety. This node did not obtain dedicated long-term skin-pressure and material test reports and does not list cross-model pressure limits (IEC, 2019+AMD1:2024, IEC 80601-2-26).

## References

| In-text citation | Author / institution, year, and title | Journal / release information | DOI / stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (ACNS, 2016, Guideline 2) | American Clinical Neurophysiology Society. Guideline 2: Guidelines for Standard Electrode Position Nomenclature | 2016 guideline | [DOI](https://doi.org/10.1097/WNP.0000000000000316) | Professional guideline; publisher excerpts verified | 10–20 and 10–10 nomenclature; not cap accuracy certification. |
| (Ng et al., 2022, Sensors) | Cheng R. Ng et al. Multi-Center Evaluation of Gel-Based and Dry Multipin EEG Caps | Sensors 22(20), 8079 | [DOI](https://doi.org/10.3390/s22208079) | Original multicenter study; abstract, methods, and results text verified | Contact, setup time, channel reliability, comfort; limited to study configuration. |
| (Scrivener & Reader, 2022, Brain Behav.) | Catriona L. Scrivener, Arran T. Reader. Variability of EEG electrode positions and their underlying brain regions: visualizing gel artifacts from a simultaneous EEG-fMRI dataset | Brain and Behavior 12(2), e2476 | [DOI](https://doi.org/10.1002/brb3.2476) | Original study; abstract and method excerpts verified | Cross-individual position differences; not a repeated-wear precision test. |
| (Brain Products, 2026 accessed, actiCAP) | Brain Products GmbH. actiCAP slim/snap | Official webpage, consulted 2026-12-08 | [official specifications](https://www.brainproducts.com/solutions/acticap/) | Manufacturer technical material; specification table verified | Fixation, head circumference, size, and compatibility; not independent verification. |
| (Niso et al., 2023, NeuroImage) | Guiomar Niso et al. Wireless EEG: A survey of systems and studies | NeuroImage 269, 119774 | [DOI](https://doi.org/10.1016/j.neuroimage.2022.119774) | Survey; publisher search excerpts verified | Head-mounted integrated and separate configurations and mobile applications. |
| (IEC, 2019+AMD1:2024, IEC 80601-2-26) | International Electrotechnical Commission. Medical electrical equipment — Part 2-26: Particular requirements for the basic safety and essential performance of electroencephalographs | 2019 edition and 2024 amendment | [IEC](https://webstore.iec.ch/en/publication/92074) | Formal standard; public scope | EEG device safety and essential performance; full text not obtained. |
