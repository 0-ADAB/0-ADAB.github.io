---
publish: true
type: hardware
title: "放大器与模拟前端（低噪声/仪表放大器/AFE）"
description: "脑电采集链中的模拟前端层：低噪声放大、仪表放大器差分拓扑与集成 AFE 的噪声、CMRR、输入阻抗与带宽取舍"
aliases:
  - "放大器与模拟前端"
  - "低噪声放大器"
  - "仪表放大器"
  - "AFE"
  - "模拟前端"
review_status: needs_review
agent: DeepSeek-V4.1-Flash
---

# 放大器与模拟前端（低噪声/仪表放大器/AFE）

> **一句话定义：** 放大器与模拟前端是脑电采集链中把微伏级电位差转换为可量化数字码的模拟电路层，由低噪声放大级、差分（仪表）放大级与集成模拟前端（AFE）三级功能构成；其输入参考噪声、共模抑制比（CMRR）、输入阻抗与带宽共同决定整条链能分辨的最小信号 (TI, 2017, ADS1299 数据手册; Pallàs-Areny & Webster, 1991, IEEE TIM)。

## 快速理解

本页的三个对象是**同一段信号链上的三层功能**，不是并列的三类产品：低噪声放大级决定「能听多清」，仪表放大级决定「能在多大共模干扰下听」，AFE 决定「把这一切装进多少通道、多少功耗、多大体积」。实物上三者常常集成在同一颗芯片内（AFE 内部就含 PGA 与差分前端），分立方案则逐级搭出。因此本页的划分是**功能分解**，不是产品目录。

三层共享同一条约束链：**电极源阻抗 → 电流噪声 × 源阻抗 → 输入参考噪声 → 与电极界面噪声的比值**。干电极与电容式电极把源阻抗推到百千欧至吉欧量级（见 [[TBF-BCI/ZH/知识节点/器件与硬件/非侵入电生理器件/H-001 EEG 电极类型（湿式 干式 半干式 主动被动 电容式 耳电 柔性）|H-001 EEG 电极类型（湿式 干式 半干式 主动被动 电容式 耳电 柔性）]]），使电流噪声与偏置电流成为主导项；湿电极把源阻抗压到 5–10 kΩ，噪声预算的重心才回到电压噪声与 1/f。所以「哪个放大器更好」在本页没有统一答案，只有「在什么源阻抗与什么功耗预算下更好」。

还有一条容易被忽略的事实：真实 BCI 中放大器自身的输入参考噪声常常不是限制项，电极—皮肤界面的电化学噪声可以高出一个量级 (Huigen et al., 2002, MBEC)。本页各节在给出器件指标之后都回到这一点，避免把数据手册上的噪声数字直接读成系统噪声。

最后，本页参数大量来自厂商数据手册，属**厂商标称**，与独立实测常有差距；规格表在「数值性质」列逐行标注，跨型号比较前请先确认测量条件一致。

## 低噪声生物电放大器

**器件界定与功能。** 低噪声生物电放大器指信号链最前端、把微伏级生物电信号抬到 ADC 量程的那一级，其分辨率下限由输入参考噪声（RTI）决定：把输出端测得的噪声密度除以该频率上的增益再积分即得 RTI，反过来乘增益即输出参考噪声（RTO）(BRICD, 2026, Open-BioAFE 教程)。本节只讨论噪声的来源、换算与取舍；差分拓扑与 CMRR 见本页仪表放大器节，多通道集成架构见本页模拟前端（AFE）节。适用场景：EEG、ECG、EMG 等微伏至毫伏级体表记录的前端噪声预算与选型。

**物理结构与工作原理。** 前端噪声可归为四类：任何电阻在温度 T 下给出 4kTR 的白噪声密度；MOSFET 的 1/f 噪声按 K/(WLf) 随频率下降、与器件面积成反比；晶体管电流噪声 i\_n 流经电极阻抗 |Z\_e| 后变成 i\_n|Z\_e| 的电压噪声；采样开关另贡献 kT/C (BRICD, 2026, Open-BioAFE 教程)。各项按下式在输入端相加：v\_total² = e\_n² + i\_n²|Z\_e|² + 4kT·Re{Z\_e}，当 |Z\_e| > e\_n/i\_n 时电流噪声项反客为主 (BRICD, 2026, Open-BioAFE 教程)。1/f 分量的积分结果是 ln(f\_H/f\_L)，只由带宽两端之比决定：同一对管子从 0.5–100 Hz 换到 0.05–150 Hz，ln 值由 5.3 增到 8.0，1/f 噪声随之升高 23%——这正是 BCI 的 0.1–40 Hz 频段对 1/f 极其敏感的原因 (BRICD, 2026, Open-BioAFE 教程)。噪声角频率以上白噪声主导，角频率以下 1/f 主导；角频率越低，越需要斩波或自稳零。

**关键技术规格与性能。**

| 参数或指标 | 数值／范围及单位 | 型号与测试条件 | 数值性质 | 来源 |
| --- | --- | --- | --- | --- |
| 输入参考噪声 | 1 µVPP（70 Hz 带宽） | ADS1299，增益 24 | 厂商标称 | (TI, 2017, ADS1299 数据手册) |
| 输入参考噪声 | 0.14 µVRMS / 0.98 µVPP | ADS1299，250 SPS，−3 dB 带宽 65 Hz，增益 24，输入短接 | 厂商标称 | (TI, 2017, ADS1299 数据手册) |
| 输入参考噪声 | 1.08 µVRMS / 7.59 µVPP | ADS1299，250 SPS，−3 dB 带宽 65 Hz，增益 1 | 厂商标称 | (TI, 2017, ADS1299 数据手册) |
| 电压噪声密度 | 5.8 nV/√Hz（1 kHz）；0.1–10 Hz 为 117 nVPP | ADA4522-1，零漂移（斩波）运放 | 厂商标称 | (ADI, 2025, ADA4522 数据手册) |
| 电压噪声密度与电流噪声 | 3.2 nV/√Hz（1 kHz，最大）；200 fA/√Hz | AD8421，仪表放大器，供电电流 2.3 mA（最大） | 厂商标称 | (ADI, 2020, AD8421 数据手册) |
| 电流噪声经源阻抗的等效噪声 | 约 10.4 nV/√Hz（200 fA/√Hz × 52 kΩ）；交叉点 16 kΩ | AD8421 电流噪声 × 湿电极低频阻抗模型 | 公式推算 | (ADI, 2020, AD8421 数据手册；BRICD, 2026, Open-BioAFE 教程) |
| 噪声效率因子下限 | √2·n ≈ 1.73 | 弱反型 MOS 差分对，n = 1.22 | 公式推算 | (BRICD, 2026, Open-BioAFE 教程) |
| 电极自身噪声 | 1–20 µVrms（随皮肤处理变化） | 表面电极，电解质—皮肤界面，受试者间 | 单一研究实测 | (Huigen et al., 2002, MBEC) |

**接口与使用条件。** 电极源阻抗直接放大电流噪声：AD8421 的 200 fA/√Hz 乘湿电极模型的 52 kΩ 得约 10.4 nV/√Hz，已超过其自身 3.2 nV/√Hz 的电压噪声，两者交叉点在 16 kΩ (ADI, 2020, AD8421 数据手册)；干电极低频阻抗约为湿电极的二十倍，这一项更加主导 (BRICD, 2026, Open-BioAFE 教程)。降噪因此分两路：降 e\_n 靠并联器件、增大栅面积（1/f 与面积成反比）和斩波/自稳零把 1/f 搬出基带，ADA4522 这类零漂移运放在 0.1–10 Hz 仅 117 nVPP (ADI, 2025, ADA4522 数据手册)；降功耗一侧受噪声效率因子约束，I\_tot = NEF²·4kT·U\_T·B\_n/V\_ni²，噪声按 1/√I 变化，四倍电流才换一半噪声，弱反型 MOS 对的 NEF 下限为 √2·n ≈ 1.73 (BRICD, 2026, Open-BioAFE 教程)。限制带宽是唯一近乎"免费"的一项。成本：ADA4522-1 千片价 1.37 美元起，AD8421 3.51 美元起 (ADI, 2025, ADA4522 数据手册; ADI, 2020, AD8421 数据手册)。

**安全性、可靠性与适用限制。** 在真实 BCI 中放大器 RTI 噪声常不是主导项：Huigen 等对表面电极的实测发现，电极噪声主要产生于电解质—皮肤界面，受试者间量级 1–20 µVrms，随皮肤处理与凝胶而变，显著高于电极阻抗的等效热噪声，且与电极面积平方根成反比 (Huigen et al., 2002, MBEC)；对干印刷电极的后续研究也指出放大器噪声在多数条件下贡献不显著，并强调把噪声简单归因于界面阻抗热噪声的做法在湿电极上未获证实 (Arché-Núñez et al., 2023, Physiol Meas)。这意味着靠降低 e\_n 无法改善这类电化学噪声，只能靠皮肤处理、增大电极面积与稳定界面。失效模式上，斩波放大器的输入电容会拉低输入阻抗，需由后续级把阻抗抬回 (BRICD, 2026, Open-BioAFE 教程)；其时钟馈通、残余失调与低噪声器件在 0.1–40 Hz 的长期漂移，本轮未检索到可核验的统一数据。

## 仪表放大器

**器件界定与功能。** 仪表放大器（in-amp）由三个（或两个）运放加精密电阻构成(TI, 2016, Precision Hub 博客)，在生物电信号链中位于电极与 ADC 之间，一次完成取差分、抑共模、给增益：输入侧呈极高阻抗以承接高阻电极，输出侧给出以参考端为基准的单端电压；与普通运放的差别是增益由一只外部电阻设定、共模抑制靠内部电阻匹配保证。噪声与 1/f 细节见本页低噪声生物电放大器节，多通道集成见本页模拟前端（AFE）节。适用场景：电极阻抗高、共模干扰强、需稳定闭环增益的生物电前置级。

**物理结构与工作原理。** 三运放拓扑中，A1、A2 两个同相缓冲器经增益电阻 RG 与反馈电阻 R2 交叉耦合，构成第一级差分增益 G1 = 1 + 2R2/RG；第二级是四电阻差分放大器，增益 G2 = R4/R3，总增益 G = G1·G2（公式定义）。单片化后改为单电阻设定，如 INA128 的 G = 1 + 50 kΩ/RG，覆盖 1–10000(TI, 2026, INA128 数据手册 Rev. G)。两运放变体用五只精密电阻配两只运放，省一只运放，但共模范围与 CMRR 更差(TI, 2016, Precision Hub 博客)。

关键在增益分配：第一级对共模增益恰为 1（两输入同向摆动时 RG 无电流），共模抑制全在第二级，故 CMRR 上限由四只电阻的容差 t 决定，CMRR\_DA ≈ (1+G2)/(4t)；取 t = 0.1%、G2 = 1 即约 500 倍、54 dB，0.01% 容差可达 74 dB（前者公式推算，后者为厂商标称，二者互证）。第一级增益是杠杆：1/CMRR\_IA ≈ (1/G1)(1/CMRR\_DA + 1/CMRR\_op)，G1 = 100 时 54 dB 可抬到约 94 dB（公式推算），代价是单电源下 G1 往往给不上去。该分析源自(Pallàs-Areny & Webster, 1991, IEEE TIM)。

**关键技术规格与性能。**

| 参数或指标 | 数值／范围及单位 | 型号与测试条件 | 数值性质 | 来源 |
| --- | --- | --- | --- | --- |
| 共模抑制比（最小） | 100 dB | AD620 B 级，G = 10 | 厂商标称 | (ADI, 2009, AD620 数据手册) |
| 共模抑制比（最小，10 kHz 内） | 80 dB | AD8221，G = 1 | 厂商标称 | (ADI, 2003, AD8221 数据手册 Rev. C) |
| 共模抑制比（最小） | 100 dB | INA333，G ≥ 10 | 厂商标称 | (TI, 2015, INA333 数据手册 Rev. C) |
| 增益范围与设定 | 1–10000，G = 1 + 50 kΩ/RG | INA128，单只外部电阻 | 厂商标称 | (TI, 2026, INA128 数据手册 Rev. G) |
| 输入偏置电流（最大） | ±5 nA | INA128 | 厂商标称 | (TI, 2026, INA128 数据手册 Rev. G) |
| 输入偏置电流（最大） | 200 pA | INA333 | 厂商标称 | (TI, 2015, INA333 数据手册 Rev. C) |
| 供电范围 | ±2.25 V 至 ±18 V | INA128 | 厂商标称 | (TI, 2026, INA128 数据手册 Rev. G) |
| 电阻容差决定的 CMRR 上限 | ≥54 dB | 差分级电阻 0.1%，G = 1 | 厂商标称 | (TI, 2016, Precision Hub 博客) |

**接口与使用条件。** 偏置电流只能经电极—皮肤阻抗回地，在失配阻抗上直接变失调：INA128 的 ±5 nA 落在 10 kΩ 上即 50 µV，INA333 的 200 pA 落在 1 MΩ 上是 200 µV（公式推算）。共模输入范围还受内部节点限制：三运放 IA 的增益在第一级取得，故前置放大器输出范围与减法器输入端的分压中点各构成额外边界，Diamond Plot 即这四组边界的交集(ADI, 2020, AN-1401)；1.2 V 单电源配 ±300 mV 电极失调时 G1 上限约 1.5、CMRR 只剩 54–71 dB（公式推算）。

工频共模常比放大器自身 CMRR 更致命：阻抗失配把共模转成差模，V\_dm = V\_cm·ΔZ/Z\_cm，1 V 共模、10 kΩ 失配、Z\_cm = 1 GΩ 时即 10 µV，该效应已被并入「总 CMRR」框架(Hyoung & Koo, 2026, IEEE TBioCAS)。右腿驱动取共模平均、反相放大后经限流电阻驱动右腿，把身体共模压到 V\_cm/(1+A)(Winter & Webster, 1983, IEEE TBME)；但环路把人体与电极阻抗包了进去，附加极点吃掉相位裕度，DRL 与屏蔽驱动共存时须专门分析稳定性(Alnasser, 2014, IEEE TIM)。驱动屏蔽把屏蔽层驱动到内导线同电位，使分布电容无电流——100 pF 在 50 Hz 即约 32 MΩ 负载，1 m 引线足以拖垮高阻输入（公式推算），屏蔽层须在参考端单点接地(Rich, 1983, Analog Dialogue)；工频耦合路径的量化自 ECG 时代已系统分析(Huhta & Webster, 1973, IEEE TBME)。成本：AD620 千片起价 $6.62，AD8221 为 $3.62(ADI, 2026, AD620/AD8221 产品页)。

**安全性、可靠性与适用限制。** INA128 输入端带 ±40 V 保护，可耐误接(TI, 2026, INA128 数据手册 Rev. G)；除颤等高能瞬变需片外限流与钳位，本轮未检索到可核验的耐受数值。典型失效是共模过载使内部节点饱和：增益集中在第一级时，高 G1 叠加大电极失调最易触发(ADI, 2020, AN-1401)。DRL 放大器在电极脱落或大瞬变时会饱和到轨，环路随之失效(Alnasser, 2014, IEEE TIM)。长期稳定性取决于电阻匹配与失调漂移，B 级 AD620 的失调漂移为 0.6 µV/°C 量级(ADI, 2009, AD620 数据手册)。

## 模拟前端（AFE）

**器件界定与功能。** 模拟前端（analog front end, AFE）把可编程增益放大器（PGA）、多路 ΣΔ 调制器与 ADC、数字抽取滤波器，连同参考源、偏置驱动与导联脱落检测集成在单片上。它承接电极，向下游输出已抽取的样本流，把模拟调理、抗混叠与量化一次做完。本节只谈**集成化**这一层：噪声来源与噪声—功耗模型见本页「低噪声生物电放大器」节，分立差分拓扑与 CMRR 推导见本页「仪表放大器」节。适用场景：多导联 EEG/ECG/EMG 的便携与干电极系统、需数十通道且要求通道间同步的记录设备。

**物理结构与工作原理。** 主流架构是「每通道一个 PGA + 一个 ADC」的并行同步采样，而非共用 ADC 轮询。ADS1299 集成 4/6/8 个低噪声 PGA 与 8 个 24 位 ΣΔ ADC，增益可取 1、2、4、6、8、12、24(TI, 2017, ADS1299 数据手册)。ΣΔ 的核心经验是：**降低输出数据率等于加大抽取比与平均次数，噪声随之下降**。ADS1299 在增益 24 下，16000 SPS 时输入参考噪声为 1.66 µVRMS，250 SPS 时降到 0.14 µVRMS，约 12 倍(TI, 2017)。Intan RHD2000 走另一路：RHD2216 为 16 通道双极输入、RHD2132 为 32 通道单极加公共参考、RHD2164 为 64 通道，三型共用同一前端，16 位 ADC、最高 30 kSamples/s 逐通道采样(Intan, RHD2000 系列数据手册)；其 ADC 实为 16 位 SAR 型，存在需执行片上校准命令才能压下的码级伪迹(Barth et al., 2024, J Neural Eng)。复用要付代价：多通道时分共享同一 ADC 时，据综述归纳，串扰使该做法难以超过 4 通道(Ng et al., 2016, Med Biol Eng Comput)。

**关键技术规格与性能。**

| 参数或指标 | 数值／范围及单位 | 型号与测试条件 | 数值性质 | 来源 |
| --- | --- | --- | --- | --- |
| 输入参考噪声 | 1.0 µVpp 典型（0.01–70 Hz） | ADS1299，增益 24，输入短接，10 s 数据 | 厂商标称 | (TI, 2017, ADS1299 数据手册) |
| 噪声随数据率下降 | 1.66 µVRMS@16000 SPS → 0.14 µVRMS@250 SPS | ADS1299，增益 24，5 V 模拟，输入短接 | 厂商标称 | (TI, 2017, ADS1299 数据手册) |
| 通道间串扰 | −110 dB（50 Hz 与 60 Hz） | ADS1299，8 通道最差通道 | 厂商标称 | (TI, 2017, ADS1299 数据手册) |
| 整片功耗 | 39 mW 典型，约 4.9 mW/通道 | ADS1299，5 V 模拟，偏置放大器关闭 | 厂商标称 | (TI, 2017, ADS1299 数据手册) |
| 通道数与分辨率 | 32 通道单极 + 1 公共参考，16 位，≤30 kSamples/s/通道 | RHD2132，噪声底 2.4 µVRMS 典型 | 厂商标称 | (Intan, RHD2000 系列数据手册) |
| 最大功耗算例 | 37.3 mW（11.3 mA × 3.3 V） | RHD2132，上限截止 10 kHz、总采样 1.05 MS/s | 厂商标称 | (Intan, RHD2000 系列数据手册) |
| 单导联前端电流与 CMRR | 170 µA 典型；CMRR 80 dB（dc–60 Hz） | AD8232，单电源 2.0–3.5 V | 厂商标称 | (ADI, AD8232 数据手册) |
| 植入级每通道功耗 | 低于 1 µW/通道 | 100 通道神经记录 IC，0.45 V，0.18 µm CMOS | 原始研究（文献报道，非商品） | (Han et al., 2014, IEEE TBioCAS) |

**接口与使用条件。** 数字侧统一为 SPI：ADS1299 提供 DRDY 与 RDATAC/RDATA/RREG/WREG 命令集，支持多片级联与菊花链，可只用一个片选串起多颗芯片(TI, 2017)。片内 2.048 MHz 振荡器在 25 °C 精度 ±0.5%、全温 ±2.5%、启动 20 µs；多片同步须改用共用外部主时钟，否则各片采样时刻漂移(TI, 2017)。参考与偏置亦已集成：内建 4.5 V 参考（±0.2%，35 ppm/°C），bias drive 放大器从任一通道组合合成参考电极驱动信号，积分噪声 2 µVRMS、静态电流仅 20 µA(TI, 2017)。导联脱落用 6 nA–24 µA 四档电流源实现(TI, 2017)。选型要点：单极输入须留出一个公共参考，功耗按带宽乘采样率估而非按通道数(Intan, RHD2000 系列数据手册)。成本：AD8232 千片单价 2.20 美元（ADI, AD8232 数据手册）；ADS1299 与 Intan 系列本轮未检索到公开单价。

**安全性、可靠性与适用限制。** 输入饱和最常见：等效输入范围仅 ±VREF/gain，ADS1299 在 4.5 V 参考、增益 24 时约 ±188 mV(TI, 2017)。脱落检测有盲区——比较器阈值 ±30 mV，6 nA 档精度仅 ±20%，高阻抗干电极上易漏判(TI, 2017)。静电与闩锁须外部防护：HBM 仅 ±1000 V、CDM ±500 V，输入超出 AVDD+0.3 V 时注入电流须限到 10 mA 内(TI, 2017)。参考电极接触不良会让共模点悬空、基线随工频与运动漂移，单端蒙太奇上尤甚。数字侧的隐性失效是码级伪迹：Intan RHD2000 的 SAR ADC 未跑校准命令时出现 jumps 与 flatlines，在频谱上抬高宽带底噪(Barth et al., 2024, J Neural Eng)。档位差异清楚：ADS1299 属 mW 级头戴系统，Intan RHD 属高通量在体记录，AD8232 把增益固定为 100、只适合单导联监护，而 µW 级植入前端目前只见于文献定制 IC(Han et al., 2014, IEEE TBioCAS)。本轮未检索到多款商用 AFE 在同一电极条件下的噪声实测横向对比。

## 相关节点

- [[TBF-BCI/ZH/知识节点/器件与硬件/非侵入电生理器件/H-001 EEG 电极类型（湿式 干式 半干式 主动被动 电容式 耳电 柔性）|H-001 EEG 电极类型（湿式 干式 半干式 主动被动 电容式 耳电 柔性）]]：本页的源阻抗与界面噪声预算由电极决定；主动电极之所以存在，本质是把本页的输入阻抗问题前移到头端。
- [[TBF-BCI/ZH/知识节点/器件与硬件/信号链与植入封装/H-031 采集芯片与嵌入式（ADC 多通道复用 ASIC FPGA）|H-031 采集芯片与嵌入式（ADC 多通道复用 ASIC FPGA）]]：本页之后的量化、通道复用与数字传输环节；本页的「AFE」与 H-031 的「采集芯片」在实物上常是同一颗器件，区别在描述层面。
- [[TBF-BCI/ZH/知识节点/神经信号/辅助生理与干扰信号/G-038 生理与电磁干扰信号（呼吸心血管 工频 刺激伪迹）|G-038 生理与电磁干扰信号（呼吸心血管 工频 刺激伪迹）]]：共模抑制与右腿驱动要对抗的干扰谱；工频抑制的实际效果由本页的 CMRR 与电极阻抗失配共同决定。
- [[TBF-BCI/ZH/知识节点/神经信号/辅助生理与干扰信号/G-034 辅助生理信号（EOG EMG ECG 运动惯性）|G-034 辅助生理信号（EOG EMG ECG 运动惯性）]]：同一套模拟前端通常要兼顾这些大幅值信号，动态范围与饱和风险来自这里。
- [[TBF-BCI/ZH/知识节点/神经信号/节律与频带/G-009 神经振荡频带（δ θ α μ β γ 高γ）|G-009 神经振荡频带（δ θ α μ β γ 高γ）]]：本页的 1/f 噪声与带宽下限直接决定低频各频带的可观测性。
- [[TBF-BCI/ZH/知识节点/方法与技术/预处理与伪迹处理/M-037 滤波、参考与基线处理（抗混叠 带通陷波 重参考 表面拉普拉斯 去趋势）|M-037 滤波、参考与基线处理（抗混叠 带通陷波 重参考 表面拉普拉斯 去趋势）]]：模拟侧的带宽、抗混叠与参考驱动是数字侧滤波的前提条件。
- 待建设：放大器噪声与功耗的理论下限（本库暂未单列节点）；生物电前端的电磁兼容与医疗电气安全（本库暂未建立）。

## 关键文献与资料

| 归属小节 | 正文引用 | 作者／机构、年份与题名 | 期刊／发布信息 | DOI／稳定链接 | 来源性质 | 主要支持与限制 |
| --- | --- | --- | --- | --- | --- | --- |
| 低噪声生物电放大器 | (TI, 2017, ADS1299 数据手册) | Texas Instruments, 2017, ADS1299-x 低噪声 4/6/8 通道 24 位 ADC 数据手册 | ZHCS158C（Rev. C），2012-07 初版 / 2017-01 修订；第 8.1 节 Noise Measurements，Table 1–4 | https://www.ti.com.cn/document-viewer/cn/ADS1299/datasheet/8-ZHCS158C | 数据手册 | 支持 1 µVPP（70 Hz，增益 24）的输入参考噪声标称值，以及 250 SPS/65 Hz 带宽下增益 1 与增益 24 的 µVRMS/µVPP 对照；均为厂商标称、输入短接、多器件平均，非独立实测 |
| 低噪声生物电放大器 | (ADI, 2025, ADA4522 数据手册) | Analog Devices, 2025, ADA4522-1/ADA4522-2/ADA4522-4 55 V 零漂移超低噪声运放数据手册 | Rev. I；5.8 nV/√Hz @1 kHz，117 nVPP @0.1–10 Hz，50 pA 典型偏置电流 | https://www.analog.com/media/en/technical-documentation/data-sheets/ada4522-1\_4522-2\_4522-4.pdf | 数据手册 | 支持零漂移（斩波/自稳零）器件在 0.1–10 Hz 的低频噪声量级与千片价 1.37 美元起；厂商标称，非 BCI 频段内的独立实测 |
| 低噪声生物电放大器 | (ADI, 2020, AD8421 数据手册) | Analog Devices, 2020, AD8421 3 nV/√Hz 低功耗仪表放大器数据手册 | Rev. A，2020-10-29；3.2 nV/√Hz 最大输入电压噪声 @1 kHz，200 fA/√Hz 电流噪声，2.3 mA 最大供电电流 | https://www.analog.com/media/en/technical-documentation/data-sheets/ad8421.pdf | 数据手册 | 支持电压噪声密度、电流噪声密度与功耗的厂商标称值，以及千片价 3.51 美元起；电流噪声乘电极阻抗的 10.4 nV/√Hz 与 16 kΩ 交叉点为本轮公式推算，非厂商给出 |
| 低噪声生物电放大器 | (Huigen et al., 2002, MBEC) | Huigen E., Peper A., Grimbergen C. A., 2002, Investigation into the origin of the noise of surface electrodes | Medical & Biological Engineering & Computing, 40(3): 332–338 | https://doi.org/10.1007/BF02344216 | 原始研究 | 支持电极噪声主要源于电解质—皮肤界面、受试者间 1–20 µVrms、显著高于电极阻抗等效热噪声、与电极面积平方根成反比；单一研究（n 未在摘要给出），不能推广为所有电极类型的定量规格 |
| 低噪声生物电放大器 | (Arché-Núñez et al., 2023, Physiol Meas) | Arché-Núñez A., Krebsbach P., Levit B. et al., 2023, Bio-potential noise of dry printed electrodes: physiology versus the skin-electrode impedance | Physiological Measurement, 44(9): 095006 | https://doi.org/10.1088/1361-6579/acf2e7 | 原始研究 | 支持干印刷电极下放大器噪声多数条件下贡献不显著、以及噪声与界面阻抗关联在湿电极上未获证实的说法；开放获取，但作者与电极厂商 X-trodes 存在利益关联（文内已声明） |
| 低噪声生物电放大器 | (BRICD, 2026, Open-BioAFE 教程) | BRICD (Biomedical Research in Integrated Circuit Design), 2026, Noise and the Noise–Power Trade-off, Open-BioAFE Tutorial 第 6 章（draft v0.2） | 第 6 章，6.1–6.4 节；配套第 3 章电极模型 | https://www.thebricd.org/biomedical-ic-design/part-2/ch06/ | 厂商文档（开放教材，非同行评审） | 支持 RTI/RTO 换算、四类噪声模型、v\_total²=e\_n²+i\_n²\ | Z\_e\ | ²+4kT·Re{Z\_e}、ln(f\_H/f\_L) 与 23% 增幅算例、NEF 定义与 √2·n 下限、I\_tot 与噪声的 1/√I 关系；属公式推算与教学推导，页面自述由 AI 辅助撰写、可能有误，不宜作独立实测引用 |
| 仪表放大器 | (TI, 2026, INA128 数据手册 Rev. G) | Texas Instruments, INA128/INA129 精密仪表放大器数据手册 | TI 产品页 https://www.ti.com/product/INA128 （Rev. G，2026-01-16） | https://www.ti.com/product/INA128 | 数据手册 | 支持单电阻增益公式 G = 1 + 50 kΩ/RG、增益 1–10000、±5 nA 输入偏置电流、±2.25 V 至 ±18 V 供电、±40 V 输入保护；为厂商标称典型/最大限值，非独立实测 |
| 仪表放大器 | (TI, 2015, INA333 数据手册 Rev. C) | Texas Instruments, INA333 微功耗零漂移仪表放大器数据手册 | TI 产品页 https://www.ti.com/product/INA333 （Rev. C，2015-04-08） | https://www.ti.com/product/INA333 | 数据手册 | 支持 CMRR 100 dB（最小，G ≥ 10）与 200 pA 输入偏置电流；标称条件为 G ≥ 10，不能外推到 G = 1 |
| 仪表放大器 | (TI, 2016, Precision Hub 博客) | Collin Wells, How to design cost-sensitive DC instrumentation circuits | TI E2E Precision Hub, 2016-08-19 | https://e2e.ti.com/blogs\_/archives/b/precision\_hub/posts/how-to-design-cost-sensitive-dc-instrumentation-circuits | 厂商文档 | 唯一取到实名正文的量化来源：0.1% 电阻 ≥54 dB、0.01% 电阻 ≥74 dB CMRR；同时说明两运放与三运放拓扑差异。属厂商工程博客而非受控实测 |
| 仪表放大器 | (ADI, 2009, AD620 数据手册) | Analog Devices, AD620 低漂移低功耗仪表放大器数据手册 Rev. H | ADI, 2009-07-14 | https://www.analog.com/media/en/technical-documentation/data-sheets/AD620.pdf | 数据手册 | 支持 B 级 CMRR 100 dB（最小，G = 10）、失调漂移 0.6 µV/°C、增益 1–10000；CMRR 标称以 G = 10 为条件 |
| 仪表放大器 | (ADI, 2003, AD8221 数据手册 Rev. C); (ADI, 2026, AD620/AD8221 产品页) | Analog Devices, AD620 与 AD8221 产品页（1ku 起价） | ADI 产品页 https://www.analog.com/en/products/ad620.html 、https://www.analog.com/en/products/ad8221.html | https://www.analog.com/en/products/ad8221.html | 数据手册 | 支持成本量级：AD620 千片起价 $6.62、AD8221 为 $3.62；为网页挂牌价，随批量与年份变动，非长期有效报价 |
| 仪表放大器 | (ADI, 2020, AN-1401) | Scott Hunt, Instrumentation Amplifier Common-Mode Range: The Diamond Plot, AN-1401 | Analog Devices 应用笔记 AN-1401, 2020-07-07 | https://www.analog.com/en/resources/app-notes/an-1401.html | 厂商文档 | 支持「三运放 IA 增益在第一级取得」及内部前置放大器输出范围、减法器输入中点构成额外共模限制；Diamond Plot 为四类边界交集。为拓扑分析，不含具体器件数值 |
| 仪表放大器 | (Pallàs-Areny & Webster, 1991, IEEE TIM) | R. Pallàs-Areny & J. G. Webster, Common mode rejection ratio in differential amplifiers | IEEE Trans. Instrum. Meas., 1991, 40(4):669–676 | https://doi.org/10.1109/19.85332 | 原始研究 | 差分放大器 CMRR 由电阻匹配容差决定的经典分析来源；Crossref 记录已核（ISSN 0018-9456，被引 99）。本轮未取到正文全文，公式按理论推导复现 |
| 仪表放大器 | (Hyoung & Koo, 2026, IEEE TBioCAS) | Seung-gi Hyoung & Nahmil Koo, Common-Mode Interference in Biopotential Amplifiers: Modeling, Analysis, and Design Strategies for Various Recording Setups | IEEE Trans. Biomed. Circuits Syst., 2026, 20(1):3–14 | https://doi.org/10.1109/TBCAS.2025.3624394 | 综述 | 支持「电极接触阻抗不对称把共模转差模、须用总 CMRR（TCMRR）而非内禀 CMRR 评价」；摘要明确讨论神经刺激与两电极 ECG 场景。为综述归纳，不含单一器件的实测数值 |
| 仪表放大器 | (Winter & Webster, 1983, IEEE TBME) | B. B. Winter & J. G. Webster, Driven-right-leg circuit design | IEEE Trans. Biomed. Eng., 1983, BME-30(1):62–66 | https://doi.org/10.1109/TBME.1983.325168 | 原始研究 | 右腿驱动电路的原始设计文献，支持 DRL 把身体共模压至 V\_cm/(1+A) 的机制；Crossref 记录已核（被引 364），但出版商屏蔽了摘要，本轮未读正文，机制表述为通行转述 |
| 仪表放大器 | (Alnasser, 2014, IEEE TIM) | E. Alnasser, The Stability Analysis of a Biopotential Measurement System Equipped With Driven-Right-Leg and Shield-Driver Circuits | IEEE Trans. Instrum. Meas., 2014（卷期页码本轮未取到） | https://doi.org/10.1109/TIM.2013.2293811 | 原始研究 | 支持 DRL 与屏蔽驱动共存时的环路稳定性风险及饱和失效；仅取到题录，摘要被出版商屏蔽，稳定性机理为通行转述 |
| 仪表放大器 | (Rich, 1983, Analog Dialogue) | Alan Rich, Shielding and Guarding: How to Exclude Interference-Type Noise | Analog Dialogue, 1983, 17(1) | https://www.analog.com/en/resources/analog-dialogue/articles/shielding-and-guarding.html | 厂商文档 | 支持屏蔽与 guarding 的接地原则（参考端单点接地、两端接地引入地环路）；文章正文仅取到引言，细节为通行转述 |
| 仪表放大器 | (Huhta & Webster, 1973, IEEE TBME) | James C. Huhta & John G. Webster, 60-Hz Interference in Electrocardiography | IEEE Trans. Biomed. Eng., 1973, BME-20(2):91–101 | https://doi.org/10.1109/TBME.1973.324169 | 原始研究 | 工频干扰耦合路径与抑制手段的系统性原始文献；Crossref 记录已核（被引 301），正文未取到，仅作背景回指 |
| 模拟前端（AFE） | (TI, 2017, ADS1299 数据手册) | Texas Instruments, 2017, ADS1299 8-Channel, 24-Bit, Simultaneous-Sampling Analog Front End for Biopotential Measurements（Rev. C） | SBAS499C，Rev C，2017-01 | https://www.ti.com/document-viewer/ADS1299/datasheet/specifications | 数据手册 | 支持通道架构（PGA 增益 1–24、24 位 ΣΔ ADC）、噪声—数据率关系（1.66 µVRMS@16000 SPS 降至 0.14 µVRMS@250 SPS）、−110 dB 通道串扰、39 mW 整片功耗、SPI/级联/菊花链、4.5 V 内建参考与 bias drive、6 nA–24 µA 导联脱落、HBM ±1000 V；限制：均为厂商标称，测试条件为输入短接、5 V 模拟供电 |
| 模拟前端（AFE） | (Intan, RHD2000 系列数据手册) | Intan Technologies, RHD2000 Series Digital Electrophysiology Interface Chips 数据手册与产品页 | Intan Technologies, RHD2216/RHD2132/RHD2164 产品资料 | https://intantech.com/products\_RHD2000.html | 数据手册 | 支持三型共用前端的分工（16 双极 / 32 单极 / 64 单极）、16 位 ADC、≤30 kSamples/s/通道、2.4 µVRMS 噪声底、37.3 mW 最大功耗算例（11.3 mA × 3.3 V，fH=10 kHz）；限制：功耗算例原文 PDF 正文未能抓取，数值经检索摘要一致转录，属厂商标称而非独立实测 |
| 模拟前端（AFE） | (ADI, AD8232 数据手册) | Analog Devices, AD8232 Single-Lead, Heart Rate Monitor Analog Front End 产品资料与数据手册 | Analog Devices, AD8232 产品页（参数表） | https://www.analog.com/en/products/ad8232.html | 数据手册 | 支持单导联低功耗档位：170 µA 典型供电电流、CMRR 80 dB（dc–60 Hz）、固定增益 100 并兼作高通、±300 mV 半电池电位容限、集成 RLD 与 AC/DC 导联脱落、8 kV HBM、千片单价 2.20 美元；限制：单通道、面向 ECG 而非多导 EEG |
| 模拟前端（AFE） | (Ng et al., 2016, Med Biol Eng Comput) | Ng K. A., Greenwald E., Xu Y. P., Thakor N. V., 2016, Implantable neurotechnologies: a review of integrated circuits and electrodes for neural recording | Medical & Biological Engineering & Computing, 54(1):45–62 | https://doi.org/10.1007/s11517-015-1431-3 | 综述 | 支持「多通道时分共享同一 ADC 因通道间串扰难以超过约 4 通道」的归结论断，以及资源复用/功率调度等功耗手段的归纳；限制：综述性归纳，非针对某一具体商用型号的实测 |
| 模拟前端（AFE） | (Barth et al., 2024, J Neural Eng) | Barth K. et al., 2024, Characterizing the ADC artifacts of the Intan RHD2000 recording system | Journal of Neural Engineering, 21(4) | https://doi.org/10.1088/1741-2552/ad5762 | 原始研究 | 支持 Intan RHD2000 的 ADC 为 16 位 SAR 型，并存在未执行片上校准命令时的 jumps 与 flatlines 码级伪迹（校准后 jump 伪迹均值 0.79 ± 1.2 µVpp，n=340；17 片 RHD2164、34 个 ADC）；限制：仅针对 Intan 一家、20 kSPS 工况 |
| 模拟前端（AFE） | (Han et al., 2014, IEEE TBioCAS) | Han D., Zheng Y., Rajkumar R., Dawe G., Je M., 2014, A 0.45 V 100-Channel Neural-Recording IC With Sub-µW/Channel Consumption in 0.18 µm CMOS | IEEE Transactions on Biomedical Circuits and Systems, 7(6):735–746 | https://doi.org/10.1109/TBCAS.2014.2298860 | 原始研究 | 支持「µW 级植入前端目前只见于文献定制 IC、尚无可比集成度的商用现货」的量级对照；限制：属实验室定制芯片，非商品，摘要被出版方删除，故仅引用标题与卷期所载的量级声明 |
