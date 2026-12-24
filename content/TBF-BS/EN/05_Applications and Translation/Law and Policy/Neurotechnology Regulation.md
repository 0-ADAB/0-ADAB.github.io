---
publish: true
type: application
title: "Neurotechnology Regulation"
axis: Applications and Translation
category: "Law and Policy"
core: false
description: "Neurotechnology regulation addresses the question of which rules should govern technologies that read, modulate, or write neural activity; this node uses intended use rather than technological form as the pivot for defining the object of regulation, reviews what five types of levers — medical device law, data protection law, consumer protection law, international soft law, and constitutional rights — cover and fail to cover, and, combining the evidence landscape of the decoding capabilities of neural data, consumer-oriented non-medical neurotechnology, and the debate over neurorights, shows that the basic shape of the current system is mature hard law for medical uses and a clear governance gap for non-medical uses, a gap directly confirmed by judicial precedents and empirical studies."
aliases:
  - Neurogovernance
  - Neuroethics Governance
  - Neurorights Legislation
  - Neurotechnology regulation
  - Neurotech governance
  - Neurorights legislation
tags:
  - Type/Application
  - Layer/World
review_status: needs_review
agent: "DeepSeek-V4.1-Flash"
---

# Neurotechnology Regulation

> **In one sentence:** Neurotechnology regulation refers to the whole set of institutional arrangements that impose constraints on devices and data that read, modulate, or write neural activity; its core distinction is not 'whether the technology acts on the brain' but whether the intended use claimed by the manufacturer points to diagnosis and treatment. Its audiences include product compliance and risk management personnel who need to determine which law applies to a product, clinicians and researchers who need to assess the strength of evidence behind manufacturer claims, institutional researchers who design and evaluate governance tools, and ordinary users who directly use consumer-oriented non-medical neurotechnology products.

## Quick Understanding

Before using the concept of 'neurotechnology regulation,' one must first distinguish three layers; mixing them leads directly to erroneous conclusions:

| Layer | Content | Can It Be Tested Empirically? |
| --- | --- | --- |
| Technical layer | Whether a neurotechnology can read or modulate neural activity, and to what degree it can be decoded | Yes (but the quality of public evidence is uneven) |
| Legal layer | Whether current rules cover the product in a given jurisdiction, and under which category of object it is managed | Yes (provisions can be tested against legal interpretation) |
| Enforcement layer | Whether the rules are actually applied to specific products, and by which agency | Can only be inferred indirectly from individual cases and enforcement records; public materials are scarce |

The axis of this node deserves clarification at the outset, because it determines the scope of application of all subsequent conclusions: **whether a neurotechnology is regulated as a medical device depends on the intended use claimed by the manufacturer, not on the technology's mechanical principles or manner of interaction with the brain.** This point has been established by Wexler's empirical analysis of the U.S. consumer transcranial direct current stimulation market (Wexler, 2015, J Law Biosci).

Correspondingly, the objects of regulation can be roughly divided into four categories, each falling into a very different 'pocket' of rules:

| Category | Typical Products | Main Applicable Rules | Maturity at This Point |
| --- | --- | --- | --- |
| Implantable therapeutic devices | Deep brain stimulation systems, spinal cord stimulation, invasive brain–computer interfaces | Medical device law (high risk, premarket approval pathway) | Mature practice, see the related node '[[TBF-BS/EN/05_Applications and Translation/Law and Policy/Medical Device Approval Pathway\|Medical Device Approval Pathway]]' |
| Non-invasive therapeutic devices | Repetitive transcranial magnetic stimulation devices, prescription-grade transcranial electrical stimulation | Medical device law (medium-to-high risk) | Mature practice, see the related node '[[TBF-BS/EN/05_Applications and Translation/Law and Policy/Medical Device Approval Pathway\|Medical Device Approval Pathway]]' |
| Consumer-oriented non-medical neurotechnology | Consumer EEG headbands, self-assembled transcranial electrical stimulation, meditation and focus wearables | General consumer product rules plus consumer protection and data protection law; the gap is most evident | Exploratory, no dedicated regulatory system yet |
| Neuro-monitoring in workplace, education, and justice settings | Fatigue monitoring, attention monitoring, cognitive biometrics | A fragmented combination of labor law, education law, data protection law, and human rights law | Exploratory |

The third row is the focus of this node. When the same EEG device can be filed as a medical device and also sold as a 'health and self-monitoring' product, whether the manufacturer makes a medical claim directly determines whether it enters the high-threshold medical device law system; under equivalent technical conditions, many consumer products choose not to claim medical use, thereby falling into the gap between consumer product and data rules.

Three points to note by way of contrast:

1. 'Having rules' does not mean 'the rules cover the product.' There is a long-standing gap between the scope of coverage in the rules and the scope actually applied to specific products in enforcement.
2. 'Technical capability' does not equal 'legal harm.' What a decoding algorithm can do under laboratory conditions cannot be directly extended to what consumer devices can do. It is the latter that regulation needs to address.
3. 'Strict regulation' does not equal 'user benefit.' Individual rights provisions written on paper and the real effects claimed by manufacturers are two different things.

## Scientific Basis and Key Premises

### Which Technical Facts Support 'Neural Data Needs Special Treatment'

The core scientific premise behind the claim that neurotechnology needs separate legislation is that brain activity data are strongly associated with an individual's functional state, intentions, and emotions in ways that are difficult for the person concerned to perceive on their own, and that this association may strengthen as decoding methods improve. Ienca and Andorno take this premise as their starting point and argue on that basis that existing human rights systems may be insufficient (Ienca & Andorno, 2017, Life Sci Soc Policy).

### Which Technical Facts Limit the Strength of the Above Premise

This premise itself has clear boundaries, which must be listed alongside it:

- The accuracy and generalization ability of decoding depend heavily on task context and training data. Results decoded by consumer devices under uncontrolled conditions mostly cannot serve as stable individual-level inferences.
- Ienca's later work defines neurorights as principles of freedom or entitlement relating to the human brain and mental domain at the ethical, legal, social, or natural level, and notes that this discourse appears far more frequently in popular media and public neuroethics discussions than in peer-reviewed academic literature (Ienca, 2021, Front Hum Neurosci). In other words, the current epistemic status of this concept derives partly from advocacy rather than from empirical scrutiny.
- The most direct rebuttal comes from Susser and Cabrera: they argue that the privacy concerns raised by neurotechnology are, at least at present, not different in kind from those raised by well-understood data collection technologies such as genetic sequencing and online behavioral tracking, and advocate using Nissenbaum's contextual integrity framework to assess privacy stakes according to the specific context of information flows (Susser & Cabrera, 2024, AJOB Neurosci), rather than advocating brain exceptionalism across the board.

### Self-Regulatory Mechanisms Within Research Funders and Large Brain Initiatives

It is worth noting that the first institutional responses to neurotechnology came not from legislatures but from research funders. The U.S. National Institutes of Health BRAIN Initiative integrated neuroethics iteratively into its scientific roadmap and established a neuroethics division as a standing advisory mechanism (Ramos et al., 2018, J Responsib Innov); the initiative subsequently set out neuroethics guiding principles as a code of conduct for funded projects (Greely et al., 2018, J Neurosci). The EU Human Brain Project was compared alongside it in the same review (Greely et al., 2016, Neuron).

Goering and Yuste argue for integrating ethics into neurotechnology development at an early stage and recommend forming a set of guidelines modeled on the Belmont Report as a framework for technology development and use (Goering & Yuste, 2016, Cell). What such guidelines have in common is that they bind funded researchers, not manufacturers in the marketplace.

## Practical Implementation

There are five types of institutional levers currently available, differing in scope and strength.

### 1. Medical Device Law (The Only Mature Hard-Law Lever)

A product enters the medical device law system if and only if the intended use claimed by the manufacturer points to diagnosis, treatment, mitigation, or prevention of disease, with evidence thresholds applied by risk class. This is currently the only category of rules with binding force over marketed products; its specific pathways (premarket notification, De Novo, premarket approval, EU conformity assessment) are fully described in the related node '[[TBF-BS/EN/05_Applications and Translation/Law and Policy/Medical Device Approval Pathway|Medical Device Approval Pathway]]' and are not repeated here.

The key fact is that the entry condition of this system is intended use, which has two consequences. First, manufacturers can evade the system by adjusting their claim wording; second, the same hardware receives completely different regulatory treatment under different claims.

### 2. Data Protection Law

If neural data constitute personal or sensitive data, they fall under the data protection law of the relevant jurisdiction. Under the EU General Data Protection Regulation, brain signals may be classified as biometric or health data and thus receive stricter protection, but when consumer neurotechnology is sold as a health product rather than a medical device, it often moves in the intersection of health law, consumer protection, and data privacy rules. The division of labor with the related node '[[TBF-BS/EN/05_Applications and Translation/Law and Policy/Neural Data Governance and Privacy Regulations|Neural Data Governance and Privacy Regulations]]' is as follows: that node handles the content of the rules themselves, while this node only addresses the fact that this path exists as an available lever.

### 3. Consumer Protection and Advertising Law

For products that explicitly make no medical claims, consumer protection and false-claims regulation in fact become the main fallback lever. Such rules do not require first proving that the product is a medical device; they only require examining whether the manufacturer's claims match the available evidence, so they can supply a second constraint beyond medical device law.

### 4. International Soft Law

- The Organisation for Economic Co-operation and Development adopted the Recommendation on Responsible Innovation in Neurotechnology on 11 December 2019, containing 9 principles, a pioneer among international standards (OECD, 2019, OECD/LEGAL/0457). The same authors provided the background to the formation of this agenda in academic outlets (Garden et al., 2016, Neuron; Bowman et al., 2018, J Responsib Innov).
- UNESCO adopted the Recommendation on the Ethics of Neurotechnology on 5 November 2025, covering medical and non-medical uses, consumer-facing devices, workplace and education settings, and cognitive biometric data, and imposing restrictions on non-therapeutic use in children and adolescents (UNESCO, 2025, Adopted 2025-11-05). This is the first global norm in the field of neurotechnology, but it is not binding.

Neither document has enforcement power; implementation depends on national legislation. Before their adoption, criticism had already noted that the preparatory debates focused too narrowly on neurorights, obscuring more substantive issues (Bublitz, 2024, AJOB Neurosci).

### 5. National-Level Rights Construction and Judicial Routes

Chile was the first country to write neural-related protections into its constitution. Law No. 21.383, published and effective on 25 October 2021, amended Article 19(1) of the constitution, providing that scientific and technological development must serve people and respect life and physical and mental integrity, and that the law must specially protect brain activity and the information it generates (Chile Ley 21.383, 2021, Chile Law No. 21.383).

This provision has been invoked in judicial practice. On 9 August 2023, the Chilean Supreme Court ruled in Girardi Lavín v. Emotiv Inc. that the Insight wireless EEG device sold by the company collected and stored users' brain activity data in the cloud, violating the plaintiff's constitutionally guaranteed rights, and ordered the data deleted (Cornejo-Plaza et al., 2024, Front Psychol). The paper's analysis explicitly states that existing data protection legislation — whether the older Chilean law or the newer EU law — appears insufficient to protect neural data.

This combination demonstrates the relationship among the five levers: constitutional rights provide a basis for remedy but cannot automatically answer which agency should exercise routine oversight of consumer non-medical neurotechnology. The existence of rights provisions and the formation of routine regulation are two different things.

## Evidence of Validity and Safety

### Empirical Evidence on the Governance Gap

The existence of the governance gap is not an inference but is empirically supported:

- Wexler's analysis of the U.S. consumer transcranial direct current stimulation market shows that previous discussion of this market focused mainly on ethical or normative levels, with a clear lack of examination of the actual legal framework; the core conclusion is that the legal definition of a device focuses on intended use rather than mechanism of action (Wexler, 2015, J Law Biosci). This directly determines the regulatory classification of such products.
- The DIY brain stimulation community formed and expanded in the same period: a group of users who assembled their own stimulation devices constituted a self-taught and practice-based community (Wexler, 2017, Front Hum Neurosci).
- Wexler and Reiner raised the issue to the level of general oversight, noting that consumer-facing neurotechnology lacks routine regulation in most jurisdictions (Wexler & Reiner, 2019, Science).

### Evidence on Manufacturer Claims and Evidence Strength

The commercial wearable brain technology market attracts consumers with promises of cognitive gains and personal wellness, and there is a marked gap between the strength of such claims and the underlying scientific evidence (Coates McCall et al., 2019, Neuron). Kreitmair systematically listed the ethical dimensions that consumer-facing neurotechnology should have: safety, transparency, privacy, epistemological appropriateness, existential authenticity, just distribution, and oversight (Kreitmair, 2019, AJOB Neurosci). The list itself indicates that current industry practice remains considerably distant from these dimensions.

### The Debate Between Two Regulatory Approaches

There are two proposals for filling the gap. Fitz and Reiner advocate multi-stakeholder governance: regulators, scientists, and the DIY community jointly develop policy recommendations, balancing public safety with DIY innovation (Fitz & Reiner, 2015, J Med Ethics). Maslen et al. propose a targeted regulatory model (Maslen et al., 2015, J Med Ethics). The substantive difference between the two approaches lies in whether DIY users are treated as objects needing constraint or as participants in the policy-forming process.

### Neurorights as a Governance Solution: Its Epistemic Status

- Supporters: Ienca and Andorno argue that existing human rights frameworks may be insufficient and propose four rights that may become highly relevant in the future: cognitive liberty, mental privacy, mental integrity, and psychological continuity (Ienca & Andorno, 2017, Life Sci Soc Policy). In the same camp, a document signed by 25 authors led by Yuste et al. argues that ethical priorities such as privacy and consent should be placed at the forefront of neurotechnology deployment (Yuste et al., 2017, Nature); such advocacy consensus documents are the direct intellectual source of several subsequent national legislative initiatives.
- Opponents and skeptics: Susser and Cabrera argue that no new rights are needed at present and that the contextual integrity framework should be used (Susser & Cabrera, 2024, AJOB Neurosci); Bublitz argues that an excessive focus on neurorights obscures richer and more relevant issues (Bublitz, 2024, AJOB Neurosci); Jecker and Ko directly question the universality of neurorights claims (Jecker & Ko, 2023, AJOB Neurosci); Borbón and Ramírez-Gómez describe the debate as situated between politics and scholarship and not yet settled (Borbón & Ramírez-Gómez, 2024, Front Polit Sci).

### The Current State of Global Governance Frameworks

A unified framework is still lacking at the global level: different jurisdictions apply different ethical and legal principles, giving rise to various ethical and legal concerns in cross-border collaboration, while research specifically supporting contextualized examination of brain data governance remains limited (Ochang et al., 2023, Front Big Data). The brain data governance framework jointly proposed by Ienca and multiple authors is currently the collective document closest to a systematic solution (Ienca et al., 2022, Neuroethics). Coordination among international brain initiatives is carried by a set of guiding questions proposed by a group of collectively authored contributors (Amadio et al., 2018, Neuron).

## Current Maturity

| Link | Maturity | Basis |
| --- | --- | --- |
| Medical device access process | Mature practice | Classified by risk with corresponding evidence thresholds; provisions and classification databases publicly available; see the related node '[[TBF-BS/EN/05_Applications and Translation/Law and Policy/Medical Device Approval Pathway\|Medical Device Approval Pathway]]' |
| International soft law standard-setting | Adopted, no binding force | UNESCO (2025); OECD (2019, OECD/LEGAL/0457) — both adopted, but implementation depends on national legislation |
| Routine regulation of consumer-facing non-medical neurotechnology | Exploratory, gap clearly identified | The governance gap is directly supported by empirical evidence and cases (Wexler & Reiner, 2019, Science; Wexler, 2015, J Law Biosci) |
| Evidence review of manufacturer claims | Exploratory | A gap between claims and scientific evidence has been identified, but no mature routine review system exists (Coates McCall et al., 2019, Neuron) |
| National implementation of neurorights | Proof-of-concept stage | Only a very few jurisdictions such as Chile have completed constitutional-level implementation, with supporting enforcement still forming (Chile Ley 21.383, 2021, Chile Law No. 21.383; Cornejo-Plaza et al., 2024, Front Psychol) |
| Unified global governance framework | Still lacking | The absence of a framework has itself been raised as a problem in the literature (Ochang et al., 2023, Front Big Data; Ienca et al., 2022, Neuroethics) |

## Limitations, Ethics, and Social Impact

1. **The costs of over-regulation and under-regulation are asymmetric.** Imposing the same access requirements as for high-risk implantable devices on non-medical neurotechnology still in the exploratory stage would push products toward regulatory arbitrage or underground markets; leaving them entirely unregulated would shift the cost of evidence calibration onto users. Neither cost should be weighed by a single institution alone.
2. **The boundaries of rights discourse.** Once written, new constitutional rights provisions are hard to roll back, while the technological premise on which they rest (decoding capability) is still changing rapidly. The core of the objection is not a denial of the need for protection, but that the means of 'creating new rights to address new technologies' lacks sufficient empirical support (Susser & Cabrera, 2024, AJOB Neurosci; Borbón & Ramírez-Gómez, 2024, Front Polit Sci).
3. **Jurisdictional fragmentation and institutional arbitrage.** The same product may be classified completely differently in different jurisdictions according to intended use; cross-border data flows further blur the effective place of application.
4. **Mismatch in the burden of proof.** Current systems often require regulators to prove a product is harmful before intervening, whereas for consumer non-medical products manufacturer claims typically appear before evidence of harm.
5. **Equity and access.** Strict access raises evidence thresholds but may reduce access; overly strict restrictions may instead limit scientific progress and public benefit, a criticism already raised during Chile's legislative process.
6. **This node's self-limitation.** This node is a general overview and does not replace the specific content of the following related nodes: medical device access procedures are in '[[TBF-BS/EN/05_Applications and Translation/Law and Policy/Medical Device Approval Pathway|Medical Device Approval Pathway]]'; military and security dimensions in '[[TBF-BS/EN/05_Applications and Translation/Law and Policy/Dual-Use Neurotechnology Regulation|Dual-Use Neurotechnology Regulation]]'; the content of data law in '[[TBF-BS/EN/05_Applications and Translation/Law and Policy/Neural Data Governance and Privacy Regulations|Neural Data Governance and Privacy Regulations]]'; the concept of rights themselves in '[[TBF-BS/EN/05_Applications and Translation/Law and Policy/Neurorights|Neurorights]]'; judicial admissibility in 'Court Admissibility of Neural Evidence'; anti-doping rules in '[[TBF-BS/EN/05_Applications and Translation/Law and Policy/Anti-Doping Rules for Cognitive Enhancement|Anti-Doping Rules for Cognitive Enhancement]]'. The above nodes mostly exist in draft form in this round and are identified here as plain text without links.

## Related Nodes

- Parent axis: [[TBF-BS/EN/05_Applications and Translation/05_Applications and Translation|Applications and Translation Axis]]
- When this node judges that a product's claims exceed the evidence supporting them, the tiered evidence standard underlying that judgment is described in [[TBF-BS/EN/04_Evidence and Reasoning/Evidence Quality/Reproducibility|Reproducibility]].
- Related nodes within this axis (mostly in draft form, links not yet created): [[TBF-BS/EN/05_Applications and Translation/Law and Policy/Medical Device Approval Pathway|Medical Device Approval Pathway]], [[TBF-BS/EN/05_Applications and Translation/Law and Policy/Dual-Use Neurotechnology Regulation|Dual-Use Neurotechnology Regulation]], [[TBF-BS/EN/05_Applications and Translation/Law and Policy/Neural Data Governance and Privacy Regulations|Neural Data Governance and Privacy Regulations]], [[TBF-BS/EN/05_Applications and Translation/Law and Policy/Neurorights|Neurorights]], Court Admissibility of Neural Evidence, [[TBF-BS/EN/05_Applications and Translation/Law and Policy/Anti-Doping Rules for Cognitive Enhancement|Anti-Doping Rules for Cognitive Enhancement]], [[TBF-BS/EN/05_Applications and Translation/Law and Policy/Fairness in Clinical Artificial Intelligence|Fairness in Clinical Artificial Intelligence]].

## Key Literature and Resources

> The table is sorted in ascending order of publication year (same-year entries by first author surname alphabetically). Journals consistently use the unified abbreviations in Management Documents/Journal Abbreviation Mapping Table.md, and the 3rd column is written as 'abbreviation volume(issue):pages'. The number of papers is not equal to the number of independent replications; different entries on the same topic may conflict in viewpoint, which the main text distinguishes.

| In-Text Citation | Authors, Year, and Paper Title | Journal/Volume/Pages | DOI/Permanent Entry | Nature of Evidence | Main Support and Limitations |
| --- | --- | --- | --- | --- | --- |
| (Fitz & Reiner, 2015, J Med Ethics) | Fitz NS; Reiner PB (2015). The challenge of crafting policy for do-it-yourself brain stimulation. | J Med Ethics 41(5):410-412 | [Original entry](https://doi.org/10.1136/medethics-2013-101458) | Peer-reviewed perspective | Proposes a multi-stakeholder governance approach: regulators, scientists, and the DIY community jointly develop policy recommendations, balancing public safety with DIY innovation; a policy proposal rather than an effect evaluation, no controlled data |
| (Maslen et al., 2015, J Med Ethics) | Maslen H; Douglas T; Kadosh RC; Levy N; Savulescu J (2015). Do-it-yourself brain stimulation: a regulatory model. | J Med Ethics 41(5):413-414 | [Original entry](https://doi.org/10.1136/medethics-2013-101692) | Peer-reviewed perspective | Proposes a targeted regulatory model for DIY brain stimulation, in contrast to the contemporaneous multi-stakeholder approach of Fitz and Reiner; Europe PMC has no abstract, conclusion direction determined from title and contemporaneous commentary |
| (Wexler, 2015, J Law Biosci) | Wexler A (2015). A pragmatic analysis of the regulation of consumer transcranial direct current stimulation (TDCS) devices in the United States. | J Law Biosci 2:669-696 | [Original entry](https://doi.org/10.1093/jlb/lsv039) | Peer-reviewed legal analysis | Points out that the legal definition of a device focuses on intended use rather than mechanism of action, the direct basis for this node's axis distinction; Crossref records only article number lsv039, volume/pages per Europe PMC |
| (Garden et al., 2016, Neuron) | Garden H; Bowman DM; Haesler S; Winickoff DE (2016). Neurotechnology and society: strengthening responsible innovation in brain science. | Neuron 92(3):642-646 | [Original entry](https://doi.org/10.1016/j.neuron.2016.10.053) | Peer-reviewed review | Records the OECD international workshop on responsible research and innovation held in September 2016, the direct precursor of the OECD recommendation; a conference review with no independent effect size estimates |
| (Goering & Yuste, 2016, Cell) | Goering S; Yuste R (2016). On the necessity of ethical guidelines for novel neurotechnologies. | Cell 167(4):882-885 | [Original entry](https://doi.org/10.1016/j.cell.2016.10.029) | Peer-reviewed perspective | Argues for integrating ethics into neurotechnology development at an early stage and forming guidelines modeled on the Belmont Report; binding on funded researchers, not manufacturers in the marketplace |
| (Greely et al., 2016, Neuron) | Greely HT; Ramos KM; Grady C (2016). Neuroethics in the age of brain projects. | Neuron 92(3):637-641 | [Original entry](https://doi.org/10.1016/j.neuron.2016.10.048) | Peer-reviewed review | Compares neuroethics arrangements in the U.S. BRAIN Initiative and the EU Human Brain Project and reviews other attempts; a review with no quantified benefit–harm estimates |
| (Ienca & Andorno, 2017, Life Sci Soc Policy) | Ienca M; Andorno R (2017). Towards new human rights in the age of neuroscience and neurotechnology. | Life Sci Soc Policy 13(1):5 | [Original entry](https://doi.org/10.1186/s40504-017-0050-1) | Peer-reviewed discussion | Proposes four rights that may become highly relevant in the future: cognitive liberty, mental privacy, mental integrity, and psychological continuity; the most important starting text of neurorights discourse and the main target of subsequent criticism |
| (Wexler, 2017, Front Hum Neurosci) | Wexler A (2017). The social context of "do-it-yourself" brain stimulation: neurohackers, biohackers, and lifehackers. | Front Hum Neurosci 11:224 | [Original entry](https://doi.org/10.3389/fnhum.2017.00224) | Peer-reviewed perspective | Places home-use brain stimulation in the broader context of DIY and citizen science movements, noting it is only a small part of the neurohacker movement; a perspective article with no quantitative data |
| (Yuste et al., 2017, Nature) | Yuste R; Goering S; Arcas BAY; Bi G; Carmena JM; Carter A et al. (2017). Four ethical priorities for neurotechnologies and AI. | Nature 551(7679):159-163 | [Original entry](https://doi.org/10.1038/551159a) | Peer-reviewed consensus call | Signed by 25 authors, setting out ethical priorities at the forefront of neurotechnology and AI deployment; the most influential advocacy document of its time, containing no effect size estimates itself |
| (Amadio et al., 2018, Neuron) | Amadio J; Bi GQ; Boshears PF; Carter A; Devor A; Doya K et al. (collectively signed as Global Neuroethics Summit Delegates, 32 authors total) (2018). Neuroethics questions to guide ethical research in the international brain initiatives. | Neuron 100(1):19-36 | [Original entry](https://doi.org/10.1016/j.neuron.2018.09.021) | Peer-reviewed consensus report | A collective list of guiding questions for seven national brain initiatives, the main reference for international coordination; a consensus document reflecting the collective judgment of the authors rather than an evidence-based synthesis |
| (Bowman et al., 2018, J Responsib Innov) | Bowman DM; Garden H; Stroud C; Winickoff DE (2018). The neurotechnology and society interface: responsible innovation in an international context. | J Responsib Innov 5(1):1-12 | [Original entry](https://doi.org/10.1080/23299460.2018.1433928) | Peer-reviewed discussion | Places the responsible innovation framework in an international context; Europe PMC has no abstract record, conclusion direction determined from title and the special issue's orientation |
| (Greely et al., 2018, J Neurosci) | Greely HT; Grady C; Ramos KM; Chiong W; Eberwine J; Farahany NA et al. (2018). Neuroethics guiding principles for the NIH BRAIN Initiative. | J Neurosci 38(50):10586-10588 | [Original entry](https://doi.org/10.1523/jneurosci.2077-18.2018) | Funder guidelines | Neuroethics guiding principles for the BRAIN Initiative signed by 11 authors, binding on funded researchers; Europe PMC has no abstract, nature determined from title and funder context |
| (Ramos et al., 2018, J Responsib Innov) | Ramos KM; Rommelfanger KS; Greely HT; Koroshetz WJ (2018). Neuroethics and the NIH BRAIN Initiative. | J Responsib Innov 5(1):122-130 | [Original entry](https://doi.org/10.1080/23299460.2017.1319035) | Peer-reviewed discussion | Records the institutional process by which the NIH BRAIN Initiative integrated ethics iteratively into its scientific roadmap and established a neuroethics division; a first-hand record of funder self-regulation |
| (Coates McCall et al., 2019, Neuron) | Coates McCall I; Lau C; Minielly N; Illes J (2019). Owning ethical innovation: claims about commercial wearable brain technologies. | Neuron 102(4):728-731 | [Original entry](https://doi.org/10.1016/j.neuron.2019.03.026) | Peer-reviewed perspective | Directly points out the gap between claims about commercial wearable brain technologies and the scientific evidence supporting them, the main basis for this node's 'claim–evidence mismatch' judgment; a perspective article with no full industry counts |
| (Kreitmair, 2019, AJOB Neurosci) | Kreitmair KV (2019). Dimensions of ethical direct-to-consumer neurotechnologies. | AJOB Neurosci 10(4):152-166 | [Original entry](https://doi.org/10.1080/21507740.2019.1665120) | Peer-reviewed discussion | Systematically lists seven ethical dimensions of consumer-facing neurotechnology: safety, transparency, privacy, epistemological appropriateness, existential authenticity, just distribution, and oversight; a normative analysis with no quantitative effect estimates |
| (OECD, 2019, OECD/LEGAL/0457) | OECD (2019). Recommendation of the Council on responsible innovation in neurotechnology. | OECD/LEGAL/0457 (adopted 2019-12-11) | [Original entry](https://legalinstruments.oecd.org/en/instruments/OECD-LEGAL-0457) | International organization recommendation | The first international standard in neurotechnology, containing 9 principles; a normative document with no enforcement power |
| (Wexler & Reiner, 2019, Science) | Wexler A; Reiner PB (2019). Oversight of direct-to-consumer neurotechnologies. | Science 363(6424):234-235 | [Original entry](https://doi.org/10.1126/science.aav0223) | Peer-reviewed perspective | Raises the absence of routine oversight of consumer-facing neurotechnology as a general problem; Europe PMC has no abstract, nature determined from title and journal section |
| (Chile Ley 21.383, 2021, Chile Law No. 21.383) | Chile Ley 21.383 (2021). Modifica la Carta Fundamental, para establecer el desarrollo científico y tecnológico al servicio de las personas. | Chile Law No. 21.383 (approved 2021-10-14, published and effective 2021-10-25) | [Original entry](https://www.bcn.cl/leychile/navegar?idNorma=1166983) | Constitutional-level norm (legally binding) | Amends Article 19(1) of the constitution, providing that the law must specially protect brain activity and the information it generates; the first national document to write neural-related protections into a constitution, but contains no designation of a specific enforcement agency |
| (Ienca, 2021, Front Hum Neurosci) | Ienca M (2021). On neurorights. | Front Hum Neurosci 15:701258 | [Original entry](https://doi.org/10.3389/fnhum.2021.701258) | Peer-reviewed discussion | Defines the concept of neurorights and notes that this discourse appears far more frequently in popular media than in peer-reviewed literature; a key text for examining the epistemic status of the concept |
| (Ienca et al., 2022, Neuroethics) | Ienca M; Fins JJ; Jox RJ; Jotterand F; Voeneky S; Andorno R et al. (2022). Towards a governance framework for brain data. | Neuroethics 15(2):20 | [Original entry](https://doi.org/10.1007/s12152-022-09498-8) | Peer-reviewed collective discussion | A brain data governance framework proposed by 20 authors, currently the document closest to a systematic solution; Europe PMC has no abstract, specific framework content requires manual verification of the full text |
| (Jecker & Ko, 2023, AJOB Neurosci) | Jecker NS; Ko A (2023). Are neurorights global? | AJOB Neurosci 14(4):369-371 | [Original entry](https://doi.org/10.1080/21507740.2023.2257151) | Peer-reviewed commentary | Directly questions the universality of neurorights claims; Europe PMC has no abstract, conclusion direction determined from title |
| (Ochang et al., 2023, Front Big Data) | Ochang P; Eke D; Stahl BC (2023). Towards an understanding of global brain data governance: ethical positions that underpin global brain data governance discourse. | Front Big Data 6:1240660 | [Original entry](https://doi.org/10.3389/fdata.2023.1240660) | Peer-reviewed discussion | Systematically reviews the ethical positions underlying global brain data governance discourse and explicitly notes that the field currently lacks a global governance framework; the direct basis for the 'framework absence' judgment |
| (Borbón & Ramírez-Gómez, 2024, Front Polit Sci) | Borbón D; Ramírez-Gómez JA (2024). Between politics and scholarship: the (un)settled debate over neurorights. | Front Polit Sci 6:1335561 | [Original entry](https://doi.org/10.3389/fpos.2024.1335561) | Peer-reviewed discussion | Describes the neurorights debate as situated between politics and scholarship and not yet settled; Europe PMC has no abstract, conclusion direction determined from title |
| (Bublitz, 2024, AJOB Neurosci) | Bublitz JC (2024). What an international declaration on neurotechnologies and human rights could look like: ideas, suggestions, desiderata. | AJOB Neurosci 15(2):96-112 | [Original entry](https://doi.org/10.1080/21507740.2023.2270512) | Peer-reviewed target article | Proposes 25 considerations for adoption in future international instruments; explicitly notes that existing preparatory debates focus excessively on neurorights, obscuring richer and more relevant issues |
| (Cornejo-Plaza et al., 2024, Front Psychol) | Cornejo-Plaza MI; Cippitani R; Pasquino V (2024). Chilean Supreme Court ruling on the protection of brain activity: neurorights, personal data protection, and neurodata. | Front Psychol 15:1330439 | [Original entry](https://doi.org/10.3389/fpsyg.2024.1330439) | Peer-reviewed case analysis | Analyzes the Chilean Supreme Court's ruling No. 1.080-2020 of 9 August 2023 (Girardi Lavín v. Emotiv Inc.) and notes that existing data protection legislation is insufficient to protect neural data; first-hand evidence of the gap between rights provisions and routine regulation |
| (Susser & Cabrera, 2024, AJOB Neurosci) | Susser D; Cabrera LY (2024). Brain data in context: are new rights the way to mental and brain privacy? | AJOB Neurosci 15(2):122-133 | [Original entry](https://doi.org/10.1080/21507740.2023.2188275) | Peer-reviewed discussion | Argues that current concerns about brain data are not different in kind from those about genetic sequencing and online monitoring and should be handled with Nissenbaum's contextual integrity framework; the most important text for the 'no new rights needed' position |
| (UNESCO, 2025, Adopted 2025-11-05) | UNESCO (2025). Recommendation on the ethics of neurotechnology. | Adopted 2025-11-05, effective 2025-11-12 (43rd General Conference, Samarkand) | [Original entry](https://www.unesco.org/en/legal-affairs/recommendation-ethics-neurotechnology) | International organization recommendation | The first global norm on the ethics of neurotechnology, covering non-medical uses, workplace monitoring, and cognitive biometric data, with restrictions on non-therapeutic use in children and adolescents; a recommendation with no binding force |
