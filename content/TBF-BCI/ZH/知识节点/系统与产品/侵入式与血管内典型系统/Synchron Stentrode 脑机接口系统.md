---
publish: true
type: system
title: "Synchron Stentrode 脑机接口系统"
description: "Synchron 血管内支架电极脑机接口的研究系统架构、数字开关解码、SWITCH 与 COMMAND 人体研究、安全性及第二代系统转化进展。"
aliases:
  - "Stentrode"
  - "Stentrode BCI System"
  - "Synchron BCI"
review_status: needs_review
agent: GPT-6.2
---

# Synchron Stentrode 脑机接口系统

> **一句话介绍：** Synchron Stentrode 脑机接口是一种植入式血管内神经接口系统，通过置于上矢状窦内的支架式电极获取邻近运动皮层的电活动，并将尝试运动相关信号解码为数字设备控制指令，用于严重运动障碍者的辅助通信及操作研究。(Oxley et al., 2021, J Neurointerv Surg; Mitchell et al., 2023, JAMA Neurol)

## 快速理解

不同于穿透皮层的微电极阵列，Stentrode 将记录电极集成在可扩张的血管支架上，经静脉介入放置在运动皮层附近。早期人体系统通过体内导线将信号送到胸部皮下电子单元，再经无线遥测传至体外设备。解码软件识别与尝试运动相关的活动，生成数字开关等控制输出。(Mitchell et al., 2023, JAMA Neurol)

在早期通信实验中，眼动仪承担光标定位，BCI 承担选择操作。因此能够使用计算机，并不等于已经实现纯神经控制的连续二维光标运动。血管内递送避免传统开颅和穿透脑实质，但不等于无创，也不能消除血管及长期植入风险。

## 系统身份与设计目标

| 项目 | 内容 |
| --- | --- |
| 开发主体 | Synchron |
| 神经接口 | Stentrode 支架式电极阵列 |
| 完整系统 | 血管内阵列、体内导线、植入式收发单元、体外遥测及计算设备、神经解码和辅助交互软件 |
| 类别 | 血管内脑机接口（endovascular BCI）；血管内皮层脑电记录（vECoG） |
| 目标对象 | 严重双侧上肢运动障碍者，包括 ALS 患者 |
| 目标任务 | 通过数字开关及辅助交互实现通信、计算机操作和数字日常生活活动 |
| 范围 | 2016 年研发基础、早期人体 SWITCH 和 COMMAND 配置及可核验的后续转化进展 |
| 核验日期 | 2026-12-07 |

来源：(Oxley et al., 2016, Nat Biotechnol; Oxley et al., 2021, J Neurointerv Surg; Mitchell et al., 2023, JAMA Neurol; NIH, 无日期, SWITCH 项目; Synchron, 2024, COMMAND 公告)。

### 对象边界

Stentrode 严格而言指支架电极器件，也常被用于指代整套 BCI。本节点研究完整系统而非孤立器件。SWITCH、COMMAND 和 INTENT 是研究名称而非电极型号。2026 年报道的第二代系统与早期人体配置须分别记录，不默认具有相同电极数、通信架构或可靠性。(Mullin, 2026, WIRED)

## 系统架构与关键组成

### 早期人体研究配置

| 模块或规格 | 功能／参数及单位 | 对应版本与条件 | 来源 |
| --- | --- | --- | --- |
| 神经接口 | 自扩张镍钛合金支架，集成 16 个铂电极 | 2025 年 COMMAND 两人研究所述配置 | (Kacker et al., 2025, J Neural Eng) |
| 电极直径 | 500 μm | 同一研究配置 | (Kacker et al., 2025, J Neural Eng) |
| 支架尺寸 | 8 × 40 mm | 同一研究的支架规格，非患者血管实际尺寸 | (Kacker et al., 2025, J Neural Eng) |
| 记录位置 | 上矢状窦内，邻近初级运动皮层 | SWITCH 与 COMMAND 早期人体研究 | (Mitchell et al., 2023, JAMA Neurol; Kacker et al., 2025, J Neural Eng) |
| 体内导线 | 将阵列连接至胸部皮下植入式收发单元 | SWITCH 配置 | (Mitchell et al., 2023, JAMA Neurol) |
| 植入式收发单元（IRTU） | 位于锁骨下皮下囊袋，连接神经接口及体外遥测链路 | SWITCH 配置 | (Mitchell et al., 2023, JAMA Neurol) |
| 体外设备 | 外部遥测接口及计算机 | 早期人体系统 | (NIH, 无日期, SWITCH 项目; Oxley et al., 2021, J Neurointerv Surg) |
| 交互装置 | 神经数字开关及眼动定位；另有不使用眼动的选择方式 | 对应不同 SWITCH 任务 | (Oxley et al., 2021, J Neurointerv Surg; Mitchell et al., 2023, JAMA Neurol) |

16 个物理电极并不保证 16 个通道均可长期用于解码。血管内记录反映邻近组织的群体电活动，不能将其描述为已分离的单神经元放电记录。

全植入描述体内器件没有持续经皮连接口，不意味着所有供电、遥测和计算组件均植入。早期系统仍需体外设备。临床硬件的完整采样率、量化位数、供电电路、通信协议、端到端延迟及软硬件修订号未统一核验，不采用其他植入系统参数补写。

### 第二代配置

2026-11-12 的报道描述第二代设备减少电极数量并采用 Bluetooth 连接；未取得对应厂商完整技术规格，故不指定电极数、频段、供电方式和植入尺寸。报道还明确第二代仍具有连接电极与植入电子单元的体内导线，因此无线连接不能解释为体内无导线。(Mullin, 2026, WIRED)

## 数据与控制流程

早期 SWITCH 实现可概括为：

```mermaid
flowchart TD
    A["Attempted movement"] --> B["Endovascular electrodes"]
    B --> C["Implanted lead and telemetry unit"]
    C --> D["External receiver and computer"]
    D --> E["Neural feature extraction and decoding"]
    E --> F["Digital selection command"]
    G["Eye tracking"] --> H["Cursor position"]
    F --> I["Computer interaction"]
    H --> I
    I --> J["Visual feedback"]
    J --> A
```

图为基于早期人体实验的功能级整理，不是电气接线图。眼动支路对应组合输入任务，不属于每个 BCI-only 任务的必需模块。(Oxley et al., 2021, J Neurointerv Surg; Mitchell et al., 2023, JAMA Neurol)

1. 使用者尝试运动，产生可记录的运动相关皮层电活动。
2. 血管内电极采集信号，经体内导线与遥测组件传至体外计算设备。
3. 根据任务相关神经特征区分尝试运动及静息状态，生成选择指令。
4. 在组合输入配置中，眼动负责指向，神经开关执行选择；在其他任务中，数字开关可用于扫描式选择。
5. 使用者观察交互结果，调整后续控制意图。

2025 年 COMMAND 两人研究报告低 gamma 与高 gamma 活动可以区分尝试运动和静息状态。这支持神经特征的可解码性，但不能证明所有早期商业软件使用同一特征频带、分类器或训练策略。(Kacker et al., 2025, J Neural Eng)

本轮未获得生产版本解码器完整算法、特征窗口、模型权重、自动重校准及故障处理逻辑。视觉反馈不等同于向脑内写入感觉信号；本节点不将动物刺激研究外推为人体双向闭环功能。

## 实际验证与系统性能

### 2016：血管内记录技术基础

Oxley 等通过动物实验验证利用被动支架电极从脑静脉内长期记录皮层活动的可行性。(Oxley et al., 2016, Nat Biotechnol) 该工作属于技术基础，不是人体完整无线系统的性能或安全性证明。本轮核验期刊摘要和发表信息，未逐项核对动物实验参数。

### 2020 年在线发表／2021 年卷期：首次人体使用

Oxley 等报告两名 ALS 受试者的开放标签、单组早期可行性研究。两人接受血管内神经接口植入，并通过神经开关与眼动仪组合进行数字设备操作。

| 指标 | 受试者 1 | 受试者 2 |
| --- | ---: | ---: |
| 平均点击准确率（约） | 92% | 93% |
| 关闭预测文本时的打字速度（约，字符/min） | 14 | 20 |
| 开始无研究人员现场监督的居家使用 | 植入后第 86 天 | 植入后第 71 天 |

来源：(Oxley et al., 2021, J Neurointerv Surg; University of Melbourne, 2020, First Human Study)。准确率与速度采用大学公告的舍入值，居家使用起点来自原始论文摘要。

这些是组合交互系统的任务结果，不是纯 BCI 光标定位精度；无现场监督也不等于不需要照护者协助部署。两人属于早期人体研究，不应与后续 SWITCH 最终报告重复累计。

### 2023：SWITCH 十二个月研究

Mitchell 等发表单中心前瞻性首次人体研究最终报告。五人进入研究，四名植入受试者完成十二个月随访；不能把入组数五人作为所有植入结局的分母。

| 指标 | 结果及适用范围 |
| --- | --- |
| 完成随访 | 4 名植入受试者，12 个月 |
| 严重不良事件 | 四人随访期间未报告 |
| 目标血管闭塞 | 未观察到 |
| 器械移位 | 未观察到 |
| 有效记录带宽 | 均值 233 Hz，标准差 16 Hz |
| 各患者跨会话带宽波动 | 标准差范围 7–32 Hz |
| 数字交互 | 研究报告选择准确率均值 93.9%（SD 1.8%），正确字符速度均值 16.6 字符/min（SD 5.6） |

来源：(Mitchell et al., 2023, JAMA Neurol)，Abstract、Results、Fig. 3 相关检索正文及机构存档摘要。打字统计的逐人分母和全部测试条件仍待全文复核，不将其标记为所有参与者纯 BCI 独立输入的性能。

有效记录带宽是论文采用的信号评价量，不是采样率、无线吞吐率或神经控制信息率。研究还报告最后一名受试者能够在不使用眼动仪的条件下打字及发送信息，但这一结果不代表实现连续二维神经光标控制。

本研究样本很小，主要目的为安全性及可行性，不能据此估计罕见不良事件或证实广泛临床有效性。

### 2024—2025：COMMAND 早期可行性研究

2024-09-30，Synchron 发布六名美国研究参与者的十二个月随访结果，并在 Congress of Neurological Surgeons 会议报告。公告称六人均达到预设主要安全终点：未出现导致死亡或永久性残疾加重的器械相关严重不良事件。(Synchron, 2024, COMMAND 公告)

该终点不能简写为不存在任何严重不良事件。2025 年 _Neurosurgery_ 增刊收录对应会议摘要。本轮未取得完整队列原始论文和全部不良事件表，因此将该结果保留为厂商披露与会议摘要证据，而非完整同行评议临床有效性研究。(COMMAND 研究团队, 2025, Neurosurgery 会议摘要)

### 2025：COMMAND 两人神经信号研究

Kacker 等对美国研究中两名 ALS 受试者开展运动相关 gamma 活动分析。三个月测试期间，两人的尝试运动与静息活动保持可区分性，论文报告两人的状态区分准确率均超过 90%。(Kacker et al., 2025, J Neural Eng)

该数值描述运动尝试／静息分类，不是打字准确率、鼠标点击准确率或居家长期系统可用率。研究样本来自 COMMAND，不应另加为独立植入人数。本轮核验发表记录、摘要及部分公开正文，未全面复核训练测试划分和统计模型。

### 后续分析：预印本单独记录

2025-09-25 发布的 _Signal properties and stability of a chronically implanted endovascular brain computer interface_ 分析 COMMAND 五名参与者的居家记录，观察一年内运动相关频段（30–200 Hz）的调制以及电极阻抗、静息频带功率变化。作者报告多数通道阻抗及静息频带功率未出现显著时间变化。(Chetty et al., 2025, medRxiv)

PubMed 将其标记为预印本，本轮未确认对应正式期刊版本。因此只作为待复核研究线索，不升级为已通过同行评议的长期可靠性证据；无显著变化也不等于统计学证明完全稳定。

## 应用与转化状态

| 应用 | 证据及边界 |
| --- | --- |
| 数字通信 | 已有早期人体打字、信息发送及选择任务 |
| 计算机操作 | 组合眼动及神经开关实现数字操作；另有个别 BCI-only 选择方式 |
| 居家使用 | 有小样本无研究人员现场监督的使用记录 |
| 长期功能独立性 | 尚无本轮核验的充分对照研究证明总体生活质量或照护负担获益 |

来源：(Oxley et al., 2021, J Neurointerv Surg; Mitchell et al., 2023, JAMA Neurol)。

这些功能属于辅助操作和运动输出替代，不意味着恢复受损神经通路或自身肢体运动。

### 临床研究登记与监管

| 研究 | 地区及核验事实 | 登记入口 |
| --- | --- | --- |
| SWITCH | 澳大利亚；首次人体可行性研究，已有四人十二个月正式报告 | [NCT03834857](https://clinicaltrials.gov/study/NCT03834857) |
| COMMAND | 美国；六人早期可行性研究，已有主要安全终点公告及部分信号研究 | [NCT05035823](https://clinicaltrials.gov/study/NCT05035823) |
| INTENT | 2026 年登记转载显示后续早期可行性研究；精确当前状态待核验 | [NCT07543367](https://clinicaltrials.gov/study/NCT07543367) |

来源：(Mitchell et al., 2023, JAMA Neurol; Synchron, 2024, COMMAND 公告; Kacker et al., 2025, J Neural Eng; ICH GCP, 2026, INTENT 登记转载; Yoo et al., 2025, medRxiv)。

美国 COMMAND 属于研究器械豁免（IDE）语境下开展的人体研究，而非上市授权。澳大利亚 SWITCH 的研究许可背景见 NIH 项目记录。当前未取得具名完整系统的 FDA 上市许可文件，不列为已获准商业销售的产品。(NIH, 无日期, SWITCH 项目; Synchron, 2024, COMMAND 公告)

本轮直接访问 COMMAND 和 INTENT 原始登记页遇到浏览器验证，未确认最新登记历史、各中心招募状态、主要终点完整定义及计划样本数。

### 2026 年 11 月：第二代系统招募暂停

据 _WIRED_ 2026-11-12 报道及其中刊载的 Synchron 直接回应，第二代系统出现连接支架电极与植入电子单元的导线性能问题，公司主动暂停新参与者招募，拟升级硬件后恢复。公司表示该决定并非 FDA 指令，并称当时未发现器械相关安全问题。(Mullin, 2026, WIRED)

以上是媒体报道中的厂商声明，而非监管原始文件或临床故障分析报告。暂停招募不等于所有既有参与者停止使用，不能将问题归因于支架本身，也不能推定已查明具体失效机制。截止核验日未确认恢复招募的正式公告；亦不以公司未发现安全问题的声明证明不存在风险。

## 安全性、可靠性与适用限制

### 血管相关安全性

SWITCH 四名植入受试者在十二个月观察期内未出现血管闭塞或器械迁移。研究采用双联抗血小板治疗三个月、阿司匹林至少一年这一试验方案。(Mitchell et al., 2023, JAMA Neurol)

此处记录的是研究条件，不是针对个体的用药建议。血管通畅结果须在这一管理条件及有限样本背景下解释。不能证明不需要抗血小板治疗，也不能排除血栓、出血或长期血管改变。

### 完整系统的风险与局限

| 事项 | 证据及限制 |
| --- | --- |
| 手术侵入性 | 血管内介入避免传统开颅，但仍需植入操作和随访 |
| 血管通畅及迁移 | SWITCH 有四人一年观察；长期罕见风险尚不能充分确定 |
| 信号稳定性 | SWITCH 带宽和 COMMAND 两人短期信号分析提供初步证据；更长期分析尚有预印本限制 |
| 导线及连接可靠性 | 2026 年报道第二代导线性能问题；未取得故障率、根因或整改验证报告 |
| 交互限制 | 早期光标定位依赖眼动；疾病进展可能改变适用条件 |
| 供电及通信 | 完整续航、通信中断率和失效恢复指标尚未核验 |
| 数据保护 | 加密、访问控制及网络安全验证细节未取得 |
| 长期维护 | 完整更换、取出、长期故障及随访资料尚待取得 |

来源：(Oxley et al., 2021, J Neurointerv Surg; Mitchell et al., 2023, JAMA Neurol; Kacker et al., 2025, J Neural Eng; Mullin, 2026, WIRED)。

不能将第一代队列的一年安全性观察自动外推至第二代系统，也不能由第二代导线问题反向推定第一代研究结果无效。现有研究多为小样本可行性研究，部分作者存在开发方雇佣、持股或专利利益关系，须结合研究设计和披露范围评价。

## 版本演进与复现资料（按需）

| 时间 | 可核验事件 |
| --- | --- |
| 2016 | 动物血管内皮层记录技术论文 |
| 2019—2020 | 早期人体植入及首次两人研究 |
| 2023 | SWITCH 十二个月正式报告 |
| 2024 | COMMAND 六人主要安全终点披露 |
| 2025 | COMMAND 两人信号研究正式发表；另有长期记录预印本 |
| 2026 | 后续早期可行性研究登记及第二代导线问题招募暂停报道 |

以上是研究事件而非完整商业硬件版本表。可通过文末 DOI、PMC 和临床登记入口核查。未取得完整原始神经数据、生产级解码代码、完整系统设计文件及植入协议，未实际复现研究。

## 关键文献与资料

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| (Oxley et al., 2016, Nat Biotechnol) | Oxley TJ et al. Minimally invasive endovascular stent-electrode array for high-fidelity, chronic recordings of cortical neural activity. | Nat Biotechnol 34, 320–327 | [10.1038/nbt.3428](https://doi.org/10.1038/nbt.3428) | 动物原始研究；摘要 | 血管内记录基础，非人体系统验证 |
| (Oxley et al., 2021, J Neurointerv Surg) | Oxley TJ et al. Motor neuroprosthesis implanted with neurointerventional surgery improves capacity for activities of daily living tasks in severe paralysis: first in-human experience. | J Neurointerv Surg 13, 102–108；2020 在线发表 | [10.1136/neurintsurg-2020-016862](https://doi.org/10.1136/neurintsurg-2020-016862)；[PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC7848062/) | 人体原始研究；摘要及检索正文片段 | 两人组合输入及居家使用；全文未完整取得 |
| (University of Melbourne, 2020, First Human Study) | University of Melbourne. Small brain device proves big game changer for severely paralysed patients. | 2020 年 10 月 | [大学公告](https://www.unimelb.edu.au/newsroom/news/2020/october/small-brain-device-proves-big-game-changer-for-severely-paralysed-patients) | 研究机构公告；检索正文 | 两人点击及打字数据舍入值；非独立试验 |
| (Mitchell et al., 2023, JAMA Neurol) | Mitchell P, Lee SCM, Yoo PE et al. Assessment of Safety of a Fully Implanted Endovascular Brain-Computer Interface for Severe Paralysis in 4 Patients: The Stentrode With Thought-Controlled Digital Switch (SWITCH) Study. | JAMA Neurol 80(3), 270–278；2023-01-09 在线发表 | [10.1001/jamaneurol.2022.4847](https://doi.org/10.1001/jamaneurol.2022.4847)；[Oxford 存档](https://ora.ox.ac.uk/bookmarks/uuid%3A64aa8604-2f4a-48f1-add2-328883b165ea) | 人体原始研究；摘要与检索正文片段 | 架构、四人随访、带宽、交互及抗血小板管理；全文直接访问受限 |
| (NIH, 无日期, SWITCH 项目) | NIH RePORTER. SWITCH Trial: Early Feasibility Study of Stentrode BCI for Augmentative Communication. | 项目记录；核验于 2026-12-07 | [NIH 项目](https://reporter.nih.gov/project-details/10619030) | 官方科研资助记录；项目摘要 | 系统目标、16 通道、研究许可背景；非试验结果 |
| (Synchron, 2024, COMMAND 公告) | Synchron. Synchron Announces Positive Results from U.S. COMMAND Study of Endovascular Brain-Computer Interface. | 2024-09-30 | [Business Wire 公告入口](https://www.businesswire.com/news/home/20240930433219/en/)；[公告转载](https://www.tmcnet.com/usubmit/-synchron-announces-positive-results-from-us-command-study-/2024/09/30/10080925.htm) | 厂商新闻稿；核验转载内容 | 六人十二个月主要安全终点；非完整不良事件表 |
| (COMMAND 研究团队, 2025, Neurosurgery 会议摘要) | Results of the Command Trial: An Early Feasibility Study of the Synchron Endovascular Brain-Computer Interface. | Neurosurgery 71(Suppl 1), 281；2025 年 4 月 | [10.1227/neu.0000000000003360\_47238](https://doi.org/10.1227/neu.0000000000003360_47238) | 会议摘要；检索记录 | 六人研究及主要终点；作者名单和完整摘要待核验 |
| (Kacker et al., 2025, J Neural Eng) | Kacker K et al. Motor activity in gamma and high gamma bands recorded with a Stentrode from the human motor cortex in two people with ALS. | J Neural Eng 22, 026036；2025-03-31 在线发表 | [10.1088/1741-2552/adbd78](https://doi.org/10.1088/1741-2552/adbd78)；[PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC11956166/) | 人体原始研究；摘要及检索正文 | 两人运动信号、阵列规格与分类；非完整系统疗效 |
| (Chetty et al., 2025, medRxiv) | Chetty N et al. Signal properties and stability of a chronically implanted endovascular brain computer interface. | 2025-09-25 预印本 | [10.1101/2025.09.19.25335897](https://doi.org/10.1101/2025.09.19.25335897)；[PubMed](https://pubmed.ncbi.nlm.nih.gov/41040697/) | 预印本；摘要及图注 | COMMAND 五人信号分析；未确认正式发表版本 |
| (ICH GCP, 2026, INTENT 登记转载) | INdependence Through Endovascular Neuroprosthetic Technology (INTENT): an Early Feasibility Study. | NCT07543367；转载标注 2026-11-03 更新 | [登记转载](https://ichgcp.net/clinical-trials-registry/NCT07543367) | 第三方登记转载 | 后续研究存在及目的；原始登记访问受限 |
| (Mullin, 2026, WIRED) | Mullin E. Synchron Pauses Trials of Its Brain Implant Due to Performance Issues. | WIRED，2026-11-12 | [报道全文](https://www.wired.com/story/synchron-pauses-trials-of-its-brain-implant-due-to-performance-issues/) | 媒体报道，含公司直接声明；全文 | 第二代导线性能问题、自主暂停招募及升级计划；非监管文件或故障技术报告 |
