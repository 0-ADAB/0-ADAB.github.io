---
publish: true
type: system
title: "Neuralink N1 脑机接口系统"
description: "Neuralink N1 全植入式无线皮层内脑机接口的公开系统架构、神经解码、人体研究表现、植入线回缩及临床转化状态，区分厂商披露、研究机构记录与正式科学证据。"
aliases:
  - "Neuralink N1"
  - "N1 Implant"
  - "N1 System"
  - "Link（Neuralink N1 植入体）"
review_status: needs_review
agent: GPT-6.2
---

# Neuralink N1 脑机接口系统

> **一句话介绍：** Neuralink N1 是一种全植入式无线皮层内脑机接口（intracortical brain–computer interface，iBCI）系统，通过柔性微电极线记录神经活动，并由外部软件解码为设备控制指令；其人体临床研究主要面向严重运动障碍者的辅助操作与通信需求。(Neuralink, 2024, PRIME 进展; UCLH, 2026, GB-PRIME 进展)

## 快速理解

N1 将记录电极、信号处理电子器件和电池整合在植入系统中，使用者无需通过经皮电缆连接外部计算机。以数字设备控制为例，运动相关皮层中的活动经植入体采集、无线传出，再由 Neuralink Application 转换为光标移动、选择等操作。使用者可观察屏幕反馈并调整自己的控制意图。(Neuralink, 2024, PRIME 进展; Neuralink, 2024, 首名受试者进展)

这里的“全植入式”描述植入体及脑内电极的布置，而不是所有系统组件均置于体内：充电器、解码软件运行设备及被控设备仍位于体外。无需经皮连接并不意味着不需要外部设备、充电、校准或临床随访。

## 系统身份与设计目标

| 项目 | 已核验内容 |
| --- | --- |
| 开发主体 | Neuralink Corp. |
| 植入体 | N1 Implant；厂商在早期人体进展中亦称 Link |
| 系统类别 | 全植入式、无线、皮层内记录型 BCI；本节点重点是已公开的人体记录与解码实现 |
| 主要配套组件 | N1 Charger、Neuralink Application、R1 Robot |
| 主要目标 | 为严重运动障碍者提供数字设备控制，进一步研究通信和辅助执行设备控制 |
| 人体研究起点 | 2024 年 1 月首名 PRIME 受试者接受植入 |
| 讨论范围 | 2024 年公开的 N1 人体研究配置及截至核验日已明确报道的后续临床与工程进展 |
| 核验日期 | 2026-12-07 |

来源：(Neuralink, 2024, PRIME 进展; Neuralink, 2024, 首名受试者进展; Neuralink, 2026, LINK 试验公告)。

### 系统与相关对象的边界

- **N1 Implant**：植入体本身，包括柔性电极线与封装内电子系统。
- **N1 脑机接口系统**：本节点对象，包括植入体、体外充电及解码组件，以及与任务相关的控制接口。
- **R1 Robot**：辅助植入电极线的手术机器人，不是日常使用时的神经解码器或辅助机械臂。
- **Telepathy**：厂商对数字设备控制相关能力及产品方向的命名，不宜直接作为所有 N1 研究适应证和硬件版本的同义词。
- **PRIME、CONVOY、VOICE、LINK**：临床研究名称，分别研究相关的设备控制、辅助装置、言语通信及关键性临床评价，不能视为硬件型号。
- **Blindsight**：另一个以视觉恢复为目标的开发项目；其刺激功能与监管认定不属于本节点运动／言语记录实现的直接证据。

来源：(Neuralink, 2024, PRIME 进展; Neuralink, 2024, CONVOY 公告; Neuralink, 无日期, Speech; Neuralink, 2026, LINK 试验公告; Neuralink, 2024, Blindsight 认定)。

2019 年 Neuralink 技术论文报告的 System A、System B 为早期研发记录系统，包含有线传输配置和动物实验，并非现行人体 N1 的完整系统说明。(Musk & Neuralink, 2019, J Med Internet Res) 本节点不将该论文的芯片规格、采样率及最大通道数直接归属于人体 N1。

## 系统架构与关键组成

### 人体 N1 公开配置

| 模块或规格 | 功能／参数及单位 | 对应版本与条件 | 来源 |
| --- | --- | --- | --- |
| 神经接口 | 1,024 个电极，分布于 64 根可分别植入的柔性电极线 | 2024 年 PRIME 公开 N1 配置；为设计电极数，不等同于人体实际有效通道数 | (Neuralink, 2024, PRIME 进展) |
| 植入部位 | 皮层内电极，植入体主体安装在颅骨开口位置并由头皮覆盖 | 首名 PRIME 受试者的运动相关皮层靶区；言语研究的靶区不应与之混同 | (Neuralink, 2024, PRIME 进展) |
| 信号电子器件 | 植入端定制低功耗电子系统，处理神经信号 | 官网功能级说明；临床硬件修订号与电路细节未核验 | (Neuralink, 无日期, Technology) |
| 封装 | 厂商描述为气密、生物相容性外壳 | 官网设计说明；未取得定量气密性、寿命及人体失效率报告 | (Neuralink, 无日期, Technology) |
| 无线通信 | 将神经数据传至外部软件 | 2024 年人体系统功能级架构；实际协议、频段及吞吐量未核验 | (Neuralink, 2024, PRIME 进展) |
| 供电 | 植入式电池与体外感应式充电器 | N1 Charger；不需要穿过皮肤的充电连接线 | (Neuralink, 2024, PRIME 进展) |
| 体外应用 | Neuralink Application，解码神经数据并生成控制输出 | 2024 年数字设备控制配置 | (Neuralink, 2024, PRIME 进展) |
| 植入机器人 | R1 Robot；定位、视觉及光学相干断层成像相关光学系统、专用植入针 | 官网架构描述，手术辅助组件而非在线控制组件 | (Neuralink, 无日期, Technology) |

1,024／64 = 16，表示该公开配置的平均每线电极数量；不表示全部电极都能记录到独立可分辨的神经元信号。首名受试者实际出现有效电极减少，说明物理电极数与可利用信号通道数需要区分。(Neuralink, 2024, 首名受试者进展)

### 外部接口与使用条件

早期人体控制实现以个人计算机及其应用为主要交互对象。后续研究分别扩展至辅助机械臂和言语输出，不表示所有受试者拥有完全相同的功能。VOICE 招募页面还描述了无线充电和约四小时满电使用时间，并说明可在充电时继续使用；这是该招募页面的使用说明，不是统一适用于所有 N1 硬件版本的独立续航测试。(Neuralink, 2024, 第二名受试者进展; Neuralink, 2024, CONVOY 公告; Neuralink, 无日期, Speech)

**尚未核验的临床 N1 规格：** 各硬件修订版的电极材料与几何尺寸、采样率、量化位数、模拟前端带宽、片上特征计算的详细实现、无线协议与实际速率、端到端控制延迟、电池容量和长期衰减、加密与访问控制方案。2019 年研发系统或其他芯片论文不能自动填补这些缺口。

## 数据与控制流程

### 数字设备控制实现

依据厂商公开系统图及早期人体报告，功能流程为：

```mermaid
flowchart TD
    A["尝试手部运动／控制意图"] --> B["皮层内柔性电极记录"]
    B --> C["N1 植入端信号处理"]
    C --> D["无线神经数据传输"]
    D --> E["外部 Neuralink Application 解码"]
    E --> F["光标移动、点击等指令"]
    F --> G["计算设备与应用"]
    G --> H["视觉任务反馈"]
    H --> A
    I["N1 Charger"] -. 感应充电 .-> C
```

图为功能级归纳，依据 (Neuralink, 2024, PRIME 进展，Fig. 01–02; Neuralink, 2024, 首名受试者进展)。充电关系不是神经数据传输路径。R1 仅在植入阶段参与，不位于实时解码环路内。

首名受试者的术前功能磁共振成像（fMRI）用于定位尝试手臂／手部运动相关的中央前回区域。植入后，解码软件将可记录的神经活动映射到光标行为；厂商报告已实现不同点击类型。公开资料未给出可完整复现该版本的训练样本量、模型权重、特征时间窗、校准算法或全部在线适应策略。(Neuralink, 2024, PRIME 进展; Neuralink, 2024, 首名受试者进展)

视觉反馈构成人机控制闭环，但不等同于通过皮层刺激直接写入触觉。不得因 Neuralink 其他项目涉及刺激而将该数字控制系统标为已验证的双向感觉运动 BCI。

### 扩展控制

机械臂研究将 N1 输出接入辅助执行装置；其关节控制维度、共享控制策略及自动执行比例须由 CONVOY 具体实现的资料确定，不能套用 BrainGate 机械臂实验参数。言语研究则针对言语相关脑活动，探索文字或合成语音输出，属于另一任务和解码配置。(Neuralink, 2024, CONVOY 公告; Neuralink, 无日期, Speech)

## 实际验证与系统性能

### 证据层级与统计口径

本轮取得的现行 N1 人体结果主要来自厂商临床进展、参与研究的医院报告及会议资料入口。它们可证明特定任务、观察和披露事实，但不等同于经过同行评议的完整人体疗效与安全性研究。早期研发论文的动物或工程结果另列于版本演进部分。

### 2024 年：首名 PRIME 受试者的光标控制

厂商报告首名受试者于 2024 年 1 月在 Barrow Neurological Institute 植入 N1，随后用于计算机及游戏操作。2024 年 5 月 8 日报告列出如下数据：

| 指标 | 报告值与限定条件 |
| --- | --- |
| 首次研究会话的网格任务表现 | 4.6 bit/s |
| 后续达到的网格任务表现 | 8.0 bit/s |
| 特定一周累计使用 | 69 小时，其中研究会话 35 小时、个人使用 34 小时 |
| 已报告功能 | 光标操作、不同点击类型、网页及游戏等应用 |

来源：(Neuralink, 2024, 首名受试者进展，Fig. 02–04)。

这里的 bit/s（BPS）是基于网格目标选择任务的行为表现指标，不是无线链路比特率；69 小时是单周累计使用，不是单次充电时长。原报告并未提供足以独立重算全部结果的逐试次数据。8.0 bit/s 是报告的已达到表现，不是所有使用时间的平均值。期间曾因电极线回缩导致性能下降，见安全性章节。

### 2024 年：第二名 PRIME 受试者与复杂数字应用

2024 年 8 月 21 日厂商进展报告称，第二名受试者在当次首次连接后不足五分钟开始操作光标，之后使用 CAD 软件设计物品；游戏示例同时使用 N1 和口控 Quadstick。(Neuralink, 2024, 第二名受试者进展)

该结果说明辅助输入可结合既有软件与其他输入设备，但不足以证明所有游戏操作均由 N1 单独实现。该时间指标也不包括手术、康复和所有系统部署过程。该报告未提供完整对照试验与可重算的性能分布。

### 2025—2026 年：机械臂与实际生活应用

CONVOY 于 2024 年 11 月宣布启动。Barrow 的 2025 年研究机构回顾确认一名 PRIME 受试者同时参与 CONVOY 并操作辅助机械臂；2026 年医院案例介绍进一步记录了其使用体验。厂商 2026 年 1 月进展还报告另一受试者借助辅助机械臂饮用等任务。(Neuralink, 2024, CONVOY 公告; Barrow, 2025, 年度回顾; Barrow, 2026, 机械臂案例; Neuralink, 2026, 两年进展)

这些材料是特定人体功能展示及医院案例，不是机械臂抓握成功率、碰撞风险或长期独立操作的系统评价。本轮未取得 CONVOY 的完整任务统计、对照条件和控制协议，因此不填入未核验的自由度、完成时间或成功率。

### 2026 年：扩大研究样本与解码性能进展

| 披露时间 | 结果 | 来源及限制 |
| --- | --- | --- |
| 2026-01-28 | 厂商报告全球研究已纳入 21 名参与者 | (Neuralink, 2026, 两年进展)；跨研究计数，非 PRIME 单一队列 |
| 2026-01-29 | 英国 GB-PRIME 已有七名参与者 | (UCLH, 2026, GB-PRIME 进展)；临床机构记录，不等于额外七名独立于全球统计的受试者 |
| 2026-01-28 | 厂商报告一名参与者使用首周网格任务达到超过 10 bit/s；尝试手指输入研究报告最高 40 词/分钟 | (Neuralink, 2026, 两年进展)；特定任务的达到值，未取得完整统计及错误率 |
| 2026-10-01 | 官网工程更新索引报道自监督预训练及 11.32 bit/s 记录 | (Neuralink, 2026, 工程更新索引)；目标文章正文未成功取得，仅保留索引披露，未核验受试者、模型及测试条件 |
| 2026-11-25 | 厂商报告美国、加拿大和英国早期可行性研究累计超过 30 名已植入参与者 | (Neuralink, 2026, LINK 试验公告)；不是当前全球精确人数、完成随访人数或独立有效性分析样本量 |

不能将不同日期的累计人数相加，也不能用最高 BPS 代替平均能力、稳定性或临床获益。不同研究任务采用的词／字符速度、错误率和网格任务信息率不能直接比较。未取得 11.32 bit/s 对应完整正文，因此该数值只作为待复核的厂商工程公告记录，不作为已独立核验的定量结论。

### 2026 年：言语神经假体研究

Neuralink 的 VOICE 研究考察 N1 用于严重言语障碍者的文字及合成语音输出。官网研究索引于 2026-10-23 列出题为 _Real-Time Communication Restoration in ALS with a Fully Implanted Speech Brain-Computer Interface_ 的研究；NEALS 年会日程确认同名报告为第 220 号海报，期刊 _Muscle & Nerve_ 存在该届会议论文集。(Neuralink, 无日期, Speech; Neuralink, 2026, 研究更新索引; NEALS, 2026, 海报目录; Muscle & Nerve, 2026, NEALS 会议论文集)

本轮未取得该单项摘要正文或完整研究报告，不能核验其速度、错误率、样本及评价条件；不采用二手报道中的具体言语速度。会议展示的存在不能替代完整同行评议人体研究，也不能证明实时言语功能已普遍部署。

## 应用与转化状态

### 已展示功能与研究目标

| 应用 | 当前证据与边界 |
| --- | --- |
| 数字设备控制 | 已有人体使用记录，主要为光标、点击、软件及网络操作；完整队列临床有效性报告未取得。(Neuralink, 2024, 首名受试者进展) |
| 复杂软件及游戏 | 已有 CAD 与游戏案例，部分任务结合其他辅助输入装置。(Neuralink, 2024, 第二名受试者进展) |
| 辅助机械臂 | CONVOY 已有具体人体演示与医院报告；系统性量化结果未取得。(Barrow, 2025, 年度回顾; Barrow, 2026, 机械臂案例) |
| 言语输出 | VOICE 处于临床研究阶段，存在会议报告入口；本轮未核验完整性能结果。(Neuralink, 无日期, Speech; NEALS, 2026, 海报目录) |
| 轮椅、更多设备控制 | 属于扩展研究／开发方向，尚未取得足以确认其安全有效、普遍可用的具体临床证据。 |

数字控制和辅助执行主要属于功能替代；不能解释为损伤神经通路得到修复或自然肢体运动恢复。实际生活案例支持特定使用者的功能表现，不能直接证明全人群生活质量改善或照护负担降低。

### 临床研究与登记入口

下表以已取得的厂商及医院研究材料为主；登记链接供进一步核对，不代表已取得各记录的当前完整正文。

| 研究 | 地区／研究目标 | 状态或已核验事实 |
| --- | --- | --- |
| PRIME（[NCT06429735](https://clinicaltrials.gov/study/NCT06429735)） | 美国；首次人体早期可行性研究，评价 N1 与 R1 的初步安全性及设备控制功能 | 2023 年宣布招募；2024 年开始人体植入。(Neuralink, 2024, PRIME 进展) |
| CAN-PRIME | 加拿大；人体早期可行性研究 | 2024 年 11 月厂商宣布获 Health Canada 研究许可；2026 年 LINK 公告提及加拿大研究。(Neuralink, 2024, CAN-PRIME 公告; Neuralink, 2026, LINK 试验公告) |
| GB-PRIME | 英国；N1 初步安全性与功能评价 | 2026-01-29 UCLH 报告七名参与者及研究监管许可。(UCLH, 2026, GB-PRIME 进展) |
| CONVOY（[NCT06710626](https://clinicaltrials.gov/study/NCT06710626)） | 美国；N1 控制辅助装置（包括研究性机械臂） | 2024-11-24 公告启动，允许 PRIME 参与者交叉纳入；有后续人体案例。(Neuralink, 2024, CONVOY 公告; Barrow, 2025, 年度回顾; 研究登记转载, 2026, CONVOY) |
| VOICE（[NCT07224256](https://clinicaltrials.gov/study/NCT07224256)） | 美国；针对严重言语障碍的通信功能与安全性研究 | 厂商招募页面在核验日显示招募中；所列中心为 UT Southwestern Medical Center。(Neuralink, 无日期, Speech) |
| LINK Pivotal Study | 美国；严重 ALS 瘫痪人群的数字控制安全性、有效性及日常功能结局 | 2026-11-25 厂商宣布 FDA 许可启动关键性试验且开放招募；未取得独立 FDA 原始许可函、完整试验方案和登记编号。(Neuralink, 2026, LINK 试验公告) |

本轮访问 PRIME 等 ClinicalTrials.gov 记录时遇到浏览器验证。未将第三方登记转载视为独立原始结果，也未对各研究截至 2026-12-07 的精确招募状态、计划样本数、主要终点和预计完成时间作统一确认。UAE-PRIME（NCT06992596）等其他登记已在检索中发现，但未成功核验完整记录，暂不展开。

### 美国监管边界

- 2023 年 5 月：厂商报告获 FDA 许可开展首次人体研究；2023 年 9 月开始招募。(Neuralink, 2024, PRIME 进展)
- 2025 年 5 月 1 日：厂商公告言语恢复方向获得 FDA 突破性器械认定（Breakthrough Device designation）。(Neuralink, 2025, 言语认定)
- 2026 年 11 月 25 日：厂商公告获 FDA 许可启动 LINK 关键性临床试验，评价 ALS 所致严重瘫痪人群的安全性及有效性。(Neuralink, 2026, LINK 试验公告)

突破性器械认定用于加速开发与审评，不能替代上市许可；允许开展关键性试验也不是已通过该试验。(FDA, 2026, Breakthrough Devices Program) 本轮未取得 N1 具名系统的上市授权文件，且核验日厂商 VOICE 页面仍明确标记研究性器械。因此本节点按临床研究系统记录，不将其列为已获准商业销售的产品。(Neuralink, 无日期, Speech)

Blindsight 方向于 2024 年 9 月宣布的认定不应并入 N1 数字控制或言语恢复的监管证据。(Neuralink, 2024, Blindsight 认定)

## 安全性、可靠性与适用限制

### 已观察到的电极线回缩

2024 年 5 月厂商确认首名受试者术后有部分电极线从脑组织回缩，伴随有效电极数减少与光标控制表现下降。随后调整信号处理、解码和交互软件，报告行为控制表现恢复并超过早期水平。(Neuralink, 2024, 首名受试者进展，Fig. 04)

2024 年 8 月报告称，第二名受试者采用降低术中脑运动、减小植入体与脑表面间隙等缓解措施；截至该次报告，未观察到第二名受试者的电极线回缩。(Neuralink, 2024, 第二名受试者进展)

上述恢复的是任务表现，不等同于回缩的电极重新植入或全部信号恢复。首名受试者回缩的确切线数、有效电极时序与根本原因未取得完整技术报告；不能从媒体估算填入系统规格，也不能将第二例早期观察解释为永久解决回缩。

### 截至特定日期的安全性披露

2026 年 1 月厂商表示其当时记录中没有器械相关严重不良事件，并报告实施缓解措施后，后续 20 名参与者中的 18 名获得较高信号质量。(Neuralink, 2026, 两年进展)

这属于厂商截至该次更新的汇总陈述；本轮未取得完整 AE（adverse event，不良事件）／SAE（serious adverse event，严重不良事件）表、归因与严重性判定方法、观察人时、失访及取出植入体记录。因此不能计算严谨的发生率、证明无风险，或将该陈述延长至 2026 年 12 月的全部受试者。信号质量改善也不等于已验证长期临床安全性。

### 主要限制

| 事项 | 证据边界 |
| --- | --- |
| 手术与长期植入 | 需要神经外科植入；参与研究机构确认器械处于研究使用语境。完整手术相关并发症及长期安全统计尚未取得。(UCLH, 2026, GB-PRIME 进展) |
| 电极稳定性 | 已发生回缩和可用记录减少，个体解码表现也有差异；长期稳定性需继续评价。(Neuralink, 2024, 首名受试者进展; Neuralink, 2026, 两年进展) |
| 充电与使用条件 | 存在体外充电需求；VOICE 使用说明给出约四小时满电运行，不能推定全部版本的续航及电池寿命。(Neuralink, 无日期, Speech) |
| 个体适配 | 厂商报告受试者间性能不一致；不同解剖条件与疾病阶段可能相关，尚不足以建立通用预测关系。(Neuralink, 2026, 两年进展) |
| 故障与维护 | 未取得完整失效模式、通信中断率、故障恢复策略、植入体更换／取出长期结局。 |
| 数据安全 | 详细的神经数据传输保护、访问权限、软件更新安全及网络安全测试资料尚未核验。 |
| 人群推广 | 现有案例不能建立跨病因、疾病阶段及不同使用环境的总体有效性。LINK 的研究目标正包括进一步评估相关结局。(Neuralink, 2026, LINK 试验公告) |

未取得的风险资料不等于风险不存在；也不应将潜在风险写成已经观察到的 N1 具体不良事件。

## 版本演进与复现资料（按需）

### 早期研发系统与人体配置

2019 年正式发表的技术论文描述两种有线研发记录系统，System A 为 1,536 通道设计，其中可同时记录 1,344 通道；System B 可同时记录全部 3,072 通道。论文的电生理验证为大鼠实验。(Musk & Neuralink, 2019, J Med Internet Res，Table 2、Electrophysiology)

这不是 2024 年 N1 人体配置的规格，也不能作为人体长期有效性证据。2024 年 PRIME 公告明确当时 N1 为 1,024 电极／64 根线的全植入无线设计。(Neuralink, 2024, PRIME 进展)

2026 年 1 月公告描述增加电极数量至约 3,000 的未来研发方向；2026 年 6 月 30 日官网更新索引报告首次在人体临床研究中进行保留硬脑膜、穿硬脑膜植入电极线的操作。前者为当时计划，后者为厂商报告的手术进展；未取得后者完整技术报告，不能认定所有 N1 已升级、或已验证新术式的长期风险更低。(Neuralink, 2026, 两年进展; Neuralink, 2026, 公司更新索引)

### 公开核验入口

- 2019 年研发系统原始论文：[期刊全文](https://www.jmir.org/2019/10/e16194)，包括早期硬件和动物实验。
- 2024 年临床系统架构：[PRIME Study Progress Update](https://neuralink.com/updates/prime-study-progress-update/)，Fig. 01–02。
- 人体任务与回缩报告：[首名受试者进展](https://neuralink.com/updates/prime-study-progress-update-user-experience/) 与 [第二名受试者进展](https://neuralink.com/updates/prime-study-progress-update-second-participant/)。
- 临床研究动态：[Neuralink Clinical Trials](https://neuralink.com/trials/) 及各研究登记入口。

本轮未取得现行 N1 完整设备设计文件、临床原始神经记录、完整解码软件及训练数据，未实际复现实验。2019 年论文和厂商演示资料不足以独立重建人体 N1。未核验后续全部硬件序列号与软件修订版，因而不自行构造统一版本表。

## 关键文献与资料

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| (Musk & Neuralink, 2019, J Med Internet Res) | Musk E, Neuralink. An Integrated Brain-Machine Interface Platform With Thousands of Channels. | J Med Internet Res 2019;21(10):e16194 | [10.2196/16194](https://doi.org/10.2196/16194) | 早期原始技术论文；正文相关章节 | Table 2、Electrophysiology：研发系统与动物实验；非临床 N1 规格。注意 e16321 是评论记录而非本论文 DOI |
| (Neuralink, 2024, PRIME 进展) | Neuralink. PRIME Study Progress Update. | 官网临床进展 | [原文](https://neuralink.com/updates/prime-study-progress-update/) | 厂商正式披露；正文 | 1,024 电极、64 根线、N1/R1/充电器/软件、人体研究启动及首例植入；非完整临床报告 |
| (Neuralink, 无日期, Technology) | Neuralink. Technology. | 官网技术介绍；核验于 2026-12-07 | [原文](https://neuralink.com/technology/) | 厂商技术说明；正文 | 封装、供电、电子器件及机器人模块；非完整规格书 |
| (Neuralink, 2024, 首名受试者进展) | Neuralink. PRIME Study Progress Update — User Experience. | 2024-05-08 | [原文](https://neuralink.com/updates/prime-study-progress-update-user-experience/) | 厂商人体观察报告；正文 | BCI Use、Fig. 02–04：任务 BPS、使用时长、回缩及软件缓解；单例 |
| (Neuralink, 2024, 第二名受试者进展) | Neuralink. PRIME Study Progress Update — Second Participant. | 2024-08-21 | [原文](https://neuralink.com/updates/prime-study-progress-update-second-participant/?trk=article-ssr-frontend-pulse_little-text-block) | 厂商人体观察报告；正文 | CAD、组合游戏输入、回缩缓解及短期观察；单例 |
| (Neuralink, 2024, CONVOY 公告) | Neuralink. CONVOY Study Launch. | 2024-11-24 | [原文](https://neuralink.com/updates/convoy-study-launch/) | 厂商临床研究公告；正文 | 辅助机械臂研究及交叉纳入；不是完整结果 |
| (Neuralink, 2024, CAN-PRIME 公告) | Neuralink. CAN-PRIME Study Launch. | 2024 年 11 月 | [原文](https://neuralink.com/updates/can-prime-study-launch/) | 厂商临床研究公告；公开摘要 | 加拿大研究许可的厂商披露；原始许可文件未取得 |
| (Neuralink, 2024, Blindsight 认定) | Neuralink. Neuralink Receives Breakthrough Device Designation for Blindsight. | 2024-09-17 | [原文](https://neuralink.com/updates/neuralink-receives-breakthrough-device-designation-for-blindsight/) | 厂商监管公告；题名与公开记录 | 用于区分视觉恢复项目；非本节点直接临床证据 |
| (Neuralink, 2025, 言语认定) | Neuralink. Neuralink Receives Breakthrough Device Designation for Speech. | 2025-05-01 | [原文](https://neuralink.com/updates/neuralink-receives-breakthrough-device-designation-for-speech/) | 厂商监管公告；正文 | 言语恢复方向认定；不是上市许可 |
| (Barrow, 2025, 年度回顾) | Barrow Neurological Institute. 2025 Wrapped: Our Year in Review. | 医院官网年度回顾 | [原文](https://www.barrowneuro.org/about/news-and-articles/in-the-news/2025-wrapped-our-year-in-review/) | 参与研究的医院说明；公开摘要 | CONVOY 受试者辅助机械臂操作；无总体试验结果 |
| (Barrow, 2026, 机械臂案例) | Barrow Neurological Institute. Barrow Patient Begins to Reclaim Independence With Neuralink Robotic Arm. | 医院官网病例故事；2026 年 | [原文](https://www.barrowneuro.org/about/news-and-articles/patient-stories/barrow-patient-begins-to-reclaim-independence-with-neuralink-robotic-arm-after-spinal-cord-injury/) | 医院案例；公开摘要 | 人体机械臂使用体验，不是独立临床有效性试验 |
| (Neuralink, 2026, 两年进展) | Neuralink. Two Years of Telepathy. | 2026-01-28 | [原文](https://neuralink.com/updates/two-years-of-telepathy/) | 厂商人体研究进展；正文 | 21 名参与者、个例任务、信号与安全性披露、研发计划；没有完整统计及不良事件表 |
| (UCLH, 2026, GB-PRIME 进展) | NIHR UCLH Biomedical Research Centre. Seven patients now participating in Neuralink trial. | 2026-01-29 | [原文](https://www.uclhospitals.brc.nihr.ac.uk/news/seven-patients-now-participating-neuralink-trial) | 参与研究的临床机构；正文 | 英国研究人数、研究目的、研究许可；非上市许可或完整结果 |
| (Neuralink, 无日期, Speech) | Neuralink. Speech. | 官网招募页面；核验于 2026-12-07 | [原文](https://neuralink.com/trials/speech-restoration/) | 厂商临床招募说明；正文 | VOICE 目标、登记号、研究状态、充电及研究器械说明 |
| (Neuralink, 2026, 工程更新索引) | Neuralink. Engineering Updates — Pretraining on 50,000 Hours of Unlabeled Brain Data. | 条目日期 2026-10-01 | [索引](https://neuralink.com/updates/engineering/)；[文章入口](https://neuralink.com/updates/pretraining-on-50000-hours/) | 厂商工程索引；文章正文未取得 | 仅确认 11.32 BPS 的披露；未核验完整研究条件 |
| (Neuralink, 2026, 研究更新索引) | Neuralink. Research Updates — Real-Time Communication Restoration in ALS with a Fully Implanted Speech Brain-Computer Interface. | 条目日期 2026-10-23 | [索引](https://neuralink.com/updates/research/) | 厂商研究索引 | 会议研究入口；不支持具体性能数据 |
| (NEALS, 2026, 海报目录) | Northeast ALS Consortium. 2026 Annual Meeting Poster Abstracts, poster 220. | 年会海报目录 | [会议目录](https://meeting.neals.org/2026-poster-abstracts-2) | 会议组织者正式目录 | 确认同名言语研究报告列入会议；未取得该海报正文 |
| (Muscle & Nerve, 2026, NEALS 会议论文集) | Proceedings of the 25th Annual Meeting of the Northeast ALS Consortium. | Muscle & Nerve, 2026 | [10.1002/mus.70436](https://doi.org/10.1002/mus.70436) | 会议论文集；出版记录 | 确认论文集入口；未取得对应单项摘要正文 |
| (Neuralink, 2026, 公司更新索引) | Neuralink. Company Updates — Our First Transdural Procedure. | 条目日期 2026-06-30 | [索引](https://neuralink.com/updates/company/) | 厂商公司索引 | 首次穿硬脑膜操作的披露；非完整安全性研究 |
| (Neuralink, 2026, LINK 试验公告) | Neuralink. Neuralink Receives FDA Approval to Launch LINK Pivotal Study. | 2026-11-25 | [原文](https://neuralink.com/updates/neuralink-receives-fda-approval-to-launch-link-pivotal-study/) | 厂商临床及监管公告；正文 | 关键性试验获准启动的披露、目标与累计人数；未取得 FDA 原始函或试验结果 |
| (研究登记转载, 2026, CONVOY) | CenterWatch. Control of Assistive Devices Via Brain-Computer Interface Technology. | NCT06710626；页面标注 2026-11-09 更新 | [转载记录](https://www.centerwatch.com/clinical-trials/listings/NCT06710626/control-of-assistive-devices-via-brain-computer-interface-technology?activelyRecruiting=false\&id=160\&page=81\&slug=amyotrophic-lateral-sclerosis-als) | 登记转载；公开摘要 | 补充核对 CONVOY 登记编号与研究目的；非原始登记或结果 |
| (FDA, 2026, Breakthrough Devices Program) | U.S. Food and Drug Administration. Breakthrough Devices Program. | FDA 官网；核验于 2026-12-07 | [官方说明](https://www.fda.gov/medical-devices/how-study-and-market-your-device/breakthrough-devices-program) | 监管机构正式说明 | 突破性器械认定与上市授权的区别；非 N1 专属许可文件 |
