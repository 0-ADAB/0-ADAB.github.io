---
publish: true
aliases:
  - Assessment of Tissue Injury Risk from Neural Stimulation
  - Evaluation of Electrical Stimulation Injury Thresholds
  - Safety assessment of neural stimulation-induced damage
title: How Is Neural Stimulation Injury Risk Assessed?
description: Reviews risk assessment methods for neural tissue and electrode–tissue interface injury in BCI and neural prostheses that inject charge into the nervous system, centered on Shannon's criterion, electrochemical charge-injection windows, and medical device risk management, with original parameter ranges, microelectrode extrapolation limits, and counterexamples.
created: 2026-12-19T06:26:15.773Z
---

# How Is Neural Stimulation Injury Risk Assessed?

> **Core question:** For BCI and neural prostheses that deliver electrical pulses to the central or peripheral nervous system, what metrics and validation methods do existing studies use to judge whether stimulation causes injury to neural tissue or to the electrode–tissue interface? Within what parameter ranges do these criteria hold, and under what conditions is additional verification required?

## Why It Matters?

The write pathway of a BCI relies on electrical stimulation to produce artificial sensation or modulate neural activity. Stimulation charge influences neural recruitment and electrode polarization; increasing charge does not equate to lowering activation thresholds or improving perceptual resolution (Merrill et al., 2005, J Neurosci Methods). Quantifying the boundary between effective stimulation and tolerable stimulation underlies the selection of stimulation parameters, electrode material and geometry design, nonclinical validation protocols, and clinical programming upper limits.

This is especially critical for long-term implanted BCI. Intracortical microstimulation, visual and auditory prostheses, and closed-loop sensory feedback repeatedly deliver pulses over scales of months to years, whereas most classical safety data come from animal experiments lasting a few hours. Extrapolating assessment methods without qualification can both rule out promising parameter sets and underestimate risks from new waveforms and new materials (Cogan et al., 2016, J Neural Eng).

## Scope of the Question and Operational Definitions

This question addresses injury risk assessment for charge injection across the electrode–tissue interface, covering histological damage to neurons and axons, stimulation-induced suppression of excitability, and interface damage such as electrode corrosion, gas generation, and local pH shifts. Transcranial electrical stimulation, surgery and infection, encapsulation failure, and heating from wireless power transfer are addressed in other nodes; they are mentioned here only as exposure conditions or related factors within a risk framework.

| Variable or endpoint | Definition and units | Role in assessment |
| --- | --- | --- |
| Charge per phase $Q$ | Integral of current over one phase of a single pulse, $Q=\int I\,dt$, µC/phase or nC/phase | One of the metrics characterizing stimulation exposure |
| Charge density per phase $D$ | $D=Q/A$, where $A$ is electrode geometric surface area, µC·cm⁻²·phase⁻¹ | Normalized measure of current concentration at the electrode interface |
| Pulse width, frequency, duty cycle, exposure duration | Single-phase duration µs; repetition rate Hz; fraction of pulse-train time %; total stimulation duration | Factors not explicitly included in Shannon's original criterion |
| Waveform and charge balance | Phase order, symmetry, interphase gap, and DC leakage of biphasic pulses | Determines electrode potential drift and extent of irreversible reactions |
| Histological endpoints | Neuronal shrinkage, hyperchromasia, extracellular edema, axonal and dendritic swelling; blinded grading or counting | Direct basis of classical injury criteria |
| Functional endpoints | Stimulation-induced neuronal excitability decrement (SIDNE), evoked-potential threshold | May appear in the absence of histological changes |
| Electrochemical endpoints | Water electrolysis window, platinum dissolution particles, bubbles, pH change, charge injection capacity | Criteria for reversibility of interface reactions and electrode integrity |

The constant $k$ in Shannon's criterion depends on the units used for $D$ and $Q$. This node follows the original convention of substituting µC/phase and µC·cm⁻²·phase⁻¹ (Shannon, 1992, IEEE TBME). If both values are converted from µC to nC, $k$ computed from the same equation increases by 6; units and boundary numerical values must therefore never be mixed.

## Established Understanding and Main Explanations

### Two Injury Pathways

Injury mechanisms include neural-activity-related injury and electrode-interface reactions, and both may coexist. Post-stimulation suppression of excitability can persist for days without visible histological abnormality; its occurrence alone does not prove excitotoxicity. Irreversible interface reactions can include water electrolysis, local pH change, and electrode dissolution (Cogan et al., 2016, J Neural Eng; Cogan, 2008, Annu Rev Biomed Eng).

Kumsa et al. proposed a more specific hypothesis: for cathodic-first, charge-balanced biphasic pulses, $k\approx1.75$ corresponds to the boundary where platinum anodic potential enters a dissolution regime, and cell injury arises from platinum dissolution products. This explanation remains a hypothesis to be tested; the 2019 study examined rat subcutaneous tissue, and the authors stated that corresponding validation in cat brain was still needed (Kumsa et al., 2019, J Neural Eng).

### Shannon's Empirical Criterion

Shannon organized histological data from McCreery et al. into a log relationship between charge density per phase and charge per phase (Shannon, 1992, IEEE TBME; McCreery et al., 1990, IEEE TBME):

$\log_{10} D = k - \log_{10} Q,\qquad D=\frac{Q}{A},\qquad 10^{k}=QD$

$k$ is an adjustable parameter of the empirical boundary, typically discussed in the literature as 1.5–2.0; Cogan et al. adopt 1.85 in their Figure 1 as a qualitative dividing line, and lowering $k$ makes screening more conservative. Direct algebraic transformation of the equation gives $Q=\sqrt{10^k A}$ at fixed $k$ (with each variable expressed in the units stated above), so the boundary charge for a disc electrode is proportional to the square root of area, i.e. to circumference; this holds for any $k$, not only $k=2$. Near-field edge current concentration is a mechanistic explanation for this relationship rather than independent proof. Under a far-field point-source approximation, the influence of electrode shape weakens, but injury from interface reactions still cannot be excluded (Cogan et al., 2016, J Neural Eng, Eq. 1, Figs. 1–2).

### Electrochemical Reversibility Criteria

Whether electrode potential exceeds the water electrolysis window is another evaluation metric, but remaining within the water window does not rule out other irreversible reactions, nor does it prove tissue safety. For platinum versus an Ag|AgCl reference, the commonly used window is approximately $-0.6\ \mathrm{V}$ to $+0.8\ \mathrm{V}$ (near pH 7); subtracting the access voltage from the voltage transient to obtain the maximum cathodic potential yields the reversible charge injection capacity that avoids water electrolysis (Cogan, 2008, Annu Rev Biomed Eng). With 0.2 ms charge-balanced biphasic pulses, the measured platinum charge injection upper limit was $50\sim150\ \mathrm{\mu C/cm^2}$ (geometric area basis), 3 to 10 times lower than earlier estimates made with longer pulse widths and sufficiently reversible surface reactions (Rose & Robblee, 1990, IEEE TBME). Charge balance and inter-pulse shorting are used to limit net DC and cumulative potential drift, and constitute routine waveform design requirements (Merrill et al., 2005, J Neurosci Methods).

## Key Studies and Evidence

### Original Animal Evidence

- **Study source:** McCreery et al., in vivo cat cortical stimulation (McCreery et al., 1990, IEEE TBME).
- **Subjects, task, and conditions:** Platinum electrodes of $0.002\sim0.5\ \mathrm{cm^2}$ were placed on the parietal cortex of adult cats; continuous stimulation began 10 days after implantation and lasted 7 h, using symmetric, charge-balanced, constant-current biphasic pulses, 400 µs per phase, 50 Hz, with histology performed immediately after stimulation.
- **Main results:** Charge density (electrode surface basis) and charge per phase jointly determine the injury threshold, with the interaction covering charge densities of approximately $10\sim800\ \mathrm{\mu C/cm^2}$ and charges per phase of approximately $0.05\sim5.0\ \mathrm{\mu C/ph}$; on larger electrodes, lower charge density combined with higher charge per phase could still cause injury, e.g. $12\ \mathrm{\mu C/cm^2}$ with $6\ \mathrm{\mu C/ph}$ produced injury (McCreery et al., 1990, IEEE TBME; Cogan et al., 2016, J Neural Eng).
- **Applicability boundary:** A single pulse width, single frequency, short exposure, specific electrode material, and specific cortical site; cannot be extrapolated directly to different frequencies, waveforms, or long-term exposure (Cogan et al., 2016, J Neural Eng).

### Clinical Conventions and Reassessment

The commonly cited $30\ \mathrm{\mu C/cm^2}$ upper limit for DBS comes from substituting a clinical electrode with geometric area $0.06\ \mathrm{cm^2}$ into the Shannon line at $k\approx1.75$; Kuncel and Grill emphasize that this value is a loose estimate of non-injurious stimulation, and that shorter pulse widths reduce injected charge at equivalent effect, widening the therapeutic window (Kuncel & Grill, 2004, Clin Neurophysiol; Cogan et al., 2016, J Neural Eng). This value was also proposed as a $30\ \mathrm{\mu C/cm^2}$ limit in cochlear implants, and Shepherd et al. (2021) discuss cochlear-implant-specific limits; AAMI standard clauses were not directly verified in this round, so their specific numerical values are not cited as current normative requirements.

Cogan et al.'s review treats macroelectrode and microelectrode data separately: on macroelectrodes the Shannon line separates injured from uninjured data fairly well, whereas microelectrode data fall below the threshold predicted at $k=1.85$ and show a charge-per-phase injury threshold of about $4\ \mathrm{nC/ph}$. The review also notes that pulse frequency, duty cycle, current density, non-uniform current distribution, and electrode material are not explicitly included in Shannon's equation, and that in vivo reversible charge injection capacity may be an order of magnitude lower than in saline measurements (platinum and activated iridium oxide) or about fourfold lower (sputtered iridium oxide) (Cogan et al., 2016, J Neural Eng).

### Standards and Counterexamples

Medical device regulation uses framework-level criteria. ISO 14708-3:2017 applies to active implantable medical devices for electrical stimulation of the central and peripheral nervous system, specifying type tests used to evaluate prototype behavioral response; ISO 14971:2019 requires establishing a lifecycle risk management process and requires manufacturers to set their own risk acceptability criteria, without specifying an acceptable risk level in the standard itself (ISO, 2017, ISO 14708-3; ISO, 2019, ISO 14971).

Shepherd et al. bilaterally implanted platinum electrode arrays in six cats, stimulating one side and using the other as an implanted unstimulated control. The study used $267\ \mathrm{\mu C/cm^2/ph}$ (central electrode, $k=1.73$) for up to 26 weeks; stimulation was terminated early in some animals, see original Table 1. Tissue response and platinum corrosion increased on the stimulated side, but no loss of auditory neurons or elevation of evoked-potential thresholds was observed. Thus a single neural functional endpoint cannot represent all injury endpoints, and staying below a Shannon boundary does not guarantee electrode integrity. The results cannot be extrapolated as permission for long-term stimulation in humans (Shepherd et al., 2021, J Neural Eng, Table 1, Discussion and Conclusions).

## Current Best-Supported Answer

Existing evidence supports a tiered assessment framework; a single universal threshold for arbitrary devices is not currently available.

1. **Define applicability conditions first.** Specify electrode geometry and material, geometric surface area convention, target tissue and electrode distance, waveform, pulse width, frequency, duty cycle, total exposure duration, and the injury endpoint adopted. Comparing thresholds without these conditions lacks basis (Cogan et al., 2016, J Neural Eng).
2. **Use empirical screening for near-field macroelectrodes.** Locate the parameter point with $\log_{10} D = k-\log_{10} Q$, and state the $k$ value and unit convention; different $k$ values in the literature represent different empirical boundaries and should not be used directly as pass/fail criteria for a specific device. $30\ \mathrm{\mu C/cm^2}$ is a derived value for a specific electrode area; using it alone misses injury caused by high charge per phase (Shannon, 1992, IEEE TBME; Kuncel & Grill, 2004, Clin Neurophysiol).
3. **Perform electrochemical and waveform checks in parallel.** Use voltage transients to confirm electrode potential remains within the water window, measure reversible charge injection capacity under the device and conditions at hand, and check charge balance and electrode potential; distinguish saline measurements from in vivo measurements (Cogan, 2008, Annu Rev Biomed Eng; Rose & Robblee, 1990, IEEE TBME).
4. **Set separate criteria for microelectrodes and new materials.** Microelectrodes do not follow the macroelectrode charge-density–charge-per-phase co-dependence; Figure 5 of the review shows an observational boundary of about $4\ \mathrm{nC/ph}$, and the authors explicitly warn against assigning this value overly strong universal significance; long-term in vivo capacity and injury thresholds for porous platinum, TiN, iridium oxide, and conducting polymers must be verified separately (Cogan et al., 2016, J Neural Eng).
5. **Close with verification under target conditions.** Obtain histological and functional endpoints in the target species, target site, and exposure duration, and form records of hazard identification, estimation, evaluation, and control under ISO 14971; when parameters exceed existing guidance, support them with dedicated safety studies rather than declaring safety directly from being "below a threshold" (ISO, 2019, ISO 14971; Shepherd et al., 2021, J Neural Eng).

## Evidence Quality and Inference Boundaries

Classical data come from cat cortex under light anesthesia with 50 Hz, 0.4 ms/phase stimulation for about 7 h, with electrode areas mostly $0.01\sim0.5\ \mathrm{cm^2}$; extrapolating this to human implants lasting months to years, other brain regions, peripheral nerves, or different waveforms substantially weakens the evidence (McCreery et al., 1990, IEEE TBME; Cogan et al., 2016, J Neural Eng). Different $k$ values reflect different empirical boundaries rather than a unified regulation; units must be consistent when comparing (Cogan et al., 2016, J Neural Eng).

Histological endpoints have limited resolution: functional changes such as SIDNE can appear without histological abnormality, and existing follow-up is insufficient to judge whether low-level platinum particles and local foreign-body reactions translate into functional impairment (Cogan et al., 2016, J Neural Eng; Shepherd et al., 2021, J Neural Eng). Geometric surface area is easy to measure, whereas electrochemical surface area depends on measurement method and current conditions; in vivo charge injection capacity is lower than in vitro values for some materials and conditions, and voltage transients at short pulse widths are also affected by tissue capacitance, so limits measured in saline should not be used directly as in vivo safety thresholds (Cogan, 2008, Annu Rev Biomed Eng; Cogan et al., 2016, J Neural Eng).

Verification scope of this round: relevant passages of the publicly available full texts of Cogan 2016 and Shepherd 2021; abstracts and bibliographic information for Shannon, McCreery, Merrill, Kuncel, Rose, and Kumsa; abstract and publicly available body excerpts of Cogan 2008; official standard scope descriptions. The official pages for ISO 14708-3:2017 and ISO 14971:2019 show review confirmation in 2026 and 2025 respectively (verification date: 2026-12-07). Full standard texts and AAMI clauses were not verified, and conformity is not judged on that basis. Competing views exist on the mechanistic explanation of $k\approx1.75$; they are presented side by side without adjudication (Cogan et al., 2016, J Neural Eng; Kumsa et al., 2019, J Neural Eng).

## Unresolved Questions

The following are limitations raised by the cited literature and issues this node still needs to verify; they do not represent confirmed field-wide research gaps as of now.

- Long-term in vivo charge injection capacity and injury thresholds for microelectrodes and porous or coated materials, and unified methods for the electrochemical surface area convention (Cogan et al., 2016, J Neural Eng).
- Whether SIDNE under high-frequency, high-duty-cycle stimulation converts into detectable histological damage, and the clinical significance of such changes in human populations (Cogan et al., 2016, J Neural Eng).
- The physical mechanism of the Shannon boundary: how much is contributed by overexcitation/excitotoxicity versus toxicity of platinum dissolution products, requiring direct testing with histological endpoints (Kumsa et al., 2019, J Neural Eng).
- Methods for extrapolating short-term animal data to long-term human implantation, and the limitation imposed by inconsistent stimulation parameter reporting on cross-study comparison (Cogan et al., 2016, J Neural Eng).

## References

| In-text citation | Author/organization, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Shannon, 1992, IEEE TBME) | Shannon RV. A model of safe levels for electrical stimulation | IEEE Transactions on Biomedical Engineering, 39(4):424–426 | [10.1109/10.126616](https://doi.org/10.1109/10.126616) | Original model study (abstract verified; equation cross-checked against Cogan 2016 Eq. 1) | Proposes $\log D=k-\log Q$ and near/mid/far-field distinctions; $k$ based on limited cat cortex data, applicability scope cross-checked against Cogan 2016 review |
| (McCreery et al., 1990, IEEE TBME) | McCreery DB, Agnew WF, Yuen TGH, Bullara LA. Charge density and charge per phase as cofactors in neural injury induced by electrical stimulation | IEEE Transactions on Biomedical Engineering, 37(10):996–1001 | [10.1109/10.102812](https://doi.org/10.1109/10.102812) | Original animal experiment (abstract verified) | Charge density and charge per phase jointly determine injury threshold; limited to cat cortex, 7 h, 50 Hz, 0.4 ms/phase |
| (Merrill et al., 2005, J Neurosci Methods) | Merrill DR, Bikson M, Jefferys JGR. Electrical stimulation of excitable tissue: design of efficacious and safe protocols | Journal of Neuroscience Methods, 141(2):171–198 | [10.1016/j.jneumeth.2004.10.020](https://doi.org/10.1016/j.jneumeth.2004.10.020) | Review (abstract verified) | Charge injection mechanisms, electrode potential, tissue and electrode injury mechanisms; provides no universal numerical thresholds |
| (Cogan, 2008, Annu Rev Biomed Eng) | Cogan SF. Neural stimulation and recording electrodes | Annual Review of Biomedical Engineering, 10:275–309 | [10.1146/annurev.bioeng.10.061807.160518](https://doi.org/10.1146/annurev.bioeng.10.061807.160518) | Review (abstract and public body excerpts verified) | Water window, charge injection capacity, material differences, in vivo vs in vitro differences; focuses on microelectrode characterization, not clinical outcome evidence |
| (Rose & Robblee, 1990, IEEE TBME) | Rose TL, Robblee LS. Electrical stimulation with Pt electrodes VIII: electrochemically safe charge injection limits with 0.2 ms pulses | IEEE Transactions on Biomedical Engineering, 37(11):1118–1120 | [10.1109/10.61038](https://doi.org/10.1109/10.61038) | Original electrochemical experiment (abstract verified) | Safe charge injection upper limit for platinum at 0.2 ms biphasic pulses: 50–150 µC/cm²; conditions limited to that pulse width and electrolyte environment |
| (Kuncel & Grill, 2004, Clin Neurophysiol) | Kuncel AM, Grill WM. Selection of stimulus parameters for deep brain stimulation | Clinical Neurophysiology, 115(11):2431–2441 | [10.1016/j.clinph.2004.05.031](https://doi.org/10.1016/j.clinph.2004.05.031) | Review and modeling (abstract verified) | DBS charge density limit of 30 µC/cm² and its origin; authors note the limit is a loose estimate |
| (Cogan et al., 2016, J Neural Eng) | Cogan SF, Ludwig KA, Welle CG, Takmakov P. Tissue damage thresholds during therapeutic electrical stimulation | Journal of Neural Engineering, 13(2):021001 | [10.1088/1741-2560/13/2/021001](https://doi.org/10.1088/1741-2560/13/2/021001) | Review (including regulator authors; full text verified) | Systematically organizes applicability of Shannon's criterion, microelectrode differences, in vivo/in vitro charge injection capacity gap; identifies multiple unincluded factors |
| (Kumsa et al., 2019, J Neural Eng) | Kumsa DW, Hudak EM, Bhadra N, Mortimer JT. Electron transfer processes occurring on platinum neural stimulating electrodes: pulsing experiments for cathodic-first, charge-imbalanced, biphasic pulses for 0.566 ≤ k ≤ 2.3 in rat subcutaneous tissues | Journal of Neural Engineering, 16(2):026018 | [10.1088/1741-2552/aaf931](https://doi.org/10.1088/1741-2552/aaf931) | Original experiment and mechanistic hypothesis (abstract verified) | Proposes $k\approx1.75$ as the boundary of platinum dissolution toxicity; authors explicitly list it as a hypothesis awaiting validation |
| (Shepherd et al., 2021, J Neural Eng) | Shepherd RK, Carter PM, Dalrymple AN, et al. Platinum dissolution and tissue response following long-term electrical stimulation at high charge densities | Journal of Neural Engineering, 18(3):036021 | [10.1088/1741-2552/abe5ba](https://doi.org/10.1088/1741-2552/abe5ba) | Original animal experiment (full text verified) | No loss of auditory neurons observed at 267 µC/cm²/ph for up to 26 weeks, but tissue response and platinum corrosion increased; single species and site |
| (ISO, 2017, ISO 14708-3) | ISO. Implants for surgery — Active implantable medical devices — Part 3: Implantable neurostimulators | ISO 14708-3:2017, edition 2 | [iso.org/standard/60539.html](https://www.iso.org/standard/60539.html) | International standard (public scope verified, full text not obtained) | Specifies type tests for active implantable devices stimulating central and peripheral nerves; not equivalent to clinical efficacy |
| (ISO, 2019, ISO 14971) | ISO. Medical devices — Application of risk management to medical devices | ISO 14971:2019, edition 3 | [iso.org/standard/72704.html](https://www.iso.org/standard/72704.html) | International standard (public scope verified, full text not obtained) | Lifecycle risk management framework; does not specify acceptable risk levels |
