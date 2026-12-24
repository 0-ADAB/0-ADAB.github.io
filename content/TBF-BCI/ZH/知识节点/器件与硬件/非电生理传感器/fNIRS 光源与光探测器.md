---
publish: true
type: hardware
title: "fNIRS 光源与光探测器"
description: "功能近红外光谱的发光与光电探测器件，涵盖结构、测量原理、性能指标、接口及安全限制。"
aliases:
  - fNIRS light sources and photodetectors
review_status: needs_review
agent: GPT-6.2
---

# fNIRS 光源与光探测器

> **一句话介绍：** 功能近红外光谱（functional near-infrared spectroscopy，fNIRS）的光源和光探测器分别负责向组织提供测量光及接收经组织传播后返回的光信号，是光学血流动力学测量的核心硬件(Althobaiti & Al-Naib, 2020, Appl. Sci.)。

## 快速理解

头皮上的发射端和接收端共同形成光学测量通道。近红外光经过头皮、颅骨及脑组织时受到吸收和散射；连续波设备记录不同波长的返回光强随时间的变化，由后续计算估计氧合血红蛋白（HbO）和脱氧血红蛋白（HbR）的浓度变化。探测器不直接记录神经元放电，也不能仅凭光强确定变化来自脑组织还是头皮（SfNIRS, 2026查阅, CW Systems；Naseer & Hong, 2015, Front. Hum. Neurosci.）。

## 器件界定与功能

本文讨论经头皮进行非侵入式脑功能测量所使用的发光和探测器件类别，以连续波（continuous wave，CW）为主，兼顾频域与时域器件的特殊要求，不限定具体商品型号。

| 对象 | 功能及边界 |
| --- | --- |
| 光源（light source） | 产生具有指定光谱及时间特性的测量光。 |
| 光探测器（photodetector） | 将接收光转换为可测电信号或光子计数事件。 |
| 光学探头（optode） | 与组织形成光学接口的发射或接收端，可包含光纤、透镜、封装或直接安装的光电器件。 |
| 测量通道（channel） | 由可识别的发射端与接收端配对构成；多个波长可对应同一空间配对。 |

上述区分依据光学仪器结构与通道定义（Althobaiti & Al-Naib, 2020, Appl. Sci.；Zhao et al., 2020, Biomed. Opt. Express）。光源驱动、模拟前端、数字采集和解码软件属于与本节点器件配合工作的其他模块，而非单个光电器件的固有功能。

## 物理结构与工作原理

### 光源

常用半导体光源包括发光二极管（light-emitting diode，LED）和激光二极管（laser diode，LD）。前者的光谱通常较宽，适合直接集成于可穿戴探头；后者通常具有较窄的光谱，适合对波长精度及光纤耦合有较高要求的设计。两类器件的输出功率和波长均可能随温度变化（SfNIRS, 2026查阅, CW Systems）。

光源波长的选择需考虑 HbO 和 HbR 吸收光谱的差异。对于同时估计两种血红蛋白浓度变化的常规 CW 测量，需要至少两个具有足够不同吸收特性的波长。LED 的有限光谱宽度意味着不能在所有情况下仅以标称峰值波长代表实际光谱（SfNIRS, 2026查阅, CW Systems）。

### 光探测器

| 类型 | 探测机制及工程特征 |
| --- | --- |
| PIN 光电二极管（PIN photodiode） | 入射光产生载流子并形成光电流；无雪崩内部倍增，弱光性能受读出电路噪声影响。 |
| 雪崩光电二极管（avalanche photodiode，APD） | 通过高电场下的载流子倍增获得内部增益；需考虑偏置、温度及倍增噪声。 |
| 硅光电倍增器（silicon photomultiplier，SiPM） | 利用多个雪崩微单元实现高增益探测；需注意强光下的饱和。 |
| 光电倍增管（photomultiplier tube，PMT） | 光阴极产生光电子并经倍增级放大；适于弱光探测，但高压供电和体积会增加集成约束。 |

来源：SfNIRS（2026查阅，CW Systems，第 5 节）；Althobaiti & Al-Naib（2020，Appl. Sci.，第 2 节）。

### 光学测量与电信号读取

CW 系统的后续读出可以采用电荷积分与模数转换（ADC），例如 Zhao 等人的模块将光电二极管连接至集成电荷放大器和 ADC 的 DDC114。组织中光传播引起的变化与电路增益、积分时间等仪器因素必须区分(Zhao et al., 2020, Biomed. Opt. Express)。

不同测量方式对发射及探测器件提出不同要求：

| 测量方式 | 发射端与探测端的测量要求 |
| --- | --- |
| 连续波（CW） | 测量返回光强；可以采用光源编码区分波长和通道。 |
| 频域（frequency domain，FD） | 使用强度调制光并测量返回信号的幅度衰减和相位变化，要求相应调制及相位测量能力。 |
| 时域（time domain，TD） | 发射短光脉冲并测量返回光的时间分布，要求快速探测及时间分辨能力。 |

来源：Althobaiti & Al-Naib（2020，Appl. Sci.，第 2–5 节）。

CW 的通道光强经修正比尔–朗伯定律（modified Beer–Lambert law，MBLL）及光程相关假设转换为血红蛋白浓度变化；常规单距离 CW 强度测量不独立确定绝对吸收与散射系数（Althobaiti & Al-Naib, 2020, Appl. Sci.；SfNIRS, 2026查阅, CW Systems）。

## 关键技术规格与性能

### 指标及其含义

| 指标 | 常用单位 | 解释及核对条件 |
| --- | --- | --- |
| 峰值波长、光谱宽度 | nm | 决定光谱选择及血红蛋白吸收系数的适用性；需注明温度、驱动条件。 |
| 光输出功率 | mW | 需区分器件出光与实际入射组织的功率，并注明工作占空比。 |
| 探测灵敏度 | 噪声等效功率（NEP），W 或 W/√Hz | 分别对应指定测量条件下的等效噪声功率或按带宽归一化的指标；比较时需统一定义、波长及带宽或积分时间。 |
| 动态范围（dynamic range） | dB 或比值 | 表征可测信号范围；需说明噪声下限、饱和上限和计算口径。 |
| 内部增益 | 无量纲 | 需区分光电器件的内部倍增与后级电路增益。 |
| 探测面积 | mm² | 影响光收集能力以及探头空间布局。 |
| 有效通道采样率 | Hz | 属于读出系统指标，受通道编码与积分时间影响，不等同于器件响应速度。 |

来源：SfNIRS（2026查阅，CW Systems，第 4–6 节）；Zhao et al.（2020，Biomed. Opt. Express，第 2.1.3、3.1 节）。不同条件下的 NEP 和动态范围不可直接比较。

### 同一研究实现中的可核查参数

以下均来自 Zhao 等人 2020 年发表的无光纤高密度弥散光学断层成像（high-density diffuse optical tomography，HD-DOT）研究原型，不代表所有 fNIRS 器件的规格。

| 参数或指标 | 数值／范围及单位 | 型号与测试条件 | 数值性质 | 来源 |
| --- | --- | --- | --- | --- |
| LED 波长 | 740、855 nm | OSA-Opto OIS-170-740-XT、OIS-170-IT855-XT | 论文报告的选型参数 | (Zhao et al., 2020, Biomed. Opt. Express)，2.1.1 |
| 模数转换分辨率 | 20 bit | DDC114 电荷数字转换器 | 论文报告的器件规格，非有效位数实测 | 同上，2.1.1 |
| 每次测量时间 | 6.8 ms | 双积分读出，积分窗口为 0.5 和 6.3 ms | 设计配置 | 同上，2.1.3 |
| 噪声等效功率 | 中位数 318 fW；范围 268–409 fW | 9 名受试者、3 种范式、48 个探测器的暗测量 | 在体测量条件下的系统实测 | 同上，3.1 |
| 长积分动态范围 | 94.2 dB | 所选增益下最大可测光功率 16.3 nW | 系统实测 | 同上，3.1 |
| 双积分有效动态范围 | 142.6 dB | 计入双积分扩展的有效测量上限 | 基于实测及读出策略的系统有效指标 | 同上，3.1 |

此处 fW 指研究所用积分条件下的功率量，不是 fW/√Hz。有效动态范围也不是独立光电二极管的标称动态范围。

## 接口与使用条件

- **光学及组织接口：** 光源和接收端可以通过光纤连接主机，也可以直接集成于头戴模块。毛发遮挡、探头移位及接触变化均会降低测量质量。应记录探头布局与源探距离（SfNIRS, 2026查阅, CW Systems；Zhao et al., 2020, Biomed. Opt. Express）。
- **电气接口：** 发射端需要与其光源相匹配的驱动与控制；接收端需要匹配探测器类型的偏置和读出电路。具体供电电压、引脚与最大额定值应查阅所选型号的数据手册，不存在适用于全部器件的统一接口规格（SfNIRS, 2026查阅, CW Systems）。
- **通道识别：** 多源系统可采用时分或频分复用（time/frequency multiplexing）区分光源及波长。时分方案可设置全关灯测量以估计背景光；频分方案利用相应的解调方式区分信号。CW 的频分编码不等同于 FD-NIRS 的组织相位测量（SfNIRS, 2026查阅, CW Systems；Althobaiti & Al-Naib, 2020, Appl. Sci.）。
- **数据接口：** 应保留按通道和波长区分的原始光强时间序列及必要的仪器配置，便于质量检查和重新计算血红蛋白变化（SfNIRS, 2026查阅, CW Systems）。

## 与脑机接口的关系

在光学脑机接口（brain–computer interface，BCI）中，这两类器件承担信号采集前端的功能。既有研究采用运动想象、心算等任务产生可区分的血流动力学响应，从光强或血红蛋白浓度变化提取特征，再由分类器输出控制或通信结果(Naseer & Hong, 2015, Front. Hum. Neurosci.)。

器件灵敏度及测量稳定性影响可用信号的质量，但不能单独决定任务分类准确率。血流动力学响应的时间特性、全身生理干扰及任务设计仍会限制 BCI 的表现；提高仪器采样率也不意味着消除了生理响应延迟(Naseer & Hong, 2015, Front. Hum. Neurosci.)。

## 性能验证与研究证据

### 模块化光电采集的在体验证

Zhao 等（2020）使用 12 个模块构成包含 24 个发射位置及 48 个接收位置的研究设备。研究利用短、长积分读出兼顾不同返回光强，并在人体运动相关实验中评估其测量质量。

9 名受试者中，有 2 名因 0–35 mm 源探距范围内的合格通道比例低于 70% 而被排除；其余 7 名的该范围合格通道比例中位数为 94.5%。该结果采用原研究的数据质量判据，不是器件良率或 BCI 分类准确率（Zhao et al., 2020, Biomed. Opt. Express，第 3.1 节）。

这项研究由设备研发团队完成，支持特定光源、探测器及读出方案的集成可行性。其结果不能代替独立器件验证，也不能推及长期佩戴安全或其他人群。

## 安全性、可靠性与适用限制

| 风险或限制 | 机制与适用边界 |
| --- | --- |
| 光照与皮肤升温 | 光吸收及贴肤 LED 半导体结产生的传导热均需纳入评估。既有实验支持传导热可能是重要热源，但不能将某一实验的温升或功率当作通用安全阈值(Bozkurt & Onaral, 2004, Biomed. Eng. Online)。 |
| 眼部暴露 | 近红外光可能不可见，激光尤其需要防止意外眼部照射；应依据设备说明及适用光安全规范操作（SfNIRS, 2026查阅, CW Systems）。 |
| 探头接触压力 | 贴肤固定需兼顾光学接触与舒适性，长时使用和脆弱皮肤需特别评估（SfNIRS, 2026查阅, CW Systems）。 |
| 弱光和饱和 | 较长源探距离通常导致接收光减弱，而短距离或强环境光可能导致饱和；应结合实际读出条件检查（Zhao et al., 2020, Biomed. Opt. Express；SfNIRS, 2026查阅, CW Systems）。 |
| 生理及运动干扰 | 光学耦合变化、头皮血流和其他系统性生理变化均可干扰脑源信号解释；短距离通道可辅助估计浅表成分，但不保证完全去除干扰(Naseer & Hong, 2015, Front. Hum. Neurosci.)。 |

### 安全标准的适用范围

IEC 80601-2-71:2025 是针对其定义范围内功能近红外光谱医用电气设备的基本安全与基本性能专用标准，取代 2015 年第一版。官方公开范围明确排除 FD 与 TD 功能近红外设备、组织血氧仪及若干非脑组织测量用途(IEC, 2025, IEC 80601-2-71)。

本节点仅依据官方公开范围说明核验标准身份及适用对象，未取得付费标准全文，因此不列出具体暴露限值、温升合格判据或符合性测试程序。任何具体硬件是否满足安全要求均需依据其实际配置和测试资料判断。

## 关键文献与资料

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| (Althobaiti & Al-Naib, 2020, Appl. Sci.) | Murad Althobaiti, Ibraheem Al-Naib. Recent Developments in Instrumentation of Functional Near-Infrared Spectroscopy Systems | Applied Sciences, 10(18), 6522 | [DOI](https://doi.org/10.3390/app10186522) | 仪器综述；核验网页正文 | 第 2–5 节；器件类别和 CW、FD、TD 测量原理，不作为当前商业型号规格证明。 |
| (SfNIRS, 2026查阅, CW Systems) | Society for Functional Near Infrared Spectroscopy. Continuous-Wave fNIRS Systems | Introduction to fNIRS，在线课程；网页未明确标示出版年份，2026 年查阅 | [学会课程](https://fnirs.org/courses/introduction-to-fnirs/lessons/continuous-wave-fnirs-systems/) | 专业学会教学资料；核验网页正文 | 第 3–8 节；光源、探测器、编码、接口及安全；类别描述不代替型号数据手册。 |
| (Zhao et al., 2020, Biomed. Opt. Express) | Hubin Zhao et al. A wide field-of-view, modular, high-density diffuse optical tomography system for minimally constrained three-dimensional functional neuroimaging | Biomedical Optics Express, 2020 | [PMC7449732](https://pmc.ncbi.nlm.nih.gov/articles/PMC7449732/) | 原始硬件研发研究；核验全文相关章节 | 第 2.1、3.1 节及讨论；特定原型和样本的测量性能，不是独立验证。 |
| (Naseer & Hong, 2015, Front. Hum. Neurosci.) | Noman Naseer, Keum-Shik Hong. fNIRS-based brain-computer interfaces: a review | Frontiers in Human Neuroscience, 9, 3 | [DOI](https://doi.org/10.3389/fnhum.2015.00003) | BCI 综述；核验网页正文 | 测量原理、任务、干扰与特征提取；不代表当前临床有效性。 |
| (Bozkurt & Onaral, 2004, Biomed. Eng. Online) | Alper Bozkurt, Banu Onaral. Safety assessment of near infrared light emitting diodes for diffuse optical measurements | BioMedical Engineering OnLine, 3, 9 | [DOI](https://doi.org/10.1186/1475-925X-3-9) | 原始热效应实验；核验网页正文 | 皮肤光吸收与器件传导热；历史实验不能替代现行安全标准。 |
| (IEC, 2025, IEC 80601-2-71) | International Electrotechnical Commission. Medical electrical equipment – Part 2-71: Particular requirements for the basic safety and essential performance of functional near-infrared spectroscopy (NIRS) equipment | IEC 80601-2-71:2025，第二版 | [IEC 官方页面](https://webstore.iec.ch/en/publication/68369) | 正式标准；仅核验公开范围与版本信息 | 适用范围及排除项；未核验全文条款。 |
