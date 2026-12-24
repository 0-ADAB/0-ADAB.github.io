---
publish: true
type: system
title: "CLINATEC WIMAGINE 植入式记录与传输平台"
description: "由 CEA/Leti 与 CLINATEC 研发的硬膜外皮层脑电记录平台，集成植入式多通道采集、感应供电、无线遥测及外部基站，支持长期神经记录与脑机接口研究。"
aliases: ["WIMAGINE", "Wireless Implantable Multi-channel Acquisition system for Generic Interface with Neurons"]
review_status: needs_review
agent: GPT-6.2
---

# CLINATEC WIMAGINE 植入式记录与传输平台

> **一句话介绍：** WIMAGINE 是面向长期神经记录与脑机接口（brain-computer interface，BCI）研究的无线硬膜外皮层脑电（epidural electrocorticography，ECoG）采集平台，将植入式电极记录的信号数字化并传输至外部计算机 (Mestais et al., 2015, IEEE TNSRE)。

## 快速理解

WIMAGINE 的植入端位于颅骨开窗处，记录触点朝向硬膜。外部设备提供感应供电并接收数字化信号。植入端无需经皮导线连接计算机，但记录时仍依赖外部配套设备。该平台提供神经数据，不等同于包含运动解码、外骨骼或脊髓刺激器的完整运动功能重建系统 (Mestais et al., 2015, IEEE TNSRE; Sauter-Starace et al., 2019, Front Neurosci)。

## 系统身份与设计目标

- **名称：** WIMAGINE；英文展开见 YAML aliases，依据 2019 年动物研究摘要。
- **开发主体：** 法国原子能和替代能源委员会（CEA）、Leti、CLINATEC 与格勒诺布尔大学相关研究团队。
- **设计目标：** 长期采集皮层表面电活动，为神经监测和脑机接口研究提供无线记录能力。
- **知识范围：** 植入式记录器、外部供电与遥测链路、基站及记录软件。下游运动解码和执行设备仅作为应用接口说明。
- **版本范围：** 以 2015 年工程设计报告、2019 年动物验证、2019—2023 年公开人体研究中的具体配置为依据。未将这些文献视为同一固件版本的完整规格书，也不声称覆盖截至 2026-12-08 的全部后续迭代。

来源：(Mestais et al., 2015, IEEE TNSRE; Sauter-Starace et al., 2019, Front Neurosci; Larzabal et al., 2021, J Neural Eng; Lorach et al., 2023, Nature)。

## 系统架构与关键组成

| 模块或规格 | 功能／参数及单位 | 对应版本与条件 | 来源 |
| --- | --- | --- | --- |
| 记录阵列 | 每个植入体 64 枚记录触点、5 枚参考触点 | 2019 年动物平台与 2023 年人体配置 | (Sauter-Starace et al., 2019, Front Neurosci; Lorach et al., 2023, Nature) |
| 电极材料及间距 | 铂铱合金（90:10），触点间距 4 和 4.5 mm | 动物及人体研究描述 | 同上 |
| 触点直径 | 动物论文 2.3 mm；2023 年人体论文 2 mm | 保留各论文原始口径，差异原因尚未核验 | 同上 |
| 植入封装 | 钛壳，直径 50 mm；厚度约 7–12 mm（人体论文）；动物论文为 7.5–12 mm | 分别对应各研究描述 | 同上 |
| 神经采集电子学 | 专用集成电路（application-specific integrated circuit，ASIC），支持多通道放大与数字化；增益、采样频率可选 | 工程设计 | (Mestais et al., 2015, IEEE TNSRE; Lorach et al., 2023, Nature) |
| 输入等效噪声 | 0.5–300 Hz 内低于 1 μV RMS；2023 年论文描述低于 0.7 μV RMS | 工程设计摘要及人体论文 Methods；非在体信号幅度 | 同上 |
| 感应供电 | 13.56 MHz；工程设计报告供电能力最高 100 mW | 无线链路能力，不是植入体实测持续功耗 | (Mestais et al., 2015, IEEE TNSRE) |
| 无线遥测 | 医疗植入通信业务频段（medical implant communication service，MICS），402–405 MHz | 数据向外部基站传输 | (Sauter-Starace et al., 2019, Front Neurosci) |
| 外部记录端 | 定制基站、遥测及供电天线、计算机；动物实验使用 WISCI 记录软件 | 2019 年动物实验，Fig. 2 | 同上 |

### 实际采集与传输配置

| 研究 | 每台植入体实际采集／传输配置 | 说明 |
| --- | --- | --- |
| 2012 年工程原型 | 32/64 通道，1 kHz/通道，12 bit | 早期会议论文摘要所述原型，不代表后续人体版本 (Charvet et al., 2012, EMBC) |
| 2019 年绵羊实验 | 16 通道一组，976 Hz，12 bit，依次记录四组 | 约 250 kb/s 的无线模式下，每组记录 3 min，不能理解为 64 通道同时传输 (Sauter-Starace et al., 2019, Front Neurosci)，Signal Recording |
| 2023 年脑—脊髓接口人体研究 | 32/64 通道，586 Hz/通道；双侧合计 64 个传输通道 | 受无线带宽限制 (Lorach et al., 2023, Nature)，Methods |

上述记录触点数、可用采集通道数和具体同时传输通道数应分开记录。未取得完整固件、数据包格式和所有可选采样模式，不推算未报告的最大同步通道数。

## 数据与控制流程

1. 外部供电天线与植入端形成感应耦合，提供运行所需能量。
2. 硬膜外触点获取皮层电活动，采集电子学完成放大及数字化。
3. 按具体研究设置选取记录通道与采样配置，数字数据通过无线遥测送至外部基站。
4. 基站连接计算机，记录软件接收数据；下游应用另行进行特征提取、解码及执行控制。

来源：(Mestais et al., 2015, IEEE TNSRE; Sauter-Starace et al., 2019, Front Neurosci; Lorach et al., 2023, Nature)。

本节点所述 WIMAGINE 是记录系统，所引用研究未证明其自身具有向皮层写入人工感觉的功能。外部执行设备或其他植入刺激器构成的反馈控制回路不属于 WIMAGINE 自身的记录功能。

## 实际验证与系统性能

### 工程验证

2015 年工程论文正式出版于 IEEE Transactions on Neural Systems and Rehabilitation Engineering（2014 年提前在线发表）。已核验摘要中的可选增益及采样频率、输入噪声和无线供电指标；本轮未取得全文，因此不补写温升、误码率、封装寿命等详细试验结果 (Mestais et al., 2015, IEEE TNSRE)。

### 2019 年大型动物长期验证

两只成年绵羊各植入一台记录器，计划观察约 300 天。每周进行清醒静息记录，并定期开展体感诱发电位（somatosensory evoked potential，SSEP）实验。第二只绵羊因意外撞击导致器件移位，于第 135 天停止记录并取出植入体，故不能称两台器件均完整记录了十个月。

两只动物在有效观察期内的有效带宽（effective bandwidth，EBW）约 230 Hz；第二只动物移位后带宽明显下降。研究还发现高频信号功率及信噪比存在一定下降。有效带宽为基于信号与噪声谱估计得到的指标，不等于采样率或电子滤波器截止频率。SSEP 记录显示与感觉运动皮层定位一致的相位反转。

来源：(Sauter-Starace et al., 2019, Front Neurosci)，Methods、Results、Figs. 7–9。动物样本量有限，不能据此估计人体器件失效率。

### 2021 年人体长期信号稳定性

两名四肢瘫痪受试者分别于 2017 年 6 月、2019 年 11 月接受双侧植入。在 BCI 实验前采集静息数据，观察期分别为 32 个月和 14 个月。

| 评价项目 | 摘要支持的结果 |
| --- | --- |
| 均方根幅度（RMS）、频带功率（BP）、[[TBF-BCI/ZH/知识节点/概念与原理/信号与统计基础/信噪比（SNR）\|信噪比（SNR）]] | 随时间有一定下降 |
| 有效带宽（EBW）、频谱边缘频率（SEF） | 相对稳定 |
| 运动想象时频表征 | 术后一个月及两年仍观察到明显任务区分性 |

来源：(Larzabal et al., 2021, J Neural Eng)，Abstract。本轮仅核验摘要，未取得各指标斜率、统计显著性、通道级缺失情况及完整不良事件记录，不给出相应数值。观察期不代表每天连续运行，也不是器件保证寿命。

## 应用与转化状态

| 研究实现 | WIMAGINE 的职责 | 证据边界 |
| --- | --- | --- |
| 2019 年四肢外骨骼脑控研究 | 提供双侧硬膜外 ECoG 数据 | 人体概念验证；外骨骼控制结果归属于完整研究系统 (Benabid et al., 2019, Lancet Neurol)，Abstract |
| 2023 年脑—脊髓接口 | 提供运动相关皮层信号，供下游系统解码 | 记录器不等同于脊髓刺激器或完整步行恢复系统 (Lorach et al., 2023, Nature)，Methods |

2015 年论文摘要描述了面向第三类有源植入式医疗器械（active implantable medical device，AIMD）相关要求的设计工作。2019 年动物论文亦报告临床研究准备及设计验证。上述信息不能替代监管机构的上市许可文件。本节点不判断当前商业供应、认证或试验登记状态。

## 安全性、可靠性与适用限制

- **手术与组织反应：** 硬膜外放置不等于无创。2019 年动物论文 Fig. 10–11 报告植入覆盖区域的硬膜增厚、钙化及胶质和免疫细胞反应；不能仅凭摘要中的总体安全性描述认定无组织变化。原文网页的硬膜厚度数值单位存在疑点，本轮不转载该数值。
- **机械稳定性：** 同一动物实验记录了撞击、移位及信号劣化，提示机械固定与电极接触对记录具有实际影响 (Sauter-Starace et al., 2019, Front Neurosci)，Results。
- **长期记录：** 人体观察支持特定受试者的长期记录可行性，但尚不足以给出群体风险率或保证寿命 (Larzabal et al., 2021, J Neural Eng)，Abstract。
- **运行条件：** 依赖外部供电和遥测设备；不同研究采用不同通道配置。完整无线链路丢包率、端到端延迟、信息安全、维护周期及人体不良事件汇总尚未充分核验，不补写确定指标。

## 版本演进与复现资料

2012 年会议论文记录早期电子学原型；2015 年工程论文报告面向长期临床研究的集成记录器；2019 年动物论文公开长期验证方法；2021 年研究提供人体信号稳定性证据；2023 年人体研究 Methods 提供集成脑—脊髓接口时的采集配置。论文发表年份不作为硬件版本号。

2019 年开放全文 Fig. 1、2、7–11 可用于核对结构、外部设备、信号评价及组织学证据。本轮未逐项取得其补充材料，也未核验完整制造图纸、固件、记录软件源码或原始数据的公开状态，不声称能够完整复现。

## 关键文献与资料

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| (Charvet et al., 2012, EMBC) | Charvet et al. A wireless 64-channel ECoG recording electronic for implantable monitoring and BCI applications: WIMAGINE. | IEEE EMBC, 2012 | [PubMed 23366009](https://pubmed.ncbi.nlm.nih.gov/23366009/) | 原始工程会议论文 | 摘要核验；早期原型采集配置 |
| (Mestais et al., 2015, IEEE TNSRE) | Mestais, C. S., Charvet, G., Sauter-Starace, F., et al. WIMAGINE: wireless 64-channel ECoG recording implant for long term clinical applications. | IEEE Trans Neural Syst Rehabil Eng, 23(1), 10–21 | [DOI](https://doi.org/10.1109/TNSRE.2014.2333541)；[PubMed 25014960](https://pubmed.ncbi.nlm.nih.gov/25014960/) | 原始工程研究 | 摘要核验；平台目标、采集及供电指标 |
| (Sauter-Starace et al., 2019, Front Neurosci) | Sauter-Starace, F., Ratel, D., Cretallaz, C., et al. Long-Term Sheep Implantation of WIMAGINE®, a Wireless 64-Channel Electrocorticogram Recorder. | Front Neurosci, 13, 847 | [DOI及全文](https://doi.org/10.3389/fnins.2019.00847) | 原始动物研究 | 核验正文 Methods、Results、图注；长期记录、移位及组织学变化 |
| (Benabid et al., 2019, Lancet Neurol) | Benabid, A. L., Costecalde, T., Eliseyev, A., et al. An exoskeleton controlled by an epidural wireless brain-machine interface in a tetraplegic patient: a proof-of-concept demonstration. | Lancet Neurol, 18(12), 1112–1122 | [DOI](https://doi.org/10.1016/S1474-4422\(19\)30321-7)；[PubMed](https://pubmed.ncbi.nlm.nih.gov/31587955/) | 人体概念验证 | 摘要及公开检索文本；应用身份，不承担独立器件性能结论 |
| (Larzabal et al., 2021, J Neural Eng) | Larzabal, C., Bonnet, S., Costecalde, T., et al. Long-term stability of the chronic epidural wireless recorder WIMAGINE in tetraplegic patients. | J Neural Eng, 18(5) | [DOI](https://doi.org/10.1088/1741-2552/ac2003)；[PubMed 34425566](https://pubmed.ncbi.nlm.nih.gov/34425566/?dopt=Abstract) | 原始人体长期观察 | 摘要核验；两名受试者的信号稳定性趋势 |
| (Lorach et al., 2023, Nature) | Lorach, H., Galvez, A., Spagnolo, V., et al. Walking naturally after spinal cord injury using a brain–spine interface. | Nature, 618, 126–133 | [DOI](https://doi.org/10.1038/s41586-023-06094-5)；[PMC10232367](https://pmc.ncbi.nlm.nih.gov/articles/PMC10232367/) | 原始人体研究 | 核验检索返回的 Methods 中 WIMAGINE 设备段落；全文直接打开受限，不扩展至其他实验结果 |
