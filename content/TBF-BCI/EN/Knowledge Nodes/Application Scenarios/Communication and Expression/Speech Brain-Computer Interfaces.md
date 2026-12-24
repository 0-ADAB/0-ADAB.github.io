---
publish: true
type: application
title: "Speech Brain-Computer Interfaces"
description: "A comprehensive speech BCI application for people with severe speech motor impairment, covering the shared scientific foundations, clinical evidence, cross-individual adaptation, and practical translation conditions of text, synthesized speech, and multimodal expression."
aliases:
- 语音脑机接口
- 言语神经假体
- speech brain-computer interface
- speech neuroprosthesis
review_status: needs_review
agent: GPT-6.2
source: 复制自脑科学森林：forAccess/05_应用与转化轴/神经工程/言语脑机接口.md（2026-12-07 复制新增）
---

# Speech Brain-Computer Interfaces

> **One-line introduction:** Speech brain–computer interfaces (speech BCI) provide text, synthesized speech, or other communication output for people with severe speech motor impairment by decoding brain activity related to attempted speech; real-time human studies and evidence of long-term home use in specific individuals exist, but effectiveness, voice performance, and conditions for independent use still need verification separately for different patients (Silva et al., 2024, Nat Rev Neurosci; Card et al., 2026, Nat Med).

## Quick Understanding

Speech brain–computer interfaces record neural activity related to speech production, estimate phonemes, syllables, words, or acoustic representations through models, and further generate text or sound. Even when normal vocal motor function is impaired, some users can still produce decodable attempted-speech activity (Moses et al., 2021, N Engl J Med; Willett et al., 2023, Nature).

This node is a comprehensive application node under the communication and expression theme, mainly carrying the shared scientific foundations, applicability judgment, technical-route selection, clinical translation, and ethical issues of speech interfaces. Specific metrics for text decoding, direct speech synthesis, and digital-avatar control are carried by their respective independent nodes.

| Output route | Neural decoding or system control target | Key evaluation boundary |
| --- | --- | --- |
| Speech-to-text | Predict language units from attempted speech to form text | Text correctness, speed, volitional expression, and confirmation |
| Text-to-speech | Hand decoded text to a speech synthesizer | Text-decoding accuracy and speech-synthesis quality evaluated separately |
| Direct brain-to-voice | Predict articulation, acoustic features, or speech units from neural activity | Intelligibility, timing, pitch, voice identity |
| Multimodal expression | Speech with articulatory animation, volitional facial expressions, or gesture control | Automatic animation cannot replace validation of volitional-movement decoding |
| Speech-related command selection | Recognize limited speech commands or agreed spelling code words | Limited commands or spelling are not natural-sentence decoding |

Representative evidence is found in (Metzger et al., 2022, Nat Commun; Metzger et al., 2023, Nature; Littlejohn et al., 2025, Nat Neurosci; Wairagkar et al., 2025, Nature; Brosler et al., 2026, Nat Neurosci).

The "communication restoration" here mainly refers to regaining expressive ability with device assistance; it does not mean that damaged vocal organs, neural pathways, or language ability have been restored.

## Application Needs and Applicable Scenarios

| Population or scenario | Functional requirement | Existing evidence and applicability boundary |
| --- | --- | --- |
| Anarthria after brainstem stroke | Express words and sentences when intelligible speech cannot be produced normally | Real-time text and speech studies with cortical surface recordings exist (Moses et al., 2021, N Engl J Med; Metzger et al., 2023, Nature) |
| Amyotrophic lateral sclerosis (ALS) with severe dysarthria | Support continuous communication, volitional digital communication, and voice expression | Case evidence of intracortical real-time text, speech, and long-term home use exists (Card et al., 2024, N Engl J Med; Wairagkar et al., 2025, Nature; Card et al., 2026, Nat Med) |
| Long-standing anarthria and locked-in syndrome (LIS) | Use still-recordable neural activity in the absence of normal articulatory output | Sentence decoding in a single case of long-standing anarthria and ventilator-dependent ALS still has obvious limits (Jude et al., 2026, Cell Rep) |
| Multilingual and tone-language users | Communicate in a language the individual knows well | English–Spanish patient studies and Mandarin clinical-monitoring studies exist; the two differ in participants and conditions (Silva et al., 2024, Nat Biomed Eng; Qian et al., 2025, Sci Adv) |
| Users with aphasia | Explore alternative expression when language formulation and word retrieval are impaired | Extending from speech-motor decoding to language representations is a research direction; mature aphasia-efficacy evidence cannot be assumed (Li et al., 2026, Nat Rev Bioeng) |

### Functional Positioning and Knowledge Boundaries

This application mainly belongs to functional substitution within augmentative and alternative communication (AAC). Dysarthria, anarthria, and aphasia must not be conflated. The first two mainly involve speech-motor output, while the last involves language ability; a single patient may have multiple impairments at once. Applicability must be judged specifically in light of language comprehension, word and sentence organization, residual articulatory movements, attention, hearing, vision, and existing assistive communication abilities.

Patients who can still use eye control, buttons, handwriting, or other AAC methods should be compared by need, actual efficiency, risk, and user burden. Attempted handwriting and character selection are adjacent input methods and should not be included in aggregated speech-decoding speed.

This node does not directly classify identification of brain activity during passive language listening, semantic reconstruction, peripheral electromyographic identification, or non-neural speech recognition as validated volitional speech communication. Non-invasive language-reconstruction studies and implanted active-speech-interface studies have different research tasks (Tang et al., 2023, Nat Neurosci).

## Scientific and Technical Foundations

### Speech Production and Neural Representations

Speech production involves formulation of language content, motor planning, and coordination of articulators. Direct human cortical recording studies found that sensorimotor cortex activity contains information related to articulator movement trajectories (Chartier et al., 2018, Neuron). Such mechanism evidence comes mainly from clinical-monitoring participants who can still complete articulation tasks and cannot be directly extrapolated to the actual communication ability of patients with long-standing anarthria.

The main recording routes of implanted speech interfaces include electrocorticography (ECoG) and intracortical microelectrode recordings (intracortical recording). The former records cortical surface electrical activity and its frequency-domain features; the latter records spiking-related activity. The choice of target area, recording method, and decoding model should be evaluated according to the task and target population, not decided by a single performance number (Silva et al., 2024, Nat Rev Neurosci; Willett et al., 2023, Nature).

### Distinguishing Different Speech Tasks

| Paradigm | Meaning adopted in this node | Evidence-interpretation requirement |
| --- | --- | --- |
| Attempted speech | Making an effort to perform the act of speaking, even if no intelligible sound is formed | Record residual sound, orofacial movements, and task conditions |
| Silent articulation | No vocalization but observable articulatory movements may still be performed | Do not assume no muscle activity |
| Inner speech | Internal language activity that does not require overt articulation as a necessary condition | Distinguish prompted imagined speech from natural private inner speech |
| Speech perception | Hearing or receiving external language | Not equivalent to speech output volitionally initiated by the user |

Kunz and colleagues' motor-cortex study supports that specific inner-speech tasks can be decoded, suggesting that the boundary between privacy and expressive intent needs independent verification. Zhao and colleagues further studied the neural dynamics of imagined and overt articulation, reporting shared planning-related activity and distinct sensorimotor representations. These results neither prove that arbitrary thoughts can be accurately read nor that all non-vocalizing patients have equal neural-control ability (Kunz et al., 2025, Cell; Zhao et al., 2026, Nat Neurosci).

### From Neural Recordings to Communication Output

A typical research system can be divided into functional stages: neural activity acquisition, signal-feature extraction, speech-activity detection, language or acoustic representation prediction, output generation, and user feedback.

A language model (LM) is used to constrain candidate text based on context. Its output is a result combining neural prediction and language priors and cannot be fully interpreted as information provided directly by brain signals. For example, a 2021 study reported in a real-time sentence-decoding task a median word error rate of 60.5% without a language model and 25.6% with it. This comparison supports the role of language modeling in that system but does not mean every word corrected by the model was confirmed by the user (Moses et al., 2021, N Engl J Med).

Sound output may also include vocoders, voice conversion, and preset timbres; a digital avatar may include automatic lip sync and preset animations. Independently neurally controlled variables should be distinguished from automatically generated system variables (Littlejohn et al., 2025, Nat Neurosci; Wairagkar et al., 2025, Nature; Brosler et al., 2026, Nat Neurosci).

### Cross-Language and Cross-Individual Adaptation

English, Spanish, and Mandarin have different phonological and orthographic processing requirements. A bilingual single-case study supports that some articulatory representations can be shared between English and Spanish; Mandarin studies must also consider syllables and tones. Success in one language cannot be directly presumed to transfer to other languages without re-verification (Silva et al., 2024, Nat Biomed Eng; Qian et al., 2025, Sci Adv).

Shared neural representations across participants and transfer learning aim to reduce individual training burden, but electrode location, etiology, and task strategy can still affect results. Published short-term recording studies and multi-user implant-data modeling should be evaluated separately (Spalding et al., 2026, Nat Commun; Fogg et al., 2026, bioRxiv).

## Implementation Routes and Interaction Tasks

### Representative Implementation Routes

| Route | Interaction task and output | Research basis |
| --- | --- | --- |
| Word- or phoneme-to-text | Attempt to speak words and sentences; the system displays candidate text for the user to check | (Moses et al., 2021, N Engl J Med; Willett et al., 2023, Nature) |
| Speech-code-word spelling | Attempt to silently speak agreed code words, recognize the corresponding letters, and form sentences | (Metzger et al., 2022, Nat Commun) |
| Direct acoustic synthesis | Continuously predict acoustic features or speech units to generate audible speech | (Littlejohn et al., 2025, Nat Neurosci; Wairagkar et al., 2025, Nature) |
| Parallel speech and gesture decoding | Attempt speech and body movements to control a digital avatar | (Brosler et al., 2026, Nat Neurosci) |
| Combined speech and computer control | Output text and use a cursor and other control functions to edit and operate applications | (Card et al., 2026, Nat Med) |

### Recommended Use and Verification Flow

The following are review recommendations synthesized by this node from research and application needs, not clinical operating specifications.

1. Clarify the main cause of communication difficulty and the target function, and compare existing AAC options.
2. Select neural-recording and task methods for the study population, and specify vocalization and residual-movement conditions.
3. Acquire calibration data, separate training, validation, and independent testing, and record the training corpus and vocabulary.
4. Test volitional speech onset and offset, resting false triggers, text or sound output, and the user's confirmation and error-correction abilities.
5. Verify prompted transcription, unseen sentences, and voluntary conversation separately, and evaluate the independent performance of speech, movement, and text.
6. Record system availability, caregiver support, maintenance burden, and failure fallback in cross-day and real-use environments.

Actual implantation must be evaluated by compliant research and medical teams and cannot be implemented on the basis of this node alone. For multimodal systems, it is recommended to independently test cross-modal false triggering of the speech and movement channels; for speech-activity detection, states such as active communication and inner speech the user does not wish to express externally should be evaluated.

## Application Evaluation and Actual Evidence

### Metrics and Evaluation Levels

| Evaluation target | Suggested metric | Interpretive boundary |
| --- | --- | --- |
| Neural decoding | Phoneme error rate, syllable and tone classification, cross-day signal stability | Not equal to final text or audio quality |
| Text | Word error rate (WER), character error rate (CER), whole-sentence accuracy, words/minute | Distinguish vocabulary, prompting, editing, language model, and independent reference |
| Speech | Human-listener transcription error rate, naturalness, timbre, prosody, speech onset latency | Text accuracy is not speech intelligibility |
| Multimodal | Movement accuracy, joint accuracy, cross-channel false triggers, synchronization time difference | Automatic animation naturalness does not prove volitional control |
| Real communication | Volitional initiation, error correction, conversation-partner comprehension, independent sending | Transcription is not free expression |
| Long-term use | Actual usage time, usable sessions, calibration, caregiver burden, withdrawal, and adverse events | Follow-up span is not continuous usage duration |

For tasks with an independent reference text, the word error rate (WER) can be recorded by the following definition:

$$
\mathrm{WER}=\frac{S+D+I}{N}
$$

$S$, $D$, and $I$ are the numbers of word substitutions, deletions, and insertions under the minimum edit distance, respectively, and $N>0$ is the number of reference words. This ratio can exceed 100%. The character error rate uses characters as the edit unit, and Chinese word error rate should state the word-segmentation rule. The above are the evaluation definitions adopted in this node; the actual statistical rules of each study must be traced to the original text.

The decoding increment, audio-block processing time, speech onset latency, and full-conversation response time of speech synthesis are not the same metric; word accuracy, listener transcription error rate, and the user's subjective sentence ratings cannot substitute for one another.

### Representative Patient Studies

| Study | Population and task | Reported results | Evidence boundary |
| --- | --- | --- | --- |
| (Moses et al., 2021, N Engl J Med) | Single case of anarthria after brainstem stroke; 50-word vocabulary | Real-time sentence decoding median 15.2 words/minute, WER 25.6% | Limited vocabulary and language model, not representative of open scenarios |
| (Metzger et al., 2022, Nat Commun) | Single case with severe limb and vocal paralysis; speech-code-word spelling | Sentence task with 1152-word vocabulary, median 29.4 characters/minute, CER 6.13% | Spelling code words are not natural speech; character and word metrics cannot be compared directly |
| (Willett et al., 2023, Nature) | ALS single case; intracortical attempted-speech decoding | 62 words/minute; WER 9.1% at 50-word condition, WER 23.8% at 125000-word condition | Vocabulary conditions must be retained |
| (Metzger et al., 2023, Nature) | Single case with severe paralysis after brainstem stroke; ECoG | Large-vocabulary text decoding median 78 words/minute, WER 25%; speech and avatar also shown | A 2024 author correction exists, details await verification; multiple outputs do not mean independent multiple cases |
| (Card et al., 2024, N Engl J Med) | ALS single case T15; intracortical text system | 99.6% accuracy after initial 50-word vocabulary and 30-minute neural-recording calibration; 97.5% accuracy reported subsequently | Initial and subsequent vocabularies and tasks differ, cannot be interpreted as accuracy across all free communication |
| (Littlejohn et al., 2025, Nat Neurosci) | Severe-paralysis single case; streaming ECoG speech synthesis | 80 ms neural decoding increment; personalized pre-morbid-timbre output demonstrated | 80 ms is not full-conversation latency |
| (Wairagkar et al., 2025, Nature) | ALS single case T15; direct acoustic synthesis | Paper reports raw neural activity to speech-sample synthesis completed within 10 ms, and partial prosody control shown | Processing time is not whole-sentence comprehension time; same person as the Card study |
| (Jude et al., 2026, Cell Rep) | Single case of long-standing anarthria and LIS, ventilator-dependent ALS | Language-unit decoding had usable information, but sentence performance was lower than in some dysarthria cases | Cannot judge from this that all patients with long-standing anarthria can or cannot benefit |
| (Card et al., 2026, Nat Med) | T15 subsequent home speech and computer control | Has long-term use and prompted-transcription quantitative results, see next section | Not an independently added participant, still with caregiver assistance |

### Long-Term Home Use: Distinguishing Real Use from Test Results

In the formally published 2026 long-term-use report, Card and colleagues described approximately 19 months of home use by an ALS participant T15. Cumulative system-use time exceeded 3800 hours; 183060 sentences and 1960163 words were recorded, and an average communication rate of 56 words/minute was reported. The participant rated about 92% of sentences as at least broadly correct. In a prompted-transcription test with a 125000-word vocabulary, a word accuracy of 99.2% was reported (Card et al., 2026, Nat Med).

The 92% is the user's subjective sentence rating, and the 99.2% is word accuracy on a designated target test. The two differ in evaluation unit and true-label conditions. Cumulative system time includes other functions such as cursor control, not pure vocalization or pure text-input time. "Independent home use" mainly means researchers did not need to operate on site and does not exclude operations such as a care partner helping connect the device.

T15 appears in the 2024 text study and the 2025 direct speech-synthesis study as well; these three papers cannot be accumulated as three independent patients, nor can home text and cursor-use time be rewritten as long-term clinical results of direct acoustic synthesis (Card et al., 2024, N Engl J Med; Wairagkar et al., 2025, Nature; Card et al., 2026, Nat Med).

### Complex Expression and Multilingual Evidence

- Bilingual: An English–Spanish single case validated shared articulatory representations for output in two languages; zero-shot transfer to arbitrary languages cannot be presumed (Silva et al., 2024, Nat Biomed Eng).
- Mandarin: Real-time decoding studies with tones and syllables provide technical evidence; participants underwent clinical monitoring and this cannot be regarded as validation of long-term autonomous Chinese communication in people with severe speech motor impairment (Qian et al., 2025, Sci Adv).
- Expressive speech: Direct acoustic studies show partial pitch and prosody control. The 2026 loudness study's online proof of concept was text-format modulation between normal and loud categories, not continuous synthesized volume control (Wairagkar et al., 2025, Nature; Srinivasan et al., 2026, Nat Commun).
- Multimodal: A 2026 parallel speech-and-gesture decoding study controlled a full-body avatar in limited tasks; combined movements and cross-channel false triggering need separate evaluation, and unrestricted natural conversation cannot be assumed (Brosler et al., 2026, Nat Neurosci).

### Cross-Individual Models: Published Evidence and Preprints

Spalding and colleagues' 2026 paper studied speech-repetition tasks and shared latent neural representations in eight patients who underwent short-term high-density micro-ECoG recordings. The study supports the technical feasibility of cross-participant models but cannot prove that paralyzed patients can already use systems across devices and hospitals without calibration (Spalding et al., 2026, Nat Commun).

Fogg and colleagues' 2026 preprint used data from six intracortical speech BCI participants for joint model training. The abstract reports an average relative WER reduction of over 50% compared with single-user models; for held-out new users, fine-tuning with fewer than 200 sentences achieved a WER below 7% (Fogg et al., 2026, bioRxiv).

This result belongs to the model-training and generalization evaluation reported in the verified preprint; per-person statistics, independent prospective online validation, and the formally published version have not been fully verified and cannot serve as a conclusion about general rapid clinical deployment. The amount of model-training data is also not the entire time required from surgery to actual use.

### November 2026 Chinese-Research Update

Fudan University released an announcement on November 27, 2026, about a wireless dual-target Chinese speech brain–computer interface study in an ALS patient, describing progress in jointly decoding articulation- and tone-related information (Fudan University, 2026, Chinese Speech BCI Research Announcement).

This round only verified a search excerpt of the institutional announcement and did not obtain the corresponding complete peer-reviewed original paper or independent-test records; therefore this node does not cite specific accuracy or input-speed figures, nor does it identify this as a validated routine clinical service. This is new material outside the original manuscript's October 2026 search scope.

### Evidence Synthesis and Counterexamples

The relatively clear human evidence currently centers on real-time expression in specific implanted individuals and actual use in individual cases. The lower sentence-decoding performance in long-standing anarthria cases suggests important differences in the target population (Jude et al., 2026, Cell Rep). Universal effects cannot be extrapolated from only the highest-performing cases.

This round did not conduct a systematic review or meta-analysis, does not accumulate overlapping study participants, and does not rank technical routes across different vocabularies, modalities, or statistical rules. Other non-core neural-encoding, perception-decoding, and governance-background literature in the original manuscript was appropriately trimmed; this does not mean the relevant papers are invalid.

## Current Maturity and Translation Conditions

As of December 7, 2026, the representative evidence verified this round supports the following scope:

| Direction | Already validated | Further translation needs |
| --- | --- | --- |
| Implanted speech-to-text | Multiple human case real-time validations and long-term home use of specific systems | Independent-patient studies across etiologies, disease courses, and use conditions |
| Direct brain-to-voice | Online synthesis, personalized timbre, and partial prosody control | Long-term intelligibility, natural conversation, and user feedback |
| Multimodal expression | Synchronized control of limited movement and speech tasks | Joint performance, real social use, false-trigger control |
| Bilingual and Chinese | Specific bilingual patients, controlled Mandarin studies, and recent institutional disclosure | Real communication in multilingual patients and independent verification |
| Cross-participant adaptation | Short-term shared-representation studies and multi-user model preprints | External prospective validation, individualization, and device transfer |
| Language-level interfaces and aphasia | Research perspectives proposing concepts and language-representation decoding directions | Independent clinical efficacy, applicable populations, and validation methods |

Evidence is found in (Silva et al., 2024, Nat Rev Neurosci; Card et al., 2026, Nat Med; Littlejohn et al., 2025, Nat Neurosci; Brosler et al., 2026, Nat Neurosci; Silva et al., 2024, Nat Biomed Eng; Qian et al., 2025, Sci Adv; Spalding et al., 2026, Nat Commun; Fogg et al., 2026, bioRxiv; Li et al., 2026, Nat Rev Bioeng).

The U.S. FDA 2021 final guidance document on implanted BCI devices concerns non-clinical testing and clinical-study design for the investigational device exemption (IDE) and is not market approval for any specific speech brain–computer interface (FDA, 2021, Guidance).

This round did not re-verify the real-time status of registrations such as BrainGate2 and BRAVO or all device-approval information, and makes no judgment on specific recruitment, commercial availability, or current indications. The trial registration numbers listed in the original manuscript can serve as entry points for further review: BrainGate2 (NCT00912041), BRAVO (NCT03698149); registration itself provides no proof of effectiveness.

## Safety, Ethics, and Practical Limits

### Implant Safety and Device Maintenance

The BrainGate interim safety study involved 14 participants from 2004 to 2021 and provides adverse-event data on a specific investigational neural interface system (Rubin et al., 2023, Neurology). Its participants and uses were not specific to speech interfaces, and the observations cannot be directly used as risk predictions for other devices.

Surgery, infection, hemorrhage, seizures, hardware failure, long-term recording changes, connector maintenance, and withdrawal plans should be evaluated for the actual device. Unreported adverse events do not mean risk is absent. This round did not comprehensively review event tables and the latest regulatory materials for each device and does not provide a unified cross-system risk percentage.

### Expressive Intent, Inner Speech, and Authorization

Inner-speech research indicates that under specific conditions, non-overt language activity can carry decodable information (Kunz et al., 2025, Cell). Decodability is not equivalent to user authorization to disclose, nor to reliably identifying arbitrary private thoughts.

It is recommended to independently review mechanisms for volitional activation, pausing, rejection, deletion, undo, muting, and final confirmation. Preserve the correspondence between raw neural predictions, model modifications, and user confirmation; in particular, auto-completed negations, numbers, medical decisions, and similar content must not be taken as the person's intent without confirmation.

For important medical and legal communication, verification should be conducted independently through appropriate clinical, ethical, and legal procedures, and a single automatic decoding should not replace assessment of decision-making capacity.

### Data and Voice Identity

It is recommended to manage raw neural recordings, decoded features, training text, home communication logs, and personalized voice models separately, and to clarify permissions for access, storage, remote transmission, and secondary training.

Voice conversion using pre-morbid recordings should have its permission scope and revocation method decided by the user. Similarity of the voice to the person cannot by itself prove the utterance was authorized by that person. It is recommended to specify content and voice features automatically supplied by the model, avoiding treating automatic generation as volitional expression by the user.

### User Burden, Equity, and Unverified Outcomes

Practical translation must consider surgical and follow-up burden, assistant operations, long-term software and hardware support, language and dialect coverage, existing AAC options, and changes in condition. The user's right to refuse implantation, stop use, and adopt other methods should be respected.

This round did not sufficiently verify population-level quality of life, cost-effectiveness, cross-cultural applicability, long-term device-withdrawal safeguards, or all adverse-event data. The above ethical and engineering measures are application-review recommendations, not quantified event rates in the literature, nor do they constitute clinical implementation specifications.

## Related Nodes (As Needed)

The following specialized nodes have already been delivered in this conversation. The final paths in the target Obsidian vault were not verified, so they are recorded as plain text for now and no unconfirmed bidirectional links are generated.

| Topic | Knowledge responsibility |
| --- | --- |
| Brain-controlled speech text output | Word and sentence decoding, vocabulary, error rates, and text interaction |
| Brain-controlled voice restoration | Acoustic synthesis, speech intelligibility, timbre, prosody, and real-time performance |
| Brain-controlled digital avatars and facial expression | Facial animation, volitional expressions and gestures, multimodal control |
| Brain-controlled binary choice and yes/no communication | Binary answers and reliability verification when no effective output exists |
| Brain-controlled handwriting input, brain-controlled letter spelling, and text input | Alternative communication driven by non-speech movements or character selection |
| [[TBF-BCI/EN/Knowledge Nodes/Application Scenarios/Communication and Expression/Handwriting and Typing Brain-Computer Interfaces\|Handwriting and typing brain–computer interfaces]] | Related comprehensive application node |

## References

| In-text citation | Author/institution, year, and title | Journal/release information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Chartier et al., 2018, Neuron) | Chartier J et al. Encoding of Articulatory Kinematic Trajectories in Human Speech Sensorimotor Cortex. | Neuron 98:1042–1054.e4 (2018) | [Original/permanent entry](https://doi.org/10.1016/j.neuron.2018.04.031) | Human basic neurophysiology study | This round verified the PubMed abstract and publisher search excerpts; supports articulator-trajectory encoding, not extrapolated to patient efficacy. |
| (Moses et al., 2021, N Engl J Med) | Moses DA et al. Neuroprosthesis for Decoding Speech in a Paralyzed Person with Anarthria. | N Engl J Med 385:217–227 (2021) | [Original/permanent entry](https://doi.org/10.1056/NEJMoa2027540) | Human single-case original study | This round verified the PubMed abstract and NEJM and PMC text search excerpts, supporting 15.2 WPM, the language-model comparison, and task background; not all trials were re-verified. |
| (Metzger et al., 2022, Nat Commun) | Metzger SL et al. Generalizable spelling using a speech neuroprosthesis in an individual with severe limb and vocal paralysis. | Nat Commun 13:6510 (2022) | [Original/permanent entry](https://doi.org/10.1038/s41467-022-33611-3) | Human single-case original study | This round verified the publisher and PubMed abstracts and PMC text search excerpts; supports code-word spelling, 1152-word vocabulary, CER, and speed. |
| (Willett et al., 2023, Nature) | Willett FR et al. A high-performance speech neuroprosthesis. | Nature 620:1031–1036 (2023) | [Original/permanent entry](https://doi.org/10.1038/s41586-023-06377-x) | Human single-case original study | This round verified the PubMed abstract search excerpt; vocabulary and WER follow the original manuscript and prior verification records for the same topic, and not all conditions were re-verified. |
| (Metzger et al., 2023, Nature) | Metzger SL et al. A high-performance neuroprosthesis for speech decoding and avatar control. | Nature 620:1037–1046 (2023) | [Original/permanent entry](https://doi.org/10.1038/s41586-023-06443-4) | Human single-case original study | This round verified PubMed, Nature, and PMC abstract search excerpts; supports text speed, WER, and multimodal output. An author correction was previously identified; the full correction awaits verification. |
| (Rubin et al., 2023, Neurology) | Rubin DB et al. Interim Safety Profile From the Feasibility Study of the BrainGate Neural Interface System. | Neurology 100:e1177–e1192 (2023) | [Original/permanent entry](https://doi.org/10.1212/WNL.0000000000201707) | Human interim safety report | This round verified the PubMed abstract and journal text search excerpts, supporting 14 participants and study scope; the complete event table was not re-verified. |
| (Tang et al., 2023, Nat Neurosci) | Tang J et al. Semantic reconstruction of continuous language from non-invasive brain recordings. | Nat Neurosci 26:858–866 (2023) | [Original/permanent entry](https://doi.org/10.1038/s41593-023-01304-9) | Human non-invasive semantic-reconstruction study | This round verified journal, PubMed, and PMC search excerpts; supports the distinction between non-invasive semantic-reconstruction tasks and clinical application in patients with volitional speech. |
| (Silva et al., 2024, Nat Biomed Eng) | Silva AB et al. A bilingual speech neuroprosthesis driven by cortical articulatory representations shared between languages. | Nat Biomed Eng 8:977–991 (2024) | [Original/permanent entry](https://doi.org/10.1038/s41551-024-01207-5) | Human single-case original study | This round verified journal and PMC text search excerpts and the PubMed bibliography; supports bilingualism and shared representations; not all per-language statistics were re-verified. |
| (Silva et al., 2024, Nat Rev Neurosci) | Silva AB et al. The speech neuroprosthesis. | Nat Rev Neurosci 25:473–492 (2024) | [Original/permanent entry](https://doi.org/10.1038/s41583-024-00819-9) | Professional review | This round verified journal and PubMed abstract search excerpts; used for the overall framework, not an independent efficacy trial. |
| (Card et al., 2024, N Engl J Med) | Card NS et al. An Accurate and Rapidly Calibrating Speech Neuroprosthesis. | N Engl J Med 391:609–618 (2024) | [Original/permanent entry](https://doi.org/10.1056/NEJMoa2314132) | Human single-case original study | This round verified the formally published PubMed abstract and NEJM text search excerpts; supports 30-minute initial calibration, vocabulary, and subsequent performance. |
| (Littlejohn et al., 2025, Nat Neurosci) | Littlejohn KT et al. A streaming brain-to-voice neuroprosthesis to restore naturalistic communication. | Nat Neurosci 28:902–912 (2025) | [Original/permanent entry](https://doi.org/10.1038/s41593-025-01905-6) | Human single-case original study | This round verified the PubMed abstract and journal text search excerpts, supporting the 80 ms increment and voice conversion; complete timing definitions were not re-verified. |
| (Wairagkar et al., 2025, Nature) | Wairagkar M et al. An instantaneous voice-synthesis neuroprosthesis. | Nature 644:145–152 (2025) | [Original/permanent entry](https://doi.org/10.1038/s41586-025-09127-3) | Human single-case original study | This round verified publisher, PubMed, and PMC text search excerpts; supports the 10 ms synthesis time and voice study, with participant overlap with the Card study. |
| (Kunz et al., 2025, Cell) | Kunz EM et al. Inner speech in motor cortex and implications for speech neuroprostheses. | Cell 188:4658–4673.e17 (2025) | [Original/permanent entry](https://doi.org/10.1016/j.cell.2025.06.015) | Human neural encoding and decoding study | This round verified the PubMed bibliography and PMC text search excerpts, supporting inner speech and privacy issues; not all control experiments were re-verified. |
| (Qian et al., 2025, Sci Adv) | Qian Y et al. Real-time decoding of full-spectrum Chinese using brain-computer interface. | Sci Adv 11:eadz9968 (2025) | [Original/permanent entry](https://doi.org/10.1126/sciadv.adz9968) | Human original study | This round verified the PubMed bibliography and PMC text search excerpts; the original manuscript's clinical-monitoring background and syllable/tone tasks follow prior verification for the same topic, and unverified specific metrics are not cited. |
| (Jude et al., 2026, Cell Rep) | Jude JJ et al. Decoding intended speech with an intracortical brain-computer interface in a person with long-standing anarthria and locked-in syndrome. | Cell Rep 45:117162 (2026) | [Original/permanent entry](https://doi.org/10.1016/j.celrep.2026.117162) | Human single-case original study | This round verified the formal-version PubMed abstract and PMC text search excerpts, supporting long-standing anarthria, LIS, and relatively low sentence-decoding performance. |
| (Srinivasan et al., 2026, Nat Commun) | Srinivasan A et al. Encoding of speech modes and loudness in ventral precentral gyrus. | Nat Commun 17:5301 (2026) | [Original/permanent entry](https://doi.org/10.1038/s41467-026-71284-4) | Human neural encoding and online proof of concept | This round verified journal text search excerpts and the PubMed bibliography; online loudness decoding was limited to text-format modulation between normal/loud categories, not continuous sound control. |
| (Card et al., 2026, Nat Med) | Card NS et al. Long-term independent use of an intracortical brain–computer interface for speech and cursor control. | Nat Med 32:2504–2510 (2026) | [Original/permanent entry](https://doi.org/10.1038/s41591-026-04414-6) | Human single-case long-term-use study | This round verified the PubMed abstract and Nature Medicine and PMC text search excerpts, supporting home time, sentence and word counts, self-rating, and transcription accuracy; not all logs and appendices were re-verified. |
| (Brosler et al., 2026, Nat Neurosci) | Brosler SC et al. Simultaneous speech and gesture decoding for multimodal communication in paralysis. | Nat Neurosci 29:2445–2455 (2026) | [Original/permanent entry](https://doi.org/10.1038/s41593-026-02446-2) | Human original study | This round verified publisher text search excerpts, the PubMed bibliography, and NIH descriptions; supports limited speech and gesture tasks; not all sessions were fully re-verified. |
| (Spalding et al., 2026, Nat Commun) | Spalding Z et al. Shared latent representations of speech production for cross-patient speech decoding. | Nat Commun 17:8716 (2026) | [Original/permanent entry](https://doi.org/10.1038/s41467-026-75455-1) | Human short-term recording and methods study | This round verified the formal-version PMC abstract and text search excerpts, supporting eight patients, μECoG, speech repetition, and shared representations; not long-term implant communication clinical validation. |
| (Zhao et al., 2026, Nat Neurosci) | Zhao et al. A neural architecture for imagined and overt speech motor dynamics. | Nature Neuroscience, 29, 3116–3129 (2026) | [Original/permanent entry](https://doi.org/10.1038/s41593-026-02456-0) | Human neural-mechanism study | This round verified the publisher bibliography and text search excerpts; supports imagined and overt speech neural dynamics, not patient efficacy. |
| (Li et al., 2026, Nat Rev Bioeng) | Li, Singh & Tandon. Transitioning from speech to language brain–computer interfaces. | Nat Rev Bioeng 4:702–704 (2026) | [Original/permanent entry](https://doi.org/10.1038/s44222-026-00460-4) | Forward-looking perspective article | This round verified the publisher bibliography and text search excerpts; supports the language-level interface research direction, not aphasia clinical efficacy. |
| (Fogg et al., 2026, bioRxiv) | Fogg ZM et al. A generalizable speech neuroprosthesis. | bioRxiv, preprint (2026-07-27) | [Original/permanent entry](https://doi.org/10.64898/2026.07.23.739430) | Preprint; multi-user model study | The full PubMed abstract and preprint marker were opened, verifying six-person joint training, relative WER improvement, and few-shot fine-tuning; full-text item-by-item statistics and the formal publication await verification. |
| (FDA, 2021, Guidance) | U.S. Food and Drug Administration. Implanted [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Domain Boundaries and Classification/Brain-Computer Interface (BCI)\|Brain-Computer Interface (BCI)]] Devices for Patients with Paralysis or Amputation—Non-clinical Testing and Clinical Considerations. | FDA guidance for industry and FDA staff (2021) | [Original/permanent entry](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/implanted-brain-computer-interface-bci-devices-patients-paralysis-or-amputation-non-clinical-testing) | Official regulatory guidance document | This round verified FDA official web page search excerpts; supports IDE research and non-clinical testing guidance scope, not specific market approval. |
| (Fudan University, 2026, Chinese Speech BCI Research Announcement) | Fudan University. 2026. Fudan-led team helps ALS patient "speak" again. | Institutional announcement, 2026-11-27 | [Official announcement](https://www.fudan.edu.cn/en/2026/1127/c1092a151275/page.htm) | Institutional research disclosure, not a peer-reviewed paper | This round verified the official announcement search excerpt; supports disclosure of dual-target Chinese speech research. The complete original paper and independent verification were not obtained, so specific performance is not cited. |
