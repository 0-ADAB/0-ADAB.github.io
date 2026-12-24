---
publish: true
type: application
title: "Brain-Controlled Games and Immersive Interaction"
description: "Game and immersive brain-interface applications under the theme of cognitive state sensing and interaction enhancement, organizing brain-signal-driven game control, hybrid interaction, state adaptation, and virtual-reality feedback, with emphasis on evidence about online task performance, player experience, accessibility, and safety."
aliases: []
review_status: needs_review
agent: GPT-6.2
---

# Brain-Controlled Games and Immersive Interaction

> **In one sentence:** Brain-controlled games and immersive interaction convert real-time neural activity into game commands, additional interaction input, or a basis for environmental adaptation, to explore new entertainment methods, virtual-environment control, and personalized experiences. A variety of human online prototypes and controlled studies exist, but it cannot be established that they are generally superior to conventional game input or necessarily enhance immersion. (Lalor et al., 2005, EURASIP J Adv Signal Process; van de Laar et al., 2013, IEEE TCIAIG; Ewing et al., 2016, Front Hum Neurosci; Juliano et al., 2020, Sensors)

## Quick Understanding

Brain-controlled games do not require every action in the game to be controlled by brain signals. A brain-computer interface (BCI) can take the main input, or control only a character skill, select a menu option, or provide state-related information while the player uses a keyboard, mouse, and gamepad.

| Application path | Task carried by brain signals | Representative implementation |
| --- | --- | --- |
| Explicit brain control | Convert predetermined neural activity or stimulus-evoked responses into player choices | Select a movement direction, control a virtual character |
| Hybrid interaction | Divide labor with conventional inputs such as keyboard, mouse, or gamepad | Conventional movement combined with brain-signal-driven character changes |
| State adaptation | Estimate the player's state from neural activity and change game parameters | Adjust block-falling speed based on EEG features |
| Immersive feedback | Present BCI output in a virtual environment with spatial or bodily representation | Maze game in a head-mounted display, virtual-arm control |

The above paths have human studies in different forms and can be combined in one system; they are not mutually exclusive categories. (Lalor et al., 2005, EURASIP J Adv Signal Process; van de Laar et al., 2013, IEEE TCIAIG; Koo et al., 2015, IEEE EMBC; Ewing et al., 2016, Front Hum Neurosci; Juliano et al., 2020, Sensors)

As an interaction medium for a brain interface, games can provide continuous feedback and clear task goals; however, the player finding it fun, feeling a sense of control, the actual accuracy of command recognition, and willingness to keep using it long term are different evaluation outcomes. Immersive visual presentation also does not equal proven superior brain-control performance.

## Application Needs and Applicable Scenarios

### Target Users and Functional Needs

| Target or scenario | Actual task and need | Existing evidence boundary |
| --- | --- | --- |
| Healthy players and novel interaction experiences | Use neural signals to complete movement, selection, or special actions, experiencing interaction mechanisms different from ordinary controllers | Experiments in simple games and within existing commercial games exist and cannot be directly extrapolated to all complex games. (Lalor et al., 2005, EURASIP J Adv Signal Process; van de Laar et al., 2013, IEEE TCIAIG) |
| Potential players with limited hand operation | Reduce reliance on hand input and provide an alternative game-operation channel | Motor-imagery movement-game prototypes exist; accessibility goals and actual validation in target-disability populations must be described separately. (Sharawi et al., 2026, J Sens) |
| Personalized games | Adjust difficulty or pace according to the player's current state | EEG-driven closed-loop difficulty adjustment exists; experience advantages are uncertain. (Ewing et al., 2016, Front Hum Neurosci) |
| Virtual-reality and embodied-interaction research | Manipulate virtual objects or body representations through neural activity to explore sense of control and embodied experience | Headset-versus-screen comparison studies exist; current samples and tasks limit extrapolation. (Koo et al., 2015, IEEE EMBC; Juliano et al., 2020, Sensors) |

### Application Boundaries

This node belongs to "Cognitive State Sensing and Interaction Enhancement" and centers on neural information actually participating in game or virtual-environment interaction, not on judging BCI attributes by game graphics, device appearance, or whether a headset is used.

Merely recording EEG during gameplay and performing offline emotion classification belongs to state-sensing research and is not equivalent to achieving online brain control or adaptive gaming. Systems using only eye movement, blinks, EMG, or head movement are not independent evidence of brain-signal control; hybrid systems should state the actual role of each input channel. Virtual reality (VR) is a presentation and interaction environment, not a neural-signal acquisition technology.

The difference from adjacent applications such as attention neurofeedback, motor rehabilitation, cognitive assessment, and multi-user collaboration is that this node mainly evaluates game operation and immersive interaction themselves. Virtual-environment feedback in rehabilitation research can serve as interaction evidence, but clinical rehabilitation outcomes are not expanded here; game scores are not used as direct indicators of attention, cognitive impairment, or disease diagnosis.

## Scientific and Technical Foundations

### Brain Signals and Interaction Commands

| Neural information or paradigm | Relation to the game task | Interpretation limits |
| --- | --- | --- |
| Steady-state visual evoked potential (SSVEP) | Select visual targets with different temporal-modulation features; the system identifies the related response from EEG and maps it to a direction or option | Depends on the corresponding visual stimulation and attention conditions; selecting discrete targets is not decoding arbitrary intent or continuous actions. (Lalor et al., 2005, EURASIP J Adv Signal Process; Koo et al., 2015, IEEE EMBC) |
| Motor imagery (MI)-related EEG features | Generate predefined commands through differences in neural features between imagined actions and rest or between different imagined actions | Decoding performance may differ across users, action classes, and calibration conditions. (Arpaia et al., 2025, J Neural Eng; Sharawi et al., 2026, J Sens) |
| Task-related band power | For example, using frontocentral theta and parietal alpha activity as proxy indicators of game demand or engagement | Power changes are not direct measurements of boredom, flow, or stress; specific associations must be verified in the task. (Ewing et al., 2016, Front Hum Neurosci) |

Active command input and passive brain-computer interface (pBCI) driven by state sensing have different interaction goals. The former requires the player to intentionally express a choice; the latter infers information relevant to interface adaptation from ongoing activity and does not require each adaptation to be an explicit command from the player. (Zander & Kothe, 2011, J Neural Eng)

### Two Main Closed Loops

**Command-control loop:** The player generates or selects target-related neural activity → EEG acquisition and online processing → command determination → the game executes an action → the player perceives the result and operates again. Unrecognized, misrecognized, and repeated triggers must be handled here.

**State-adaptation loop:** Acquire EEG → extract features and estimate state → adjust game parameters according to rules → game demand changes → observe the player's state again. The output of this loop changes the external environment and is not electrical stimulation of brain tissue. The design goal can be an appropriate level of challenge, but it must be tested whether the state indicators and regulation strategy actually improve the experience. (Ewing et al., 2016, Front Hum Neurosci)

For example, Ewing et al. selected frontocentral Fz theta activity (4–8 Hz) and right parietal P4 upper alpha activity (10.5–13 Hz) as online inputs through a preliminary task experiment. In their Tetris prototype, feature changes relative to baseline were evaluated every 5 seconds, and game speed was increased, decreased, or maintained based on classification results. The study used specific EEG features, individual baselines, and state rules, not a generic flow-detection algorithm. (Ewing et al., 2016, Front Hum Neurosci)

### Immersion, Presence, and Embodied Experience

This node adopts the following operational distinctions:

| Concept | Main evaluation object |
| --- | --- |
| Technical immersion | Presentation conditions provided by the system: display, field of view, tracking, and sensory feedback |
| Game immersion experience | The player's subjectively reported degree of engagement and game experience |
| Presence | The player's experience of feeling located in the virtual environment |
| Sense of embodiment (SoE) | Experiences of ownership of a virtual body, control of actions, and self-location |
| Sense of agency | The degree to which the player feels their intentions or actions produce corresponding results |

These dimensions are related but not equivalent. A headset may change embodied experience without improving neural decoding or task performance. Juliano et al. compared virtual-arm neurofeedback in a headset VR versus an ordinary screen among healthy participants, finding differences in embodied experience but similar overall BCI performance across conditions. (Juliano et al., 2020, Sensors)

A 2026 systematic review by Esteves and Vourvopoulos included 35 EEG studies, noting substantial heterogeneity across embodiment-induction paradigms, recording configurations, preprocessing, and scales; although reduced central-parietal alpha power was a relatively common related finding, no EEG feature had sufficient reproducibility to serve as a universal biomarker of embodiment. (Esteves & Vourvopoulos, 2026, Front Syst Neurosci)

## Implementation and Interaction Tasks

### Visually Evoked Games

Different selectable targets are mapped to discrete game commands; the player gazes at a target as required by the task, and the system identifies the corresponding SSVEP and updates the game. Lalor et al. implemented binary control in a visually rich three-dimensional game; Koo et al. used four adjacent visual selections in a head-mounted VR maze to guide a ball to a target. (Lalor et al., 2005, EURASIP J Adv Signal Process; Koo et al., 2015, IEEE EMBC)

In actual games, visual targets should be coordinated with the presentation of game information. Continuously gazing at a stimulus may consume visual attention resources, so it should be evaluated whether the player can attend both to control targets and environmental events, and whether visual fatigue occurs.

### Self-Paced Motor-Imagery Control

Unlike synchronous tasks in which each classification follows a system prompt, a self-paced BCI attempts to let the user initiate control when needed. In the endless runner game of Arpaia et al., mental tasks such as left- and right-hand motor imagery controlled the character's lateral movement, and actual character-control performance was evaluated during gameplay. (Arpaia et al., 2025, J Neural Eng)

The MGaming prototype by Sharawi et al. connected EEG, motor-imagery classification, network data transmission, and a Unity mobile game to trigger game actions originally completed by a tap input. The system provides a proof of concept for mobile-device interaction but still requires head-mounted acquisition equipment, calibration, and external processing; a mobile game client should not be read as brain-signal acquisition possible with only a phone. (Sharawi et al., 2026, J Sens)

### Hybrid Input and Additional Control

A brain interface can take only part of the actions, letting the player continue using conventional input for high-frequency or precise operations. van de Laar et al. studied the experience of an additional brain-control channel in World of Warcraft, providing an example of combining an existing complex game with a brain interface. (van de Laar et al., 2013, IEEE TCIAIG)

A hybrid scheme should clarify the division of labor among brain-control commands, conventional input, and automatic game behavior. If the same action can be issued in multiple ways, priority, confirmation, or error-correction rules should also be specified. This design direction does not mean every brain-control mechanism adds real value to existing inputs.

### Adaptive Games and Virtual-Environment Feedback

State-adaptive games change difficulty based on real-time estimates rather than having the player explicitly control each parameter. For example, the prototype by Ewing et al. mapped states estimated as bored or overloaded to decisions to raise or lower game demand, and compared different trigger settings with manual adjustment. (Ewing et al., 2016, Front Hum Neurosci)

In virtual-body feedback, after the brain interface detects qualifying motor-imagery-related activity, it can update the movement of a virtual limb so the participant sees the task result. The Juliano et al. study used a goal-directed virtual-arm task to compare two display conditions. Its background involved motor rehabilitation, but this node uses only the interaction and experience results from healthy participants. (Juliano et al., 2020, Sensors)

### General Implementation Flow

1. Define the game mechanics, the function carried by brain signals, the player population, and conventional-input controls.
2. Configure the acquisition device, check contact and signal quality, and perform necessary baseline recording or model calibration according to the paradigm.
3. Extract neural features online, generate commands or state estimates; distinguish rest, active control, and indeterminate states.
4. Update the game or virtual environment, feed back actions and recognition results visually, auditorily, or otherwise; provide pause and error-correction routes.
5. Record complete task performance, false triggers, latency, subjective experience, device burden, and withdrawal.

This is an application-level summary of representative studies, not a standard operating procedure for any game engine or brain-interface device.

## Application Evaluation and Actual Evidence

### Evaluation Metrics

| Dimension | Metrics and interpretation requirements |
| --- | --- |
| Decoding performance | Command-classification accuracy, per-class recall, false-trigger rate, idle-state false alarms; state whether evaluation was offline, calibrated, or online. |
| Interaction timeliness | Time from intent expression or stimulus presentation to perceptible game feedback, effective command rate, correction time; algorithm computation time alone cannot replace end-to-end latency. |
| Game task | Success rate, score, completion time, errors and retries; preserve level, automatic assistance, and difficulty conditions. |
| Adaptation effect | State-estimation accuracy, timing of adjustment, difficulty trajectory, and independent experience outcomes; avoid using frequent system responses as evidence of improvement. |
| Player experience | Sense of control, fun, frustration, engagement, presence, embodied experience, and willingness to continue; interpret according to the scales and scoring directions in each study. |
| Accessibility and usage burden | Proportion recruited to completed, calibration time, comfort, assistance needs, and actual task ability in the target disability population. |
| Safety | Visual fatigue, motion sickness, device-discomfort, and withdrawal reasons; record neural-acquisition and display-environment effects separately. |

The above is an evaluation framework organized from existing task studies. When a metric is not reported, other metrics should not be converted into that result.

### Representative Control and Immersive-Interaction Studies

| Study | Subjects, design, and task | Main results | Interpretation boundary |
| --- | --- | --- | --- |
| 3D SSVEP game (Lalor et al., 2005, EURASIP J Adv Signal Process) | 6 participants; binary control; comparison of offline and real-time implementations of two spectral-feature estimation methods | 41 of 48 games completed successfully; the better method had mean real-time control accuracy of 89% | 89% is a real-time control metric for a specific method, not the overall game success rate; small sample and limited command set. |
| Additional brain control in an existing game (van de Laar et al., 2013, IEEE TCIAIG) | World of Warcraft experiment; comparing BCI-inclusive control with conventional interaction conditions | Brain-control conditions had lower sense-of-control and engagement ratings, but fun ratings did not decline significantly | Finding no fun difference does not prove the two inputs are equivalent; cannot extrapolate that brain-control experience is better in all games. |
| Headset VR maze (Koo et al., 2015, IEEE EMBC) | SSVEP four-direction selection task; headset versus monitor comparison | Authors reported a relative 10% mean increase in information transfer rate in the headset condition, and users felt the game was easier to operate | Conference-paper abstract verified, full-text sample and specific statistical conditions not obtained; cannot serve as evidence that headsets generally improve performance. |
| Get Coins game (Leite et al., 2018, Comput Intell Neurosci) | 30 volunteers naive to BCI games; each played one keyboard game and four SSVEP-controlled games | Sense-of-control ratings (0 = full control, 10 = no control): brain control 5.61±2.73, keyboard 0.91±2.53 (p < 0.0001); brain control rated more challenging, overall liking similar across modes | Scale direction must not be reversed. Acoustic feedback was considered helpful, but the coin counts collected in the compared conditions did not differ significantly (p = 0.3810). |
| Virtual-arm feedback (Juliano et al., 2020, Sensors) | 12 healthy participants; comparison of motor-imagery neurofeedback in headset VR versus screen presentation | Overall control performance similar across displays; headset condition had significantly higher embodied experience, and within that condition embodiment correlated positively with performance | Small pilot study; correlation cannot prove embodiment caused performance gains, nor is it clinical rehabilitation efficacy validation. |

### Recent Studies on Self-Paced and Mobile Games

| Study | Subjects, task, and design | Main results | Interpretation boundary |
| --- | --- | --- | --- |
| (Arpaia et al., 2025, J Neural Eng) | 23 healthy participants; wearable EEG, self-paced motor imagery; two-level endless runner game | Mean classification accuracy for left-hand imagery vs rest, right-hand imagery vs rest, and left-vs-right imagery was 73%, 73%, and 67%, respectively; the first two classification performances correlated with actual game performance, left-vs-right classification did not show corresponding correlation; questionnaires did not show the two levels experienced as frustrating | The three accuracies are classification metrics for different class pairs, not whole-game success rates; offline and actual-task metrics interpreted separately. Authors released the dataset. |
| (Sharawi et al., 2026, J Sens) | 15 recruited, 9 completed the full training, game, and feedback flow; motor-imagery-driven mobile tap-style game | Paper reported mean classification accuracy 55.29%, 56.43% after excluding cases that could not be reliably calibrated, and best individual performance 98.82%; most participants reached the preset game-score threshold | Best individual result does not represent group performance; calibration and completion proportion, device comfort, and usage burden limit accessibility conclusions. No controlled evidence sufficient to prove benefit in the target motor-disability population was obtained. |

### Counterexamples on Adaptive Games and Sense of Control

Ewing et al. studied adaptive Tetris in two stages. Stage 1 involved 20 participants validating the relationship between EEG indicators and task demand; stage 2 had 10 participants experience three EEG-adaptation settings and a manual-adjustment condition, 5 minutes each. In stage 2, game difficulty and adjustment behavior differed across adaptation settings, but only limited significant results were found in emotional and immersive experience; the manual condition had descriptively the highest immersion rating. The study also noted a control-rights mismatch when comparing manual control with automatic adaptation. (Ewing et al., 2016, Front Hum Neurosci)

This shows that implementing automatic adaptation does not necessarily make a game more enjoyable, nor can effective EEG-state classification alone infer that game experience has improved.

Another study simulated unreliable brain-control input through keyboard input and an experimentally set command-confusion probability: 158 people completed a hamster-maze game. Results suggested actual control level was related to subjective sense of control, while the relationship between fun and control level was not simply linear. The authors estimated the fun optimum in this task at about 96% control level. (van de Laar et al., 2013, IEEE Trans Cybern)

This study did not use actual neural signals for control. Its results serve only as related behavioral evidence on game-control reliability and experience design, are not a BCI decoding experiment, and cannot prescribe 96% as a universal accuracy target for brain-controlled games.

### Evidence Summary

Existing evidence supports the feasibility of brain signals participating in discrete game control, some self-paced operations, additional control, and state adaptation. Some studies observed positive experiences in specific tasks, while others show marked limits in sense of control, calibration, or group-average decoding performance.

The following should be judged separately: whether the game can run, whether it adds interaction value relative to conventional methods, whether target users can continue using it, and whether specific feedback improves immersion or embodied experience. Current representative material is insufficient to establish that brain-controlled games are overall superior to keyboard, mouse, or gamepad, that headsets generally improve brain-interface performance, or that brain-controlled entertainment itself improves long-term cognitive function.

## Current Maturity and Translation Conditions

### Validated Scope

Brain-controlled games have expanded from controlled binary or multiple-choice command tasks to additional control in existing commercial games, adaptive difficulty, headset VR, wearable devices, and mobile-game prototypes. Some studies include controls with conventional input or different display conditions, and some have released data. (van de Laar et al., 2013, IEEE TCIAIG; Ewing et al., 2016, Front Hum Neurosci; Arpaia et al., 2025, J Neural Eng)

The MGaming study published on 29 April 2026 provides further validation for mobile games while retaining real limitations in classification performance, calibration, and number of participants completing the full flow. (Sharawi et al., 2026, J Sens)

This round's literature verification date was 7 December 2026. The above are representative human experiments and related systematic reviews, not market surveys or preregistered systematic reviews. It is not confirmed that the above research prototypes have large-scale consumer deployment, long-term user retention, or broad everyday-use benefit for target-disability populations. A game program running or the acquisition hardware being purchasable does not mean a complete brain-controlled game system has completed product validation. Because this node centers on entertainment and non-clinical interaction, no medical indication or unified regulatory level is set.

### Conditions for Further Translation

- Evaluate signal quality, false triggers, and response time under real game pace, movement, and cross-day conditions.
- Compare with matched keyboard-mouse, gamepad, eye-tracking, or other accessible inputs to clarify the incremental value of the brain interface.
- Evaluate complete tasks, calibration failures, operation burden, and long-term acceptability in target players, not only the best-performing participants.
- Distinguish game-difficulty design from neural-decoding errors, and provide understandable feedback, pause, correction, and alternative input.
- Set credible non-neural adaptation or matched controls for state-adaptation systems to test the contribution of neural information itself.
- Independently test sense of control, comfort, presence, and embodied experience in immersive environments, not treating EEG indicators as proxies for all experiences.

These requirements are summarized from the designs and result boundaries of verified studies, not established unified technical standards.

## Safety, Ethics, and Practical Limitations

### Visual Stimulation and Virtual-Reality Risks

SSVEP games require specific visual temporal modulation. For individuals with photosensitivity, certain flickers and patterns may induce seizures; risk cannot be judged by a single frequency alone but also involves brightness, contrast, patterns, and individual susceptibility. Game and VR designs should avoid content with induction risk, set alternative interactions and timely stop mechanisms; conventional SSVEP parameters cannot be declared universally safe parameters. (Fisher et al., 2022, Epilepsia)

Headset VR can cause visual-motion-related discomfort, nausea, or disorientation. Saredakis et al. conducted a systematic review and meta-analysis of 55 headset-VR studies (3,016 participants), showing that content, visual stimulation, movement mode, and exposure time were all related to discomfort. This is general VR-use safety data, not brain-controlled-VR-specific adverse-event rates. (Saredakis et al., 2020, Front Hum Neurosci)

For users with relevant medical history or discomfort, screening should follow applicable safety norms and an exit route provided. This round obtained no long-term data sufficient to quantify adverse-event rates for various brain-controlled games and makes no risk-free promises.

### Signal Reliability and Long-Term Use Burden

Calibration difficulty of brain-control prototypes, individual differences in motor imagery, and wearing comfort may limit practical application; visually evoked control must also balance attention allocation between the visual task and game information. (Leite et al., 2018, Comput Intell Neurosci; Sharawi et al., 2026, J Sens)

When a high-density acquisition device and a headset are worn together, electrode contact, device fixation, motion interference, and comfort should be tested. For immersive interaction with natural movement or standing, environmental collision and fall risks should also be assessed. These are risk dimensions to consider in system safety design, not statements that a specific brain-controlled game has caused accidents.

### Autonomy, Privacy, and Equity

Players should be able to know whether brain signals are collected, whether they are used to control the game or infer state, how long they are saved, and whether they are shared with third parties. Adaptation mechanisms should allow reasonable pause, exit, and alternative input; unverified psychological-state estimates should not be used directly for individual ability ranking, disease judgment, or commercial manipulation. For minors, age-appropriate disclosure and applicable guardian-consent requirements should also be considered.

For competitive games, it is necessary to clarify what capabilities the brain interface, other inputs, and game-autonomous assistance respectively provide, avoiding treating classification errors as player skill or imposing penalties through opaque neural-state inference. The above are application-governance and design requirements, not factual reports of privacy violations or unfair incidents in specific products.

## References

| In-text citation | Author/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Lalor et al., 2005, EURASIP J Adv Signal Process) | Lalor EC, et al. (2005). Steady-State VEP-Based Brain-Computer Interface Control in an Immersive 3D Gaming Environment. | EURASIP Journal on Advances in Signal Processing, 2005, 706906. | [10.1155/ASP.2005.3156](https://doi.org/10.1155/ASP.2005.3156) | Online human game experiment | Journal abstract and bibliography verified; distinguishes successful game rounds from real-time accuracy. |
| (Zander & Kothe, 2011, J Neural Eng) | Zander TO & Kothe C (2011). Towards passive brain–computer interfaces: applying brain–computer interface technology to human–machine systems in general. | Journal of Neural Engineering, 8(2), 025005. | [10.1088/1741-2560/8/2/025005](https://doi.org/10.1088/1741-2560/8/2/025005) | Conceptual and methodological review | Journal and PubMed abstracts verified; supports the passive-BCI concept, not game-experience evidence. |
| (van de Laar et al., 2013, IEEE TCIAIG) | van de Laar B, Gürkök H, Plass-Oude Bos D, Poel M & Nijholt A (2013). Experiencing BCI control in a popular computer game. | IEEE Transactions on Computational Intelligence and AI in Games, 5(2), 176–184. | [10.1109/TCIAIG.2013.2253778](https://doi.org/10.1109/TCIAIG.2013.2253778) | Human game-interaction controlled study | University of Twente repository abstract and bibliography verified; only verified qualitative experience results adopted. |
| (van de Laar et al., 2013, IEEE Trans Cybern) | van de Laar B, Plass-Oude Bos D, Reuderink B, Poel M & Nijholt A (2013). How much control is enough? Influence of unreliable input on user experience. | IEEE Transactions on Cybernetics, 43(6), 1584–1592. | [10.1109/TCYB.2013.2282279](https://doi.org/10.1109/TCYB.2013.2282279) | Behavioral experiment simulating input reliability | PubMed and university repository abstracts verified; actual input was keyboard, not brain-signal control. |
| (Koo et al., 2015, IEEE EMBC) | Koo B, Lee HG, Nam Y & Choi S (2015). Immersive BCI with SSVEP in VR head-mounted display. | IEEE Engineering in Medicine and Biology Society Annual International Conference, 1103–1106. | [10.1109/EMBC.2015.7318558](https://doi.org/10.1109/EMBC.2015.7318558) | Conference paper, headset-game experiment | PubMed abstract verified, full text not obtained; unverified sample and statistical details not adopted. |
| (Ewing et al., 2016, Front Hum Neurosci) | Ewing KC, Fairclough SH & Gilleade K (2016). Evaluation of an Adaptive Game that Uses EEG Measures Validated during the Design Process as Inputs to a Biocybernetic Loop. | Frontiers in Human Neuroscience, 10, 223. | [10.3389/fnhum.2016.00223](https://doi.org/10.3389/fnhum.2016.00223) | Indicator validation and online adaptive-game controlled experiment | Journal full text Study One, Development, Study Two, Tables 5–6, and Discussion verified; negative experience results and control limitations retained. |
| (Leite et al., 2018, Comput Intell Neurosci) | Leite HMA, et al. (2018). Analysis of User Interaction with a Brain-Computer Interface Based on Steady-State Visually Evoked Potentials: Case Study of a Game. | Computational Intelligence and Neuroscience, 2018, 4920132. | [10.1155/2018/4920132](https://doi.org/10.1155/2018/4920132) | Human game and user-experience experiment | PMC full-text abstract, methods, and interaction-experience results verified; scale direction and acoustic-feedback results retained. |
| (Juliano et al., 2020, Sensors) | Juliano JM, et al. (2020). Embodiment Is Related to Better Performance on a Brain–Computer Interface in Immersive Virtual Reality: A Pilot Study. | Sensors, 20(4), 1204. | [10.3390/s20041204](https://doi.org/10.3390/s20041204) | Display-condition comparison pilot study in healthy participants | PubMed, journal abstract, and PMC searchable Discussion verified; does not support general headset superiority or rehabilitation efficacy. |
| (Saredakis et al., 2020, Front Hum Neurosci) | Saredakis D, et al. (2020). Factors Associated With Virtual Reality Sickness in Head-Mounted Displays: A [[TBF-BS/EN/04_Evidence and Reasoning/Research Design/Systematic Review\|Systematic Review]] and [[TBF-BS/EN/04_Evidence and Reasoning/Research Design/Meta-Analysis\|Meta-Analysis]]. | Frontiers in Human Neuroscience, 14, 96. | [10.3389/fnhum.2020.00096](https://doi.org/10.3389/fnhum.2020.00096) | Systematic review and meta-analysis | PubMed abstract verified; general VR safety evidence, not BCI-specific risk estimates. |
| (Fisher et al., 2022, Epilepsia) | Fisher RS, et al. (2022). Visually sensitive seizures: An updated review by the Epilepsy Foundation. | Epilepsia; published 2022. | [PubMed PMID 35132632](https://pubmed.ncbi.nlm.nih.gov/35132632/) | Expert review | PubMed abstract verified; supports visual-stimulation-related risk, does not provide unified safe-stimulation parameters. |
| (Arpaia et al., 2025, J Neural Eng) | Arpaia P, Esposito A, Galasso E, Galdieri F & Natalizio A (2025). A wearable brain-computer interface to play an endless runner game by self-paced motor imagery. | Journal of Neural Engineering, 22(2); 2025-03-26. | [10.1088/1741-2552/adc205](https://doi.org/10.1088/1741-2552/adc205); [open data](https://doi.org/10.5281/zenodo.14850421) | Human self-paced game experiment | PubMed abstract and dataset identifier verified; distinguishes classification metrics from game performance, data not independently reviewed. |
| (Esteves & Vourvopoulos, 2026, Front Syst Neurosci) | Esteves D & Vourvopoulos A (2026). EEG biomarkers of the sense of embodiment: methodological gaps and evidence-based recommendations from a systematic review. | Frontiers in Systems Neuroscience, 20, 1756407; 2026-03-20. | [10.3389/fnsys.2026.1756407](https://doi.org/10.3389/fnsys.2026.1756407) | Systematic review | PubMed abstract verified; search covered 2010 to June 2025; cannot establish a universal embodiment indicator. |
| (Sharawi et al., 2026, J Sens) | Sharawi M, et al. (2026). MGaming EEG-BCI: Advancing Inclusive and Gesture-Free Neural Interaction for Mobile Gaming Applications. | Journal of Sensors, 2026, 9983391; 2026-04-29. | [10.1155/js/9983391](https://doi.org/10.1155/js/9983391) | Mobile brain-controlled game human prototype study | Journal abstract, classification evaluation, and Discussion verified; completion proportion, group average, and best individual performance distinguished, not clinical accessibility confirmation. |
