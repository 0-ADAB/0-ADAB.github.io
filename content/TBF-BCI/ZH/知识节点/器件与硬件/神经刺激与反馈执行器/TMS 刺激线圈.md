---
publish: true
type: hardware
title: TMS 刺激线圈
description: 经颅磁刺激的脉冲线圈、组织感生电场、线圈几何与深度聚焦权衡、闭环接口和安全限制。
aliases:
- Transcranial magnetic stimulation coil
- TMS coil
- 经颅磁刺激线圈
review_status: needs_review
agent: GPT-6.2
---

# TMS 刺激线圈

> **一句话介绍：** [[TBF-BS/ZH/03_方法与模型轴/因果干预/经颅磁刺激|经颅磁刺激]]（transcranial magnetic stimulation，TMS）刺激线圈是由脉冲驱动产生快速变化磁场、进而在头部组织中感生电场的执行器件，其几何结构及电气特性影响刺激空间分布与设备运行条件（Deng et al., 2013, Brain Stimul.；Rossi et al., 2021, Clin. Neurophysiol.）。

## 快速理解

TMS 线圈置于头部附近，在配套刺激器驱动下产生短暂变化的磁场。组织内感生电场可以在适当条件下改变神经细胞膜极化，并诱发神经响应。线圈形状、方向和距头部的距离均影响实际场分布；刺激器的输出百分比不等同于脑内电场强度。线圈本身不采集脑电，也不执行脑状态识别（Deng et al., 2013, Brain Stimul.；Deng et al., 2014, Clin. Neurophysiol.）。

## 器件界定与功能

本文讨论非侵入式 TMS 的刺激线圈类别，包括常规圆形、8 字形及部分深部刺激线圈，不讨论完整治疗方案或自制高功率刺激器。

| 对象 | 功能与边界 |
| --- | --- |
| TMS 刺激线圈 | 将刺激器提供的电流脉冲转换为变化磁场。 |
| TMS 刺激器 | 提供能量、脉冲时序、输出控制及相应保护。 |
| 线圈定位装置 | 维持线圈位置、距离和方向；可配合神经导航。 |
| EEG、EMG 等记录硬件 | 测量刺激前后神经或肌肉活动；不等同于刺激线圈。 |
| MRI 梯度及射频线圈 | 分别承担 MRI 的空间编码及核自旋激发/接收；用途和运行条件不同。 |

来源：（Deng et al., 2013, Brain Stimul.；Rossi et al., 2021, Clin. Neurophysiol.）。

单脉冲 TMS、重复经颅磁刺激（repetitive TMS，rTMS）与成串刺激方案主要涉及时间输出及应用目的，不能简单对应为不同线圈材料。实际可用的线圈—主机组合需按型号验证。

## 物理结构与工作原理

### 电磁感应

法拉第电磁感应定律（Faraday's law）描述随时间变化的磁通与环路电动势的关系：

$$
\oint_{\partial S}\mathbf E\cdot d\mathbf l
=-\frac{d}{dt}\int_S\mathbf B\cdot d\mathbf S
$$

其中 $\mathbf E$ 为电场（V/m），$\mathbf B$ 为磁感应强度（T），$S$ 为积分曲面，$\partial S$ 为其边界。该关系说明变化磁场能够产生非保守电场。组织中的实际电场还受到组织电导率分布及边界条件影响，不能直接用空气中的峰值磁场代替（Deng et al., 2013, Brain Stimul.；Deng et al., 2014, Clin. Neurophysiol.）。

在常见准静态建模中，可将组织电场表示为 $\mathbf E=-\partial\mathbf A/\partial t-\nabla\phi$，其中 $\mathbf A$ 为磁矢势（Wb/m），$\phi$ 为电势（V）。这一表达区分线圈产生的时变磁矢势与组织界面引起的电势贡献。具体神经激活还取决于神经纤维方向、空间场变化及脉冲时间特性，不能把电场最大值直接解释为神经激活范围。

### 线圈结构与配套电路

| 组成 | 工程作用 |
| --- | --- |
| 导电绕组 | 承载脉冲电流并决定主要磁场几何。 |
| 绝缘及外壳 | 保持导体之间和人体侧的电气与机械隔离。 |
| 支撑与封装 | 承受重复脉冲产生的机械应力并维持几何。 |
| 磁芯（可选） | 部分设计使用磁性材料改变磁场分布与能量效率，并非全部线圈具有。 |
| 散热及温度监测（按设计） | 管理重复脉冲的热负荷；可采用不同冷却结构。 |
| 线缆及主机接口 | 连接配套刺激器，部分配置还包含状态与监测接口。 |

来源：（Deng et al., 2013, Brain Stimul.，图1及相关正文片段；Deng et al., 2014, Clin. Neurophysiol.；Rossi et al., 2021, Clin. Neurophysiol.）。

线圈电感、回路电阻及主机储能元件共同影响电流脉冲的时间特性。脉冲波形和最大输出是线圈与主机的联合属性。不同线圈即使连接器相似，也不能推定电气、安全和控制条件相互兼容。

### 典型线圈几何

| 结构 | 特点及适用边界 |
| --- | --- |
| 圆形线圈（circular coil） | 通常形成较广的环状电场分布；最大感生电场不必位于几何中心。 |
| 8 字形线圈（figure-of-eight coil） | 两个相邻绕组的场在连接附近叠加，常用于较局部的表浅刺激。 |
| 双锥形线圈（double-cone coil） | 具有一定夹角的绕组适应头部曲率和较深目标需求，场扩展仍需评价。 |
| H 形及其他深部线圈 | 通过不同空间绕组配置改变衰减和覆盖；不意味着仅作用于深部而不影响表浅组织。 |
| 多线圈阵列 | 通过不同绕组及控制组合改变刺激分布，属于特定系统设计。 |

来源：（Deng et al., 2013, Brain Stimul.，图1；Deng et al., 2014, Clin. Neurophysiol.）。

圆形和 8 字形的几何分类，与原研究按照感生电场模式划分的类别并不在所有复杂线圈中一一对应。较大线圈或更深目标也不自动意味着更强的选择性。

### 深度与聚焦性的评价

Deng 等（2013）提出用半值深度 $d_{1/2}$ 与半值扩展 $S_{1/2}$ 描述归一化空间电场：

$$
S_{1/2}=\frac{V_{1/2}}{d_{1/2}}
$$

$d_{1/2}$ 为从脑表面至电场强度仍达到脑表面最大值一半的最深点的径向距离（cm）；$V_{1/2}$ 为达到该半值条件的脑内体积（cm³）；$S_{1/2}$ 单位为 cm²。

这一指标描述电场相对分布，而非真实神经激活阈值。需要使用一致的头部模型、归一化参考和统计定义比较线圈。较大的半值深度通常伴随更广的空间覆盖，原研究 50 种设计均表现出这一权衡。

## 关键技术规格与性能

### 指标体系

| 参数或指标 | 单位／表达 | 核对条件 |
| --- | --- | --- |
| 线圈形状、绕组及外壳尺寸 | mm、结构名称 | 区分外壳尺寸与有效绕组尺寸。 |
| 电感、电阻 | H、Ω | 对应型号、温度及测试频率。 |
| 输出电流及脉冲时间特性 | A、µs | 需指定主机、波形及输出配置。 |
| 磁场及感生电场 | T、V/m | 说明测试位置、距离、方向及负载或模型。 |
| 深度与空间扩展 | cm、cm² 或 cm³ | 使用一致归一化与阈值定义。 |
| 热负荷及允许运行条件 | °C、时间等 | 与重复脉冲及冷却条件相关。 |
| 脉冲声学输出 | dB | 指明峰值或等效声级、频率计权与测量位置。 |
| 位置及方向误差 | mm、角度 | 区分导航误差、支架稳定性及实际头部运动。 |
| 触发与输出延迟 | ms | 需直接验证实际输出，而非仅记录软件触发。 |

来源：（Deng et al., 2013, Brain Stimul.；Deng et al., 2014, Clin. Neurophysiol.；Koponen et al., 2020, Brain Stimul.；Rossi et al., 2021, Clin. Neurophysiol.）。

### 50 种线圈的统一模型比较

以下为同一有限元研究中的电场模式分类结果，不是商业线圈标称规格或人体实测刺激深度。

| 参数或指标 | 数值／范围及单位 | 型号与测试条件 | 数值性质 | 来源 |
| --- | --- | --- | --- | --- |
| 模拟设计数量 | 50 | 球形人体头部模型，有限元分析 | 研究配置 | (Deng et al., 2013, Brain Stimul.) |
| 半值深度 | 1.0–3.5 cm | 圆形电场模式线圈组 | 模拟结果范围 | 同上，摘要 |
| 半值深度 | 0.9–3.4 cm | 8 字形电场模式线圈组 | 模拟结果范围 | 同上，摘要 |
| 最小半值扩展 | 34 cm² | 圆形电场模式线圈组 | 模拟结果极值 | 同上，摘要 |
| 最小半值扩展 | 5 cm² | 8 字形电场模式线圈组 | 模拟结果极值 | 同上，摘要 |

极值与深度范围不一定对应同一个线圈，因此不将其合并为一款虚构器件的规格。该研究使用简化头部模型，不能替代个体化电场验证或人体生理响应测量。

### 代表性商业线圈身份

Magstim 的 D70mm Air Film Coil（AFC）具有独立官方产品入口（Magstim, 2026查阅, D70mm AFC）。本节点只核验公开检索结果中的产品名称；官方网页正文访问受限，未取得完整型号修订号、额定电感、质量、冷却能力和最大运行条件，故不将名称中的尺寸解释为已经核验的实际绕组几何，也不补写其他规格。

## 接口与使用条件

- **机械及人体接口：** 线圈位置、朝向和距离会影响感生场分布；需要记录线圈配置及头部相对运动。支架或导航设备属于辅助定位模块（Deng et al., 2013, Brain Stimul.）。
- **电气接口：** 使用经过验证的线圈与刺激器组合。定制线圈或未经核验的附件可能改变电气、热及机械安全条件（Rossi et al., 2021, Clin. Neurophysiol.）。
- **热管理接口：** 按设备所规定的运行条件使用冷却及温度保护，不能从某次短时试验推断长期重复脉冲能力。
- **声学接口：** 线圈脉冲声与耳部距离、线圈类型、输出及环境有关；听力保护应符合专业安全要求（Koponen et al., 2020, Brain Stimul.；Rossi et al., 2021, Clin. Neurophysiol.）。
- **联合记录接口：** TMS-EEG 或 TMS-EMG 需核验记录前端的过载恢复、伪迹、时间同步及电极或导线在脉冲场中的安全性。
- **数据接口：** 保存线圈型号、实际位置方向、主机及波形配置、刺激事件时间和相关神经响应。主机最大输出百分比仅在相应设备配置中解释。

## 与脑机接口的关系

在脑状态依赖刺激（brain-state-dependent stimulation）中，TMS 线圈可作为闭环系统的刺激输出端。脑电记录和实时分析系统估计脑状态，控制器根据研究条件触发 TMS；线圈执行电磁刺激。单独的开环 TMS 治疗设备不因具有刺激功能而成为脑机接口。

Zrenner 等（2018）在健康受试者中研究了由实时 EEG 定义的感觉运动区 μ 节律状态与 TMS 诱导可塑性的关系。研究使用毫秒级分辨率的实时分析系统，支持依据脑状态控制刺激时刻的研究可行性。该证据并非线圈独立性能测试，也不能证明所有刺激目标或人群均具有相同效应（Zrenner et al., 2018, Brain Stimul.）。

需要分别评价脑状态估计误差、触发延迟、实际脉冲时间、感生场分布及生理效应。刺激线圈的电磁性能不能单独决定闭环治疗或神经反馈效果。

## 性能验证与研究证据

### 统一模型电场验证

Deng 等（2013）在统一的球形头部有限元模型中比较 50 种线圈。结果见规格表。研究明确显示，在所测试设计及所定义的半值指标下，深度增加通常以空间扩展增加为代价。

该证据支持使用一致的指标比较线圈，但不是临床靶向精度证明。简化模型未包含每位使用者的真实脑沟、组织边界与神经纤维分布。本文核验 PubMed 摘要及图注，并查阅出版商正文检索片段。

### 深部线圈的设计限制

Deng 等（2014）对两种参数化深部线圈与五种商业线圈进行模拟比较。其摘要报告，小线圈在较浅目标具有聚焦优势，但这一优势随目标深度增加而减弱。研究还指出，在其模拟条件下，直接刺激更深目标可能要求超过当时安全指南条件的表浅场强。

这里采用原文的定性结论，不把历史指南条件改写为当前的普遍安全限值，也不将模拟结果解释为特定使用者的可操作刺激剂量（Deng et al., 2014, Clin. Neurophysiol.）。

### 声学与系统验证

Koponen 等（2020）比较七种 TMS 线圈在匹配刺激强度条件下的声音输出。该研究说明，声学风险评价需同时考虑线圈型号与刺激强度，不能仅按主机相同输出百分比比较。本文未完整核验逐型号声压、测量距离及计权表格，故不列未经核对的数值（Koponen et al., 2020, Brain Stimul.）。

Zrenner 等（2018）的 EEG 触发研究则支持实时闭环系统可行性。所取得摘要片段不足以核验全部样本、效应量及线圈型号，不补填这些数据。

## 安全性、可靠性与适用限制

| 风险或限制 | 机制及适用边界 |
| --- | --- |
| 线圈温升 | 重复脉冲引起损耗与升温，需遵循实际设备热保护和运行要求。 |
| 声学暴露 | 脉冲相关机械振动产生声音；近耳使用需专门听力保护。 |
| 诱发癫痫发作 | 属于 TMS 的重要潜在严重风险，需依据专业指南筛查和管理。 |
| 金属与电子植入物 | 可能出现感应电流、加热、力学作用或设备功能异常；需针对型号评估。 |
| 联合记录器件 | 电极及导线可能受感生电场影响，普通 EEG 附件不自动具有 TMS 兼容性。 |
| 机械与绝缘可靠性 | 反复使用造成的结构及电气状态变化需按设备规定维护。 |
| 空间选择性限制 | 增加深度通常伴随更大范围的电场覆盖；实际激活还依赖神经结构及波形。 |

来源：（Rossi et al., 2021, Clin. Neurophysiol.；Deng et al., 2013, Brain Stimul.；Deng et al., 2014, Clin. Neurophysiol.）。

Rossi 等（2021）专家指南涵盖研究及临床 TMS 的安全评估、操作者培训、声学及植入物相关风险。本文依据公开摘要和相关正文片段，未取得具体线圈完整安全认证或专门标准测试文件。不提供自制线圈、改装刺激器、人体试验输出或个体治疗设置；实际应用须由有相应资质的专业人员根据现行指南与设备说明确定。

## 参考资料

| 正文引用 | 作者／机构、年份与题名 | 期刊／发布信息 | DOI／稳定链接 | 来源性质 | 主要支持与限制 |
| --- | --- | --- | --- | --- | --- |
| (Deng et al., 2013, Brain Stimul.) | Zhi-De Deng, Sarah H. Lisanby, Angel V. Peterchev. Electric field depth-focality tradeoff in transcranial magnetic stimulation: simulation comparison of 50 coil designs | Brain Stimulation 6(1), 1–13 | [DOI](https://doi.org/10.1016/j.brs.2012.02.005) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/22483681/) | 原始仿真研究；摘要、图注、正文检索片段 | 线圈几何与半值指标；简化模型，不是人体激活实测。 |
| (Deng et al., 2014, Clin. Neurophysiol.) | Zhi-De Deng, Sarah H. Lisanby, Angel V. Peterchev. Coil design considerations for deep transcranial magnetic stimulation | Clinical Neurophysiology，2014 | [PubMed](https://pubmed.ncbi.nlm.nih.gov/24411523/) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC4020988/) | 原始仿真研究；摘要及正文检索片段 | 深部线圈设计、回路参数及深度聚焦约束；历史安全比较不替代现行指南。 |
| (Rossi et al., 2021, Clin. Neurophysiol.) | Simone Rossi et al. Safety and recommendations for TMS use in healthy subjects and patient populations, with updates on training, ethical and regulatory issues: Expert Guidelines | Clinical Neurophysiology 132, 269–306 | [PubMed](https://pubmed.ncbi.nlm.nih.gov/33243615/) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC9094636/) | 专家指南；摘要及正文检索片段 | 听力、癫痫、植入物及联合设备风险；非产品认证。 |
| (Koponen et al., 2020, Brain Stimul.) | Lari M. Koponen et al. Sound comparison of seven TMS coils at matched stimulation strength | Brain Stimulation 13, 873–880 | [出版商](https://www.sciencedirect.com/science/article/pii/S1935861X20300577) | 原始声学比较；摘要检索片段 | 匹配刺激强度的七种线圈比较；不补填逐型号数据。 |
| (Zrenner et al., 2018, Brain Stimul.) | Christoph Zrenner et al. Real-time EEG-defined excitability states determine efficacy of TMS-induced plasticity in human motor cortex | Brain Stimulation，2018 | [PubMed](https://pubmed.ncbi.nlm.nih.gov/29191438/) | 原始闭环研究；摘要检索片段 | EEG 状态依赖 TMS；非线圈独立验证。 |
| (Magstim, 2026查阅, D70mm AFC) | Magstim. D70mm Air Film Coil (AFC) | 官方产品网页；2026-12-08 查阅 | [产品入口](https://www.magstim.com/product/d70mm-air-film-coil-afc/) | 厂商资料；仅核验公开索引 | 产品名称；正文访问受限，不作为定量规格来源。 |
