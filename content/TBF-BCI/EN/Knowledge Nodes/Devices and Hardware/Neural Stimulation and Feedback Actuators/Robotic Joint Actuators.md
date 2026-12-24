---
publish: true
aliases:
  - Robotic joint actuator
  - Robot joint actuator
  - 机器人关节驱动器
title: Robotic Joint Actuators
description: Drive components that generate joint torque and motion in robots and rehabilitation exoskeletons, covering motors and transmission, compliance, dynamics, control interfaces, and human-robot interaction safety.
created: 2026-12-19T06:26:15.290Z
---

# Robotic Joint Actuators

> **One-sentence introduction:** A robotic joint actuator is hardware that converts electrical, fluid, or other forms of energy into mechanical motion and output torque at a robot joint, performing movement assistance, functional substitution, or interactive feedback in motor brain–computer interfaces and rehabilitation robots (Dalla Gasperina et al., 2021, Front. Robot. AI; Yu et al., 2020, IEEE/ASME Trans. Mechatron.).

## Quick Understanding

Movement intention recognized by a BCI is usually discrete actions, target positions, velocities, or other task-control information, and is not directly equal to motor current. The robot control system converts this information into joint targets, and the joint actuator produces motion or torque under its own control and mechanical load.

Actuator capability depends not only on motor power but is also constrained by transmission ratio, friction, inertia, structural stiffness, sensors, heat dissipation, and control response. For rehabilitation robots in direct contact with the human body, the ability to follow the user smoothly, yield appropriately under force, and limit dangerous motion under abnormal conditions is as important as maximum torque (Dalla Gasperina et al., 2021, Front. Robot. AI; Yu et al., 2020, IEEE/ASME Trans. Mechatron.).

## Device Definition and Function

This node focuses on rotary active joint actuators, emphasizing electric drive and transmission structures while also covering linear actuators, fluid drive, and elastic elements. It does not restrict to specific commercial robot models, nor expand on complete decoding algorithms, motion planning, or clinical rehabilitation protocols.

| Object | Function and boundary |
| --- | --- |
| Motor | Converts electrical energy into rotational mechanical energy; only one part of an electrically driven joint actuator. |
| Transmission | Changes speed, torque, form of motion, or direction of transfer. |
| Joint actuator | Composed of a power source and necessary transmission, support, sensing, and drive interfaces, providing joint output. |
| Joint assembly | May further include bearings, joint housing, mechanical stops, and other structures. |
| Motor drive | Controls motor current or other drive input; may be integrated or external. |
| Passive joints and elastic elements | Can guide motion, store elastic energy, or provide damping; need not have active power output. |
| Force-feedback device | Emphasizes the function of producing mechanical feedback to the user; may use joint actuators but is not fully equivalent to them. |
| Complete robot system | Also includes modules for links, human interface, power, control, safety, and communication. |

Source: (Dalla Gasperina et al., 2021, Front. Robot. AI; Yu et al., 2020, IEEE/ASME Trans. Mechatron.).

The rated output of a joint actuator differs from the force or torque actually experienced by the human body. Especially in exoskeletons, the relative relationship between mechanical axes and anatomical joints, and straps and other interfaces can change loading; motor shaft output cannot be called directly the net human joint torque.

## Physical Structures and Operating Principles

### Motor and Drive Structures

For common electrically driven joints, the power source can be a permanent magnet synchronous motor (PMSM), brushless DC motor (BLDC), or other suitable motor. Under specific control conditions, a permanent-magnet motor can approximately use a torque constant to describe the relation between the current producing electromagnetic torque and the motor shaft torque.

| Component | Engineering responsibility |
| --- | --- |
| Motor stator and rotor | Produce rotational torque through electromagnetic action. |
| Motor drive electronics | Manage power supply, commutation, and current regulation; voltage and current limits affect output. |
| Reducer or other transmission | Adjust output speed and torque, potentially introducing friction, backlash, and elasticity. |
| Encoder | Provides motor or joint position; velocity can be obtained by corresponding measurement or estimation. |
| Torque/force sensor | In structures using this component, provides measurement of mechanical output or interaction load. |
| Bearings and mechanical support | Carry loads and maintain motion geometry. |
| Elastic element (optional) | Changes mechanical compliance, energy storage, and torque sensing conditions. |
| Brake, limit, and state monitoring (by design) | Support safety functions under specified abnormal states. |

Source: (Yu et al., 2020, IEEE/ASME Trans. Mechatron.; Dalla Gasperina et al., 2021, Front. Robot. AI). These components are not a common fixed configuration for all actuators; for example, quasi-direct-drive joints may not have a direct output torque sensor, and braking methods can differ across drives.

### Transmission Ratio, Output Torque, and Speed

Let the speed ratio of a fixed reduction transmission be $N=|\omega_m/\omega_j|$, where $\omega_m$ and $\omega_j$ are the motor and joint output angular velocities (rad/s), respectively. Under the approximation of rigid, ideal lossless transmission:

$$
|\omega_j|=\frac{|\omega_m|}{N},\qquad |\tau_j|=N|\tau_m|
$$

$\tau_m$ and $\tau_j$ are the motor shaft and joint shaft torques (N·m), respectively. In forward drive and neglecting other dynamic factors, the ideal torque relation can be corrected by efficiency $\eta$, namely $|\tau_j|\simeq\eta N|\tau_m|$. Efficiency generally depends on load, speed, temperature, and drive direction, and the same constant cannot be used for all forward-drive, back-drive, and stationary states.

Joint mechanical power is:

$$
P_j=\tau_j\omega_j
$$

in units of W. The sign depends on coordinate and direction conventions, and can correspond to mechanical energy output or absorption, respectively. Motor electrical power, drive power consumption, and joint mechanical power differ, and whether regenerative energy recovery is supported depends on the actual drive and power system.

### Reflected Inertia and Backdrivability

Under ideal rigid reduction transmission with a fixed ratio, the motor rotor inertia reflected to the joint side can be expressed as:

$$
J_{\mathrm{ref}}=N^2J_m
$$

$J_m$ is the motor rotor inertia (kg·m²) and $J_{\mathrm{ref}}$ the equivalent motor inertia at the joint side. This relation derives from rotational kinetic-energy equivalence and does not include transmission-component inertia, structural flexibility, friction, or controller effects. A larger transmission ratio can raise ideal output torque but may significantly increase reflected inertia.

Backdrivability describes the ability of the load end to drive the actuator's motion. Actual back-drive resistance depends on inertia, static friction, dynamic friction, transmission structure, and control state. Therefore, power-off back-drive torque, interaction torque in a zero-torque control state, and resistance during high-speed motion cannot substitute for one another (Yu et al., 2020, IEEE/ASME Trans. Mechatron.; Dalla Gasperina et al., 2021, Front. Robot. AI).

### Typical Transmission and Actuation Structures

| Type | Working characteristics | Main evaluation constraints |
| --- | --- | --- |
| Direct drive (DD) | Power source coupled directly to output joint, no separate reduction stage. | Output torque density, motor volume, heat, and inertia. |
| High-ratio electric drive | Uses gears, strain-wave gears, etc. to increase output torque. | Friction, reflected inertia, transmission error, stiffness, and backdrivability. |
| Quasi-direct drive (QDD) | Combines a high-torque-density motor with a lower-ratio transmission. | Current, heat dissipation, output torque, back-drive resistance, and dynamic performance. |
| Series elastic actuator (SEA) | Places an intentionally designed elastic element between power source and load. | Elastic displacement, torque measurement, mechanical resonance, bandwidth, and energy storage. |
| Cable or flexible transmission | Separates power source from joint, transmitting motion and force through cables etc. | Friction, preload, elongation, backlash, routing path, and maintenance. |
| Linear electric actuator | Can form linear force and joint torque via lead screws, linkages, etc. | Stroke, transmission efficiency, geometric moment arm, side load, and backdrivability. |
| Pneumatic or hydraulic actuator | Uses fluid pressure to produce force or torque. | Pressure supply, piping, sealing, control, and portability. |

Source: (Dalla Gasperina et al., 2021, Front. Robot. AI; Yu et al., 2020, IEEE/ASME Trans. Mechatron.). Types are not fully mutually exclusive; for example, cable transmission can be combined with a series elastic element. QDD has no unified transmission-ratio boundary applicable to all research, and category or performance should not be determined by a single ratio alone.

### Series Elasticity and Torque Estimation

In a rotary series-elastic structure, if the elastic element is approximately linear over the working range and the angles at both ends are known:

$$
\tau_s=k_s(\theta_a-\theta_j)
$$

$k_s$ is torsional stiffness (N·m/rad), $\theta_a$ the angle on the power side of the elastic element, $\theta_j$ the angle on the load side, in rad, and $\tau_s$ the elastic torque under the sign convention. For nonlinear springs, or elements with preload and hysteresis, the actual calibration relation should be used. The joint's interaction torque with the human is also affected by other mechanical loads.

Series-elastic structures can improve mechanical compliance and force control under certain conditions, but the spring also introduces additional displacement and dynamic modes. One cannot simply assert that a softer spring is always safer or gives better force-control performance (Dalla Gasperina et al., 2021, Front. Robot. AI; Yu et al., 2020, IEEE/ASME Trans. Mechatron.).

### Sensing and Joint Control

| Control objective | Feedback information and hardware requirements |
| --- | --- |
| Position control | Regulates drive based on position measurement; actual interaction force can change with load. |
| Velocity control | Regulates motion speed based on velocity measurement or estimation. |
| Torque control | Achieved through torque sensing or estimation from current, elastic displacement, etc.; estimation error affected by transmission and model. |
| Impedance control | Controls output force or torque according to motion state and target mechanical relation. |
| Admittance control | Generates target motion from measured external force or torque. |

Source: (Dalla Gasperina et al., 2021, Front. Robot. AI, Sections 2–3). Position control, torque control, and human training modes are not the same classification level. Assist-as-needed is a higher-level interaction goal and can be implemented through different low-level controls and mechanical structures.

In human-collaboration scenarios, the actuator's mechanical compliance and the apparent compliance produced by control must be distinguished; the former arises from actual structure, the latter depends on sensing, control, and operating state. Under power loss, sensing anomaly, or communication interruption, apparent compliance may not persist.

## Key Technical Specifications and Performance

### Output and Dynamic Metrics

| Parameter or metric | Unit / expression | Verification conditions and meaning |
| --- | --- | --- |
| Rated/continuous output torque | N·m | Must state speed, temperature, continuous operation, and heat-dissipation conditions. |
| Peak output torque | N·m | Must state maximum allowable duration and duty cycle. |
| Output speed and range | rad/s, rpm, angle | Maximum speed generally does not correspond to maximum torque. |
| Torque–speed characteristic | curve | Must be evaluated under actual supply, control, and temperature. |
| Output mechanical power and efficiency | W, % | Indicate input/output measurement points, drive direction, and load. |
| Torque density | N·m/kg | Must distinguish motor, joint actuator assembly, and whole-machine mass. |
| Transmission ratio, backlash | ratio, angle | Backlash evaluated separately from positioning accuracy and output stiffness. |
| Equivalent inertia and back-drive resistance | kg·m², N·m | Need to record speed, direction of motion, and drive state. |
| Torque tracking error | N·m RMS, % | Indicate reference signal amplitude, frequency, load, and time window. |
| Torque-control bandwidth | Hz | Indicate frequency-response reference quantity, output quantity, and cutoff criterion. |
| Joint position accuracy and repeatability | angle | Distinguish encoder quantization resolution from actual output-shaft error. |
| Elastic stiffness | N·m/rad | Indicate elastic element or equivalent joint stiffness and loading interval. |
| Thermal stability and duty cycle | °C, time, % | Verify environment, housing, winding, and protection conditions. |

Source: (Yu et al., 2020, IEEE/ASME Trans. Mechatron.; Dalla Gasperina et al., 2021, Front. Robot. AI). Output metrics cannot be compared by maximum value alone. In particular, continuous torque, peak torque, control bandwidth, and low-speed back-drive resistance must retain their respective test conventions.

### Representative Quasi-Direct-Drive Hip Prototype

The following comes from the bilateral hip exoskeleton reported by Yu et al. (2020) and its self-developed QDD actuator. The study recorded joint output performance and whole-machine worn mass separately.

| Parameter or metric | Value / range and unit | Model and test conditions | Nature of value | Source |
| --- | --- | --- | --- | --- |
| Actuator structure | high-torque-density motor with low-ratio transmission | self-developed hip QDD prototype | research design | (Yu et al., 2020, IEEE/ASME Trans. Mechatron.) |
| Whole-machine mass | 3.4 kg | bilateral hip exoskeleton as a whole | paper-reported mass, not single-joint mass | Ibid. |
| Nominal output torque | 17.5 N·m | joint output capability stated in study | paper-reported nominal torque | Ibid. |
| Back-drive torque | 0.4 N·m | back-drive performance reported in paper | research measurement | Ibid. |
| Control bandwidth | 62.4 Hz | torque-control dynamic metric reported in study | research measurement | Ibid. |
| Torque-tracking RMS error | 1.09 N·m | tracking evaluation stated in abstract | research measurement | Ibid. |
| Error relative to target peak | 5.4% | normalized result corresponding to above RMS error | research calculated result | Ibid. |

The study targeted hip assistance in walking and squatting; 17.5 N·m cannot be interpreted as continuous output at any speed, nor 62.4 Hz as closed-loop bandwidth under all loads, amplitudes, and human-contact states. This node verified the publisher abstract, institutional bibliography, and body-text search snippets; it did not fully verify each test condition of the dynamic curves or the thermal continuous-torque test, so no additional precise figures are added.

### Performance Conventions and Engineering Trade-offs

| Common comparison | Conditions that must be retained |
| --- | --- |
| Motor vs joint torque density | Whether reducer, support, sensing, drive, and cooling are included. |
| High vs low transmission ratio | Different motors, speed ranges, and drive states affect back-drive results. |
| SEA vs rigid transmission | Passive elasticity, closed-loop torque response, and whole-machine mass should be distinguished. |
| Bench vs human testing | Human inertia, contact, active effort, and safety limits change actual closed-loop conditions. |
| Control refresh rate vs bandwidth | Digital update frequency is not effective mechanical closed-loop bandwidth. |

The above distinctions are supported by actuator models and validation hierarchies (Yu et al., 2020, IEEE/ASME Trans. Mechatron.; Dalla Gasperina et al., 2021, Front. Robot. AI) and do not constitute a cross-design ranking.

## Interfaces and Conditions of Use

- **Power interface:** Need to verify motor drive, power supply, rated current, operating state, and temperature monitoring; handling of regenerative energy is determined by the actual power system.
- **Mechanical interface:** Specify joint output shaft, mounting method, bearing load, direction of rotation, and allowed range of motion. Exoskeletons must also consider alignment and relative slip between human joint axis and device axis.
- **Sensing interface:** Preserve encoder zero position, measurement direction, torque-sensor calibration, and state; motor-side and output-side positions can differ when transmission flexibility exists.
- **Control interface:** Need to clarify units, coordinates, and authority of position, velocity, torque, or high-level action commands. BCI commands should not become power-stage inputs without safety constraints.
- **Safety-state interface:** Abnormal communication, power loss, overload, sensing failure, and stop requests must enter verified states per system design; sudden loss of assistance can also be risky in some load scenarios.
- **Data interface:** Preserve intention decoding, control targets, actual position, actual or estimated torque, and fault-event timing to distinguish unexecuted commands from real mechanical motion.

Source: (Dalla Gasperina et al., 2021, Front. Robot. AI; Yu et al., 2020, IEEE/ASME Trans. Mechatron.; IEC, 2019+AMD1:2024, IEC 80601-2-78). The above are conditions to verify in a specific device, not wiring, assembly, or human-testing guidance for a certain joint.

## Relationship to Brain–Computer Interfaces

Robotic joint actuators are the mechanical output end of motor brain–computer interfaces (BCI). In functional substitution, a decoder can control a prosthesis or robotic arm; in rehabilitation assistance, joint actuators can work with orthoses or exoskeletons to provide assistance based on the user's intention and motion state.

A typical system includes neural signal acquisition, decoding, high-level task control, joint control, actuator, and motion/force sensing. Motion sensing can serve both the robot's internal closed loop and provide visual, tactile, and kinesthetic feedback to the user. Even if the internal control loop runs stably, it alone cannot prove correct neural decoding or that feedback has rehabilitative value.

Ramos-Murguialday et al. (2013), in a chronic-stroke study, mapped changes in sensorimotor rhythm on the affected side to online movement of a hand and arm orthosis, compared with a sham-feedback group with random movements. The study supports the rehabilitative research value of associating brain signals with mechanical motion, and is not an independent validation of a particular motor, transmission type, or torque-control algorithm (Ramos-Murguialday et al., 2013, Ann. Neurol.).

## Performance Validation and Research Evidence

### Actuator Bench and Task Operation

Yu et al. (2020) built a model of joint drive and carried out evaluation of output torque, force-control bandwidth, backdrivability, and tracking, then studied prototype performance in walking and squatting assistance scenarios. The measured and nominal data in the specification table belong to that study.

The study supports that a high-torque-density motor and low-ratio transmission improved this prototype's interaction performance, but cannot imply all QDD are superior to all SEA or high-ratio joints. Its developers' tests also do not equate to independent safety certification. Subject conditions, long-term durability, and clinical outcomes were not fully verified, so no corresponding claims are made.

### Hardware Evidence for Patient-Cooperative Control

Dalla Gasperina et al. (2021) divided rehabilitation exoskeletons into three levels: training mode, low-level control, and hardware implementation, organizing designs such as rigid transmission, active compliance, and series elasticity. The review notes that hardware characteristics affect the implementation of cooperative control, while clinical rehabilitation goals are also influenced by the user's residual ability and training strategy.

This review is suitable for supporting device classification and evaluation frameworks, and does not provide a joint structure that universally achieves the best rehabilitation outcome.

### Controlled Study of Brain-Controlled Orthosis

| Metric | Original study data and conditions | Source |
| --- | --- | --- |
| Participants | 32 chronic-stroke patients with severe hand weakness | (Ramos-Murguialday et al., 2013, Ann. Neurol.) |
| Grouping | 16 in real brain-controlled feedback group, 16 in random-movement sham-feedback group | Ibid., abstract Methods |
| Training duration | mean 17.8 ± 1.4 days | Ibid. |
| Common intervention | both groups subsequently received the same behavior-oriented physical therapy | Ibid. |
| Main reported result | group-by-time difference in combined upper-limb Fugl-Meyer score (cFMA) change 3.41 ± 0.563 points, p = 0.018 | Ibid., abstract Results |

The study linked sensorimotor rhythm recognition to orthosis movement and is a proof of concept of a specific closed-loop intervention. Both groups had robot movement and physical therapy, so the result cannot be interpreted as a simple comparison of actuator presence versus absence. This node verified the abstract and Figure 1 caption; it did not obtain motor, transmission, and output parameters of all orthosis joints, so the clinical outcome is not attributed to a specific actuator structure.

## Safety, Reliability, and Limitations of Use

| Risk or limitation | Mechanism and boundary |
| --- | --- |
| Excessive torque, speed, or mechanical collision | Can produce unintended motion or human injury, requiring evaluation under actual load and abnormal conditions. |
| Joint-axis mismatch | Can cause additional shear, pressure, and joint constraint, not determined by nominal output torque alone. |
| Mechanical entrapment | Moving links and transmission structures can form pinch or crush zones. |
| Insufficient backdrivability | User's active movement may be hindered; power-off and zero-torque control conditions must be distinguished. |
| Control instability | Transmission elasticity, measurement error, communication delay, and load variation can affect stability. |
| Elastic energy storage and mechanical failure | Springs, transmission, and connecting parts have actual load, deformation, and fatigue limits. |
| Thermal and power risks | Peak torque or stall does not equal sustainable operation; need to verify temperature, protection, and power supply. |
| False triggering and communication failure | Erroneous decoding or lost commands can change motion state and should be evaluated across the full control chain. |
| Sensory impairment and individual differences | Users may not report discomfort promptly; human applicability requires professional assessment. |

Source: (Dalla Gasperina et al., 2021, Front. Robot. AI; Yu et al., 2020, IEEE/ASME Trans. Mechatron.; IEC, 2019+AMD1:2024, IEC 80601-2-78). The above describe engineering risks and evaluation boundaries, not a record of accidents that occurred in the listed research prototypes.

The consolidated version of IEC 80601-2-78:2019 with its 2024 amendment applies, within its defined scope, to medical robots that physically interact with patients with impaired motor function and support rehabilitation, assessment, compensation, or alleviation. The official public scope also lists exclusions, such as external limb prostheses and electric wheelchairs. This standard cannot be mechanically applied to all industrial or consumer robot joints, nor can actuator rated specs replace whole-machine basic safety and essential performance verification. This node verified only the public scope, did not obtain the full text or specific-device compliance reports, and does not list general safety torque, speed, pressure, or stopping-time limits.

## References

| In-text citation | Author / institution, year, and title | Journal / release information | DOI / stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Dalla Gasperina et al., 2021, Front. Robot. AI) | Stefano Dalla Gasperina, Luca Roveda, Alessandra Pedrocchi, Francesco Braghin, Marta Gandolla. Review on Patient-Cooperative Control Strategies for Upper-Limb Rehabilitation Exoskeletons | Frontiers in Robotics and AI 8, 745018 | [DOI](https://doi.org/10.3389/frobt.2021.745018) · [publisher body](https://www.frontiersin.org/journals/robotics-and-ai/articles/10.3389/frobt.2021.745018/full) | Specialized review; verified relevant body sections | Control hierarchy, compliance, actuation, and sensing; not proof of a specific joint's performance. |
| (Yu et al., 2020, IEEE/ASME Trans. Mechatron.) | Shuangyue Yu et al. Quasi-Direct Drive Actuation for a Lightweight Hip Exoskeleton With High Backdrivability and High Bandwidth | IEEE/ASME Transactions on Mechatronics 25(4), 1794–1802 | [DOI](https://doi.org/10.1109/TMECH.2020.2995134) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC7971415/) | Original engineering study; verified abstract, institutional record, and body-text snippets | Transmission and back-drive model, QDD prototype, and measured performance; not all curves and conditions fully obtained. |
| (Ramos-Murguialday et al., 2013, Ann. Neurol.) | Ander Ramos-Murguialday et al. Brain-machine interface in chronic stroke rehabilitation: a controlled study | Annals of Neurology 74(1), 100–108 | [DOI](https://doi.org/10.1002/ana.23879) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/23494615/) | Original controlled study; verified abstract and figure caption | Brain-controlled orthosis and chronic-stroke intervention; does not support independent efficacy of one actuator. |
| (IEC, 2019+AMD1:2024, IEC 80601-2-78) | International Electrotechnical Commission. Medical electrical equipment — Part 2-78: Particular requirements for basic safety and essential performance of medical robots for rehabilitation, assessment, compensation or alleviation | IEC 80601-2-78:2019+AMD1:2024 CSV | [official consolidated version](https://webstore.iec.ch/en/publication/93014) | Formal standard; verified public scope | Scope of medical rehabilitation and similar robots and safety requirements; full text not obtained. |
