---
publish: true
type: group_overview
title: "Preprocessing and Artifact Handling"
description: "Organizes method knowledge around filtering, referencing, and baseline handling; artifact identification and suppression; bad-channel and trial handling; blood-flow and magnetoencephalographic noise handling; and neural spike event extraction."
aliases: []
review_status: needs_review
agent: GPT-6.2
---

# Preprocessing and Artifact Handling

## Group Overview

This group is organized around preprocessing and artifact processing for brain–computer interface signals, covering filtering, re-referencing and baseline-related processing, independent component analysis, artifact subspace reconstruction, regression-based removal of ocular and electromyographic artifacts, bad-channel interpolation, trial rejection, stimulus-artifact suppression, blood-flow and magnetoencephalographic noise handling, as well as spike detection, spike sorting, and threshold-crossing counting. It provides a knowledge entry point for reading about data preparation and subsequent feature-extraction methods for different signals.

## Core Knowledge Content

> The reading scope of this section is drafted from the list of completed nodes (F/M04, 10 items); the node bodies and actual file names have not yet been verified, and no wikilinks are established for the entries for the time being.

- **Filtering, Referencing, and Baseline Processing (anti-aliasing / band-pass and notch / re-referencing / surface Laplacian / detrending)**: Introduces signal-processing methods such as anti-aliasing, band-pass and notch filtering, re-referencing, surface Laplacian, and detrending.
- **[[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Preprocessing and Artifact Handling/Independent Component Analysis for Artifact Removal (ICA)|Independent Component Analysis for Artifact Removal (ICA)]]**: Introduces related artifact-handling methods centered on independent component analysis (ICA).
- **[[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Preprocessing and Artifact Handling/Artifact Subspace Reconstruction (ASR)|Artifact Subspace Reconstruction (ASR)]]**: Introduces related signal-processing methods centered on artifact subspace reconstruction (ASR).
- **Ocular and Electromyographic Artifact Regression**: Introduces regression-based artifact-handling methods for ocular- and electromyographic-related interference.
- **Bad-Channel Interpolation and Trial Rejection**: Introduces interpolation and rejection methods from the two perspectives of abnormal recording channels and abnormal trials.
- **Stimulus Artifact Suppression**: Introduces artifact-suppression methods for stimulus-related interference.
- **Short-Separation Channel Regression for Blood-Flow Signals and Physiological Noise Correction**: Introduces related regression and correction methods centered on short-separation channel information and physiological noise in blood-flow-related signals.
- **Environmental Noise Suppression for [[TBF-BS/EN/03_Methods and Models/Neural Activity Measurement/Magnetoencephalography|Magnetoencephalography]]**: Introduces related suppression methods for environmental noise in magnetoencephalographic recordings.
- **[[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Preprocessing and Artifact Handling/Spike Detection and Spike Sorting|Spike Detection and Spike Sorting]]**: Introduces related processing methods from the perspective of detecting and classifying neural spike events.
- **[[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Preprocessing and Artifact Handling/Threshold-Crossing Counting|Threshold-Crossing Counting]]**: Introduces related processing methods centered on counting events in which a signal crosses a set threshold.

## Knowledge Connections

You may first read about filtering, referencing, and baseline processing, then combine it with processing topics such as independent component analysis, artifact subspace reconstruction, artifact regression, bad-channel interpolation, and trial rejection. Stimulus artifacts, blood-flow physiological noise, and magnetoencephalographic environmental noise each correspond to different interference targets, while spike detection and sorting and threshold-crossing counting can be read in connection with neural spike event processing. This group does not prescribe the above methods as a fixed processing pipeline applicable to all signals.
