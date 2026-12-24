---
publish: true
type: system
title: "Utrecht 全植入式脑机接口（Utrecht BCI）"
description: "乌得勒支神经假体研究中的全植入式硬膜下皮层脑电通信系统，涵盖数字开关、独立居家使用、长期信号变化、夜间照护呼叫与最终停止使用的证据。"
aliases:
  - "Utrecht BCI"
  - "Utrecht NeuroProsthesis"
  - "Utrecht Neural Prosthesis"
  - "UNP"
review_status: needs_review
agent: GPT-6.2
---

# Utrecht 全植入式脑机接口（Utrecht BCI）

> **一句话介绍：** Utrecht BCI 是荷兰乌得勒支大学医学中心（UMC Utrecht）开展的人体全植入式皮层脑电（electrocorticography，ECoG）通信研究系统，通过硬膜下电极记录尝试运动相关活动，转换为数字选择指令，帮助严重瘫痪者进行拼写和主动呼叫照护者。(Vansteensel et al., 2016, N Engl J Med)

## 快速理解

该系统并不直接识别使用者想说的完整句子，而是将尝试手部运动产生的脑活动转换成类似鼠标点击的数字开关。屏幕自动依次突出显示选项，使用者在目标出现时发出神经点击，完成文字选择或触发呼叫。体内记录装置通过无线遥测与体外接收器及平板连接，不需要长期保留穿过皮肤的记录电缆。(Vansteensel et al., 2016, N Engl J Med)

其核心研究价值不仅是短期解码表现，更在于观察通信辅助技术如何随疾病进展被采用、维护及最终失去有效性。长期病例不能被理解为设备在所有患者中均有七年的使用寿命。(Vansteensel et al., 2024, N Engl J Med)

## 系统身份与设计目标

| 项目 | 内容 |
| --- | --- |
| 研究主体 | UMC Utrecht 的 Utrecht-BCI Lab 及合作研究团队 |
| 研究名称 | Utrecht Neural Prosthesis / Utrecht NeuroProsthesis（UNP） |
| 神经接口 | 硬膜下 ECoG 电极条带 |
| 对应研究登记 | NCT02224469 |
| 主要目标 | 让闭锁综合征（locked-in syndrome，LIS）患者在缺乏可靠肌肉输出时进行辅助通信 |
| 代表性实现 | 2015 年植入的 UNP1 系统及其 2020 年更换电子装置后的配置 |
| 本节点范围 | UNP 人体研究中的通信实现、长期随访及夜间功能；不泛指实验室全部后续项目 |
| 核验日期 | 2026-12-07 |

来源：(Vansteensel et al., 2016, N Engl J Med; Vansteensel et al., 2024, N Engl J Med; Utrecht-BCI Lab, 无日期, Utrecht-Neuroprosthesis)。

Utrecht BCI 是研究系统而非具有统一商业型号的商品。Resume II 和 Activa PC+S 是 Medtronic 的器件，研究团队将其组合用于原适应证之外的神经记录及通信研究。现有器件的其他适应证认证不能替代该完整 BCI 的专属上市授权。

## 系统架构与关键组成

| 模块或规格 | 功能／参数及单位 | 对应版本与条件 | 来源 |
| --- | --- | --- | --- |
| 神经接口 | 4 条 Resume II 硬膜下电极条带，每条 4 个接触点 | UNP1，2015 年植入；共 16 个物理接触点 | (Vansteensel et al., 2016, N Engl J Med) |
| 接触点 | 直径 4 mm，电极间距 1 cm | 同上 | (Vansteensel et al., 2016, N Engl J Med) |
| 靶区 | 左侧感觉运动皮层手区及背外侧前额叶皮层（DLPFC），每区两条 | 术前 fMRI 定位；前额叶为备选控制区域 | (Vansteensel et al., 2016, N Engl J Med) |
| 植入电子单元 | Activa PC+S 放大与发射装置，左锁骨下皮下放置 | 初始连接每个脑区各一条电极；其余条带留作备用 | (Vansteensel et al., 2016, N Engl J Med) |
| 临时研究采集 | Micromed，512 Hz，滤波范围 0.15–134.4 Hz | 两次手术之间的临时体外 ECoG 记录；不是居家配置 | (Vansteensel et al., 2016, N Engl J Med) |
| 无线输出 | 时域数据 200 Hz 或频带功率数据 5 Hz | 植入装置的两种传输模式；居家使用采用功率模式以降低耗电 | (Leinders et al., 2026, Sci Rep) |
| 控制信号 | 双极电极对 E2–E3 的低频、高频功率 | UNP1 早期居家控制 | (Vansteensel et al., 2024, N Engl J Med) |
| 体外交互 | 胸前天线、接收器、Microsoft Surface Pro 4 平板、Communicator-5 拼写软件 | 2016 年报告的居家实现 | (Vansteensel et al., 2016, N Engl J Med) |
| 后续电子单元 | 2020 年 9 月更换为满电池装置，并连接两条感觉运动区电极 | UNP1 后续配置 | (Vansteensel et al., 2024, N Engl J Med) |

16 个接触点不是同时独立解码的 16 个通道。该病例的主要控制来自双极电极对，不能把阵列物理规格视为通信维度。

全植入指体内记录与遥测组件无长期经皮接口。使用前仍需布置胸前天线、接收器和平板，并连接体外设备。植入装置的完整无线协议、量化精度、实际功耗及端到端时延未在本轮统一核验。

## 数据与控制流程

### 数字开关与扫描式拼写

```mermaid
flowchart TD
    A["Attempted hand movement"] --> B["Subdural ECoG electrodes"]
    B --> C["Implanted amplifier and transmitter"]
    C --> D["External antenna and receiver"]
    D --> E["Feature decoding on tablet"]
    E --> F["Brain click"]
    F --> G["Scanning speller or caregiver call"]
    G --> H["User feedback"]
    H --> A
```

图依据 2016 年论文 Fig. 1 和 Methods 整理，为功能关系而非物理接线图。(Vansteensel et al., 2016, N Engl J Med)

短暂尝试右手运动可触发点击；拼写依赖扫描界面，而不是连续二维神经光标。训练过程包含目标任务、球体控制任务和点击任务，逐步优化意图检测及抑制误触发。研究者于第 157 天固定当时的控制参数，随后提供自动解码的居家软件；固定参数不代表后续整个生命周期无需修改。(Vansteensel et al., 2016, N Engl J Med)

2026 年论文明确日间系统曾采用设备设定中心频率为 20 Hz 和 80 Hz 的功率特征（各设定带宽为 ±2.5 Hz，实际有效带宽更宽）。2021 年 12 月起，日间解码采用 E2–E3 低频功率与 E10–E12 高频功率组合。夜间模式仍使用 E2–E3。不能将这些不同阶段的设置混为单一固定模型。(Leinders et al., 2026, Sci Rep)

### 夜间呼叫

夜间神经活动分布不同于日间。研究团队开发专用夜间呼叫模式以降低睡眠期间误触发；它并非开放词汇言语解码，也不等于全天持续拼写。呼叫后，具体需求在部分时期仍通过残余口角运动回答照护者的封闭式问题。(Vansteensel et al., 2024, N Engl J Med; Leinders et al., 2026, Sci Rep)

屏幕与声音属于外部反馈；本节点没有证据支持已实现直接皮层感觉刺激反馈。

## 实际验证与系统性能

### 2016 年：首次独立通信验证

UNP1 为入组时 58 岁的晚期 ALS 女性，2015 年 10 月接受植入。论文记录初期研究及家庭使用情况。

| 指标 | 结果及条件 |
| --- | --- |
| 目标任务 | 91% ± 6%（均值 ± SD），83 次任务运行 |
| 点击任务 | 87% ± 7%，37 次任务运行 |
| 拼写任务 | 89% ± 6%，44 次任务运行；包含应点击和应抑制点击的试次 |
| 拼写速度 | 约 2 字母/min |
| 训练规模 | 67 场、357 次任务运行，单场约 2 小时 |
| 无研究人员协助的居家使用起点 | 植入后第 197 天 |
| 初期居家记录 | 第 197–266 天期间，32 天用于通信；原文报告平均每日 86 分钟 |

来源：(Vansteensel et al., 2016, N Engl J Med)，Results、Fig. 2–3。

上述准确率来自不同任务，不能直接比较为同一解码指标。拼写准确率包含未选择非目标的正确行为，不是开放词汇字符识别率。早期使用仍需要他人协助布置设备；独立通信并非独立完成全部系统部署。

### 2019 年：36 个月稳定性随访

Pels 等分析同一病例的感觉运动区与前额叶记录、控制表现及电极阻抗。目标任务整体平均成绩为 91%，该任务的机会水平为 48.4%。用于控制的高频功率逐渐下降，但前三年仍能维持较高任务表现。电极阻抗在最初约五个月上升，随后在该观察期间趋稳，家庭使用频率增加。(Pels et al., 2019, Clin Neurophysiol，Abstract、Fig. 2)

该研究的三年稳定性结论不意味着此后信号不再变化；2024 年论文延长了同一病例的观察窗口，而不是独立的第二个病例。

### 2024 年：长期使用生命周期

| 阶段 | 观察事实 |
| --- | --- |
| 2015 年 10 月 | 初始植入 |
| 植入约七个月 | 开始自主居家通信 |
| 植入约 2.5 年 | 眼动设备控制变差，更多在室内依赖 BCI |
| 2019 年秋 | 停止使用眼动设备 |
| 2020 年 9 月 | 更换植入电子单元并实施夜间模式 |
| 此后约 11 个月 | 每日 20–24 小时连接使用，主要用于照护呼叫 |
| 植入约六年 | 使用频率及点击控制表现下降 |
| 2022 年 10 月 | 停止夜间 BCI 使用 |
| 2023 年 3 月 | 停止使用 BCI |

来源：(Vansteensel et al., 2024, N Engl J Med)，Methods、Results、Fig. 1。

论文描述约七年的独立居家使用生命周期，距初始植入约 7.5 年停止使用；其中超过三年 BCI 是该参与者唯一能够主动发起通信的技术。每日使用时长根据系统连接并处于可用状态记录，并非持续主动发出指令的时间。日志为保护隐私未保存消息正文或居家准确率，不能从使用时长推算通信量。

### 2026 年：夜间可靠性专项分析

Leinders 等于 2026-03-18 正式发表对同一参与者夜间使用的研究。该研究使用历史记录，并非 2026 年新植入受试者。

| 指标 | 结果与口径 |
| --- | --- |
| 日间解码器离线应用于夜间数据 | 所分析夜晚均出现非意图触发 |
| 非意图点击 | 每小时 245 次 |
| 非意图照护呼叫 | 每小时 13 次 |
| 专用夜间模式 | 约 1.5 年评价期间，79% 的夜晚未出现错误 |

来源：(Leinders et al., 2026, Sci Rep)，Abstract、Methods、Results。

前两项频率来自离线重放日间模型，不是实际每小时唤醒照护者 13 次的临床事件统计。79% 是按夜晚评价的无错误比例，不是单次呼叫准确率。该模式改善了夜间使用，但仍有错误且最终随总体控制能力下降而停用。

上述研究共享 UNP1 的纵向数据，不能将其视为多个独立受试者或独立临床验证队列。

## 应用与转化状态

已验证用途包括扫描式文字选择、主动呼叫及家庭通信。其价值在传统眼动辅助设备因光照或疾病进展而不再适用时尤为突出。系统不能据此被描述为恢复自然手部运动或直接恢复言语器官功能。(Vansteensel et al., 2016, N Engl J Med; Vansteensel et al., 2024, N Engl J Med)

UNP 登记号为 [NCT02224469](https://clinicaltrials.gov/study/NCT02224469)，研究在荷兰开展并获得当地伦理审查许可。2025 年乌得勒支大学博士论文的机构摘要记录该研究有三名参与者接受植入；这不同于招募或筛查人数。(Utrecht University, 2025, UNP 博士论文摘要)

登记转载页面显示研究已完成，并于 2025-12-03 更新结果；本轮访问 ClinicalTrials.gov 结果页仅取得页面框架，无法独立复核完整登记结果表，故不填入总体终点及不良事件计数。(ClinicalTrials.gg, 2025, UNP 登记转载)

本节点不将 UNP 后续合作项目视为原系统的商业升级。研究团队官网列出的其他居家 BCI 研究应按具体系统另行维护。未取得完整 UNP 系统的商业上市许可文件；原系统按研究性用途记录。

## 安全性、可靠性与适用限制

### 已观察到的安全与维护事项

2016 年论文报告受试者术后第 5 天发热，未经治疗消退，第 6 天出院。该病例不能用于估计总体手术并发症发生率。(Vansteensel et al., 2016, N Engl J Med)

2020 年更换放大／发射装置是为应对预计未来无法获得替换器件的供应问题，提前使用满电池装置延续研究，不应记录为已发生电子单元失效。2024 年论文的完整不良事件列表位于补充表 S1，本轮未逐项取得，故不声称长期随访无不良事件。(Vansteensel et al., 2024, N Engl J Med)

### 长期信号衰减与停止使用的解释

2024 年随访观察到运动尝试相关功率变化逐年减弱，任务相关性在前五年仍较强，之后下降。相同电极上的被动体感刺激反应维持时间更长；2015 与 2023 年 CT 比较提示脑组织减少及脑室扩大。

作者提出疾病相关神经退行性变化、脑萎缩导致电极与脑表面的距离增大，以及产生可靠运动意图信号的能力下降等可能解释。保留的体感反应使单纯硬件故障的解释较不符合观察，但不能彻底排除其他原因。(Vansteensel et al., 2024, N Engl J Med，Discussion、Fig. 2)

上述结果为单例纵向关联和作者提出的解释，并未证明 ALS 相关脑萎缩是所有植入 BCI 失效的唯一原因。停止使用后受试者进入完全闭锁状态；本研究不能证明该系统能够在完全闭锁阶段持续提供可靠通信。

### 工程与使用限制

| 事项 | 边界 |
| --- | --- |
| 外科风险 | 硬膜下电极及胸部电子装置仍需要植入操作 |
| 信号来源 | 依赖能够稳定调制的皮层活动，疾病进展可能影响控制 |
| 交互能力 | 扫描选择速度有限，视觉及照护条件影响任务可达性 |
| 维护 | 需外部设备布置及后续硬件供应，曾进行电子装置更换 |
| 夜间风险 | 误呼叫和漏呼叫均须考虑，不宜把研究装置视为唯一已验证的紧急报警保障 |
| 数据保护 | 研究日志不包含消息正文及家庭准确率；完整网络安全测试和访问控制未核验 |

来源：(Vansteensel et al., 2016, N Engl J Med; Vansteensel et al., 2024, N Engl J Med; Leinders et al., 2026, Sci Rep)。

## 版本演进与复现资料（按需）

- 2016 年论文 Fig. 1 提供装置组成和电极位置；原文列出目标及点击任务各一次运行的数据：[Dryad](https://doi.org/10.5061/dryad.k9f10)。
- 2019 年随访论文 Fig. 2 记录 36 个月任务相关活动及性能。
- 2024 年论文 Fig. 1–2 记录完整使用生命周期及影像比较。
- 2026 年夜间论文 Methods 与 Results 描述日夜差异、离线模型评价及夜间模式。

本轮核验论文所列 Dryad 入口，未下载运行数据或独立复现实验。未取得完整生产级解码代码及临床系统设计文件。

2026 年另有关于 ALS 运动皮层灰质减少与 ECoG-BCI 控制能力关系的跨研究预印本，涉及 UNP 与 CortiCom；本轮仅核验其存在和研究范围，不作为已确认的因果或临床性能结论。(2026, medRxiv, motor cortex grey matter)

## 关键文献与资料

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| (Vansteensel et al., 2016, N Engl J Med) | Vansteensel MJ et al. Fully Implanted Brain–Computer Interface in a Locked-In Patient with ALS. | N Engl J Med 375, 2060–2066 | [10.1056/NEJMoa1608085](https://doi.org/10.1056/NEJMoa1608085)；[PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC5326682/) | 人体原始研究；正文 | Methods、Results、Fig. 1–3；单例，补充材料未全面核验 |
| (Pels et al., 2019, Clin Neurophysiol) | Pels EGM et al. Stability of a chronic implanted brain-computer interface in late-stage amyotrophic lateral sclerosis. | Clin Neurophysiol 130, 1798–1803 | [10.1016/j.clinph.2019.07.020](https://doi.org/10.1016/j.clinph.2019.07.020)；[PubMed](https://pubmed.ncbi.nlm.nih.gov/31401488/) | 同一病例随访；摘要及图注 | 三年控制表现、功率和阻抗；全文访问受限 |
| (Vansteensel et al., 2024, N Engl J Med) | Vansteensel MJ et al. Longevity of a Brain–Computer Interface for Amyotrophic Lateral Sclerosis. | N Engl J Med，2024 | [10.1056/NEJMoa2314598](https://doi.org/10.1056/NEJMoa2314598)；[PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC11395392/) | 人体纵向原始研究；正文 | Methods、Results、Discussion、Fig. 1–2；同一病例，补充不良事件表未复核 |
| (Leinders et al., 2026, Sci Rep) | Leinders S et al. Implanted brain-computer interface functionality during nighttime in late-stage amyotrophic lateral sclerosis. | Sci Rep 16, 14001；2026-03-18 | [10.1038/s41598-026-44228-7](https://doi.org/10.1038/s41598-026-44228-7) | 同一病例原始研究；摘要及正文相关章节 | 夜间信号、离线误触发和专用模式 |
| (Utrecht-BCI Lab, 无日期, Utrecht-Neuroprosthesis) | Utrecht-BCI Lab. Utrecht-Neuroprosthesis. | 研究团队官网 | [项目页](https://utrecht-bci.nl/utrecht-neuroprosthesis/) | 官方研究说明 | 项目定位及后续项目边界 |
| (Utrecht University, 2025, UNP 博士论文摘要) | Fully Implanted Brain-Computer Interface Technology for People with Locked-In Syndrome: Bringing it Home: Results from the Pioneering Utrecht NeuroProsthesis Clinical Trial. | Utrecht University，2025，252 页 | [机构论文记录](https://researchinformation.umcutrecht.nl/en/publications/fully-implanted-brain-computer-interface-technology-for-people-wi/) | 博士论文；机构摘要 | 三名植入参与者；未核验全文及作者字段，不用于总体性能统计 |
| (ClinicalTrials.gg, 2025, UNP 登记转载) | First Study With a Brain Implant to Help Locked-in Patients Communicate at Home. | NCT02224469；转载标注 2025-12-03 更新 | [转载](https://clinicaltrials.gg/study/NCT02224469)；[原始登记](https://clinicaltrials.gov/study/NCT02224469) | 第三方登记转载 | 完成状态及结果发布线索；原始结果表未取得 |
| (2026, medRxiv, motor cortex grey matter) | Association between motor cortex grey matter loss and inability to control an ECoG-based implanted Brain-Computer Interface in ALS. | medRxiv，2026 | [10.64898/2026.06.23.26355654](https://doi.org/10.64898/2026.06.23.26355654) | 预印本；检索正文片段 | 跨 UNP 与 CortiCom 研究线索；作者及正式发表状态待核，不作为定量结论 |
