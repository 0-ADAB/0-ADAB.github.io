---
publish: true
type: method
title: Implantable Device Packaging and Hermeticity Testing
description: For the housings, sealed seams, feedthroughs, and thin-film encapsulation of chronically implanted neural interfaces, this method evaluates the mechanisms by which gases and moisture enter, leak rates, internal humidity, electrical reliability, and the uncertainty of lifetime extrapolation.
aliases:
- Implantable device packaging
- Hermeticity testing
- Hermetic sealing
- Implant encapsulation
- Implant packaging reliability
review_status: needs_review
agent: GPT-6.2
---

# Implantable Device Packaging and Hermeticity Testing

> **In a sentence:** Implantable device packaging and hermeticity testing uses structural and sealing evaluation, gas leak rate, internal water vapor, and long-term reliability testing to verify the ability of a package to protect internal electronics and maintain the external biological interface under specified conditions of use (Vanhoestenberghe & Donaldson, 2013, J Neural Eng; Jiang et al., 2021, Front Neurosci).

## Quick Understanding

The electronics of an implantable brain–computer interface may remain for long periods in an environment that is humid, ion-containing, mechanically active, and biologically reactive. The package must limit the entry of body fluids and moisture into sensitive electronic components while also controlling release of internal device materials into tissue and maintaining electrical feedthrough, power supply, telemetry, and mechanical integrity. Hermeticity generally refers to the ability of an enclosed cavity to maintain the required internal atmosphere under specified conditions; it is not absolute zero leakage, nor is it equivalent to all long-term implant reliability.

Four kinds of evidence must be distinguished: **whether the initial seal is intact → the actual leak rate or moisture transmission → the time to electronic functional failure → long-term human safety and function.** A passing helium test cannot independently prove that the initial internal moisture is low enough, nor can it be directly converted into a human implant lifetime. Even without a through-pinhole, continuous polymer thin films may transmit water vapor by molecular diffusion, so the test methods for conventional metal or ceramic cavity packages should not simply be applied to them (Han, 2012, Sensors; Lee et al., 2021, Biomed Eng Lett).

## Method Objectives and Applicability

This node addresses the electronic packaging and reliability evaluation of active implantable neural recording, neurostimulation, and hybrid devices, including metal or ceramic housings, sealed seams, electrical feedthroughs, flexible thin-film encapsulation, outer coatings, and implant lead connections. Material protection of passive electrodes involves related mechanisms, but the exposed electrode surface must be distinguished from the circuitry that needs isolation.

| Object | Main task | Evidence boundary |
| --- | --- | --- |
| Enclosed cavity | Limit entry of gas and moisture, maintain internal environment | Suitable for defining cavity volume and measurable leak rate |
| Feedthroughs and seams | Maintain sealing, insulation, and mechanical integrity where electrical connections cross the housing | Each feedthrough, interface, and connection needs evaluation |
| Polymer thin film | Limit moisture, ions, and interface failure while maintaining flexibility | Does not necessarily form a closed cavity usable for helium testing |
| Outer coating | Tissue contact, mechanical protection, and other functions | External material compatibility differs from internal hermeticity |
| Complete implant system | Continuous recording, stimulation, power supply, and communication | Qualification of a material or package sample alone cannot replace whole-device verification |

The intended design use, implantation site, expected duration of use, actual energy source and signal interface, manufacturing and sterilization state, risks, and failure endpoints must be specified. This article is not a manufacturing process recipe, a release standard for actual implantable devices, or a clinical implantation guideline. It does not provide unvalidated sealing process parameters, pressure equipment operating procedures, or universal product leak-rate limits. Actual pressure, thermal, chemical, and destructive testing is performed by qualified laboratories under non-human conditions.

## Basic Principles

### 1. Package Structure and Material Responsibilities

Common enclosed housings use materials such as metal (e.g., titanium) or ceramics, with a sealed lid forming an interface with the housing; electrical feedthroughs bring conductors out and provide electrical insulation and sealing; some designs incorporate glass or ceramic insulators. High-density BCIs require more recording/stimulation connections, and trade-offs may exist among feedthrough density, size, mechanical stability, power supply, and telemetry. Metal enclosures, ceramic windows, antennas, and power structures affect the communication and thermal behavior of the whole system.

Polymer coatings or encapsulation may be used for flexible interfaces and external protection. Different polymers differ in moisture absorption, diffusion coefficient, solubility, ion transport, adhesion, and defect state. "Medical grade," "biocompatible," and "insulating" cannot by themselves define water-vapor barrier capability. Polymer thin films and metal cavities have different failure mechanisms; some composite structures rely on multilayer barriers and interface design, and the actual stack rather than an idealized single-layer material must be evaluated (Lee et al., 2021, Biomed Eng Lett).

### 2. Entry Paths for Moisture and Ions

| Path | Mechanism | Corresponding observation |
| --- | --- | --- |
| Through defect | Gas flows through pinholes, cracks, or sealing defects | Leak rate, pressure/tracer gas change |
| Bulk permeation | Molecules dissolve and diffuse in the material | Water-vapor transmission, water uptake, and diffusion parameters |
| Interface pathway | Entry along poor adhesion, delamination, or bonded interfaces | Interface imaging, functional change, and failure analysis |
| Initial internal moisture | Adsorbed water, residual solvent, and material outgassing before lid sealing | Internal water vapor or gas composition |
| In-service structural damage | New defects from temperature, mechanical motion, stress, and aging | Pre/post-stress testing and long-term repeated observation |

Helium atoms behave differently from water vapor and liquid water through small pathways or certain polymers. Tracer-gas leak rates can be interpreted only in conjunction with the transport mechanism, gas properties, and pressure conditions, and cannot be treated directly as the volumetric rate of water entry.

### 3. Dimensions of Leak Rate and Gas Conservation

The commonly used gas leak rate is the pressure–volume throughput $Q$, with units such as Pa·m³/s, mbar·L/s, or atm·cm³/s. For an ideal gas at fixed temperature and well-defined measurement conditions,

$$
Q=\frac{d(pV)}{dt}=RT\frac{dn}{dt}.
$$

$p$ is in Pa, $V$ in m³, $n$ in mol, and $R$ is the universal gas constant. If the volume is constant and there are no other gas sources, then $dp/dt=Q/V$; when the pressure difference varies with time, the temperature changes, or adsorption/outgassing occurs, this simplified relation is no longer complete.

Unit conversion:

$$
1\ \mathrm{atm\cdot cm^3/s}=0.101325\ \mathrm{Pa\cdot m^3/s}
=1.01325\ \mathrm{mbar\cdot L/s}.
$$

This is a conversion of throughput units and does not include conversion between helium and air equivalent leak rates. Reports must state the tracer gas, test conditions, pressure reference, and whether the value is an equivalent standard leak rate or an instrument-measured leak rate. An instrument output below the detection limit does not mean the physical leak rate is zero.

### 4. Cavity Microleak and Internal Moisture Models

For a fixed volume, isothermal, single gas species, and a simplified linear gas conduction model, the internal partial pressure of that species $p_i$ satisfies:

$$
V\frac{dp_i}{dt}=C_g(p_o-p_i).
$$

$p_o$ is the external partial pressure of the species, and $C_g$ is the equivalent gas conductance coefficient (m³/s) under the specific conditions. If $C_g$ and $p_o$ are constant, then

$$
p_i(t)=p_o-(p_o-p_{i,0})e^{-C_gt/V}.
$$

The characteristic time is $\tau=V/C_g$. Under this model, the same conductance coefficient corresponds to a faster partial-pressure change in a smaller cavity. If a well-defined endpoint $p_\ast$ is reached and $p_{i,0}<p_\ast<p_o$, mathematics gives

$$
t_\ast=\frac{V}{C_g}\ln\frac{p_o-p_{i,0}}{p_o-p_\ast}.
$$

This is a teaching derivation of an idealized model, not a criterion for medical package lifetime. Actual leaks may be in molecular, viscous, or transitional flow; liquid water, capillary phenomena, material adsorption, internal outgassing, and chemical reactions may also invalidate the model. A helium leak rate does not directly give the water-vapor $C_g$, and internal humidity reaching a certain value does not necessarily equal electronic failure. Vanhoestenberghe and Donaldson discussed the situation in micro-packages where leak-rate detection capability and lifetime prediction lose identifiability (Vanhoestenberghe & Donaldson, 2013, J Neural Eng).

Relative humidity is $RH=100p_w/p_{\rm sat}(T)$, where $p_w$ is the water-vapor partial pressure and $p_{\rm sat}$ is the saturated water-vapor pressure at temperature $T$. RH is not the same quantity as water-vapor volume fraction in ppm, total internal pressure, or absolute water content; a temperature change alters RH even if the total internal moisture is unchanged.

### 5. Dissolution–Diffusion and Transport in Polymers

Polymers may transmit moisture even when structurally continuous. The one-dimensional Fickian approximation for a homogeneous material is

$$
J=-D\frac{\partial c}{\partial x},
$$

where $J$ is the mass flux (mol/m²/s), $D$ is the diffusion coefficient (m²/s), and $c$ is the concentration in the material (mol/m³). For a slab under steady state, with a constant diffusion coefficient and approximate equilibrium at the boundaries, if the concentration in the material is approximately linearly related to the external gas partial pressure through the solubility coefficient $S$, then

$$
J\approx\frac{DS}{\ell}(p_1-p_2)=\frac{P}{\ell}\Delta p.
$$

$\ell$ is the film thickness and $P=DS$ is the permeability in this model. Defects, delamination, water-uptake swelling, nonlinear solubility, humidity dependence, and edge transmission in real thin films can break the steady-state approximation. The water-vapor transmission rate (WVTR) obtained from mass transport is usually expressed as mass/area/time; the temperature and humidity, film structure, and test conditions must be reported, and it cannot be treated as a constant independent of environment.

The diffusion characteristic time of an ideal one-dimensional slab is on the order of $\ell^2/D$, which is not equal to the package failure lifetime. The actual performance of multilayer films may be dominated by defects and interlayer adhesion; chronic reliability cannot be predicted merely by increasing film thickness or adding the nominal barrier capability of each layer.

### 6. Fine Leak, Gross Leak, and Helium Mass Spectrometry

Fine leak testing detects smaller gas leaks; gross leak testing identifies larger through defects. The two are complementary. Some conventional helium test methods first allow tracer gas to enter the sealed sample and then observe gas escape; the measurement is affected by cavity volume, tracer-gas conditions, transfer time, and the actual leak rate. If a defect is too large, the tracer gas may already have escaped rapidly before the formal measurement, yielding a fine-leak reading that appears very low. A low reading is therefore not always a good seal, and fine-leak results should be interpreted together with an applicable gross-leak method and the complete test conditions.

Han's review distinguishes gas pathways in metal-sealed packages from gas diffusion in polymer-sealed packages and discusses the relationship between measured helium leak rate and true leak rate (Han, 2012, Sensors). Lee et al. noted that conventional helium fine-leak methods may not be applicable to very small cavities (the review cites cases below $10^{-3}$ cm³) or to polymer thin-film packages, because helium adsorption by polymers, the absence of a well-defined cavity, and diffusion mechanisms can all make readings misleading (Lee et al., 2021, Biomed Eng Lett). That volume is an applicability caution discussed in the literature, not a uniform boundary for all current test technologies.

### 7. Internal Atmosphere and Functional Degradation

The initial internal moisture of an enclosed housing may come from material adsorption, manufacturing residues, and outgassing of internal components. Even with a very low external leak rate, failure may occur because internal moisture reaches conditions to which certain circuits are sensitive. Internal gas composition analysis or applicable humidity-sensing studies can supplement initial seal testing, but there are also limitations of measurement time point, cavity volume, and instrument sensitivity.

Electronic reliability should be evaluated independently:

- Insulation, electrical feedthrough integrity, and electrical crosstalk.
- Stability of power supply, wireless power transfer, and telemetry.
- Neural recording noise, gain, input impedance, and channel validity.
- Actual stimulation output and safety functions under approved loads.
- Corrosion, cracks, delamination, coating changes, and internal atmosphere.

Changes in electrode impedance or reduced neural recording SNR may be simultaneously affected by packaging, exposed electrodes, tissue reaction, and other electronic factors, and cannot be attributed directly to package leakage.

### 8. Accelerated Aging and Lifetime Extrapolation

If a well-defined failure mechanism is governed by an approximately single thermally activated process, the rate $k$ can be described by the Arrhenius model:

$$
k(T)=k_0\exp\left(-\frac{E_a}{k_BT}\right).
$$

$E_a$ is the activation energy per particle (e.g., eV), $k_B$ is the Boltzmann constant in consistent energy units, and $T$ is the absolute temperature in K. If activation energy is expressed per mole, the gas constant $R$ should be used instead of $k_B$. The ratio of rates at accelerated temperature $T_a$ and use temperature $T_u$ is

$$
AF=\exp\left[\frac{E_a}{k_B}
\left(\frac1{T_u}-\frac1{T_a}\right)\right].
$$

Only under the assumptions that the failure mechanism is identical, that the environment and endpoint are applicable, and that lifetime is inversely proportional to rate can one estimate $t_u\approx AF\,t_a$. The activation energy, temperature range, failure endpoint, and their uncertainties must be independently justified. One must not assume by default that lifetime halves for every 10°C increase, nor use a single acceleration factor for different thermal, mechanical, electrochemical, and permeation mechanisms. Accelerated conditions may change material phase state, solution properties, or failure pathways; even if samples show no failure during acceleration, this is only a right-censored observation, not an exact lifetime.

## Implementation Workflow and Key Parameters

### 1. Scope of Standards and Guidance Documents

| Material | Verified version | Applicability boundary |
| --- | --- | --- |
| ISO 14708-1 | 2014 | General safety and manufacturer information for active implantable medical devices |
| ISO 14708-3 | 2017 | Active implantable neurostimulators for central/peripheral neurostimulation |
| FDA implanted BCI guidance | 2021-05 | Nonclinical and clinical studies of implanted BCIs for patients with paralysis or amputation |
| MIL-STD-883 | Historical Method 1014 as cited in the literature; DLA official catalog searched in 2026 | Test methods for microelectronic devices; cannot automatically serve as a mandatory standard for all implant products |

Sources: (ISO, 14708-1:2014; ISO, 14708-3:2017; FDA, 2021, Implanted BCI Guidance; DLA, MIL-STD-883). The searchable text of the FDA guidance explicitly raises considerations such as hermeticity of seams and joints in implanted housings, internal moisture, and mechanical/environmental verification. This round verified only the official release page and searchable summaries and did not obtain the full text of the formal guidance page by page; the paid ISO standards and the complete current clauses of MIL-STD-883 Method 1014 were not obtained, and acceptance limits from old papers are not used as current requirements.

### 2. Test Strategy

1. Establish risk-related packaging requirements based on service life, contact environment, and electronic sensitivity.
2. Fix the configuration of device materials, geometry, manufacturing, feedthroughs, lid sealing, and sterilization, and define the cavity volume and possible moisture entry mechanisms.
3. Select applicable leak-rate, internal-atmosphere, permeation, immersion, mechanical, and electrical tests according to package type, and predefine the criteria.
4. Conduct initial, post-environmental-stress, and long-term testing on actual package samples under approved non-human conditions.
5. Locate failures by combining actual outputs with material/structural analysis; do not attribute causation based on a single low leak rate or insulation value alone.
6. Record censored samples, anomalies, manufacturing changes, and regression verification; judge from risk what biological and clinical evidence is still needed.

| Parameter category | Information that must be recorded |
| --- | --- |
| Package | Materials and lot, housing/film, seams, feedthroughs, exposed area, actual cavity volume |
| Manufacturing state | Process version, cleaning, residues, sterilization, packaging, and storage state |
| Leak rate | Test gas, measurement range, standard version, calibration and detection limit, actual/equivalent leak rate |
| Internal atmosphere | Temperature, pressure, relative humidity or composition, measurement reference, and sampling time point |
| Aging | Environment, duration, power/operating state, failure definition, inspection interval |
| Electrical | Baseline and change in insulation, actual output, recording noise, power supply, and telemetry |
| Mechanical | Representative assembly, stress conditions, and pre/post-stress inspection |
| Traceability | Sample identity, raw data, anomalies, censoring, standards, and approved criteria |

Different manufacturing lots, feedthrough combinations, and final sterilization states may affect package performance. Testing should state whether samples are final devices, representative equivalent samples, or material coupons, and their results must not be assumed identical.

### 3. Relationship Between Accelerated Testing and Actual-Use Verification

For accelerated immersion or high-temperature aging, an environment matching the target mechanism must be selected, and the actual temperature and medium, device operating state, and inspection times must be documented. Dry heat, deionized water, saline, other simulated body fluids, and oxidizing environments may provoke different failures; none of them should be treated as a complete substitute for all in vivo conditions.

If the concern is electronic corrosion under continuous power, unpowered samples may not cover the same risk; if the concern is mechanical fatigue, static immersion is insufficient. Material, structural, and functional comparisons before and after aging should be made with appropriate independent evidence, and extrapolation should be explained using measured results and a reasonable model.

## Performance Evaluation and Quality Control

### 1. Measurement Capability and Determination

Detection sensitivity, calibration bias, background signal, repeatability, and measurement uncertainty should be reported separately. If an instrument result is below the detection limit $L_{\rm det}$, it can only be reported under those conditions as not detected or below the corresponding limit; it cannot be rewritten as zero. If the design requirement is stricter than the reliable detection capability of the instrument, the method may not provide sufficient evidence.

Test acceptance criteria must be linked to package structure, test method, and risk. The applicable conditions, measurement sequence, and determination for gross and fine leak tests are set by the formal version and the approved protocol; readings from different units or gas conditions are not directly comparable.

### 2. Multi-Endpoint Reliability Evaluation

| Endpoint | Possible evaluation metrics | Insufficient to prove |
| --- | --- | --- |
| Sealing | Fine leak, gross leak, structural integrity | Long-term electronic function and biological safety |
| Moisture | Internal water vapor, water uptake, or permeation change | Neural function and tissue reaction |
| Electrical | Insulation, noise, actual output, and communication | Gas leak rate or absence of material damage |
| Mechanical | Cracks, feedthroughs, adhesion, fatigue | Long-term stability of all electrical functions |
| Biological | Material/device-related tissue reaction and clinical events | Complete internal package sealing |

Failure definitions and times should be explicit. For repeated measurements, distinguish first detection of failure from the true time of occurrence; interval testing usually can only establish that failure occurred within some time window. Samples still functional at test end should be retained as right-censored rather than assumed to have failed at that point or to have infinite lifetime.

### 3. Reliability Statistics

If a Weibull model is used to describe a well-defined failure endpoint, the survival function is

$$
S(t)=\exp[-(t/\eta)^\beta],
$$

where $\eta$ is the scale time and $\beta$ is the shape parameter. This is an optional statistical model, not a physical law of package failure. Sufficient failure data, reasonable distributional assumptions, and estimation that includes censoring are required. When multiple failure mechanisms are mixed, a single Weibull may give misleading extrapolation.

For example, if $n$ independent samples under identical conditions show no failure over a fixed test duration, the one-sided 95% upper bound on failure probability under a binomial model is $1-0.05^{1/n}$. This only expresses the statistical limitation for homogeneous independent samples over a fixed period and cannot be used to infer long-term in vivo failure probability; actual samples may share manufacturing lots and environments, so the independence assumption must be checked.

## Relationship to Brain–Computer Interfaces

Packaging reliability directly affects the number of channels available long term, neural recording quality, stimulation output, power supply, and telemetry. Miniaturization of high-channel-count BCIs increases design pressure on feedthroughs, thin films, and connections, while smaller cavities may make it difficult for conventional hermeticity testing to adequately support long-lifetime claims. In vivo tissue reaction, degradation of exposed electrodes, and internal package failure may coexist, and evidence for each must be obtained independently.

HIL can verify system behavior when package failure causes signal or communication anomalies, but it cannot measure true permeation or material lifetime. [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Measurement Physics and Materials/Biocompatibility|Biocompatibility]] evaluation addresses biological risk between device and tissue, whereas hermeticity addresses package physics and electronic protection; together they support the argument for chronic implantation, and neither can replace the other.

## Representative Studies and Reproduction Information

### 1. Limits of Micro-Package Testing and Lifetime Prediction

(Vanhoestenberghe & Donaldson, 2011, Artif Organs) analyzed the limits of conventional hermeticity test capability as micro-packages shrink; their 2013 review further discussed moisture entry, corrosion of silicon integrated circuits, and lifetime prediction for micro-packages (Vanhoestenberghe & Donaldson, 2013, J Neural Eng). This round verified the formal abstracts and DOIs but did not obtain all derivations and material parameters, and the multi-decade targets discussed in the literature are not treated as validated device lifetimes.

(Han, 2012, Sensors) reviewed true leak-rate measurement for metal- and polymer-sealed MEMS packages. Fig. 2 of the original compares a polymer-sealed sample with a cavity of about $3.1\times10^{-4}$ cm³ and a metal-sealed sample of about $2.16\times10^{-4}$ cm³, illustrating the importance of different transport mechanisms and very small volumes for interpreting helium testing. That study addresses MEMS test methods, not human implant lifetime experiments. The formal abstract and searchable figure captions of the full text were verified; the original curves were not recomputed.

(Lee et al., 2021, Biomed Eng Lett) specifically organized the differences between long-term reliability evaluation of polymer thin-film implantable devices and conventional hermeticity methods, emphasizing the influence of thin-film materials and structures on test applicability. The abstract and the searchable PMC full text were verified; the different test methods were not reproduced item by item.

### 2. Ceramic Packaging and Accelerated Aging of a Neurostimulator

(Jiang et al., 2021, Front Neurosci) developed an implant platform for chronic peripheral nerve stimulation studies in large animals, using a hermetic ceramic housing internally and medical-grade silicone rubber coating externally. Their Results and Discussion provide the following evidence:

| Observation or estimate in the original | Scientific meaning |
| --- | --- |
| Helium fine-leak and gross-leak checks performed according to the historical MIL-STD-883L method used in the study | Samples met the test conditions specified in that study; not a universal limit for all implant products |
| Based on samples passing the tests and a model, internal RH was estimated to reach 30% in at least 47 days and 60% in at least 151 days | Conditional internal moisture time estimates, not actual functional failure times |
| 15 days of accelerated testing at 100°C with continuous power | Actual nonclinical test conditions and duration |
| The authors observed no corrosion of the receive-coil PCB shown | An observation within a specific inspection scope, not equal to absence of all microscopic material changes |
| Using an activation energy assumption of 0.4–0.7 eV, equivalent body-temperature duration was estimated at about 270–1260 days | Extrapolation dependent on a thermal activation model, not a measured in vivo lifetime or human safety conclusion |

The study explicitly states that the fine-leak tests did not yield the exact true leak rate of each sample. The two activation-energy assumptions produced about a 4.7-fold difference in equivalent time, showing that lifetime estimates are sensitive to parameters. This round verified the Results, Discussion, and abstract of the publisher-accessible full text; samples were not independently retested, the complete moisture model was not recomputed, and the statistical denominators of all samples were not confirmed. The experimental sealing process and pressure test setup are not transcribed as operating procedures.

### 3. Evidence Required for Reproduction

Actual reproduction requires at minimum the sample structure, true cavity volume, materials and manufacturing lot, authorized formal test methods, raw records of actual leak rate, measurement limits and calibration, internal atmosphere, accelerated environment, and functional endpoints. Pass/fail results in a paper are insufficient to reconstruct the true leak rate; accelerated duration alone is also insufficient to predict service lifetime. This article obtained no physical devices and ran no packaging tests.

## Applicability Limits and Failure Conditions

- Hermeticity is not absolute zero leakage, and being below the instrument detection limit is not zero leak rate.
- Helium, air, water vapor, and liquid water have different transport conditions, and unvalidated conversion may be severely distorted.
- Conventional helium fine-leak methods cannot be used unconditionally for very small or cavity-free packages.
- Initial internal moisture, material outgassing, feedthrough and interface failure can cause functional degradation even in a hermetic sample.
- A single acceleration factor is meaningful only under a specific failure mechanism and validated assumptions.
- Sealing, electronic reliability, biological safety, and long-term human function belong to different levels of verification.
- Without formal standards, actual configuration, and test data, no conclusion about product hermeticity or clinical compliance may be drawn.

To be supplemented: target device structure and expected lifetime, full text of authorized standards and the current Method 1014 version, actual test capability and leak-rate–moisture models, independent multi-lot long-term functional data, and in vivo correlation. Actual archiving and vault-wide backlinks have not been checked.

## Related Nodes

[[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Measurement Physics and Materials/Biocompatibility|Biocompatibility]] evaluation methods; electrical stimulation safety testing; electromagnetic compatibility and electrical safety testing; fault detection and degradation control; hardware-in-the-loop testing. Plain-text associations retained for now.

## References

| In-text citation | Authors/institution, year, and title | Journal/publication information | DOI/stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Vanhoestenberghe & Donaldson, 2011, Artif Organs)|Vanhoestenberghe A, Donaldson N. The limits of hermeticity test methods for micropackages|2011|<https://doi.org/10.1111/j.1525-1594.2011.01222.x>|Methodological review|Publisher abstract; detection sensitivity limits for micro-cavities, full text not verified |
| (Vanhoestenberghe & Donaldson, 2013, J Neural Eng)|Vanhoestenberghe A, Donaldson N. Corrosion of silicon integrated circuits and lifetime predictions in implantable electronic devices|10:031002|<https://doi.org/10.1088/1741-2560/10/3/031002>|[[TBF-BS/EN/04_Evidence and Reasoning/Evidence Quality/Reliability\|Reliability]] review|PubMed <https://pubmed.ncbi.nlm.nih.gov/23685410/> abstract; corrosion, lifetime, and detection capability, not recomputed |
| (Han, 2012, Sensors)|Han B. Measurements of True Leak Rates of MEMS Packages|12:3082–3104|<https://doi.org/10.3390/s120303082>|Methodological review|Publisher/PMC abstract and searchable Fig. 2 content; differences between metal and polymer sealing |
| (Lee et al., 2021, Biomed Eng Lett)|Lee DH, Kim CH, Youn J, Jeong J. Evaluation methods for long-term reliability of polymer-based implantable biomedical devices|2021|<https://pmc.ncbi.nlm.nih.gov/articles/PMC8155150/>|Implant reliability review|Abstract and searchable full text; limitations of small cavities, polymers, and helium adsorption |
| (Jiang et al., 2021, Front Neurosci)|Jiang D et al. A Versatile Hermetically Sealed Microelectronic Implant for Peripheral Nerve Stimulation Applications|15:681021|<https://doi.org/10.3389/fnins.2021.681021>|Original engineering study of an implant stimulator|Full-text Results/Discussion; 15-day acceleration and conditional lifetime model, nonclinical |
| (ISO, 14708-1:2014)|ISO. Implants for surgery — Active implantable medical devices — Part 1: General requirements for safety, marking and for information to be provided by the manufacturer|2014|<https://www.iso.org/standard/52804.html>|International standard|Official catalog and scope, complete clauses not obtained |
| (ISO, 14708-3:2017)|ISO. Implants for surgery — Active implantable medical devices — Part 3: Implantable neurostimulators|2017|<https://www.iso.org/standard/60539.html>|International specific standard|Official catalog and the aforementioned FDA guidance scope; full text not obtained |
| (FDA, 2021, Implanted BCI Guidance)|FDA. Implanted [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Domain Boundaries and Classification/Brain-Computer Interface (BCI)\|Brain-Computer Interface (BCI)]] Devices for Patients with Paralysis or Amputation — Non-clinical Testing and Clinical Considerations|2021-05|<https://www.fda.gov/regulatory-information/search-fda-guidance-documents/implanted-brain-computer-interface-bci-devices-patients-paralysis-or-amputation-non-clinical-testing>|Regulatory guidance|Official release page and searchable hermeticity and environmental testing text; PDF not verified page by page |
| (DLA, MIL-STD-883)|US Defense Logistics Agency. MIL-STD-883, Test Method Standard, Microcircuits|Official catalog, searched 2026-12-08|<https://quicksearch.dla.mil/qsDocDetails.aspx?ident_number=283310>|Military microelectronics test standard|Official catalog; historical Method 1014 cited in the Jiang study, current full text and clauses pending verification |
