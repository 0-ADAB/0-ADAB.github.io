---
publish: true
type: system
title: "Blackrock Neurotech MoveAgain 系统"
description: "Blackrock Neurotech 面向瘫痪人群开发的、以犹他电极阵列为核心的植入式脑机接口系统；介绍其公开设计、相关人体研究的证据边界及美国监管状态。"
aliases:
  - "MoveAgain"
  - "MoveAgain Brain Computer Interface (BCI) System"
review_status: needs_review
agent: GPT-6.2
---

# Blackrock Neurotech MoveAgain 系统

> **一句话介绍：** MoveAgain 是 Blackrock Neurotech 面向瘫痪人群开发的植入式脑机接口（Brain–Computer Interface，BCI）医疗器械系统，拟利用脑内电极记录的神经活动解码运动意图，实现对外部辅助设备的控制。(Blackrock Neurotech, 2021, MoveAgain 公告; Blackrock Neurotech, 无日期, Our Tech)

## 快速理解

该系统的主要目标是让运动能力严重受损的人通过神经信号操作外部设备，而不必依赖相应肢体的实际运动。开发方将计算机光标、键盘、移动设备、轮椅及假肢列为预期控制对象，并提出通过无线方式传输信号的设计方向。(Blackrock Neurotech, 2021, MoveAgain 公告)

理解 MoveAgain 时需要区分两类证据：一类是直接描述该具名医疗器械的开发方资料；另一类是采用相关皮层内电极技术的研究系统所取得的人体实验结果。后者支持技术可行性，但不能直接证明 MoveAgain 最终配置的性能或临床有效性。

## 系统身份与设计目标

| 项目 | 已核验信息 |
| --- | --- |
| 正式名称 | MoveAgain Brain Computer Interface (BCI) System |
| 开发主体 | Blackrock Neurotech（原名 Blackrock Microsystems） |
| 技术类别 | 植入式、皮层内脑机接口（intracortical BCI，iBCI）；以犹他电极阵列（Utah Array）为核心 |
| 目标对象 | 瘫痪、运动功能严重受损的人群；正式获准适应证尚未核验 |
| 设计目标 | 改善自主操作外部设备及沟通的能力，减少对照护者的依赖；属于开发目标 |
| 讨论版本 | 2021 年正式公告所描述的系统及截至核验日的官网产品定位；具体型号、硬件修订号和软件版本未取得 |
| 资料核验日期 | 2026-12-07 |

来源：(Blackrock Neurotech, 2021, MoveAgain 公告; Blackrock Neurotech, 无日期, Our Tech; Blackrock Neurotech, 无日期, FAQ)。

### 与相关系统的边界

- **MoveAgain**：本节点的知识对象，是厂商具名开发的临床医疗器械系统。
- **犹他电极阵列（Utah Array）**：植入式微电极硬件，而非完整的 MoveAgain 系统。
- **BrainGate / BrainGate2**：由研究团队开展的人体脑机接口研究及其试验系统。相关研究采用 Blackrock 电极或采集硬件，但不应与 MoveAgain 的商业产品配置视为同一对象。(Simeral et al., 2021, IEEE Trans Biomed Eng; Rubin et al., 2023, Neurology)
- **NeuroPort Cortical Microelectrode Array System**：具有独立美国 510(k) 监管记录的器械，编号 K110010；该记录并非 MoveAgain 的上市许可。(FDA, 2011, K110010)

## 系统架构与关键组成

以下仅描述开发方已明确披露的功能组成。尚未取得足以还原 MoveAgain 产品级完整架构的技术说明书。

| 模块或规格 | 功能／参数及单位 | 对应版本与条件 | 来源 |
| --- | --- | --- | --- |
| 神经接口 | 植入脑内的犹他电极阵列，获取神经活动 | 官网确认的核心技术；具体阵列型号、数量、有效通道数及植入坐标尚未核验 | (Blackrock Neurotech, 无日期, Our Tech) |
| 神经信号采集与解码 | 利用记录的神经活动提取预期运动相关信息 | 2021 年公告的功能级描述；模拟前端、采样率、特征及解码器版本尚未核验 | (Blackrock Neurotech, 2021, MoveAgain 公告) |
| 通信 | 无线信号传输至外部设备的设计方向 | 2021 年公告；无线链路的传输内容、协议、频段及带宽未取得 | (Blackrock Neurotech, 2021, MoveAgain 公告) |
| 外部执行与交互 | 拟支持光标、键盘、移动设备、轮椅和假肢 | 2021 年公布的预期用途；不表示每种设备均已完成产品验证 | (Blackrock Neurotech, 2021, MoveAgain 公告) |

犹他电极阵列是一类由硅基微电极构成的植入式阵列，可用于神经记录和刺激。(Blackrock Neurotech, 无日期, FAQ) 但电极技术具备刺激能力，并不足以证明 MoveAgain 具有皮层刺激或感觉反馈功能。

**尚未核验的产品规格：** 封装及经皮接口形式、是否完全植入、供电和充电方式、处理器位置、设备尺寸、植入寿命、采样和量化参数、实时延迟、输出协议及软件模块接口。相关研究系统中的具体数值不得直接填入上述产品规格。

## 数据与控制流程

依据开发方的公开功能描述，可将 MoveAgain 的预期运行过程概括为：

1. 使用者产生与预期运动相关的神经活动。
2. 植入电极获取神经活动。
3. 解码模块将与运动意图相关的信息转换为可用于控制的信号。
4. 系统通过无线通信与外部设备配合，实现相应操作。

来源：(Blackrock Neurotech, 2021, MoveAgain 公告)。

上述顺序是功能级归纳，不是经核验的物理接线图或软件执行流程。公告未明确解码发生在植入端还是外部计算端，也未明确无线传输的是原始神经信号、处理后的特征或最终控制指令。

目前未取得该产品的校准协议、模型训练流程、在线自适应机制、反馈接口及失效处理逻辑。因此不将它描述为已验证的双向闭环脑机接口，也不指定其采用卡尔曼滤波（Kalman filter）、深度学习（deep learning）或其他具体算法。

## 实际验证与系统性能

### MoveAgain 具名系统的直接证据

开发方公告及官网支持系统定位、核心电极技术和预期控制功能，但本轮未取得明确标识 MoveAgain 具体产品版本、试验对象、实验配置及定量结果的完整人体研究报告。

因此，暂不提供 MoveAgain 的光标控制准确率、信息传输速率、打字速度、轮椅控制成功率、连续工作时间或长期有效性数据。以下人体研究作为相关技术基础单独记录，不作为 MoveAgain 的直接性能指标。

### 相关技术基础：早期皮层内运动意图解码

Hochberg 等人在 2006 年报告一名四肢瘫痪受试者使用试验性神经运动假体的结果。植入初级运动皮层的 96 微电极阵列记录到与预期手部运动相关的神经放电变化；受试者可借助解码后的光标操作模拟电子邮件及设备，并完成假手开合等任务。该受试者脊髓损伤已约 3 年。(Hochberg et al., 2006, Nature)

这项研究是 2021 年 MoveAgain 公告明确引用的早期研究之一。它支持严重运动损伤后皮层内运动相关信号仍可用于辅助设备控制的可行性，不代表 MoveAgain 的硬件规格或产品性能。证据核验范围为论文摘要。

### 相关技术基础：无线皮层内 BCI 的居家研究

Simeral 等人在 2021 年对 BrainGate 研究系统的有线与无线配置进行比较，研究对象为两名四肢瘫痪受试者。两人各植入两块 96 通道阵列，并通过经皮连接座（percutaneous pedestal）连接头部外置无线发射器。(Simeral et al., 2021, IEEE Trans Biomed Eng)

| 项目 | BrainGate 研究配置或结果 |
| --- | --- |
| 电极配置 | 每名受试者两块 96 通道皮层内阵列，共 192 个记录通道；单块阵列为 4 mm × 4 mm |
| 无线采集参数 | 每通道 20 kS/s，12 bit/样本 |
| 对照配置 | 有线采集每通道 30 kS/s，16 bit/样本 |
| 评价任务 | 屏幕目标选择及光标控制；比较有线和无线条件下的通信表现 |
| 功能结果 | 研究报告两种配置的任务通信比特率相当；受试者还使用无线接口操作平板电脑 |
| 延长记录 | 一名受试者在家中完成约 24 小时的双阵列神经信号记录 |

来源：(Simeral et al., 2021, IEEE Trans Biomed Eng)，Methods、Results 及 Fig. 1。

这里的通信比特率是光标任务表现指标，不是无线射频链路的数据传输速率。24 小时记录也不等于 24 小时连续独立控制或单次电池续航。

该研究支持外置无线传输方案在人体研究中的可行性；样本较小，且系统使用经皮连接结构，不能据此确认 MoveAgain 最终产品的结构、无线性能或居家独立使用能力。

## 应用与转化状态

### 目标应用与证据归属

| 应用任务 | 相关证据及边界 |
| --- | --- |
| 计算机与移动设备操作 | MoveAgain 的预期用途；相关 BrainGate 研究已展示光标和移动设备控制，但尚未取得具名产品的定量验证。(Blackrock Neurotech, 2021, MoveAgain 公告; Simeral et al., 2021, IEEE Trans Biomed Eng) |
| 机械假肢或机械臂控制 | 属于产品预期方向；本轮不将早期神经运动假体的实验能力认定为 MoveAgain 产品功能。(Blackrock Neurotech, 2021, MoveAgain 公告; Hochberg et al., 2006, Nature) |
| 轮椅控制 | 厂商列出的预期用途；尚未取得对应产品的任务成功率、避障与安全验证。(Blackrock Neurotech, 2021, MoveAgain 公告) |
| 日常独立性改善 | 属于设计目标；尚未核验该具名系统在日常活动能力、生活质量或照护负担方面的临床效果。(Blackrock Neurotech, 2021, MoveAgain 公告) |

因此，本节点主要涉及辅助设备控制及功能替代，不据此声称修复了受损神经通路或恢复了患者自身肢体的生理运动功能。

### 美国监管与临床转化

- **2021-11-16：** Blackrock Neurotech 公告称美国食品药品监督管理局（Food and Drug Administration，FDA）已授予 MoveAgain 突破性器械认定（Breakthrough Device designation）。这是厂商正式披露的认定信息，本轮未取得 FDA 针对 MoveAgain 的原始认定函。(Blackrock Neurotech, 2021, MoveAgain 公告)
- FDA 的突破性器械计划旨在加快开发、沟通及审评流程。获得认定并不等同于获得上市许可，仍须满足相应安全性和有效性监管要求。(FDA, 2026, Breakthrough Devices Program)
- FDA 数据库显示，独立的 NeuroPort Cortical Microelectrode Array System 于 2011-02-09 获得 K110010 实质等同（substantial equivalence）决定。该记录不能用于推定 MoveAgain 已获准上市。(FDA, 2011, K110010)
- 截至 2026-12-07，厂商官网仍将 MoveAgain 表述为未来推出的医疗器械；本轮在 FDA 突破性器械已获上市许可的公开名单中未找到以 MoveAgain 为名的条目。未取得具名系统上市许可文件，故不将其列为已获 FDA 上市许可的产品。该检索不排除不同名称下的记录或未公开的监管进展。(Blackrock Neurotech, 无日期, Our Tech; Blackrock Neurotech, 无日期, FAQ; FDA, 2026, Breakthrough Devices Program)

### 相关临床研究与家庭使用探索

2022 年 Blackrock Neurotech 与匹兹堡大学康复神经工程实验室（Pitt RNEL）公布合作计划，拟开发精简的居家研究系统、扩大受试者招募和家庭研究范围。该公告区分了研究人员参与的家庭实验与此前有限的参与者自主便携系统使用，不等于确认 MoveAgain 已经商业部署。(Blackrock Neurotech, 2022, Pitt 居家研究合作公告)

BrainGate2 的研究编号为 NCT00912041。加州大学戴维斯分校的研究招募页面说明其目的为取得初步安全性信息并验证四肢瘫痪人群控制辅助设备的可行性。页面于 2026 年 5 月更新，显示正在招募。该研究登记不能作为 MoveAgain 的专属产品试验登记。(UC Davis, 2026, BrainGate2 招募记录)

本轮直接访问 ClinicalTrials.gov 的研究页面时遇到浏览器验证，因此临床试验当前信息以研究机构招募页面及论文中的登记编号为依据。尚未核验 MoveAgain 专属临床试验编号、正式适应证、监管申报阶段或商业交付时间。

## 安全性、可靠性与适用限制

### 相关研究已观察到的安全性结果

Rubin 等人对 BrainGate 可行性研究的中期安全性进行分析。研究纳入 2004—2021 年接受植入的 14 名成年受试者，病因包括脊髓损伤、肌萎缩侧索硬化（amyotrophic lateral sclerosis，ALS）及脑干卒中。其报告结果如下：(Rubin et al., 2023, Neurology)

| 指标 | 研究结果 |
| --- | --- |
| 累计受试者植入时间 | 12,203 人·天（14 人合计） |
| 器械相关不良事件（AE） | 68 起 |
| 器械相关严重不良事件（SAE） | 6 起 |
| 常见事件 | 经皮连接座周围的皮肤刺激或局部不适 |
| 主要严重安全结局 | 未观察到因研究器械导致的死亡、永久性残疾加重或因安全事件必须移除器械；未报告颅内感染 |

来源：(Rubin et al., 2023, Neurology)，Abstract、Results 及 Discussion。

研究作者将该研究归为 IV 类证据（Class IV evidence）。这不是随机对照验证，也不能排除罕见风险。数据属于 BrainGate 研究系统，且不同参与者的植入时间和硬件配置存在差异，不能作为 MoveAgain 产品不良事件发生率或安全性结论。

### MoveAgain 产品级证据缺口

| 待核验事项 | 对适用性的影响 |
| --- | --- |
| 手术及长期植入风险、封装方式和不良事件 | 无法确认具名产品的长期人体安全性 |
| 神经信号长期稳定性与重新校准负担 | 无法确定持续使用性能及所需维护频率 |
| 无线通信中断、供电及失效恢复 | 无法确定长期可用性及外部执行设备的安全响应 |
| 家庭环境适配及辅助设备控制验证 | 无法确认无研究人员协助时的使用条件 |
| 数据存储、访问权限、通信安全和隐私措施 | 无法评价产品具体的数据保护设计 |

上述各项为尚待核验的产品级信息，不是已发生的 MoveAgain 故障或不良事件。FDA 2021 年针对植入式脑机接口的指导文件提出了非临床测试及临床研究设计方面的建议；该文件属于通用监管指导，并不是针对 MoveAgain 的测试结论。(FDA, 2021, Implanted BCI Guidance)

## 关键文献与资料

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| (Blackrock Neurotech, 2021, MoveAgain 公告) | Blackrock Neurotech. 2021. Blackrock Neurotech’s MoveAgain Brain-Computer Interface System Receives Breakthrough Device Designation from the FDA. | 厂商官网新闻稿，2021-11-16 | [官方公告](https://blackrockneurotech.com/insights/blackrock-neurotechs-moveagain-brain-computer-interface-system-receives-breakthrough-device-designation-from-the-fda/) | 开发方正式公告；全文 | 系统名称、目标用途、功能级架构、突破性器械认定的厂商披露；未提供完整产品验证数据。参见公告正文及脚注 1。 |
| (Blackrock Neurotech, 无日期, Our Tech) | Blackrock Neurotech. Our Tech. | 厂商官网技术页面；核验于 2026-12-07 | [Our Tech](https://blackrockneurotech.com/our-tech/) | 开发方技术介绍；网页正文 | Featured technology / The Utah Array 段落明确产品核心电极和开发定位；其他生态产品并非 MoveAgain 已确认组件。 |
| (Blackrock Neurotech, 无日期, FAQ) | Blackrock Neurotech. FAQ. | 厂商官网；核验于 2026-12-07 | [FAQ](https://blackrockneurotech.com/faq/) | 开发方说明；网页正文 | What is the Utah Array 与 What is Blackrock's Clinical System 两项，支持阵列基本结构和产品定位；不是产品说明书。 |
| (FDA, 2026, Breakthrough Devices Program) | U.S. Food and Drug Administration. Breakthrough Devices Program. | FDA 官网；含截至 2026 年第三财季数据，核验于 2026-12-07 | [FDA 突破性器械计划](https://www.fda.gov/medical-devices/how-study-and-market-your-device/breakthrough-devices-program) | 监管机构正式说明；网页正文 | 计划性质、审评流程、公开披露规则及已获上市许可名单；不是 MoveAgain 的认定函或上市许可。 |
| (FDA, 2011, K110010) | U.S. Food and Drug Administration. 2011. 510(k) Premarket Notification: NeuroPort Cortical Microelectrode Array System. | K110010；决定日期 2011-02-09 | [FDA 数据库记录](https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K110010) | 监管数据库记录 | 核验器械名称、申请人及实质等同决定；不适用于推定 MoveAgain 的监管状态。 |
| (Hochberg et al., 2006, Nature) | Hochberg LR et al. 2006. Neuronal ensemble control of prosthetic devices by a human with tetraplegia. | Nature, 442(7099), 164–171 | [DOI: 10.1038/nature04970](https://doi.org/10.1038/nature04970)；[PubMed](https://pubmed.ncbi.nlm.nih.gov/16838014/) | 人体原始研究；摘要 | 厂商公告引用的早期研究；支持单名受试者的神经运动假体可行性，不是 MoveAgain 产品试验。 |
| (Simeral et al., 2021, IEEE Trans Biomed Eng) | Simeral JD et al. 2021. Home Use of a Percutaneous Wireless Intracortical Brain-Computer Interface by Individuals With Tetraplegia. | IEEE Transactions on Biomedical Engineering, 68(7), 2313–2325 | [DOI: 10.1109/TBME.2021.3069119](https://doi.org/10.1109/TBME.2021.3069119)；[PMC 全文](https://pmc.ncbi.nlm.nih.gov/articles/PMC8218873/) | 人体原始研究；全文相关章节 | Methods、Results、Fig. 1：无线及有线配置、两名受试者任务和延长记录。仅支持该 BrainGate 研究系统。 |
| (Rubin et al., 2023, Neurology) | Rubin DB et al. 2023. Interim Safety Profile From the Feasibility Study of the BrainGate Neural Interface System. | Neurology, 100(11), e1177–e1192 | [DOI: 10.1212/WNL.0000000000201707](https://doi.org/10.1212/WNL.0000000000201707)；[PMC 全文](https://pmc.ncbi.nlm.nih.gov/articles/PMC10074470/) | 人体可行性研究中期安全性分析；全文相关章节 | Abstract、Results、Discussion：14 名参与者及安全性结局；作者评为 Class IV 证据，不支持 MoveAgain 的直接安全性结论。 |
| (Blackrock Neurotech, 2022, Pitt 居家研究合作公告) | Blackrock Neurotech. 2022. Blackrock Neurotech and University of Pittsburgh to Expand Reach of Brain-Computer Interface Trials with In-Home System. | 厂商官网新闻稿，2022-06-21 | [合作公告](https://blackrockneurotech.com/insights/blackrock-neurotech-and-university-of-pittsburgh-to-expand-reach-of-brain-computer-interface-trials-with-in-home-system/) | 开发方合作公告；网页正文 | 居家研究扩展计划及既往便携研究背景；不代表具名产品上市或计划已经全部实施。 |
| (UC Davis, 2026, BrainGate2 招募记录) | University of California, Davis. BrainGate2: Feasibility Study of an Intracortical Neural Interface System for Persons With Tetraplegia. | 研究机构临床试验招募页面；NCT00912041，更新于 2026 年 5 月 | [UC Davis 招募记录](https://clinicaltrials.ucdavis.edu/trial/NCT00912041)；[ClinicalTrials.gov 登记入口](https://clinicaltrials.gov/study/NCT00912041) | 研究机构试验记录；网页正文 | 核验研究目的、编号及招募状态；直接访问注册平台受浏览器验证限制；并非 MoveAgain 专属试验。 |
| (FDA, 2021, Implanted BCI Guidance) | U.S. Food and Drug Administration. 2021. Implanted Brain-Computer Interface (BCI) Devices for Patients with Paralysis or Amputation – Non-clinical Testing and Clinical Considerations. | FDA/CDRH 最终指导文件，2021 年 5 月；FDA-2014-N-1130 | [FDA 指导文件网页](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/implanted-brain-computer-interface-bci-devices-patients-paralysis-or-amputation-non-clinical-testing) | 监管指导；核验官网说明 | 支持植入式 BCI 非临床测试、临床可行性与关键性研究设计的通用监管背景；未据此推定 MoveAgain 已通过具体测试。 |
