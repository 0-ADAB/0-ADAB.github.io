---
publish: true
type: system
title: "Benabid 等 2019 全身外骨骼脑控研究实现"
description: "采用双侧无线硬膜外皮层脑电记录、在线神经解码及 EMY 四肢外骨骼，在四肢瘫痪受试者中验证多自由度上肢控制与悬吊辅助步行的研究系统。"
aliases: []
review_status: needs_review
agent: GPT-6.2
---

# Benabid 等 2019 全身外骨骼脑控研究实现

> **一句话介绍：** 该系统通过双侧植入式无线硬膜外皮层脑电图（epidural electrocorticography，epidural ECoG）记录运动相关脑活动，实时控制虚拟化身或四肢电动外骨骼，在一名颈髓损伤导致四肢瘫痪的受试者中验证多维上肢运动及悬吊辅助步行的可行性 (Benabid et al., 2019, Lancet Neurol)。

## 快速理解

系统将受试者的运动意图转换为外骨骼控制指令，由机械执行器辅助肢体运动。上肢任务采用连续空间运动控制，下肢步行则采用脑控开关触发预设步态程序。两种控制方式并不等价：前者涉及多维连续解码，后者并非逐关节连续解码。该系统属于运动功能代偿型脑机接口（brain-computer interface，BCI），不是直接修复脊髓损伤的治疗技术 (Benabid et al., 2019, Lancet Neurol，Methods、Discussion)。

## 系统身份与设计目标

- **研究实现：** 2019 年 Benabid 等报告的无线硬膜外脑机接口与四肢外骨骼集成系统。节点标题为描述性名称，不是正式商品名。
- **开发主体：** 法国 Clinatec 研究中心、法国原子能和替代能源委员会（CEA）所属 Leti 与 List 研究团队、格勒诺布尔大学及格勒诺布尔大学医院（CHU Grenoble Alpes）等。
- **关键设备：** WIMAGINE 植入式记录器与 EMY（Enhancing MobiliTY）电动外骨骼。前者是神经信号采集器件，后者是机械执行装置，均不能单独代表完整脑控系统。
- **研究背景：** 论文所述临床试验登记号 NCT02550522；目标包括评估安全性、长期耐受性及潜在运动代偿价值。
- **版本边界：** 本节点限定于 2019 年论文报告的配置及阶段性实验结果，不纳入后续 WIMAGINE 系统或其他外骨骼版本。资料核验日期：2026-12-08。

来源：(Benabid et al., 2019, Lancet Neurol，Introduction、Methods；CEA, 2019, BCI Project)。

## 系统架构与关键组成

| 模块或规格 | 功能／参数及单位 | 对应版本与条件 | 来源 |
| --- | --- | --- | --- |
| WIMAGINE 记录器 | 左右半球各植入一台；每台含 64 枚记录电极和 5 枚参考电极 | 硬膜外、上肢感觉运动皮层区域 | (Benabid et al., 2019, Lancet Neurol)，Materials、Fig. 1 |
| 有效记录配置 | 每台使用 32 个记录触点，采样率 586 Hz；双侧共 64 个采集通道 | 无线链路带宽限制 | 同上 |
| 电极及封装 | 铂铱合金记录电极，直径 2 mm，间距 4–4.5 mm；钛壳直径 50 mm、厚 7–12 mm | 单台植入体规格 | 同上 |
| 无线传输及供电 | 数据无线频段 402–405 MHz；链路速率不超过 250 kb/s；13.56 MHz 感应供电 | 头戴外部天线配合植入体运行 | 同上 |
| EMY 外骨骼 | 质量 65 kg，14 个关节及 14 个电动驱动自由度（degree of freedom，DoF） | 2019 年研究原型；机械自由度并非脑控维度 | 同上 |
| 计算及控制 | 背负式计算站、外骨骼控制器及自适应脑信号解码软件（Adaptive Brain Signal Decoder，ABSD） | 在线解码；控制指令更新率 10 Hz | (Benabid et al., 2019, Lancet Neurol)，Materials、Figs. 2–3 |
| 虚拟化身（avatar） | 虚拟运动执行及训练 | 研究人员参与的居家实验 | (Benabid et al., 2019, Lancet Neurol)，Procedures、Results |
| 悬吊装置 | 顶部悬吊系统提供步行所需支撑 | 实体外骨骼步行实验；不具备自主平衡行走 | (Benabid et al., 2019, Lancet Neurol)，Fig. 1、Discussion |

电极位于硬膜外，不穿入皮层组织，但植入仍需颅脑手术。记录器全植入与数据无线传输，不意味着完整系统无外部设备。实际配置仍需要外部天线、计算装置及相应执行器。来源同上。

## 数据与控制流程

### 神经接口与在线解码

术前结合功能磁共振成像（functional magnetic resonance imaging，fMRI）与脑磁图（magnetoencephalography，MEG）定位运动相关皮层。植入体主要覆盖双侧上肢感觉运动区，而非纵裂内的下肢主要皮层代表区 (Benabid et al., 2019, Lancet Neurol，Fig. 4)。

无线记录信号由外部计算设备实时处理。初期采用递归指数加权多路偏最小二乘回归（recursive exponentially weighted n-way partial least squares，REW-NPLS）；后续引入马尔可夫切换线性模型（Markov switching linear model，MSLM），以改善静息状态处理和多维控制稳定性。算法根据运动意图概率决定相应维度是否激活，允许受试者自主选择可用运动维度 (Benabid et al., 2019, Lancet Neurol，Materials、Fig. 5)。

### 上下肢执行路径

| 控制路径 | 解码输出及执行方式 |
| --- | --- |
| 上肢 | 空间平移及旋转增量，每 100 ms 发送至机械控制器，转换为电机指令 |
| 下肢 | 脑控开关触发步态程序；实体步行依赖悬吊系统 |
| 虚拟任务 | 通过屏幕呈现虚拟化身运动，用于训练和评价 |

来源：(Benabid et al., 2019, Lancet Neurol，Materials、Procedures)。

最高八维上肢任务由双手各三个空间平移维度和各一个旋前／旋后维度组成。该任务定义不能解释为八个独立解剖关节的直接神经控制，也不能解释为上下肢共八维连续协调步行 (Benabid et al., 2019, Lancet Neurol，Fig. 6G)。

受试者可观察目标及执行结果。现有实验未验证直接向感觉皮层写入人工感觉反馈；不应将视觉参与的控制过程等同于双向植入式感觉接口。

## 实际验证与系统性能

### 研究对象与实验设计

研究共纳入并实施手术两人。首名受试者因植入器件通信故障而取出器件并退出研究；主要功能结果来自第二名受试者，一名 28 岁、C4–C5 颈髓损伤男性，保留有限上肢主动运动。研究于 2017 年 6 月开始，论文报告至 2019 年 7 月的随访。训练包括研究人员参与的居家虚拟任务（95 天）和实验室外骨骼任务（45 天） (Benabid et al., 2019, Lancet Neurol，Participants、Procedures、Results)。

### 实测任务结果

以下数值为原文报告结果；括号内为标准差（standard deviation，SD），不是置信区间。

| 验证任务 | 实测结果 | 对应条件 | 来源 |
| --- | --- | --- | --- |
| 虚拟化身步行开关 | 真阳性率 92.1%（4.3）；误触发 4.9（1.9）次/min | 15 次任务，同一模型约一个月未重新校准 | (Benabid et al., 2019, Lancet Neurol)，Results、Fig. 6A |
| 实体悬吊步行开关 | 真阳性率 72.6%（15.3）；误触发 7.1（5.6）次/min | 术后约两个月的 6 次实验；累计 145 m、480 步、39 段步行 | 同上 |
| 虚拟化身八维配置：双手三维触达 | 64.0%（5.1） | 11 次实验；约 7 周未重新校准 | (Benabid et al., 2019, Lancet Neurol)，Results、Figs. 5–6G |
| 虚拟化身八维配置：双手旋前／旋后 | 89.7%（5.2） | 同上；旋转子任务 | 同上 |
| EMY 八维配置：双手三维触达 | 70.9%（11.6） | 5 次八维任务实验；约 7 周未重新校准 | 同上 |
| EMY 八维配置：双手旋前／旋后 | 99.2%（1.8） | 同上；旋转子任务 | 同上 |

### 指标定义与证据边界

步行真阳性率衡量有意触发开关时正确响应的比例；每分钟误触发次数衡量非预期启动频度。触达成功率为命中目标的比例。原文还以执行器实际轨迹长度与起点至目标直线距离之比 R 评价路径效率；R = 1 对应理想直线路径。实体八维配置下的双手三维触达 R 为 9.8（3.5），显示成功触达并不等于轨迹高效 (Benabid et al., 2019, Lancet Neurol，Procedures、Fig. 5、Results)。

这些指标均不等于通用的神经解码分类准确率。虚拟和实体任务实验次数不同，不据此认定实体控制普遍优于虚拟控制。

研究显示控制维度逐渐增加，但未发现各单项任务的内在表现随时间或重复次数明确改善。研究也未观察到原有神经功能缺损的临床改善。不能把任务完成解释为损伤恢复 (Benabid et al., 2019, Lancet Neurol，Results)。

## 应用与转化状态

已验证的用途是重度运动障碍患者的机械辅助运动：脑控步态启动、空间触达及前臂旋转。2019 年成果属于人体概念验证（proof of concept），不是证明外骨骼能够独立满足日常生活需求的临床有效性试验。

居家验证涉及虚拟化身，而实体外骨骼实验在实验室进行。独立抓持物品、自主平衡步行和无需研究人员参与的居家实体外骨骼使用，不能根据本研究认定为已实现功能 (Benabid et al., 2019, Lancet Neurol，Discussion；CEA, 2019, BCI Project)。

试验登记号用于识别原研究。未核验该研究的当前登记状态、上市许可及商业销售状态，不将历史人体研究许可等同于产品上市批准。

## 安全性、可靠性与适用限制

| 事项 | 研究证据与限制 |
| --- | --- |
| 器件通信失效 | 首名受试者植入器件在手术结束阶段停止通信，随后取出并退出；研究团队称第二次植入前已识别并纠正该问题 |
| 手术及随访安全性 | 第二名受试者报告期内未观察到术中、术后并发症或随访不良反应；不能据单例推定总体安全性 |
| 校准负担 | 研究期间仍定期校准及更新解码器；约 7 周免重新校准限于特定模型和任务条件 |
| 步态安全 | 缺乏自主平衡能力，步行依赖顶部悬吊；开关存在误触发 |
| 机械及使用条件 | 65 kg 的外骨骼与外部配套设备构成研究环境的一部分，未证明长期独立居家运行能力 |
| 长期可靠性 | 约 24 个月随访支持该受试者的长期使用可行性；不能由此推定植入器件寿命、群体失效率或长期风险概率 |

来源：(Benabid et al., 2019, Lancet Neurol，Participants、Results、Discussion)。

本轮未取得完整工程故障分析、长期维护成本、信息安全测试或群体风险估计，不补写相关数值。

## 版本演进与复现资料

论文 Fig. 5 记录了研究期间的解码软件变化：术后第 10 个月将初始 REW-NPLS 与 MSLM 结合，第 16 个月调整高维控制参数。论文图中的主要任务数据覆盖约前 20 个月，后续至 24 个月的部分任务未纳入图示结果。应区分整个随访期与具体任务的数据覆盖期。

- Fig. 1：植入体、受试者临床情况及 EMY 外骨骼。
- Figs. 2–3：解码体系与软件流程。
- Fig. 4：术前功能定位与植入位置。
- Figs. 5–6：控制维度演进、任务结果及轨迹。

[Clinatec 公开原始论文全文](https://www.clinatec.fr/wp-content/uploads/The-Lancet-Neurology_PUBLI-BCI.pdf) 可用于逐项复核。论文另有补充方法及视频，本轮未逐项取得并核验；未核验公开源码、原始记录数据及完整机械设计文件，因此不宣称可完整复现该系统。

## 关键文献与资料

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| (Benabid et al., 2019, Lancet Neurol) | Benabid, A. L., Costecalde, T., Eliseyev, A., et al. (2019). An exoskeleton controlled by an epidural wireless brain–machine interface in a tetraplegic patient: a proof-of-concept demonstration. | The Lancet Neurology, 18(12), 1112–1122；2019-10-03 在线发表；PMID 31587955 | [DOI](https://doi.org/10.1016/S1474-4422\(19\)30321-7)；[PubMed](https://pubmed.ncbi.nlm.nih.gov/31587955/)；[公开全文](https://www.clinatec.fr/wp-content/uploads/The-Lancet-Neurology_PUBLI-BCI.pdf) | 人体原始研究，概念验证 | 核验 Methods、Results、Discussion 及 Figs. 1、4–6；公开 PDF 为在线发表版，图号用于定位；主要功能数据来自单人，不支持群体临床有效性 |
| (CEA, 2019, BCI Project) | CEA (2019). An unprecedented neuroprosthetic allows a tetraplegic patient fitted with an exoskeleton to move. | CEA 官方网站，2019-10-04 | [官方技术说明](https://www.cea.fr/english/Pages/News/An-unprecedented-neuroprosthetic-allows-a-tetraplegic-patient-fitted-with-an-exoskeleton-to-move.aspx) | 开发机构公开说明 | 辅助确认开发主体、器件名称、外部设备和应用边界；并非独立临床验证，随访时间口径与论文不同，性能以论文为准 |
