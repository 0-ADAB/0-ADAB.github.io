---
publish: true
type: hardware
title: FES 刺激电极与刺激器
description: 用于功能性电刺激的外周神经肌肉电极与脉冲发生器，涵盖输出机制、负载、控制接口、闭环证据和安全限制。
aliases:
- Functional electrical stimulation electrodes and stimulators
- FES electrodes and stimulator
review_status: needs_review
agent: GPT-6.2
---

# FES 刺激电极与刺激器

> **一句话介绍：** 功能性电刺激（functional electrical stimulation，FES）刺激电极与刺激器通过受控电脉冲激活外周神经肌肉系统，以产生或辅助具有功能意义的运动，是运动神经假体及部分脑机接口的输出执行硬件(Marquez-Chin & Popovic, 2020, Biomed. Eng. Online)。

## 快速理解

刺激器产生规定时间特性的电信号，电极将电流耦合至人体组织。对于神经支配仍可兴奋的目标肌肉，电刺激常通过激活运动神经纤维引起肌肉收缩。多个刺激通道与控制逻辑配合，可用于手部抓握、步行或其他功能运动。刺激器不会自行判断使用者的运动意图；在脑机接口中，运动意图检测由上游神经信号及解码模块承担（Marquez-Chin & Popovic, 2020, Biomed. Eng. Online；Popović, 2014, J. Electromyogr. Kinesiol.）。

## 器件界定与功能

本节点主要讨论经皮表面 FES 电极及外置刺激器，兼顾植入式接口的区别。FES 的功能目标不能单凭某种脉冲波形或电流大小定义。

| 对象 | 功能与边界 |
| --- | --- |
| 刺激电极 | 将电刺激耦合至目标组织，形成电流通路。 |
| 脉冲发生器（pulse generator） | 产生受控的刺激输出。 |
| 神经肌肉电刺激（NMES） | 激活神经肌肉系统；不一定用于特定功能任务。 |
| FES | 强调刺激所产生或辅助的功能运动及任务协调。 |
| 经皮神经电刺激（TENS） | 常用于感觉刺激和镇痛；不能仅凭外观将其等同于 FES。 |
| 脑机接口解码器 | 从神经信号估计意图并输出控制命令，不属于刺激电极本体。 |

来源：（Marquez-Chin & Popovic, 2020, Biomed. Eng. Online；Popović, 2014, J. Electromyogr. Kinesiol.）。

## 物理结构与工作原理

### 刺激电极与组织接口

表面电极通常包含导电层、与皮肤耦合的导电介质、机械背衬及连接部件；多片电极阵列可提供不同空间位置的刺激通道。植入式电极则可能布置于肌肉、神经附近或神经内部，其材料、电极界面和安全评价不能直接套用表面电极条件（Popović, 2014, J. Electromyogr. Kinesiol.；Marquez-Chin & Popovic, 2020, Biomed. Eng. Online）。

电刺激引起组织中的电势及电场变化，使可兴奋细胞膜极化。当相应神经纤维达到兴奋条件时，可引发动作电位并通过神经肌肉接头产生肌肉收缩。刺激对神经纤维的招募依赖空间位置、组织条件与波形。神经支配严重受损时，常规以运动神经为靶点的 FES 不一定能够产生预期运动(Marquez-Chin & Popovic, 2020, Biomed. Eng. Online)。

### 刺激器的硬件模块

| 模块 | 职责 |
| --- | --- |
| 时序与控制单元 | 管理脉冲、脉冲串、通道及外部控制状态。 |
| 输出级 | 按设备设计提供电流或电压刺激。 |
| 极性切换及电荷管理 | 实现规定波形，并在相应设计中降低净电荷积累。 |
| 供电及电气隔离 | 为输出和控制提供电源，满足适用安全要求。 |
| 输出及故障监测 | 根据设备设计检测异常负载、失效或非预期输出。 |
| 人机及控制接口 | 接收临床配置、触发及停止命令。 |

来源：（Marquez-Chin & Popovic, 2020, Biomed. Eng. Online；FDA, 1999, Powered Muscle Stimulator Guidance）。上述为功能模块描述，不代表每款产品均具有独立的上述电路或同一种故障保护。

### 电流控制与负载条件

恒流刺激器（current-controlled stimulator）在其允许负载及输出电压范围内调节电流，电压控制型则调节输出电压。皮肤电极界面具有随频率、接触及时间变化的阻抗，并非固定电阻。恒流输出也会受顺应电压（compliance voltage）限制；超出设备输出能力时，实际波形可能偏离设定值。

在纯电阻近似下 $V=IR$，其中 $V$ 为输出电压（V），$I$ 为电流（A），$R$ 为负载电阻（Ω）。该关系不能描述真实组织界面的全部动态过程，也不能用静态阻抗单独确定安全刺激条件（Marquez-Chin & Popovic, 2020, Biomed. Eng. Online；FDA, 1999, Powered Muscle Stimulator Guidance）。

### 脉冲与电荷

刺激波形可包括单相或双相脉冲。双相波形可为对称或非对称；电荷平衡（charge balance）要求正负相积分电荷相抵，而非仅要求峰值幅度相同。

$$
Q=\int_{t_1}^{t_2} I(t)\,dt
$$

$Q$ 为该时间区间的电荷（C），$I(t)$ 为瞬时电流（A）。理想矩形单相脉冲的电荷为电流与相持续时间之积。以电极有效接触面积估计的平均电荷密度不能描述局部电流集中。双相电荷平衡可以降低部分净电荷相关风险，但不能单独证明组织安全(Marquez-Chin & Popovic, 2020, Biomed. Eng. Online)。

### 多通道与功能动作

多通道输出可在控制逻辑下组织不同肌肉的激活时序。动作产生还受到肌肉疲劳、关节活动范围、肢体负载及神经肌肉状态影响。多电极空间选择性并不保证能够独立招募所有目标肌肉。开环控制依据预定时序输出，闭环控制则利用任务、运动或神经反馈调整控制状态(Popović, 2014, J. Electromyogr. Kinesiol.)。

## 关键技术规格与性能

### 指标体系

| 参数或指标 | 单位 | 解释及必要条件 |
| --- | --- | --- |
| 输出控制模式 | 电流或电压控制 | 需注明负载及控制误差。 |
| 输出幅度及顺应电压 | mA、V | 区分标称最大值与实际人体使用配置。 |
| 脉冲相持续时间 | µs | 区分单相宽度、完整双相脉冲及相间间隔。 |
| 脉冲重复频率 | Hz | 不等同于控制命令刷新率。 |
| 波形与净电荷 | 波形、C | 需核验实际负载下的输出，而非仅软件设置。 |
| 通道数 | 个 | 区分独立输出、复用及并发能力。 |
| 电极面积与材料 | cm²、材料 | 区分几何面积及实际导电接触面积。 |
| 输出准确度和故障保护 | %、状态 | 应在规定负载及异常工况下评价。 |
| 触发至输出延迟 | ms | 明确外部命令、设备时序和实际输出测量点。 |
| 功耗及续航 | W、h | 依输出负载及运行配置变化。 |

来源：（Marquez-Chin & Popovic, 2020, Biomed. Eng. Online；FDA, 1999, Powered Muscle Stimulator Guidance）。

### 代表性设备身份：RehaStim 2

| 参数或指标 | 数值／范围及单位 | 型号与测试条件 | 数值性质 | 来源 |
| --- | --- | --- | --- | --- |
| 制造商 | HASOMED GmbH | RehaStim 2 | 注册记录身份 | (NLM, 2026查阅, RehaStim 2 GUDID) |
| 版本／型号 | FES01050 | UDI 04260397620670 | 注册记录 | 同上 |
| 通道数 | 8 | 外置功能性神经肌肉刺激器 | 注册设备描述 | 同上 |
| 使用方式 | 独立设备或经验证兼容的运动设备组合 | 记录注明临床人员监督 | 注册设备描述 | 同上 |

本节点仅核验该型号的公开设备身份记录，未取得与该版本严格对应的完整输出测试表和现行操作手册，不填入未核验的最大输出、波形、顺应电压或脉冲范围。设备额定输出不是个体治疗处方。

### 功能指标与输出指标的区别

实际刺激输出准确度需要通过规定负载和测量仪器进行验证。人体功能表现则需根据具体任务评价，例如是否达到目标动作、运动轨迹、力矩及疲劳变化。后者不能仅凭刺激幅度或电极数量推定。临床恢复还需独立的临床结局和随访评价（Marquez-Chin & Popovic, 2020, Biomed. Eng. Online；Biasiucci et al., 2018, Nat. Commun.）。

## 接口与使用条件

- **人体组织接口：** 表面电极需与实际皮肤状态和目标神经肌肉解剖相匹配。植入式接口涉及额外手术、封装及长期组织风险(Popović, 2014, J. Electromyogr. Kinesiol.)。
- **电气接口：** 电极、线缆和输出级需要按实际型号验证兼容性；接触面积减小或连接异常可能导致非预期局部电流密度。
- **控制接口：** 外部控制应具有明确的允许命令、刺激状态及停止机制；实际输出应与触发记录对应。不能假定所有刺激器均开放实时控制接口。
- **联合记录接口：** EEG 或 EMG 记录与 FES 同时使用时需评估电刺激伪迹、前端饱和及组合电气安全。刺激命令时间与实际脉冲时间应区分。
- **专业使用条件：** 电极位置及刺激设置由具备资质的专业人员依据设备说明、功能评估和患者情况确定；本节点不提供自行实施治疗的参数方案(FDA, 1999, Powered Muscle Stimulator Guidance)。

## 与脑机接口的关系

在运动恢复或功能辅助型脑机接口（brain–computer interface，BCI）中，FES 是将解码结果转换为人体运动的执行端。脑电等信号经过意图识别后触发刺激，产生肌肉收缩，并可能通过感觉传入提供反馈。刺激与意图在时间上的对应是闭环研究的重要设计变量(Biasiucci et al., 2018, Nat. Commun.)。

应区分两种目标：神经假体可在刺激开启时辅助功能动作；康复研究则考察干预后自主运动能力是否改善。即时刺激产生运动不等同于自主功能恢复，也不证明神经可塑性机制已经得到充分验证。

## 性能验证与研究证据

### 脑控 FES 的临床研究

Biasiucci 等（2018）针对慢性卒中伴中重度运动障碍人群，比较脑机接口触发的手部伸展 FES 与假反馈 FES。研究筛选 377 人，最终纳入 27 人，其中 BCI–FES 组 14 人，sham-FES 组 13 人。论文摘要报告 BCI 组干预后功能恢复具有统计学意义，并在治疗结束后 6–12 个月的随访中保持。

主要功能结局涉及上肢 Fugl-Meyer 评估（FMA-UE）。该研究支持特定慢性卒中人群及闭环干预设计的临床研究价值；不构成对单个刺激器的独立台架性能验证。假反馈组也涉及刺激，不能将结果理解为简单的有刺激与无刺激对照。

本节点核验了摘要及出版商方法检索片段，未完整取得全文及补充资料，因此不补填刺激器具体型号、输出参数、逐组效应值或全部统计模型(Biasiucci et al., 2018, Nat. Commun.)。

### 工程验证的独立评价

刺激器输出测试应区分正常负载、负载变化及异常条件，核对幅度、波形、时序和输出限制。电极验证应独立考察接触、材料、机械稳定性及适用的生物安全要求。临床任务表现则需考察目标运动及个体耐受情况。FDA 的动力肌肉刺激器指南列有输出特性及标签信息等要求，但它不是针对所有植入式或闭环 FES 系统的统一认证结论(FDA, 1999, Powered Muscle Stimulator Guidance)。

## 安全性、可靠性与适用限制

| 风险或限制 | 机制及适用边界 |
| --- | --- |
| 皮肤刺激及灼伤 | 已有监管资料记录电极下皮肤刺激和灼伤；电极状态及局部接触影响风险。 |
| 非预期肌肉激活 | 刺激位置及个体神经肌肉条件可能导致非目标动作。 |
| 肌肉疲劳 | 重复刺激可引起疲劳，影响动作质量和持续功能。 |
| 植入电子器件干扰 | 心脏起搏器等电子植入装置涉及专门兼容性及禁忌评估。 |
| 输出级或控制故障 | 异常负载、错误命令或非预期持续输出需由具体设备的保护机制控制。 |
| 感觉障碍 | 使用者可能无法及时感知不适或组织损伤，需专业监督。 |
| 神经肌肉状态差异 | 严重失神经支配、关节或软组织限制可能影响功能响应。 |

来源：（FDA, 1999, Powered Muscle Stimulator Guidance；Marquez-Chin & Popovic, 2020, Biomed. Eng. Online）。

FDA 指南列出动力肌肉刺激器的禁忌、警告及注意事项，并指出妊娠期使用安全性尚未确立。具体使用应核对设备现行标签和个体情况，不应自行在高风险部位实施刺激，也不应将一般科研设备视为治疗设备。

IEC 60601-2-10 第 2.2 版（2023 年 1 月）涉及其定义范围内神经和肌肉刺激器的安全及基本性能。FDA 共识标准数据库提供该版本的认可信息。本节点只核验公开范围和版本，未取得标准全文，故不列电流、能量、漏电及保护测试的合格限值（FDA, 2026查阅, IEC 60601-2-10 Recognition）。

## 关键文献与资料

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| (Marquez-Chin & Popovic, 2020, Biomed. Eng. Online) | Cesar Marquez-Chin, Milos R. Popovic. Functional electrical stimulation therapy for restoration of motor function after spinal cord injury and stroke: a review | BioMedical Engineering OnLine 19, 34 | [DOI](https://doi.org/10.1186/s12938-020-00773-4) | 专业综述；核验相关正文 | 刺激机理、波形、组织接口、功能及疲劳；非个体处方。 |
| (Popović, 2014, J. Electromyogr. Kinesiol.) | Dejan B. Popović. Advances in functional electrical stimulation (FES) | Journal of Electromyography and Kinesiology，2014 | [DOI](https://doi.org/10.1016/j.jelekin.2014.09.008) | 综述；核验摘要及出版商片段 | 表面及植入电极、功能辅助与神经假体。 |
| (NLM, 2026查阅, RehaStim 2 GUDID) | National Library of Medicine. AccessGUDID: RehaStim 2 | UDI 04260397620670，2026-12-08 查阅 | [设备记录](https://accessgudid.nlm.nih.gov/devices/04260397620670) | 官方设备数据库；核验检索记录 | 型号、通道及用途；非输出测试或完整操作说明。 |
| (Biasiucci et al., 2018, Nat. Commun.) | Andrea Biasiucci et al. Brain-actuated functional electrical stimulation elicits lasting arm motor recovery after stroke | Nature Communications 9, 2421 | [DOI](https://doi.org/10.1038/s41467-018-04673-z) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/29925890/) | 原始临床研究；核验摘要及方法片段 | 27 人闭环与假反馈比较、随访；未完整核验补充资料。 |
| (FDA, 1999, Powered Muscle Stimulator Guidance) | U.S. Food and Drug Administration. Guidance Document for Powered Muscle Stimulator 510(k)s | 1999 年指导文件 | [FDA](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/guidance-document-powered-muscle-stimulator-510ks-guidance-industry-fda-reviewersstaff-and) | 监管指导；核验公开检索片段 | 输出评价、禁忌及皮肤风险；不是个体治疗方案。 |
| (FDA, 2026查阅, IEC 60601-2-10 Recognition) | U.S. Food and Drug Administration. Recognized Consensus Standards: IEC 60601-2-10 Edition 2.2 | 2023-01 版，2026-12-08 查阅 | [FDA 标准记录](https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfStandards/detail.cfm?standard__identification_no=46054) | 官方标准认可记录 | 版本与适用范围；未取得标准全文。 |
