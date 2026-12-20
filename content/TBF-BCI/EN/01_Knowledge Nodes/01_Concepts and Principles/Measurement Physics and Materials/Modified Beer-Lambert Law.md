---
publish: true
aliases:
  - modified Beer–Lambert law
  - MBLL
  - differential MBLL
  - dMBLL
  - Beer–Lambert law
  - BLL
  - differential pathlength factor
  - DPF
  - partial pathlength
title: Modified Beer–Lambert Law
description: The modified Beer–Lambert law linearly links changes in light attenuation in scattering tissue to changes in chromophore concentration through a differential pathlength factor; because the geometric term is unknown, it can yield only relative changes in concentration.
created: 2026-12-18T17:40:10.077Z
---

# Modified Beer–Lambert Law

> **One-sentence definition:** The modified Beer–Lambert law (MBLL) replaces the geometric thickness in the standard Beer–Lambert law with the mean photon pathlength lengthened by scattering (expressed as the source–detector separation multiplied by the dimensionless differential pathlength factor, DPF), and adds a constant term that depends on geometry and coupling and is canceled in differential measurements; it thereby linearly links changes in light attenuation to changes in chromophore concentration in tissue where scattering dominates (Delpy et al., 1988, Phys Med Biol; Oshina & Spigulis, 2021, J Biomed Opt).

## Quick Understanding

In a cuvette, absorbance is determined only by "concentration × pathlength," and the pathlength is simply the cuvette thickness. Tissue is not a cuvette: after photons enter, they are scattered repeatedly, and the path they actually travel is far longer than the straight-line distance from the light source to the detector (in the adult head the DPF is about 6, meaning the path is about 6 times the separation; Duncan et al., 1995, Phys Med Biol, abstract-level). Moreover, we know neither how much light actually couples into the tissue nor how large the fixed losses introduced by the instrument and boundaries are.

MBLL handles this by absorbing "path lengthening" into an experimentally measurable factor, packing the "unknown fixed losses" into a constant term G, and then relying on **subtracting two successive measurements on the same channel** to cancel G together with the coupling term. The price is that only concentration **changes** can be obtained, not absolute concentrations. This is precisely the fundamental reason why continuous-wave fNIRS reports only ΔcHbO/ΔcHbR in all BCI literature (Scholkmann & Wolf, 2013, J Biomed Opt, abstract-level).

## Conceptual Definition and Boundaries

**Working definition.** This node defines the MBLL conversion law itself: where it comes from, what each term is, under what conditions it holds, and where errors enter.

**Includes.** The form and assumptions of the standard Beer–Lambert law; why it fails in scattering media; the OD form and intensity form of MBLL; the differential form (dMBLL) and its conditions of validity; the distinction between DPF and partial pathlength and where their values come from; the relationship of continuous-wave, frequency-domain, and time-domain measurements to MBLL; and verified magnitudes of error.

**Does not include.**

- The physical origins of tissue absorption and scattering parameters themselves (μa, μs′, g, optical window) belong to the [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Measurement Physics and Materials/Light Absorption and Scattering|Light Absorption and Scattering]] concept.
- The physiological interpretation of the BOLD effect and blood-oxygenation changes belongs to other concept nodes; the meaning of hemoglobin concentration changes as a signal is covered by nodes on the 02\_signal side.
- Instrument implementation (light sources, detectors, modulation schemes) and image reconstruction algorithms belong to method/hardware nodes; this node touches on them only briefly in relation to MBLL.

**Distinction from neighboring concepts.** "Optical pathlength (OPL)" is a mean pathlength with the dimension of length; "DPF" is its ratio to the source–detector separation (dimensionless); "partial pathlength" counts only the part of the path passing through a particular tissue layer and determines the sensitivity to absorption changes in that layer. The three cannot be used interchangeably (Okada & Delpy, 2003, Appl Opt, abstract-level).

## Core Principles and Key Properties

### 1. The Standard Beer–Lambert Law and Its Premises

$I=I_0\,e^{-\mu_a d},\qquad A=\log\frac{I_0}{I}\propto d,\qquad A(\lambda)=\log\frac{I_0}{I}=\varepsilon(\lambda)\cdot d\cdot c$

- I₀: incident light intensity; I: light intensity after transmission through thickness d (same units, so the ratio is dimensionless).
- d: thickness of the absorbing layer / geometric pathlength, in cm.
- μa: absorption coefficient, in cm⁻¹.
- ε: molar extinction coefficient, in cm⁻¹ M⁻¹ (also written M⁻¹cm⁻¹).
- c: concentration of absorbing molecules, in M (mol/L).
- A: absorbance (dimensionless, using the common logarithm).

For the above form and the history of its proposal (Bouguer 1729 proposed that the intensity of a collimated beam decays exponentially with pathlength; Lambert 1760 gave the mathematical formulation, namely absorbance is proportional to pathlength; Beer 1852 incorporated concentration into the absorption coefficient), see (Oshina & Spigulis, 2021, J Biomed Opt, full-text level).

The law's premises are listed one by one: the radiation beam is monochromatic, collimated, and perpendicular to the sample surface; absorption is by a single molecular species independently (without coupling to other molecules); intermolecular interactions do not change the absorption probability; and the sample is homogeneous and does not scatter radiation (same source, full-text level). Oshina & Spigulis also point out that "strictly satisfying these conditions may be impossible in reality, especially when the object measured is living tissue."

### 2. Physical Origins of Failure in Tissue

(Oshina & Spigulis, 2021, full-text level) judge: "Scattering is the main problem for the proper application of the Beer–Lambert law; if scattering is non-negligible, calculation of chromophore concentrations is inaccurate." The mechanism has two layers:

- Both Mie scattering and Rayleigh scattering are present in tissue, and their efficiencies vary with wavelength; the optical pathlength (OPL) therefore itself depends on wavelength and in turn affects the absorption term (same source).
- Continuous-wave measurements that record only intensity cannot distinguish absorption μa from scattering μs′, and therefore cannot provide an absolute characterization of tissue optical properties (Dehaes et al., 2011, Biomed Opt Express, full-text level).

The earliest attempt at a scattering correction came from blood itself: Twersky added a scattering loss from red blood cells to the pathlength term, writing an intercept form

$\mathrm{OD}=m\varepsilon+B,\qquad m=cd,\quad B=\text{scattering-related intercept}$

The consequence is that when ε is large, OD is approximately linear in concentration, whereas when ε is small, scattering dominates and OD relates to concentration parabolically (Oshina & Spigulis, 2021, full-text level). This shows that scattering destroys not only the proportionality constant but also linearity itself—MBLL works in the sense of "winning linearity back," and it holds only for differential measurements and small changes.

### 3. Forms of MBLL and the Meaning of Each Term

For diffuse reflectance measurements of tissue, the MBLL given by Delpy et al. is

$\mathrm{OD}(\lambda)=-\log\frac{I}{I_0}=\mathrm{DPF}(\lambda)\cdot\mu_a(\lambda)\cdot d_{io}+G$

- DPF(λ): differential pathlength factor, dimensionless, depending on the absorption coefficient, scattering coefficient, and scattering phase function; it converts the geometric separation into the mean photon pathlength.
- μa(λ): tissue absorption coefficient, in cm⁻¹.
- d\_io: the inter-optode distance between source and detector, in cm.
- G: a geometry-related factor (dimensionless) covering coupling, boundary, and fixed instrument losses.

The original explicitly notes: "Because G is generally unknown, this equation cannot be used to obtain absolute chromophore concentrations." (Oshina & Spigulis, 2021, full-text level) The equivalent intensity form is

$I=\chi\, I_0\, e^{-\mu_a\cdot \mathrm{DPF}\cdot d+G}$

where χ is the light coupling efficiency and d is the fiber separation (same source). "Because both χ and G are unknown, near-infrared spectroscopy usually measures intensity changes under the condition that χ and G remain constant." (same source)

One must note the convention for the logarithm base: Eq. (8) of that paper defines OD using the common logarithm (log₁₀), whereas its differential form Eq. (15) is written with the natural logarithm ln; the two differ by a constant factor ln 10. When comparing attenuation quantities or concentration conversion coefficients across the literature, the base must first be checked (Oshina & Spigulis, 2021, full-text level).

Magnitude of DPF: in biological tissue it is usually between 3 (muscle) and 6 (adult head) (Oshina & Spigulis, 2021, full-text level). It must be determined experimentally: time-domain measurement gave the pathlength across the rat head as 5.3 ± 0.3 times its head diameter (Delpy et al., 1988, abstract-level); phase-resolved measurement at 807 nm gave adult head 6.26 (±14.1%), newborn head 4.99 (±9%), adult forearm 4.16 (±18.8%), and adult calf 5.51 (±18%) (Duncan et al., 1995, abstract-level).

### 4. The Differential Form (dMBLL) and the Quantities Canceled

$\Delta A=\ln\frac{I_1}{I_2}=L\cdot\Delta\mu_a$

Here I₁ and I₂ are the light intensities measured on the same channel in two states (or at two wavelengths), and L is the mean optical pathlength (in cm, equal to the product of DPF and source–detector separation). The change in absorption coefficient is contributed by two hemoglobins:

$\Delta\mu_a(\lambda)=\varepsilon_{\mathrm{O_2Hb}}(\lambda)\,\Delta c_{\mathrm{O_2Hb}}+\varepsilon_{\mathrm{HHb}}(\lambda)\,\Delta c_{\mathrm{HHb}}$

Writing the equations jointly at two wavelengths λ₁ and λ₂ solves for ΔcO2Hb and ΔcHHb (Oshina & Spigulis, 2021, full-text level; their Eqs. (17)–(18) give explicit solutions; in these equations L is the mean pathlength in cm, ε is in cm⁻¹ M⁻¹, and c is in M).

Differentiation is legitimate because subtraction eliminates all quantities independent of state: G and χ do not appear in ΔA. Its condition of validity is likewise stated explicitly: "The differential form of MBLL (dMBLL) is correct for relatively small attenuation changes, provided that G (the geometry-related factor) is constant and absorption is homogeneous." (same source, full-text level)

Three rules of use follow:

1. The attenuation change must be "small"—a large change alters μa and hence the pathlength distribution, so L is no longer constant.
2. Coupling and geometry must remain unchanged between the two measurements—loose attachment or scalp indentation will change G.
3. Absorption must be approximately homogeneous—a strong local change in absorption distorts the concentration converted under the homogeneous assumption (Strangman et al., 2003, NeuroImage, abstract-level).

### 5. Dependence Structure of DPF and Error Propagation

- **With separation**: DPF is approximately constant once the source–detector separation exceeds about 2.5 cm (Duncan et al., 1995, abstract-level; consistent with Oshina & Spigulis 2021's condition in semi-infinite geometry that "when d\_io > 2.5 cm, the dependence of DPF on d\_io is negligible").
- **With wavelength**: measured DPF shows systematic wavelength differences across four wavelengths (690/744/807/832 nm) (Duncan et al., 1995, abstract-level).
- **With age**: 283 participants aged 1 day to 50 years (200 MHz, 4.5 cm separation) gave the empirical equations DPF₆₉₀ = 5.38 + 0.049·Age^0.877, DPF₇₄₄ = 5.11 + 0.106·Age^0.723, DPF₈₀₇ = 4.99 + 0.067·Age^0.814, and DPF₈₃₂ = 4.67 + 0.062·Age^0.819 (Age in years; Duncan et al., 1996, Pediatr Res, abstract-level); adult values are higher than newborn values, and the reliability of obtaining values for children by interpolation is unclear (same source).
- **General analytical expression**: for the human forehead, DPF(λ, Age) = 223.3 + 0.05624·Age^0.8493 − 5.723×10⁻⁷·λ³ + 0.001245·λ² − 0.9025·λ (λ in nm, Age in years)—this library records it from (Oshina & Spigulis, 2021, full-text level) quoting Eq. (10) of (Scholkmann & Wolf, 2013, J Biomed Opt, abstract-level); the latter abstract also confirms that DPF depends on wavelength, participant age, and tissue type, and has been validated on six independent DPF datasets.
- **Individual spread versus the choice of a fixed value**: Duncan et al. point out that "the spread of values is wide, implying that ideally DPF should be measured in each study" (Duncan et al., 1996, abstract-level). The case for fixed values is that tissue scattering coefficients decrease approximately linearly with wavelength in the visible–near-infrared range and that attenuation slopes are similar across tissue types (Oshina & Spigulis, 2021, full-text level).
- **Magnitude of error**: because expansion in small wavelength differences explicitly contains the ∂DPF/∂λ term, the choice of DPF scheme and of molar extinction coefficient tables directly changes the result; one comparison showed that using a constant 6 versus the forehead formula, and selecting three different sets of ε values (Prahl/Cope/Zijlstra), gave hemoglobin changes differing by 5%–25% (Izzetoglu & Holtzer, as cited in Oshina & Spigulis, 2021, full-text level).

### 6. Partial Pathlength: DPF Is Not Brain Sensitivity

Mean optical pathlength is a property of all detected photons, whereas "how much signal change is produced by an absorption change in the brain" is determined by the partial optical pathlength in the brain layer. Results from Monte Carlo layered adult head models show that low scattering caused by arachnoid trabeculae in the CSF layer has little effect on the mean optical pathlength directly measurable in time-domain experiments, yet strongly affects the partial pathlength within brain tissue; at a 30 mm separation, the intracerebral partial pathlength depends mainly on the depth of the inner surface of the skull, while the sensitivity profile is significantly affected by CSF layer thickness; thickening of the skull increases the mean optical pathlength while decreasing the mean partial pathlength in the brain, so "using the mean optical pathlength in place of the partial pathlength to compensate for differences in extracerebral thickness is inappropriate" (Okada & Delpy, 2003, Appl Opt I/II, abstract-level). In adults, extracerebral thickness can exceed 1 cm and is the dominant source of this type of error (Dehaes et al., 2011, full-text level).

### 7. Relation to Different Measurement Modes and Other Laws (Brief)

- **Time domain**: the flight time of picosecond pulses can directly estimate optical pathlength in tissue; Monte Carlo shows that the mean of the temporally dispersed pulse is related to the pathlength used in quantitative spectral calculations and has been validated in phantoms (Delpy et al., 1988, abstract-level).
- **Frequency domain**: the phase and attenuation of intensity-modulated (200 MHz) light can give absolute optical pathlength (Duncan et al., 1995, abstract-level); frequency-domain multi-distance methods use the slope across multiple separations to invert baseline optical properties (Dehaes et al., 2011, full-text level).
- **Continuous wave**: can provide only relative concentration changes of oxygenated/deoxygenated hemoglobin (Scholkmann & Wolf, 2013, abstract-level; Dehaes et al., 2011, full-text level), whose cost is precisely the differential form in Section 4 of this node.
- **Extended MBLL (EMLB)**: OD(λ) = G₀ + μa·d₀ + G₁λ + λe^(−μa·d₁), which explicitly writes scattering and epidermal absorption as wavelength terms; in a Monte Carlo comparison of a two-layer skin model, the mean absolute error was 10% for MBLL and 0.4% for the extended form (Huong et al., as cited in Oshina & Spigulis, 2021, full-text level).
- **Alternative routes**: approaches that do not use MBLL at all include the diffusion approximation (Arridge et al., 1993, Med Phys, abstract-level) and Monte Carlo forward/inverse modeling (Oshina & Spigulis, 2021, full-text level).

## Relationship to Brain-Computer Interfaces

- **The nature of the output quantity is determined by this law.** The characteristic of fNIRS-BCI is relative concentration change rather than an absolute physiological quantity; therefore, comparison across sessions and participants must first be normalized, and continuous decoding metrics (correlation coefficient, R², RMSE) can only be interpreted against within-individual baselines; see [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Evaluation Metrics and Evidence Concepts/C-100 Continuous Decoding Metrics (Correlation Coefficient, R2, RMSE)|C-100 Continuous Decoding Metrics (Correlation Coefficient, R2, RMSE)]] and [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Domain Boundaries and Classification/Classification of BCI by Signal Modality|Classification of BCI by Signal Modality]].
- **Systematic error and confounding are design constraints.** Wavelength selection must balance the propagation of random and systematic errors, while systemic physiological signal confounds must be filtered out, overlapping measurements used to improve spatial resolution, and structural/functional MRI priors used to reduce partial-volume error; the paper also explicitly stated that at that time it could provide only relative measurements (Boas et al., 2004, NeuroImage, abstract-level).
- **Comparisons between channels require caution.** Global changes can be measured reliably, whereas local changes produce erroneous concentration estimates under the homogeneity assumption; the error sources were classified into four categories (absolute and relative differences in pathlength factors between wavelengths, location and extent of the absorption change relative to the probe, possible differences in the spatial distributions of the two hemoglobins, and the possibility of simultaneously monitoring activation in multiple regions), and each term was reduced to <10% through wavelength selection and optode placement (Strangman et al., 2003, abstract-level).
- **Interface with the physiological signal layer.** For interpretation of the converted ΔcHbO/ΔcHbR as signal objects, see [[TBF-BCI/EN/01_Knowledge Nodes/02_Signals/Magnetic Hemodynamic and Optical Signals/Concentration Changes in Oxyhemoglobin and Deoxyhemoglobin|Concentration Changes in Oxyhemoglobin and Deoxyhemoglobin]].

## Key Research and Evidence (as needed)

- **Foundational (1988)**: Delpy et al. gave MBLL for diffuse reflectance from tissue and showed that time-domain pathlength can be used for quantification (abstract-level); the concurrent quantitative methodology report by Cope et al. was verified by this library only at title and publication-information level (Cope et al., 1988, Adv Exp Med Biol 222: 183–189), and is not used for any formula or numerical detail.
- **Human DPF calibration (1995/1996)**: Duncan et al. used phase-resolved spectroscopy to give three-dimensional dependence on site, wavelength, and age, as well as the dispersion (abstract-level).
- **Partial pathlength and layered structure (2003)**: Okada & Delpy used layered head models to separate "total optical pathlength" from "brain sensitivity" (abstract-level).
- **Error quantification (2003/2004)**: Strangman et al. quantified the sources of conversion error for local changes (abstract-level); Boas et al. gave the directions for improvement needed to increase accuracy (abstract-level).
- **Systematic synthesis (2021)**: Oshina & Spigulis compiled the assumptions of BLL, the various forms of MBLL/EMLB, DPF value ranges, and the conditions of validity of the differential form (full-text level), and are the main basis for this node's formulas and limitation entries.

**Verification not performed for this node.** The specific numerical table of molar extinction coefficient ε spectra was not obtained, so this node reports only the order of magnitude "choice of table causes 5%–25% difference in results" and gives no ε values; near-infrared routes based on intensity interferometry have not yet been verified in this library; literature such as Cope (1988) verified only at title level cannot support any specific statement in this node.

## Applicability Limits and Uncertainties

1. **Strict conditions of validity and only relative quantities.** The differential form requires "small change + constant G + homogeneous absorption" to hold simultaneously (Oshina & Spigulis, 2021); if any one is violated, the proportionality between ΔA and Δc no longer holds; moreover, unknown G makes absolute concentrations unobtainable (same source), and continuous-wave light also cannot separate absorption from scattering (Dehaes et al., 2011).
2. **Scattering is not a constant background.** Tissue scattering changes during muscle contraction (tension dynamics) and intracerebral neuronal activation (physiological or pathological conditions) (Oshina & Spigulis, 2021, full-text level), which contaminates the premise that "only absorption is changing" and requires particular caution in motor BCI paradigms.
3. **DPF must be selected by site, wavelength, and age, and is insufficient to describe brain sensitivity.** Limbs and head, and adults and newborns, differ markedly (Duncan et al., 1995/1996, abstract-level); individual spread is wide and the authors recommend direct measurement (Duncan et al., 1996); at the same time mean optical pathlength cannot replace partial pathlength (Okada & Delpy, 2003), so DPF-corrected Δc should still be understood as a "weighted mixed signal of superficial + deep layers."
4. **Extended forms trade complexity for accuracy.** Corrections such as EMLB reduced mean error from 10% to 0.4% (two-layer skin model, as cited in Oshina & Spigulis, 2021), but this result belongs to specific model conditions and requires extra computational resources; this library does not extrapolate it into universal accuracy for brain measurements.

## Related Nodes (as needed)

- [[TBF-BCI/EN/01_Knowledge Nodes/02_Signals/Magnetic Hemodynamic and Optical Signals/Concentration Changes in Oxyhemoglobin and Deoxyhemoglobin|Concentration Changes in Oxyhemoglobin and Deoxyhemoglobin]]: the signal-level interpretation of the quantity output by this law.
- [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Measurement Physics and Materials/Light Absorption and Scattering|Light Absorption and Scattering]]: the physical origins of μa, μs′, g, and the 650–950 nm optical window, namely the premises of the scattering and geometric terms in this law.
- [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Domain Boundaries and Classification/Classification of BCI by Signal Modality|Classification of BCI by Signal Modality]]: differences in dimensions and conventions between hemodynamic/optical modalities and electrophysiological modalities.
- [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Evaluation Metrics and Evidence Concepts/C-100 Continuous Decoding Metrics (Correlation Coefficient, R2, RMSE)|C-100 Continuous Decoding Metrics (Correlation Coefficient, R2, RMSE)]]: evaluation conventions when relative concentration changes serve as targets of continuous decoding.
- [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Domain Boundaries and Classification/Brain-Computer Interface (BCI)|Brain-Computer Interface (BCI)]]: the parent concept.

## References

| In-text citation | Authors/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Delpy et al., 1988, Phys Med Biol) | Delpy D. T., Cope M., van der Zee P., Arridge S., Wray S. & Wyatt J., 1988, Estimation of optical pathlength through tissue from direct time of flight measurement | Physics in Medicine and Biology, 33(12): 1433–1442 | https://doi.org/10.1088/0031-9155/33/12/008 (PMID 3237772) | Original methodological study (time-domain time of flight + Monte Carlo + phantoms + rat head) | Abstract-level verification only: supports "quantification in scattering media requires knowledge of the optical pathlength, which can be estimated from picosecond pulse time of flight," "the mean of the temporally dispersed pulse is related to the pathlength used in quantitative spectroscopy," and "the pathlength across the rat head is 5.3±0.3 times the head diameter"; the MBLL formula wording is taken from Oshina & Spigulis (2021)'s citation of this paper |
| (Cope et al., 1988, Adv Exp Med Biol) | Cope M., Delpy D. T., Reynolds E. O., Wray S., Wyatt J. & van der Zee P., 1988, Methods of quantitating cerebral near infrared spectroscopy data | Advances in Experimental Medicine and Biology, 222: 183–189 | https://doi.org/10.1007/978-1-4615-9510-6\_21 (PMID 3129910) | Conference-proceedings-style methodological report (no public abstract) | Verified only at title and publication-information level; used to illustrate the contemporaneous origin of MBLL; does not support any formula, numerical value, or limitation entry in this node |
| (Duncan et al., 1995, Phys Med Biol) | Duncan A., Meek J. H., Clemence M., Elwell C. E., Tyszczuk L., Cope M. & Delpy D. T., 1995, Optical pathlength measurements on adult head, calf and forearm and the head of the newborn infant using phase resolved optical spectroscopy | Physics in Medicine and Biology, 40(2): 295–304 | https://doi.org/10.1088/0031-9155/40/2/007 (PMID 7708855) | Original human measurements (100 adults + 35 newborns, 200 MHz phase-resolved, 690/744/807/832 nm, separation >4 cm) | Abstract-level verification only: supports wavelength/site/age dependence of DPF and specific values (807 nm: adult head 6.26±14.1%, newborn head 4.99±9%, adult arm 4.16±18.8%, adult leg 5.51±18%) and "approximately constant after separation >2.5 cm"; values are limited to that device and site conditions |
| (Duncan et al., 1996, Pediatr Res) | Duncan A., Meek J. H., Clemence M., Elwell C. E., Fallon P., Tyszczuk L., Cope M. & Delpy D. T., 1996, Measurement of cranial optical path length as a function of age using phase resolved near infrared spectroscopy | Pediatric Research, 39(5): 889–894 | https://doi.org/10.1203/00006450-199605000-00025 (PMID 8726247) | Original human measurements (283 participants aged 1 d–50 years, 200 MHz, 4.5 cm separation) | Abstract-level verification only: supports the four-wavelength DPF–age empirical equations, adults higher than newborns, and the conclusion "wide spread → ideally measure on each occasion"; the original itself questions the reliability of interpolation for children, so this node does not use it for pediatric quantification |
| (Okada & Delpy, 2003, Appl Opt I/II) | Okada E. & Delpy D. T., 2003, Near-infrared light propagation in an adult head model. I. Modeling of low-level scattering in the cerebrospinal fluid layer; II. Effect of superficial tissue thickness on the sensitivity of the near-infrared spectroscopy signal | Applied Optics, 42(16): 2906–2914; 42(16): 2915–2922 | https://doi.org/10.1364/AO.42.002906; https://doi.org/10.1364/AO.42.002915 (PMID 12790439; 12790440) | Modeling study (Monte Carlo in a layered adult head model) | Abstract-level verification only: supports "the low-scattering CSF layer hardly changes the mean optical pathlength but significantly affects the partial pathlength in the brain," "at 30 mm separation the partial pathlength depends mainly on the depth of the inner surface of the skull," and "mean optical pathlength cannot replace partial pathlength"; provides no specific partial pathlength values |
| (Strangman et al., 2003, NeuroImage) | Strangman G., Franceschini M. A. & Boas D. A., 2003, Factors affecting the accuracy of near-infrared spectroscopy concentration calculations for focal changes in oxygenation parameters | NeuroImage, 18(4): 865–879 | https://doi.org/10.1016/S1053-8119(03)00021-1 (PMID 12725763) | Methodological study (including experimental and simulation comparisons) | Abstract-level verification only: supports "global changes are reliable; local changes can lead to erroneous concentration estimates," the list of four error sources, and "wavelength selection and optode placement can reduce each error below <10%"; this <10% is a conclusion under the conditions of that paper's protocol and is not a general guarantee |
| (Boas et al., 2004, NeuroImage) | Boas D. A., Dale A. M. & Franceschini M. A., 2004, Diffuse optical imaging of brain activation: approaches to optimizing image sensitivity, resolution, and accuracy | NeuroImage, 23 Suppl 1: S275–S288 | https://doi.org/10.1016/j.neuroimage.2004.07.011 (PMID 15501097) | Review + position/methodological paper | Abstract-level verification only: supports "diffuse optical imaging can provide changes in HbR/HbT and other quantities to distinguish oxygen consumption from blood-flow changes," "only relative measurements were available at the time," and four directions for improvement (wavelength selection to minimize error propagation, filtering systemic physiological confounds, overlapping measurements to improve resolution, and MRI priors to reduce partial-volume error); not used for specific error values |
| (Scholkmann & Wolf, 2013, J Biomed Opt) | Scholkmann F. & Wolf M., 2013, General equation for the differential pathlength factor of the frontal human head depending on wavelength and age | Journal of Biomedical Optics, 18(10): 105004 | https://doi.org/10.1117/1.JBO.18.10.105004 (PMID 24121731) | Methodological study (analytical fitting and validation on multiple datasets) | Abstract-level verification only: supports "continuous-wave near-infrared spectroscopy/imaging measures relative concentration changes of oxygenated and deoxygenated hemoglobin," "because tissue is highly scattering, the optical path is longer than the source–detector separation d and must be accounted for by multiplying by DPF, which depends on wavelength, age, and tissue type," and "validated on six independent DPF datasets"; the specific analytical form was obtained through the citation in Oshina & Spigulis (2021) |
| (Oshina & Spigulis, 2021, J Biomed Opt) | Oshina I. & Spigulis J., 2021, Beer–Lambert law for optical tissue diagnostics: current state of the art and the main limitations | Journal of Biomedical Optics, 26(10): 100901 | https://doi.org/10.1117/1.JBO.26.10.100901 (PMID 34713647; PMC8553265) | Review (open access) | Full-text level verification (PMC8553265): supports the list of BLL forms and assumptions, Twersky OD = mε + B, Delpy MBLL (OD = DPF·μa·d\_io + G) and "absolute concentrations cannot be obtained because G is unknown," the intensity form I = χI₀e^(−μa·DPF·d+G) and "χ and G are unknown, so changes are measured," the conditions of validity of dMBLL, DPF 3–6 and the condition d\_io > 2.5 cm, the two-wavelength solution equations, the EMLB 10%/0.4% comparison, the argument for the slope of DPF with wavelength, changes in scattering with muscle and neural activation, and the 5%–25% differences between ε tables and DPF schemes; as a secondary review, the values it cites have been marked with the source cited |
| (Dehaes et al., 2011, Biomed Opt Express) | Dehaes M., Grant P. E., Sliva D. D., Roche-Labarbe N., Pienaar R., Boas D. A., Franceschini M. A. & Selb J., 2011, Assessment of the frequency-domain multi-distance method to evaluate the brain optical properties: Monte Carlo simulations from neonate to adult | Biomedical Optics Express, 2(3): 552–567 | https://doi.org/10.1364/BOE.2.000552 (PMID 21412461; PMC3047361) | Modeling + methodological research (Monte Carlo in MRI head models, four age groups) | Full-text level verification (PMC3047361): this node uses it only to support "continuous-wave light cannot distinguish μa from μs′ and therefore cannot provide an absolute characterization of optical properties," "the frequency-domain multi-distance method uses phase and attenuation at multiple separations to invert baseline properties under the homogeneity assumption," "the diffusion approximation fails at 5–20 mm," and "adult extracerebral thickness can exceed 1 cm"; not used for concentration conversion values |
| (Arridge et al., 1993, Med Phys) | Arridge S. R., Schweiger M., Hiraoka M. & Delpy D. T., 1993, A finite element approach for modeling photon transport in tissue | Medical Physics, 20(2): 299–309 | https://doi.org/10.1118/1.597069 | Methodological study (finite-element solution of the diffusion approximation) | Abstract-level verification only (publisher abstract obtained, full text not obtained): used only to support "the diffusion approximation and Monte Carlo are alternative modeling routes to MBLL"; provides no tissue parameters or accuracy values |
