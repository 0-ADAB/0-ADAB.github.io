---
publish: true
aliases:
  - Neural microelectrode materials
  - Neural electrode coatings
  - Electrode surface modification
  - Electrode–tissue interface materials
  - 神经微电极材料
  - 神经电极表面修饰
title: Microelectrode Materials and Surface Coatings
description: Conductors, functional sites, and interface-modification materials for neural microelectrodes, covering electrode electrochemistry, impedance and noise, reversible charge injection, thin-film adhesion, chronic stability, and research evidence.
created: 2026-12-19T06:26:15.256Z
---

# Microelectrode Materials and Surface Coatings

> **In one sentence:** Microelectrode materials and surface coatings are the material technologies that constitute the conductors and exposed functional sites of neural microelectrodes and regulate the electrochemical coupling between electronic conductors and ionically conducting tissue, directly affecting recording impedance, signal transmission, stimulation polarization, and long-term interface stability (Cogan, 2008, Annu. Rev. Biomed. Eng.; Jorfi et al., 2015, J. Neural Eng.).

## Quick understanding

Neural tissue conducts current mainly through ionic migration, whereas electronic circuits conduct through electrons. The two conduction environments meet at the electrode surface, forming an interface with energy storage, charge transfer, and frequency dependence. Low internal resistance of an electrode does not guarantee low impedance between its exposed site and tissue.

The smaller a microelectrode, the more often interface impedance and charge-exchange capability become limiting. Materials such as platinum, platinum–iridium alloy, gold, and tungsten can serve conductive or support functions; iridium oxide, titanium nitride, porous metals, conducting polymers, and carbon-based composites can be used to modify functional surfaces. Roughening or porosity can increase the electrochemically effective area without markedly enlarging the geometric outline, but coatings also introduce problems of adhesion, corrosion, particle release, and wet-state aging.

Recording and stimulation have overlapping but not identical interface requirements. Low impedance helps some recording conditions but alone cannot prove stimulation safety or long-term stability; a higher charge-storage capability also cannot be directly treated as the charge the tissue permits for stimulation (Cogan, 2008; Cogan et al., 2016, J. Neural Eng.).

## Device definition and function

| Object | Function and boundary |
| --- | --- |
| Substrate and support | Maintains device form; may be silicon, metal wire, or polymer; need not carry a conductive interface function. |
| Conductive core and thin-film interconnect | Carries electronic current inside the device; resistance, mechanical integrity, and connection must be considered. |
| Exposed functional site | Establishes a local electrochemical interface with electrolyte or tissue; geometric area, material, and treatment directly affect interface performance. |
| Conductive functional coating | Improves specific interface performance through roughening, porosity, redox, or ionic/electronic coupling. |
| Bioactive surface modification | Targets cell adhesion, tissue response, etc.; need not be conductive and may alter electrochemical coupling. |
| Insulation and protective cladding | Restricts current paths in non-target regions and protects conductors; distinct from the conductive coating of functional sites. |
| Hermetic packaging | Isolates external moisture and other substances, mainly protecting internal electronics; a thin-film coating does not automatically provide hermeticity. |
| Stimulator and recording front end | Actually generates pulses or measures signals and determines input/output conditions; not replaced by electrode materials. |

This node centers on the functional sites of implanted neural interfaces, also considering the influence of conductors and insulation layers on interface function, and does not repeat complete probe geometries, stimulation prescriptions, neural signal-processing flows, or device hermetic-package design. Material names, commercial coating names, processing methods, and complete device models should be recorded separately. Basis: (Cogan, 2008; Jorfi et al., 2015; Kozai et al., 2012, Nat. Mater.).

## Physical structure and operating principle

### Material systems and engineering trade-offs

| Material or surface system | Main mechanism or use | Limitations and evaluation focus |
| --- | --- | --- |
| Platinum (Pt) | Noble-metal conductor and common exposed recording/stimulation interface, with electric double layer and surface electrochemical reactions | Impedance of small-area sites, polarization, dissolution or surface change under specific electrochemical conditions |
| Platinum–iridium alloy (PtIr) | Combines metallic conduction, mechanical properties, and interface stability; common in microwires and clinical contacts | Alloy composition, surface state, and process determine actual performance; not a single material parameter |
| Gold (Au) | Common thin-film conductor, bond pads, and some recording sites | Adhesion to substrate and wet-state stability; stimulation capability cannot be inferred from good conductivity |
| Tungsten (W) | High-stiffness fine wire and microelectrode core, common in animal extracellular recording | Chronic corrosion, exposed-tip morphology change, and insulation degradation |
| Iridium (Ir) | Metallic conductor or basis for preparing iridium oxide | Interface properties of metallic Ir and iridium oxide must not be conflated |
| Porous platinum and platinum black | Alter impedance and charge exchange by increasing effective surface area | Particle binding, wear, pore accessibility, and process repeatability |
| Titanium nitride (TiN) | Porous structure can provide a large effective double-layer capacitance | Pore geometry, thin-film adhesion, oxidation, and pulse-timescale-dependent effective area |
| Iridium oxide (IrOx) | Provides high interface charge-exchange capability through reversible valence changes and other mechanisms | Initial bias, potential history, preparation method, excessive polarization, and film stability |
| PEDOT and other conducting polymers | Electron/ion coupling, volumetric capacitance, and surface structure improve the interface | Doping system, hydration, volume change, cracking, delamination, and chronic stability |
| Carbon fiber, glassy carbon | Can serve as conductive core or functional site, supporting microscale interfaces of different forms | Surface chemistry, contact, electrochemical treatment, and structural dimensions vary by device |
| Carbon nanotubes (CNT) and composites | Can combine with conducting polymers or other materials to alter surface area, conductive network, and film mechanical properties | Binding stability, material purity, exposure, and biological risk require separate verification |
| Biomolecule or hydrogel modification | Can alter surface wetting, protein adsorption, and cell interactions | Swelling, diffusion, activity retention, and insulation effects; function and duration should be measured |

Source: (Cogan, 2008; Jorfi et al., 2015; Kozai et al., 2012; Prasad et al., 2012, J. Neural Eng.; Luo et al., 2011, Biomaterials). This table is a classification of functional mechanisms, not a ranking of material quality. Surface morphology, geometry, contamination, and potential history all change the actual data of a material with the same name.

### Geometric area, real area, and electrochemical effective area

The geometric area of a circular planar site can be written as:

$$
A_{\mathrm{GSA}}=\pi(d/2)^2
$$

where $d$ is the diameter of the exposed circular face. If diameter is in µm, area is in µm². A site with a rough or porous surface may have a real area far larger than the projected geometric area. However, ion transport in pores takes time, and the accessible surface is not necessarily the same under different frequencies, electrolytes, and waveforms.

A roughness factor is often used to characterize the ratio of real or electrochemically estimated area to geometric area, but electrochemical active surface area (ECSA) usually depends on the measurement method and material reaction mechanism used. ECSA obtained with different estimation methods on different materials cannot be directly compared unconditionally. For safety and charge-density reporting, the area-normalization convention must be stated, and estimated real area must not be used to quietly replace geometric area (Cogan, 2008; Cogan et al., 2009, J. Biomed. Mater. Res. B).

### Electron–ion coupling and equivalent circuits

Interface charge exchange can be distinguished by physical process into:

- **Non-Faradaic processes:** The electrode–electrolyte interface establishes an electric double layer through ion redistribution, similar to capacitive charging and discharging.
- **Faradaic processes:** Interfacial redox reactions accompanied by electron transfer occur; these may include both reversible processes and irreversible side reactions.
- **Pseudocapacitive and mixed mechanisms:** Some oxides or conducting polymers store and exchange charge through redox, ion intercalation, and other mechanisms with capacitive-like responses. All stored energy must not be simply classified as an ideal electric double layer.

For a simplified interface, the model composed of access resistance $R_s$, double-layer capacitance $C_{dl}$, and charge-transfer resistance $R_{ct}$ is:

$$
Z_e(\omega)=R_s+\left(\frac{1}{R_{ct}}+j\omega C_{dl}\right)^{-1}
$$

where $\omega=2\pi f$ and $j$ is the imaginary unit. $Z_e$ is in Ω and $C_{dl}$ in F. The non-ideal frequency response of a real interface can use a constant phase element (CPE):

$$
Z_{\mathrm{CPE}}=\frac{1}{Y_0(j\omega)^{\alpha}}
$$

where $\alpha$ is an empirical exponent and the unit of $Y_0$ changes with $\alpha$. When $\alpha=1$ the element degenerates to an ideal capacitor. A CPE fit cannot establish a unique microscopic mechanism from parameter values alone; porous transport, diffusion, adsorption, tissue encapsulation, and nonuniform current distribution can all produce complex responses.

In the ideal diffusion-resistance model of an infinite homogeneous electrolyte, for a disk electrode of radius $a$ in an insulating infinite plane, the solution access resistance is approximately $R_s=1/(4\sigma a)$, where $\sigma$ is conductivity (S/m). This expression does not include the complete interface impedance and is used only to understand the effect of geometric scaling on access resistance; it is not directly used to predict impedance in real brain tissue or porous sites.

### Impedance spectroscopy, signal transmission, and thermal noise

Electrochemical impedance spectroscopy (EIS) describes the small-signal frequency response near a given operating point. Common outputs include impedance magnitude and phase; Bode plots emphasize frequency relationships and Nyquist plots describe real and imaginary parts. Recording sites often report 1 kHz impedance, but the response over the relevant band should also be retained, especially low-frequency LFP recording and recovery conditions after stimulation.

A simplified expression of the front-end loading effect is:

$$
v_{\mathrm{in}}=v_s\frac{Z_{\mathrm{in}}}{Z_{\mathrm{in}}+Z_e}
$$

Under thermal equilibrium and a linear passive impedance approximation, the one-sided voltage noise power spectral density is:

$$
S_v(f)=4k_BT\operatorname{Re}[Z_e(f)]
$$

The root-mean-square noise over a specified band $f_1$ to $f_2$ is:

$$
v_{\mathrm{rms}}=\sqrt{\int_{f_1}^{f_2}S_v(f)\,df}
$$

where $k_B$ is the Boltzmann constant and $T$ is absolute temperature. When resistance does not vary with frequency, this reduces to the common Johnson–Nyquist formula. Thermal noise is determined mainly by the real part of impedance; the 1 kHz impedance magnitude must not be substituted directly and claimed as complete in vivo noise. Actual recordings also include front-end current/voltage noise, biological activity, motion, and electromagnetic interference.

Lowering interface impedance may also accompany insulation damage or abnormally increased exposed area, so abnormally low impedance cannot be read directly as coating improvement. Insulation, crosstalk, impedance spectra, and signal evidence must be combined (Ludwig et al., 2006, J. Neural Eng.; Prasad et al., 2012).

### Charge storage, injection capability, and tissue damage

Charge storage capacity (CSC) is usually obtained by integrating a cyclic voltammogram under a specified potential scan condition and normalizing. For a selected integration interval with constant scan rate $s=dV/dt$, charge can be written as:

$$
Q_{\mathrm{CV}}=\frac{1}{s}\int_{V_1}^{V_2}i(V)\,dV
$$

It must be stated whether the cathodic part (CSC$_c$), the anodic part, the absolute-value integral, and background subtraction are calculated. The scanned potential range, reference electrode, rate, temperature, solution, and area definition should be recorded together.

Stimulation charge injection capacity (or limit, CIC/CIL) concerns the charge exchangeable under specific pulse conditions and defined electrochemical criteria. Phase charge is defined as:

$$
Q_{\mathrm{ph}}=\int_{\mathrm{phase}}i(t)\,dt,\qquad D_{\mathrm{ph}}=|Q_{\mathrm{ph}}|/A_{\mathrm{GSA}}
$$

where $Q_{\mathrm{ph}}$ is in C and $D_{\mathrm{ph}}$ is charge density normalized to geometric area. These are used here only to explain research metrics. The ohmic solution drop in the voltage transient, real interface polarization, and reference potential must be considered separately. The energy accessible by slow cyclic voltammetry is not all available charge for short pulses.

The water window describes the potential range within which significant water decomposition and other side reactions are to be avoided under a specific interface and experimental definition; it is not a voltage rating unified across materials and tissue environments. Even if charge is balanced and potential does not exceed a bench criterion, tissue safety cannot be proved by that alone. Stimulation frequency, duty cycle, local current distribution, and tissue and electrode size all have effects. Shannon-type empirical damage relations for macroelectrodes must not be extrapolated directly to microelectrodes (Cogan, 2008; Cogan et al., 2016).

### Fabrication techniques and adhesion conditions

| Path | Engineering role | Boundary to verify |
| --- | --- | --- |
| Physical vapor deposition/sputtering | Forms metal or compound thin films on microfabricated structures, e.g. SIROF | Composition, thickness, stress, substrate adhesion, and opening edges |
| Electrochemical activation | Alters the oxide state of some metal surfaces, e.g. AIROF | Electrochemical history, composition, uniformity, and stability |
| Electrochemical deposition | Forms metal, oxide, or conducting-polymer functional layers on conductive regions | Deposition morphology, adhesion, doping, thickness, and batch repeatability |
| Surface roughening and porous structures | Increase accessible surface area | Size distribution, sharp protrusions, particle shedding, and pore transport |
| Bioactive molecule or composite modification | Modulate tissue interface or electrochemical behavior | Chemical binding, activity decay, released substances, and wet-state stability |

AIROF (activated iridium oxide film), SIROF (sputtered iridium oxide film), and electrodeposited iridium oxide belong to related material systems but differ in process and microstructure; their CSC, CIL, or durability must not be merged under the same IrOx name. Likewise PEDOT:PSS and PEDOT/CNT must not be combined into one fixed specification. This section describes only process categories and evaluation quantities, and provides no recipes for fabricating implantable stimulation devices or performing experimental procedures.

## Key technical specifications and performance

### Representative research data

| Parameter or metric | Value/range and unit | Model and test conditions | Nature of value | Source |
| --- | --- | --- | --- | --- |
| SIROF charge injection capacity | 1–9 mC/cm² | Cogan et al. research sputtered iridium oxide films; varies with pulse parameters and electrode area | Paper electrochemical experimental range, not a clinical limit | Cogan et al., 2009, J. Biomed. Mater. Res. B |
| Charge injection limit of PEDOT/CNT-modified Pt sites | 2.5 mC/cm² | Luo et al. composite coating; specific electrochemical test | Measured research value, not a tissue-damage threshold | Luo et al., 2011, Biomaterials |
| PEDOT coating comparison period | 6 weeks | Michigan-type silicon probe coated sites and control sites | Chronic animal observation period | Ludwig et al., 2006, J. Neural Eng. |
| PEDOT/CNT vs PEDOT/PSS comparison | about 4 months | Chronic in vivo study of subcellular-scale silicon microelectrodes | Research observation and performance comparison | Kozai et al., 2016, J. Neural Eng. |
| Tungsten microwire array | 16 channels, wire diameter 50 µm; observed up to 9 months | PI-insulated tungsten wires, 25 rats | Structural value and animal research range | Prasad et al., 2012, J. Neural Eng. |

Of these, 1–9 mC/cm² is a range varying with multiple conditions within the same study, and 2.5 mC/cm² belongs to an experiment on a different structure. Complete waveform and area correspondence tables were not obtained item by item, so the two values are not used as a material ranking, directly comparable ratings, or a stimulation protocol.

### Minimum conditions for specification records

| Metric | Necessary accompanying information | Common misreading |
| --- | --- | --- |
| Geometric dimensions | Exposed site shape, length/width, diameter, opening area | Treating metal core diameter as exposed face diameter |
| Material | Composition, alloy ratio, oxidation state, doping or composite system | Mixing metallic Ir and IrOx as one specification class |
| EIS | Medium, working potential, excitation amplitude, frequency, and reference | Comparing only 1 kHz magnitude and ignoring phase |
| CSC | CV scan direction, rate, integration interval, reference, and area | Treating stored charge as injectable stimulation charge |
| CIC/CIL | Waveform and timescale, area, bias, potential criteria | Treating electrochemical limits as human safety thresholds |
| Noise | Band, temperature, measurement chain, RMS or peak-to-peak | Direct comparison of different statistical definitions |
| Film morphology | Thickness, roughness, porosity, uniformity, and test area | Claiming high ECSA from micrographs alone |
| Stability | Wet-state time, mechanical load, stimulation history, repeated samples | Writing short-term no-delamination as lifetime reliability |
| Biology | Animal, site, time points, histology, and chemical evaluation | Substituting cell-culture results for chronic implantation safety |

## Interfaces and conditions of use

Functional coatings must be compatible with the base metal, adjacent insulation layers, and subsequent assembly processes. Increased coating thickness may improve electrochemical response but may also change the dimensions, mechanical adhesion, and local stress of micro-sites. For stretchable devices, the strain condition of the metal or functional film itself is not identical to deformation of the support. Performance after wet-state aging, sterilization, and mechanical cycling must be evaluated on the complete device.

The recording interface requires a suitable reference, low-noise amplification, high input impedance, and sufficient dynamic range; the stimulation interface requires waveforms controlled by the matching output circuit, return paths, interface polarization, and tissue safety evaluation. Permitted use conditions of an electrode material should come from the corresponding model, official instructions, and applicable research protocols, and must not be extrapolated from material experiments on other electrodes.

Bench characterization often uses a separate reference and counter electrode to establish electrochemical conditions, whereas the reference and return electrodes of an implanted recording or stimulation system may have different configurations. The actual connection definition and test medium should be retained to prevent the potential criteria of an in vitro three-electrode system from being treated as the two-terminal voltage limits of a clinical device (Cogan, 2008; FDA, 2021, Implanted BCI Guidance).

## Relationship to brain–computer interfaces

| BCI goal | Influence of materials and coatings | Matters requiring independent verification |
| --- | --- | --- |
| Microscale spike recording | Can affect impedance, noise, and effective signal division | Neural-source distance, front-end noise, sorting quality, and stability |
| LFP and low-frequency signals | Interface frequency response and drift affect measurement | Low-frequency noise, reference, and baseline stability |
| High-density arrays | May alleviate some electrochemical constraints from site shrinkage | Line parasitics, channel crosstalk, yield, and data processing |
| Bidirectional BCI | Can affect stimulation polarization and post-stimulation recording recovery | Stimulation system, tissue safety, perceptual effects, and closed-loop latency |
| Chronic use | Film adhesion, corrosion, and tissue response may affect effective channels | Long-term animal and human functional evidence, failure statistics |

No surface coating can determine BCI information transfer rate, cursor-control accuracy, or therapeutic effect directly from its impedance value. Device-level electrochemical results are one foundational piece of evidence for system performance, not a surrogate endpoint for clinical efficacy (Ludwig et al., 2006; Kozai et al., 2016).

## Performance validation and research evidence

### PEDOT: comparison with same-structure control sites

Ludwig et al. prepared PEDOT on standard Michigan-type probe sites and compared them with untreated controls over six weeks. The authors reported that coated sites performed better in SNR and the number of usable unit potentials, and low-frequency LFP drift was also reduced; the initial low-impedance advantage weakened as the interface changed after implantation. Its value lies in an actual chronic comparison on the same type of probe, not merely showing low impedance in vitro. The results cannot be extrapolated to all conducting polymers or longer times. (Ludwig et al., 2006, J. Neural Eng.; full abstract)

### SIROF: condition dependence of charge injection

The SIROF study by Cogan et al. gave a charge injection range of 1–9 mC/cm² varying with pulse and geometry and discussed comparison with AIROF. The study supports sputtered iridium oxide as a candidate interface technology with low impedance and relatively high charge-exchange capability; however, the maximum of the range is not a value attainable under arbitrary microelectrode conditions, nor a tissue-safety limit. (Cogan et al., 2009, J. Biomed. Mater. Res. B; abstract and main-text search excerpts)

### PEDOT/CNT: composite surface and durability

Luo et al. evaluated a PEDOT/CNT composite coating on Pt microelectrodes, reporting improved electrochemical performance, no obvious impedance increase or film cracking/delamination in specific stimulation tests, and performed in vitro cell-related evaluation. This result cannot prove that carbon-material release or polymer failure will not occur in all chronic implantation environments. (Luo et al., 2011, Biomaterials; abstract)

A subsequent in vivo study by Kozai et al. compared PEDOT/CNT with PEDOT/PSS on subcellular-scale silicon microelectrodes, reporting better spike-recording stability for the former over about four months; the original study noted that the difference became evident about 7–8 weeks after implantation and extended some recordings. The coating comparison cannot be transferred directly to different geometries, different substrates, or human stimulation conditions. (Kozai et al., 2016, J. Neural Eng.; abstract and main-text search excerpts)

### Composite microelectrodes: division of material functions

The 2012 study by Kozai et al. combined a carbon fiber core, a parylene-like dielectric/biofunctional surface, and a polythiophene-like recording site into an ultrasmall composite microelectrode. Its engineering significance is that conduction, insulation of nonfunctional regions, and site electrochemistry can be carried by different materials, without requiring a single metal to satisfy all conditions. The overall in vivo results of the composite electrode cannot be attributed entirely to either PEDOT or the carbon fiber. (Kozai et al., 2012, Nat. Mater.; abstract)

### Failure evidence: AIROF and tungsten wire

The 2004 study by Cogan et al. observed degradation of AIROF under over-pulsing-related stimulation conditions, indicating that even a high charge-exchange-capability material has electrochemical failure boundaries. This article does not write the waveforms of that animal study as usable operating parameters. (Cogan et al., 2004, J. Neurosci. Methods; abstract)

In a chronic animal study of tungsten wires up to 9 months, Prasad et al. evaluated interface morphology, impedance, electrophysiology, and tissue indicators together, noting marked changes in the first weeks after implantation. This evidence indicates that non-biological material failure and biological response should be tracked together, and that all impedance increases must not be attributed to glial encapsulation. (Prasad et al., 2012; abstract)

## Safety, reliability, and limitations of applicability

| Failure/risk | Possible manifestation | Evidence to cross-check |
| --- | --- | --- |
| Metal corrosion and dissolution | Surface morphology change, abnormal exposed area, corrosion products | Surface analysis, electrochemistry, chemical release evaluation |
| Coating delamination and cracking | Local loss of function, impedance change, or particle release | Morphology, adhesion, cyclic loading, and wet-state aging |
| Polymer swelling and doping change | Conductive-network and volume change, film stress change | Wet-state and electrochemical history, long-term measurement |
| Irreversible electrochemical reaction | Excessive polarization, material degradation, local chemical environment change | Voltage transients, reference, material and medium conditions |
| Insulation failure | Abnormally low impedance, crosstalk, enlarged non-target conducting area | Insulation and leakage, morphology, and multifrequency impedance |
| Tissue response | Inflammation, blood–brain barrier abnormality, neural-source change | Time-series electrophysiology, histology, biological evaluation |
| Composite-material release | Potential exposure to particles or chemical substances | Chemical characterization, toxicology, and long-term implantation evidence |

A distinction must be drawn between observed failures in specific experiments, potential risks with plausible mechanisms, and model-level evidence not yet obtained. A noble-metal name, a single cell test, or a bench potential criterion cannot by itself justify declaring the entire electrode biocompatible or safe. Cogan et al. (2016) noted that tissue-damage relations may differ between macroelectrodes and microelectrodes, and the timescale of stimulation parameters also changes risk.

For clinical translation, the basis should be applicable testing of the finished device (including coating, insulation, manufacturing residues, connections, and sterilization state). The FDA 2021 implanted BCI guidance supports nonclinical and clinical trial risk evaluation and cannot replace regulatory review of a specific material formulation; the complete applicable clauses of the ISO biological evaluation series and test reports of specific commercial products have not been verified.

## Related nodes

- [[TBF-BCI/ZH/01_知识节点/04_hardware · 器件与硬件/植入与血管内器件/Michigan 硅探针]]、[[TBF-BCI/ZH/01_知识节点/04_hardware · 器件与硬件/植入与血管内器件/Utah 微电极阵列]]: Sites and metallization of silicon-based devices.
- [[TBF-BCI/ZH/01_知识节点/04_hardware · 器件与硬件/植入与血管内器件/可伸缩与软组织匹配神经电极]]: Mechanical adaptation and deformation of composite materials.
- [[TBF-BCI/ZH/01_知识节点/04_hardware · 器件与硬件/植入与血管内器件/高密度微皮层脑电阵列（μECoG）]]: Surface micro-sites and dense sampling.
- Flexible polymer intracortical electrodes, microwire electrode arrays: site materials in other substrates and structures.
- Constant-current neural stimulators: the systematic relation between output current and interface polarization.

## References

| In-text citation | Author/institution, year, and title | Journal/release information | DOI/stable link | Nature of source | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| Cogan, 2008, Annu. Rev. Biomed. Eng. | Cogan SF. Neural Stimulation and Recording Electrodes. | Annu. Rev. Biomed. Eng. 10, 275–309 | https://doi.org/10.1146/annurev.bioeng.10.061807.160518 | Professional review | Abstract and search excerpts; materials, interfaces, and charge mechanisms |
| Jorfi et al., 2015, J. Neural Eng. | Jorfi M et al. Progress towards biocompatible intracortical microelectrodes for neural interfacing applications. | J. Neural Eng. (2015) | https://pubmed.ncbi.nlm.nih.gov/25460808/ | Professional review | Abstract and main-text search excerpts; materials and chronic failure |
| Cogan et al., 2009, J. Biomed. Mater. Res. B | Cogan SF et al. Sputtered iridium oxide films for neural stimulation electrodes. | J. Biomed. Mater. Res. B (2009) | https://doi.org/10.1002/jbm.b.31223 | Original electrochemical study | Abstract and main-text excerpts; condition-dependent CIC |
| Ludwig et al., 2006, J. Neural Eng. | Ludwig KA et al. Chronic neural recordings using silicon microelectrode arrays electrochemically deposited with a poly(3,4-ethylenedioxythiophene) (PEDOT) film. | J. Neural Eng. 3, 59–70 | https://doi.org/10.1088/1741-2560/3/1/007 | Chronic animal controlled study | Abstract; six-week comparison and low-frequency drift |
| Luo et al., 2011, Biomaterials | Luo X et al. Highly stable carbon nanotube doped poly(3,4-ethylenedioxythiophene) for chronic neural stimulation. | Biomaterials (2011) | https://doi.org/10.1016/j.biomaterials.2011.04.051 | Original materials study | Abstract; specific tests of composite coating |
| Kozai et al., 2016, J. Neural Eng. | Kozai TDY et al. Chronic in vivo evaluation of PEDOT/CNT for stable neural recordings. | J. Neural Eng. (2016); online 2015 | https://pubmed.ncbi.nlm.nih.gov/26087481/ | Chronic animal controlled study | Abstract and main-text excerpts; PSS vs CNT comparison |
| Kozai et al., 2012, Nat. Mater. | Kozai TDY et al. Ultrasmall implantable composite microelectrodes with bioactive surfaces for chronic neural interfaces. | Nat. Mater. (2012) | https://pubmed.ncbi.nlm.nih.gov/23142839/ | Original research | Abstract; composite electrode structure |
| Cogan et al., 2004, J. Neurosci. Methods | Cogan SF et al. Over-pulsing degrades activated iridium oxide films used for intracortical neural stimulation. | J. Neurosci. Methods (2004) | https://pubmed.ncbi.nlm.nih.gov/15262054/ | Original failure study | Abstract; over-polarization-related degradation |
| Prasad et al., 2012, J. Neural Eng. | Prasad A et al. Comprehensive characterization and failure modes of tungsten microwire arrays in chronic neural implants. | J. Neural Eng. 9, 056015 | https://doi.org/10.1088/1741-2560/9/5/056015 | Chronic animal study | Abstract; tungsten wire interface failure |
| Cogan et al., 2016, J. Neural Eng. | Cogan SF, Ludwig KA, Welle CG, Takmakov P. Tissue damage thresholds during therapeutic electrical stimulation. | J. Neural Eng. 13, 021001 | https://doi.org/10.1088/1741-2560/13/2/021001 | Professional review | Abstract and main-text excerpts; tissue damage cannot be replaced by electrochemical thresholds |
| FDA, 2021, Implanted BCI Guidance | FDA. Implanted Brain-Computer Interface (BCI) Devices for Patients with Paralysis or Amputation – Non-clinical Testing and Clinical Considerations. | May 2021, final guidance | https://www.fda.gov/regulatory-information/search-fda-guidance-documents/implanted-brain-computer-interface-bci-devices-patients-paralysis-or-amputation-non-clinical-testing | Regulatory guidance | Official scope statement; not a material or device approval |
