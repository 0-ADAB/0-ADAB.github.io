---
publish: true
type: system
title: "Paradromics Connexus 脑机接口系统"
description: "Paradromics Connexus 全植入式皮层内微电极脑机接口的系统组成、神经解码、动物长期记录、人体言语通信及 Connect-One 临床转化证据。"
aliases:
  - "Connexus BCI"
  - "Connexus Brain-Computer Interface"
  - "Connexus Direct Data Interface"
review_status: needs_review
agent: GPT-6.2
---

# Paradromics Connexus 脑机接口系统

> **一句话介绍：** Connexus 是 Paradromics 开发的全植入式无线皮层内脑机接口（intracortical brain–computer interface，iBCI），通过穿透皮层的微电极记录神经活动，由体外计算系统解码言语相关信息及设备控制意图，目前主要用于严重运动障碍者的辅助通信临床研究。(Paradromics, 无日期, Connexus; University of Michigan Health, 2026, 首例长期植入)

## 快速理解

Connexus 的脑部接口由密集微电极组成，记录邻近神经元群体的电活动；脑部组件通过体内连接线接入胸部皮下收发器，随后通过完整皮肤将数据传输至体外接收器和计算设备。系统试图将使用者尝试说话时产生的神经活动转换为文字或合成语音。(Paradromics, 无日期, Connexus; Paradromics, 无日期, Connect-One)

它采用皮层内穿透式记录，而不是皮层表面 ECoG 或血管内记录。全植入指长期留置的神经接口及电子组件不需要经皮连接口，并不意味着计算、供电、通信及用户交互的全部组件均位于体内；胸前接收装置与体外计算设备仍是公开临床架构的一部分。

## 系统身份与设计目标

| 项目 | 已核验内容 |
| --- | --- |
| 开发主体 | Paradromics Inc. |
| 系统名称 | Connexus Brain-Computer Interface（Connexus BCI）；早期亦使用 Connexus Direct Data Interface 名称 |
| 神经接口类别 | 穿透式皮层内微电极阵列 |
| 临床研究目标 | 言语与语言相关活动解码、合成语音、文字通信及计算设备控制 |
| 目标对象 | 严重自主运动能力受损、存在明显言语障碍的人群 |
| 对应人体研究 | Connect-One Early Feasibility Study，NCT07357428 |
| 本节点范围 | 2025 年临时人体记录、2026 年长期人体植入研究及相关临床前证据 |
| 核验日期 | 2026-12-07 |

来源：(Paradromics, 无日期, Connexus; UC Health, 无日期, Connect-One 登记; University of Michigan Health, 2026, 首例长期植入)。

### 与相关研究及产品的边界

- Connexus：本节点讨论的临床研究器械系统。
- Cortical Module：植入脑部的记录组件，并非完整系统。
- Argo：Paradromics 团队发表的早期大规模神经记录平台，使用微导线阵列与 CMOS 电子器件；其规格及动物数据不能直接归属于人体 Connexus。(Sahasrabuddhe et al., 2021, J Neural Eng)
- Connect-One：临床研究名称，不是植入器件型号。
- Convey：厂商面向使用者的通信与计算机控制系统，2026 年临床方案扩展公告中明确提及；不能将未来兼容设备清单视为已验证功能。(Paradromics, 2026, 个人设备扩展)
- Tempo：官网另外列出的研发管线产品，不纳入本节点的 Connexus 人体配置。

本节点以可核验临床配置为核心。早期技术平台的模块扩展能力、理论通道数和宣传性性能比较不作为临床系统的既定规格。

## 系统架构与关键组成

| 模块或规格 | 功能／参数及单位 | 对应版本与条件 | 来源 |
| --- | --- | --- | --- |
| 脑部接口 | 421 个微电极 | 官网及 2026 年临床机构公开的 Connexus 器件配置 | (Paradromics, 无日期, Connexus; University of Michigan Health, 2026, 首例长期植入) |
| 电极记录深度 | 约 1.5 mm | 当前官网描述；临床前研究亦采用此深度 | (Paradromics, 无日期, Connexus; Paradromics, 2025, 临床前研究) |
| 电极直径 | 约 40 μm | 厂商描述的羊听觉皮层研究模块，不推定所有人体电极修订版尺寸一致 | (Paradromics, 2025, 临床前研究) |
| 电极间距 | 300 μm | 2025 年 SONIC 临床前工程分析配置 | (Paradromics, 无日期, SfN Part 2) |
| 脑部封装 | 气密封装设计 | 厂商产品说明；不等同于已证实十年人体可靠性 | (Paradromics, 无日期, Connexus) |
| 体内互连 | 柔性连接线（Extension Lead） | 脑部接口与胸部电子组件之间 | (Paradromics, 无日期, Connexus; Paradromics, 2025, 临床前研究) |
| 植入式收发器 | Internal Transceiver，胸部皮下放置 | 2026 年人体研究架构 | (University of Michigan Health, 2026, 首例长期植入) |
| 体外接收器 | 胸前佩戴的接收组件，连接外部计算机 | Connect-One 招募说明 | (Paradromics, 无日期, Connect-One) |
| 解码与交互 | 将言语相关神经活动转换为文字及合成声音；Convey 提供用户交互 | 对应 2026 年人体研究展示及软件扩展公告 | (Paradromics, 2026, 实时言语; Paradromics, 2026, 个人设备扩展) |

微电极数不等于成功分离的单神经元数，也不等于实际有效记录通道数。SONIC 工程分析中报告了 420 个电极的通道删减实验；该研究的分析分母与临床器件标称的 421 个电极应分别保留，未核验两者差一的具体原因。

公开资料尚不足以统一确定临床版本的 ADC 位数、逐通道采样率、有效通道比例、无线协议及吞吐量、具体供电方式及功耗、热管理、完整模型架构、外部计算机型号和端到端延迟。因此不引用 Argo 的采样参数或其他研究系统的指标填补上述信息。

## 数据与控制流程

### 言语与计算机交互

依据官网及临床展示，可将功能关系归纳如下：

```mermaid
flowchart TD
    A["Attempted speech"] --> B["Intracortical microelectrodes"]
    B --> C["Cortical module"]
    C --> D["Implanted extension lead"]
    D --> E["Chest transceiver"]
    E --> F["External receiver"]
    F --> G["Neural decoding on external computer"]
    G --> H["Text and synthesized speech"]
    G --> I["Computer control: study target"]
    H --> J["Visual and auditory feedback"]
    J --> A
```

图为功能级归纳，不是物理电路图。文字与合成语音有首例人体展示；计算机控制属于临床研究目标，不能从言语展示推定已完成所有控制任务。(Paradromics, 无日期, Connexus; Paradromics, 2026, 实时言语; UC Health, 无日期, Connect-One 登记)

临床前研究公开了对神经尖峰频段进行滤波并计算阈值跨越事件的特征提取示例。多个通道的时间序列可进入后续模型分析；阈值跨越不是对每个神经元进行可靠身份识别的同义词。(Paradromics, 2025, 临床前研究) 本轮未取得完整临床解码算法，不能将临床前特征管线直接认定为首例言语系统的唯一实现。

2026 年 9 月厂商报告在首例参与者中观察到尝试说话和想象说话相关的不同神经活动模式。两类活动的区别具有研究价值，但观察到可区分模式不等于已经验证任意内心言语的准确解码。原报告也未明确自由交流展示中各类任务条件及独立统计结果。(Paradromics, 2026, 实时言语)

视觉文字与合成语音构成外部反馈。尚无本轮取得的直接证据表明这一临床实现能够通过皮层刺激向使用者写入人工感觉，不将其描述为已经验证的双向皮层接口。

## 实际验证与系统性能

### 2020—2021 年：相关微导线技术及 Argo 研究平台

Obaid 等发表于 Science Advances 的研究展示微导线阵列与 CMOS 读出芯片的集成方法，为可扩展神经电活动采集提供技术基础。(Obaid et al., 2020, Sci Adv)

Sahasrabuddhe 等在 Argo 原始研究中报告：

| 指标 | Argo 研究平台结果 |
| --- | --- |
| 设计支持的同时记录通道 | 65,536 |
| 每通道采样率 | 32 kHz |
| 量化精度 | 12 bit |
| 大鼠皮层记录 | 791 个神经元的尖峰活动 |
| 羊皮层记录 | 超过 30,000 通道的皮层表面局部场电位 |

来源：(Sahasrabuddhe et al., 2021, J Neural Eng)，Abstract、Fig. 1。

Argo 使用光学数据链路及外部记录服务器，适配固定头部的实验环境。最大设计容量、实际动物记录通道和神经元数量是三个不同指标。大鼠穿透式记录与羊皮层表面记录也不是相同实验条件。上述数据不是人体 Connexus 的规格或性能；论文披露多数作者与 Paradromics 或合作电路公司存在雇佣、顾问等利益关系。

### 2025—2026 年：羊模型长期记录

厂商 2025 年 6 月公开临床前研究说明，并于 2026 年 10 月 8 日再次披露长期记录结果。须分开记录两组研究：

| 研究配置 | 样本 | 报告观察 |
| --- | --- | --- |
| 代表性脑部电极模块的研发测试 | 2 只羊 | 超过四年随访；报告尖峰信噪比稳定，未观察到阵列迁移，仍可解码声刺激相关活动 |
| 脑部模块、连接线与植入式收发器组成的完整系统 | 6 只羊 | 初始前瞻性研究 26 周、累计超过 6,100 设备活动小时；延长研究报告接近两年的记录稳定性 |

来源：(Paradromics, 2025, 临床前研究; Paradromics, 2026, 四年耐久性公告)。

动物研究使用听觉皮层及声刺激范式，不是人类自主言语通信。四年观察对应代表性电极模块，不应描述为六只羊的完整系统均已连续运行四年。不同动物的观察时长及终止点可能不同；2025 年材料明确部分动物为预定安全性或组织病理评价进行了终末记录。本轮未取得完整个体级数据及同行评议研究报告。

### 2025 年：SONIC 信息传输率工程评价

厂商在 SfN 2025 工程研究说明中介绍基于羊模型的 SONIC 评价框架，报告：

| 指标 | 报告值 |
| --- | --- |
| 信息传输率（information transfer rate，ITR） | 超过 200 bit/s |
| 对应一组报告的内部延迟（intrinsic delay） | 56 ms |
| 低延迟设置 | 6 ms 时仍超过 100 bit/s |
| 电极删减分析 | 从 1 至 420 个电极，ITR 随纳入电极增加而提高 |

来源：(Paradromics, 无日期, SfN Part 2)，Fig. 2–3。

这些数字属于临床前特定感觉刺激解码及工程评价，不能等同于无线数据链路速率、人体光标选择任务的信息率、实际文字通信速度或言语输出端到端延迟。尤其不能直接与 Neuralink 网格点击 BPS、BrainGate 手写字符速度等比较。厂商亦明确该评价结果不能直接推广至其他应用。

本轮取得厂商工程说明及其图文信息，未完成对应预印本、会议海报、ITR 估计公式、数据切分和统计不确定性的独立复核，不采用厂商关于其他系统倍数优势的宣传性结论。

### 2025 年：首次临时人体记录

2025 年 6 月 2 日厂商公告，研究团队在一名接受癫痫相关手术的患者中临时放置 Connexus 进行记录，并完整移除器件，整个放置、记录及移除过程据报告不足 20 分钟。(Paradromics, 2025, 首次人体记录)

密歇根大学医学中心后续公告也确认此前临时植入记录的存在。(University of Michigan Health, 2026, 首例长期植入) 该研究验证短时人体记录和操作可行性，不是长期人体植入、居家通信或临床疗效验证。本轮未取得该事件的完整人体电生理研究论文及不良事件表。

### 2026 年：Connect-One 首例长期人体植入与实时通信

2026 年 6 月 17 日，密歇根大学医学中心与厂商公布 Connect-One 首名参与者已接受植入。患者因运动神经元疾病而存在明显言语障碍。医院报告的器件为 421 微电极配置。(University of Michigan Health, 2026, 首例长期植入)

2026 年 9 月 14 日，厂商进一步报告首例参与者使用系统进行实时文字及合成语音通信：

| 已报告事实 | 证据边界 |
| --- | --- |
| 自主选择表达内容 | 区别于研究人员给定句子的复制任务 |
| 回答开放式问题 | 表明存在自由表达的人体展示 |
| 与家人通话 | 展示合成语音的具体交互用途 |
| 示例句正确输出 | 个别展示句的结果，不是总体单词错误率 |
| 尝试说话与想象说话的神经活动模式 | 厂商报告可观察到不同模式；未核验两类任务的独立解码性能 |

来源：(Paradromics, 2026, 实时言语)。

首名参与者仍保留有限言语能力，不应将其描述为完全闭锁或完全不能发声者。厂商未在该公告中提供可用于独立计算的总体单词错误率（WER）、词汇规模、词/分钟、全部测试句数、训练量、端到端延迟及长期家庭自主使用统计。因此保留定性功能验证，不以个别正确句推定 100% 总体准确率。

截至核验日，本轮未取得 Connect-One 完整同行评议人体结果及队列安全性报告。

## 应用与转化状态

| 应用方向 | 当前证据 |
| --- | --- |
| 文字及语音通信 | 首名人体参与者已有实时输出展示，主要依据厂商公告 |
| 电话等数字交流 | 已披露与家人通话的实例 |
| 个人计算设备控制 | Connect-One 研究目标；2026 年研究方案扩大兼容个人设备的评价范围 |
| 机械假肢、感觉反馈及其他神经功能 | 研发方向；本轮未取得人体 Connexus 对应功能验证 |

来源：(Paradromics, 2026, 实时言语; Paradromics, 2026, 个人设备扩展; UC Health, 无日期, Connect-One 登记)。

此处的言语恢复指辅助设备生成通信输出，不表示发声肌肉或受损神经通路已经修复。

### Connect-One 临床研究

| 项目 | 已核验信息 |
| --- | --- |
| 注册编号 | NCT07357428 |
| 研究类型 | 早期可行性研究（Early Feasibility Study，EFS） |
| 研究目的 | 初步安全性、言语辅助通信及计算机控制 |
| 研究地区 | 美国 |
| 临床中心 | UC Davis Health、Mass General Brigham、University of Michigan Health |
| 初始招募计划 | 2025 年 11 月公告计划首先纳入两名参与者，不是最终样本数或完成数量 |
| 随访 | 研究页面描述六年研究支持；登记检索摘要列出最长六年器械相关不良事件评价 |
| 研究时间 | UC Health 登记页面显示 2026 年 3 月开始，预计 2032 年 1 月结束；属于登记时间，不是全部植入时间 |

来源：(Paradromics, 2025, IDE 公告; UC Health, 无日期, Connect-One 登记; ClinicalTrials.gov, 2026, Connect-One 检索记录; Paradromics, 无日期, Connect-One)。

直接访问 ClinicalTrials.gov 完整记录时遇到浏览器验证，本轮使用登记检索摘要及 UC Health 的研究页面核对，不声称已复核当前完整登记、方案历史、所有纳排标准或终点。具体实际人数与随访结果仍待直接核验。

### 美国监管及最新研究进展

| 日期 | 事件及边界 |
| --- | --- |
| 2025-11-20 | 厂商宣布 FDA 给予 Connect-One 研究器械豁免（IDE）许可；医院 2026 年公告交叉确认 2025 年 11 月获准 |
| 2026-08-26 | 厂商报告获得研究方案扩展许可，可按约定测试及部署流程纳入兼容个人计算设备 |
| 2026-10-26 | 厂商报告获准取消原四小时居住距离限制，扩大美国研究招募地域；仍须满足研究评估及随访条件 |
| 2026-11-23 | 厂商宣布与 NVIDIA 合作，将 Holoscan 和边缘计算纳入后续开发技术栈；不是已验证的临床配置或人体性能提升 |

来源：(Paradromics, 2025, IDE 公告; University of Michigan Health, 2026, 首例长期植入; Paradromics, 2026, 个人设备扩展; Paradromics, 2026, 全国招募扩展; Paradromics, 2026, NVIDIA 合作)。

核验时厂商招募网页仍列出四小时距离要求，而日期明确的 2026-10-26 新闻稿披露了该限制已获准取消。两处信息存在更新不同步，故本节点保留差异，以较新公告描述方案变更，不推定各临床中心已完成实际招募流程调整。

IDE 许可和研究方案修改许可均不等同于商业上市许可。厂商招募页与医院公告明确该器械在美国仅限研究使用；本轮未取得 Connexus 完整系统上市授权文件。不将计划应用、公司合作或研究批准描述为临床常规部署。

## 安全性、可靠性与适用限制

### 目前可确认的观察

临时人体记录的不足 20 分钟操作及完整移除是一次短时可行性观察；动物研究提供代表性电极长期记录及完整系统延长测试的初步证据。两类结果均不能代替长期人体植入后的系统性安全评价。(Paradromics, 2025, 首次人体记录; Paradromics, 2025, 临床前研究; Paradromics, 2026, 四年耐久性公告)

厂商将超过十年的稳定神经记录作为产品设计目标。(Paradromics, 无日期, Connexus) 该目标不是已测得的十年人体使用寿命，也不是已证实无需更换或维修的保证。

### 尚待核验事项

| 事项 | 证据边界 |
| --- | --- |
| 神经外科及组织风险 | 涉及皮层穿透、体内连线及胸部植入；人体手术相关感染、出血等事件率尚未取得 |
| 长期记录 | 动物尖峰信噪比的稳定不能直接外推到人类疾病进展及长期解码表现 |
| 封装和连接可靠性 | 厂商描述气密设计及长期动物实验；人体导线失效、封装退化和更换率未取得 |
| 临床不良事件 | 尚未取得完整 AE／SAE 分类、分母、观察人时、器械归因及取出记录 |
| 解码与使用条件 | 未取得重校准频率、误输出率、故障恢复、日常设置协助及长期居家可用性统计 |
| 无线与电源 | 临床系统详细供电、无线故障率和热安全试验数据尚未核验 |
| 隐私与数据安全 | 未取得神经数据访问控制、加密及网络安全测试细节 |
| 使用人群 | 首例仍有残余言语能力；不能将该结果推广至所有 ALS、脑干卒中或完全闭锁患者 |

未取得不良事件报告不等于没有发生不良事件。上述风险中，外科侵入性属于系统设计事实；其余未经完整数据确认的具体事件率及失效模式均保留为待核验项。

## 版本演进与复现资料（按需）

| 年份 | 事件或研究实现 |
| --- | --- |
| 2020 | 微导线阵列与 CMOS 芯片集成的正式研究 |
| 2021 | Argo 大规模动物神经记录研究 |
| 2025 | 临床前长期研究披露、首次临时人体记录、Connect-One 获 IDE 许可 |
| 2026 | 首例长期人体植入、实时言语展示、方案扩展及动物长期耐久性披露 |

这些事件不是完整硬件修订记录。可核验资料入口包括：

- [微导线技术研究](https://doi.org/10.1126/sciadv.aay2789)
- [Argo 公开全文](https://pmc.ncbi.nlm.nih.gov/articles/PMC8607496/)
- [Connexus 官网架构](https://paradromics.com/connexus/)
- [临床前研究图文说明](https://paradromics.com/blog/preclinical-research/)
- [SONIC 工程评价说明](https://paradromics.com/blog/paradromics-sfn-part-2/)
- [Connect-One 临床登记](https://clinicaltrials.gov/study/NCT07357428)

本轮未获得生产级器件设计文件、人体原始神经记录、完整解码器代码或临床性能评价数据，未独立复现实验。Argo 及微导线相关论文不是现行临床 Connexus 的完整复现方案。

## 关键文献与资料

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| (Obaid et al., 2020, Sci Adv) | Obaid A et al. Massively parallel microwire arrays integrated with CMOS chips for neural recording. | Sci Adv 6(12), eaay2789 | [10.1126/sciadv.aay2789](https://doi.org/10.1126/sciadv.aay2789) | 原始技术研究；公开全文检索片段 | 微导线与 CMOS 集成；非临床 Connexus 性能 |
| (Sahasrabuddhe et al., 2021, J Neural Eng) | Sahasrabuddhe K et al. The Argo: a high channel count recording system for neural recording in vivo. | J Neural Eng 18(1), 015002 | [10.1088/1741-2552/abd0ce](https://doi.org/10.1088/1741-2552/abd0ce)；[PubMed](https://pubmed.ncbi.nlm.nih.gov/33624614/) | 原始工程及动物研究；摘要、图注 | Argo 容量、采样率和动物记录；利益关系披露 |
| (Paradromics, 无日期, Connexus) | Paradromics. Connexus Brain-Computer Interface. | 官网；核验 2026-12-07 | [产品页](https://paradromics.com/connexus/) | 开发方技术说明；正文 | 421 电极、深度、植入组件及设计目标；非完整规格书 |
| (Paradromics, 无日期, Connect-One) | Paradromics. Connect-One Clinical Study. | 官网；核验 2026-12-07 | [研究页面](https://paradromics.com/clinical-study/) | 厂商招募说明；正文 | 体外接收、研究用途、随访；地理要求与较新公告存在差异 |
| (Paradromics, 2025, 临床前研究) | Paradromics. Preclinical Research. | 官网研究说明，2025-06-05 | [研究原文](https://paradromics.com/blog/preclinical-research/) | 厂商动物研究图文报告 | 两组动物研究、特征及记录；未全面复核原始统计 |
| (Paradromics, 无日期, SfN Part 2) | Paradromics. Paradromics at SfN 2025 – Part 2. | 官网工程报告；对应 SfN 2025 | [工程说明](https://paradromics.com/blog/paradromics-sfn-part-2/) | 厂商会议研究说明；正文及图注 | SONIC、ITR、内部延迟、420 电极分析；非人体性能 |
| (Paradromics, 2025, 首次人体记录) | Paradromics Completes First-In-Human Recording with the Connexus Brain-Computer Interface. | 2025-06-02 | [公告](https://paradromics.com/news/paradromics-completes-first-in-human-recording-with-the-connexus-brain-computer-interface/) | 厂商人体研究公告；正文 | 临时记录与移除；非长期人体研究 |
| (Paradromics, 2025, IDE 公告) | Paradromics Receives FDA Approval for the Connect-One Clinical Study with the Connexus Brain-Computer Interface. | 2025-11-20 | [公告](https://paradromics.com/news/paradromics-receives-fda-approval-for-the-connect-one-clinical-study-with-the-connexus-brain-computer-interface/) | 厂商监管公告；正文 | IDE、初始两人计划、临床中心；非原始许可函 |
| (UC Health, 无日期, Connect-One 登记) | University of California Health. Paradromics – Connexus Brain-Computer Interface. | NCT07357428；核验 2026-12-07 | [临床研究页](https://clinicaltrials.ucbraid.org/trial/NCT07357428) | 临床机构登记页面；正文 | 研究目的、计划时间及对象；非结果 |
| (ClinicalTrials.gov, 2026, Connect-One 检索记录) | Connect-One: Early Feasibility Study of Connexus Brain-Computer Interface (BCI) to Provide Human Connection Through Communication. | NCT07357428；检索记录标注 2026-04-14 更新 | [登记](https://clinicaltrials.gov/study/NCT07357428) | 官方登记检索摘要；直接访问受验证限制 | 长期安全性评价期限及研究目的；未取得完整登记 |
| (University of Michigan Health, 2026, 首例长期植入) | Fromson N. University of Michigan implants first-in-human Paradromics wireless brain-computer interface, designed to restore communication. | 医院官网，2026-06-17 | [医院公告](https://www.uofmhealth.org/news-release/university-michigan-implants-first-human-paradromics-wireless-brain-computer-interface-designed) | 临床机构正式说明；正文 | 首例长期植入、421 电极、胸部收发器、IDE；非完整研究结果 |
| (Paradromics, 2026, 个人设备扩展) | Paradromics Receives FDA Approval to Expand BCI Access to Personal Computing Devices in Connect-One Clinical Study. | 2026-08-26 | [公告](https://paradromics.com/news/paradromics-receives-fda-approval-to-expand-bci-access-to-personal-computing-devices-in-connect-one-clinical-study/) | 厂商研究方案变更公告；正文 | Convey、兼容设备测试及部署路径 |
| (Paradromics, 2026, 实时言语) | Paradromics Achieves Real-Time Speech with Connexus Brain-Computer Interface. | 2026-09-14 | [公告](https://paradromics.com/news/paradromics-achieves-real-time-speech-connexus-brain-computer-interface/) | 厂商首例人体功能报告；正文 | 自由表达、合成语音及不同神经活动模式；缺乏总体定量指标 |
| (Paradromics, 2026, 四年耐久性公告) | Paradromics Demonstrates Four Years of Stable Neural Recording in Major Brain-Computer Interface Durability Milestone. | 2026-10-08 | [公告](https://paradromics.com/news/paradromics-demonstrates-four-years-of-stable-neural-recording-in-major-brain-computer-interface-durability-milestone/) | 厂商动物研究进展；正文 | 两只羊代表性模块及六只羊完整系统的观察；非人体耐久性 |
| (Paradromics, 2026, 全国招募扩展) | Paradromics Receives FDA Approval to Expand Connexus Brain-Computer Interface Clinical Study Recruitment Nationwide. | 2026-10-26 | [公告](https://paradromics.com/news/paradromics-receives-fda-approval-to-expand-connexus-brain-computer-interface-clinical-study-recruitment-nationwide/) | 厂商研究方案变更公告；正文 | 地理限制取消；未取得 FDA 原始文件 |
| (Paradromics, 2026, NVIDIA 合作) | Paradromics Advances High-Performance AI Computing for Brain-Computer Interfaces with NVIDIA. | 2026-11-23 | [公告](https://paradromics.com/news/paradromics-advances-high-performance-ai-computing-for-brain-computer-interfaces-with-nvidia/) | 厂商合作公告；公开说明 | 后续计算技术栈计划；非已验证临床性能 |
