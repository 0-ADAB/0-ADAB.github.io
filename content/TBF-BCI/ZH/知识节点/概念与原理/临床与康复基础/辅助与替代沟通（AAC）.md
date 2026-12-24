---
publish: true
type: concept
title: "辅助与替代沟通（AAC）"
description: "辅助与替代沟通（AAC）是为言语-语言产生和/或理解受损者提供的临床实践领域与技术体系，按是否借助外部装置分为无辅助与辅助两类，按技术复杂度分为低技术与高技术（含语音生成设备）两类。本页界定其定义边界、关键性质（词汇量、表达速率、选择方式、伙伴依赖、词表个性化）及与脑机接口的关系：BCI 在 AAC 链条中提供的是输入通道，属于 AAC 的一种实现路径而非其同义语。"
aliases:
  - Augmentative and Alternative Communication
  - AAC
  - 辅助沟通系统
  - 扩大与替代性沟通
review_status: needs_review
agent: DeepSeek-V4.1-Flash
---

# 辅助与替代沟通（AAC）

> **一句话定义：** 辅助与替代沟通（Augmentative and Alternative Communication, AAC）指补充或补偿言语与语言产生、和/或理解方面障碍的临床实践领域及其技术手段集合，涵盖手势、图片与字母板、语音生成设备等从无技术到高技术的连续谱 (ASHA, 2024, Practice Portal: AAC；Elsahar et al., 2019, Sensors)。

## 快速理解

AAC 回答的是一个功能性问题：当一个人的口语通道（发音、构音、语言组织）不可用或不可靠时，如何仍然让他把想说的内容传递出去。这个问题在临床上先于任何具体技术出现，因此 AAC 的框架是「需求—能力—环境」导向的：先确定此人要表达什么、保留哪些运动与认知资源、在哪些场景与谁交流，再选择通道。

阅读本页需要先接受三个前提。第一，AAC 的评价单位是「交流事件」而非「设备参数」，一次成功交流包含发起、编码、传递、伙伴接收与确认几个环节，任一环失效都会让前面的技术投入失效 (Light & McNaughton, 2014, Augment Altern Commun)。第二，AAC 的使用是长期的、跨环境的，设备进入家庭后需要有人架设、维护、更新词表 (Akcakaya et al., 2014, IEEE Rev Biomed Eng)。第三，AAC 的人群异质性极高：先天性障碍（脑性瘫痪、发育性言语障碍）与后天性障碍（肌萎缩侧索硬化、脑干卒中、闭锁综合征）在病程方向、保留能力与训练窗口上都不同 (ASHA, 2024, Practice Portal: AAC)。

在 BCI 语境下阅读本页，重点是分清两层：AAC 是应用与临床框架，BCI 是其中一种可能的接入方式。判断一个 BCI 系统在 AAC 上的价值，需要同时看它解码了什么、替代了哪一段链条、以及这段链条原本由什么技术承担。

## 概念界定与边界

### 定义与两个正交叉维度

美国言语-语言-听力协会（American Speech-Language-Hearing Association, ASHA）把 AAC 界定为「补充或补偿言语-语言产生和/或理解方面障碍（包括口语与书面模式）的临床实践领域」，并将其归入辅助技术（assistive technology, AT）范畴；手段清单包括手势、手语、手指拼写、实物、线条图、图片交流板与字母板、语音生成设备（speech-generating device, SGD） (ASHA, 2024, Practice Portal: AAC)。

ASHA 进一步按使用目的给出三个术语：当 AAC 用于**补充**现存言语时称 augmentative（辅助性），当用于**替代**缺失或无功能的言语时称 alternative（替代性），当用于术后或重症监护等短期场景时称 temporary（临时性） (ASHA, 2024, Practice Portal: AAC)。这三个词描述的是同一套技术在不同使用条件下的角色，不构成互斥分类——同一名使用者在不同病程阶段可能依次经历三者。

第二个维度是技术复杂度。文献与临床实践通常把 AAC 分为无辅助（unaided）与辅助（aided）：前者只依赖使用者身体（手势、姿势、手语、目光指向），后者需要外部器材或符号载体（图片、字母板、电子设备）。辅助类再分为低技术（low-tech，如字母板、图片板、眼控透明板、图片交换沟通系统）与高技术（high-tech，如专用语音生成设备、平板上的 AAC 应用、眼动或头控系统、开关扫描系统） (Elsahar et al., 2019, Sensors)。

### 成立条件与适用对象

AAC 介入成立需要三个条件同时满足：存在功能性的交流需求且口语通道不足以承担；使用者保有可用的输入通道（自主运动、注视、开关操作或生理信号）；环境中存在愿意并能够承担伙伴角色的人 (Light & McNaughton, 2014, Augment Altern Commun；ASHA, 2024, Practice Portal: AAC)。第三项常被技术讨论忽略，但在证据上直接关联持续使用与弃用。

规模上，ASHA 引 Beukelman 与 Light（2020）的估算，约 500 万美国人和 9700 万世界人口可能从 AAC 中获益；在特定人群中，苏格兰的 ALS 患者中有 17.3% 因言语增强、言语替代或书面沟通需要而获得 AAC 设备，德国则有 46% 的患者表现出 AAC 需求但 39% 未能获得设备 (ASHA, 2024, Practice Portal: AAC)。这组数字说明需求与实际获取之间存在系统性落差，落差本身属于 AAC 的服务供给问题，不由技术性能决定。

### 与相邻概念的边界

AAC 与「言语康复训练」的区别在于目标：后者以恢复或改善口语能力为终点，AAC 以在口语能力受限条件下建立可用的交流通道为终点，二者可以并行。AAC 与「辅助技术」的区别在于范围：AAC 是 AT 在沟通领域的子集，与环境控制、移动辅助并列。

在 BCI 一侧，最需要澄清的是 AAC 与「[[TBF-BCI/ZH/知识节点/应用场景/沟通与表达/言语脑机接口|言语脑机接口]]」的边界。AAC 是应用框架与临床服务体系；BCI 是读取神经信号并转换为控制或通信输出的技术路径。BCI 在 AAC 中占据的位置是**接入通道**（access method），用神经信号替代原本依赖肌电、眼动或手部运动的输入，而词汇组织、符号系统、输出合成与伙伴协商仍由 AAC 框架承担 (Brumberg et al., 2018, Am J Speech Lang Pathol)。因此「BCI 属于 AAC 的一部分」在功能层面成立，而「AAC 等于 BCI」不成立；把两者等同会同时误判 BCI 的成熟度与 AAC 的临床内容。

## 核心原理与关键性质

### 交流能力模型

AAC 领域的核心理论贡献是把「会用设备」与「能交流」区分开。Light（1989）提出，AAC 使用者的交流能力由语言能力、操作能力、社会能力与策略能力四部分组成，并主张评估与干预应覆盖四者而非只训练操作 (Light, 1989, Augment Altern Commun)。Light 与 McNaughton（2014）在该框架上修订，强调交流能力是在互动中共同建构的，伙伴、环境与时机属于能力的一部分，而不只是背景变量 (Light & McNaughton, 2014, Augment Altern Commun)。

这一模型对技术评价有直接后果：一个设备的选择准确率再高，若使用者没有相应策略（如何打断、如何修复误解、如何用少量词达成目的）且伙伴不会配合，交流仍会失败。反过来，熟练的伙伴配合可以让低技术方案在特定场景下达到高技术的效果。

### 词汇量与表达速率

AAC 的两项核心量化性质是可用词汇量与表达速率，二者互相制约。词汇量取决于符号系统与访问方式：图片符号受版面与视觉搜索限制，正交文字系统（字母板、拼写）理论上开放但逐字母输入代价高。表达速率通常以每分钟词数（words per minute, WPM）或每分钟正确字符数衡量。

不同方案之间的速率差异可达一到两个数量级。以拼写为例：健康被试使用事件相关电位 P300 行列闪烁范式，1988 年报告的速率为 0.20 bit/s，约合每分钟 2.3 个字符 (Farwell & Donchin, 1988, Electroencephalogr Clin Neurophysiol)；采用联合频率-相位调制的稳态视觉诱发电位（steady-state visual evoked potential, SSVEP）拼写器在 40 个字符、0.5 s 闪烁编码条件下报告的信息传输率最高达 5.32 bit/s (Chen et al., 2015, Proc Natl Acad Sci U S A)。这两个数字跨越二十余年、不同范式与不同被试群体，只能说明技术上限的移动幅度，不能作为同类方案的优劣比较。

### 访问方式：直接选择与扫描

AAC 的输入按选择逻辑分为直接选择（direct selection）与间接选择（indirect selection）。直接选择要求使用者指向目标，实现方式包括手指、头指、眼注视与眼动追踪；间接选择主要指数扫描（scanning），由系统依次高亮候选，使用者用单个开关（switch）在目标出现时确认，典型界面为先行后列的两级游标移动 (Elsahar et al., 2019, Sensors)。

扫描的代价结构不同于直接选择：扫描的每次选择耗时随候选数量线性增长，而直接选择随目标间距与运动精度增长。因此扫描适合运动资源极度受限但时间可等待的使用者，且必须与「减少候选数量」的策略（预测、分层词表、常用短语）配套，否则表达速率会降到无法维持对话的水平 (Elsahar et al., 2019, Sensors)。

### 伙伴依赖与培训

AAC 是双人技术。使用者侧的负担包括学习符号系统、形成操作策略、维持设备可用；伙伴侧的负担包括架设与校准设备、在对话中等待并确认、在误解时协助修复 (Akcakaya et al., 2014, IEEE Rev Biomed Eng)。对 BCI-AAC 而言，伙伴还额外承担电极准备与系统调试，这使家庭成员的培训与意愿成为能否长期使用的前置条件 (Holz et al., 2015, Arch Phys Med Rehabil)。

### 个性化词表

AAC 词表需要按使用者、场景与时期定制：核心词（高频功能词）与边缘词（个人化名词）配比不同，且随病程与生活场景变化。词表更新属于持续维护工作，涉及临床人员、家庭成员与使用者共同协商。这一点在 BCI-AAC 中尤为突出：解码通道的切换成本高，词表若不随之更新，通道能力会被浪费。

## 与脑机接口的关系

AAC 进入 BCI 知识范围，是因为它为 BCI 提供了一个已经成熟的**应用坐标系**：谁需要、需要什么、如何评价、由谁维护。缺了这个坐标系，BCI 的性能数字无法转化为临床价值。

**对信号的含义。** AAC 框架要求接入通道在真实使用环境下可用，这直接约束信号选择。非侵入式信号（脑电）准备与校准负担低、无需手术，但信噪比与长期稳定性受限；侵入式信号（皮层内或硬膜下电极）可获得更高信息率，但引入手术风险与长期可靠性问题。AAC 的判据落在「对这名使用者在当前病程阶段，哪种风险-收益组合可接受」，而非信号类型本身的排序。

**对方法的含义。** AAC 的三类典型范式——P300 [[TBF-BS/ZH/03_方法与模型轴/神经活动测量/事件相关电位|事件相关电位]]、SSVEP 与运动想象——对应不同的使用前提。P300 拼写依赖视觉注意与注视能力，对 ALS 晚期眼动受限者构成限制；SSVEP 依赖稳定注视与闪烁刺激耐受，速度上限高但对疲劳与癫痫风险敏感；运动想象依赖可辨的运动皮层活动，在部分晚期患者中不可得。选择方法的依据是使用者的认知-感觉-运动剖面，Pitt 与 Brumberg（2018）据此提出「特征匹配」（feature matching）评估框架，把使用者特征与系统特征对齐后再选型，并明确指出该框架仍属初步步骤 (Pitt & Brumberg, 2018, Am J Speech Lang Pathol)。

**对系统的含义。** AAC 使 BCI 的系统指标获得临床权重。延迟方面，对话轮次要求几百毫秒量级的反馈，而多数拼写范式的单次选择以秒计，差距需由预测与短语补全弥补。误触发代价方面，AAC 场景中的错误输出会进入真实对话并被伙伴听到，纠错成本远高于实验室里的离线错误率，因此系统设计倾向于提高确认门槛、牺牲部分速度 (Brumberg et al., 2018, Am J Speech Lang Pathol)。校准与准备方面，AAC 是日常使用的工具，每次会话前的准备时间会直接折算为弃用风险 (Akcakaya et al., 2014, IEEE Rev Biomed Eng)。

**对应用的含义。** BCI-AAC 的目标人群集中在运动输出通路严重受损但认知保留的群体：ALS 中晚期、脑干卒中后闭锁综合征、其他原因导致的严重言语与躯体障碍（severe speech and physical impairment, SSPI）。ALS 临床管理指南在沟通问题上给出的是原则性要求——全程尽力维持患者沟通能力与自主性——并未对具体技术给出推荐强度，反映该领域证据基础仍薄弱 (Andersen et al., 2012, Eur J Neurol)。

**对评价的含义。** AAC 框架把评价重心从「离线分类正确率」移到「交流是否达成」。合适的一级指标包括每分钟正确字符数、词错误率（word error rate, WER）、目标获取时间与使用可用时间；次级指标包括主观负荷、满意度与生活质量。患者偏好研究显示，运动障碍者对设备特性的排序中准确率稳定居首，而现有系统的速度与准确率已超过患者报告的可接受阈值，代价是患者无法承受的训练与架设负担 (Brannigan et al., 2024, J Neural Eng)。这说明评价必须把负担计入，而不能只看峰值性能。

## 关键研究与证据（按需）

**AAC-BCI 的整体证据图景。** Peters 等（2022）的系统综述检索到 6065 条记录、纳入 73 项研究，结论具有代表性：非实验性设计占多数，样本量普遍很小，约半数研究纳入的残障受试者不超过 5 人；在至少一个测试条件下，超过 60% 的研究报告残障受试者的平均选择准确率不高于 70%；部分研究以性能标准筛除受试者，另一些未说明是否筛除；29 项研究同时纳入残障与非残障受试者，但很少做组间统计比较 (Peters et al., 2022, Front Hum Neurosci)。该综述同时指出结局指标报告缺乏统一标准，使跨研究合并困难。这是理解本节点全部单例证据时必须叠加的背景。

**ALS 人群的 P300 拼写。** Nijboer 等（2008）在晚期 ALS 患者中分两阶段评估 P300 拼写：第一阶段 6 名受试使用 6×6 矩阵、跨 12 个不同日期，平均 1.2 次选择/分钟，在线正确率 62%、离线 82%；第二阶段 4 名受试使用 6×6 或 7×7 矩阵生成自发语句，平均 2.1 次选择/分钟，在线正确率 79%；P300 幅值与潜伏期在 40 周内保持稳定 (Nijboer et al., 2008, Clin Neurophysiol)。该研究的价值在于给出在线与离线正确率的差距，以及信号特征的时间稳定性，两者都是 AAC 场景关心的量。

**脑干卒中后闭锁综合征的非侵入方案。** Sellers 等（2014）报告一名脑干卒中后闭锁患者使用 P300 拼写，在 13 个月内 62 次记录会话中有 40 次成功操作，能够拼出实验者指定的词，并主动发起与家人的对话 (Sellers et al., 2014, Sci Transl Med)。这是少数同时报告纵向可行性与自发性交流行为的研究，但样本为单例。

**侵入式方案的长期与极端案例。** Vansteensel 等（2016）在一名 ALS 闭锁患者中植入硬膜下电极与皮下发射器，植入 28 周后可独立控制打字程序，速率约每分钟 2 个字母，并能补充、有时替代其原有的眼控设备 (Vansteensel et al., 2016, N Engl J Med)。Chaudhary 等（2022）在完全闭锁（completely locked-in state, CLIS）ALS 患者中植入两个 64 通道微电极阵列，通过听觉神经反馈训练让患者调节神经元放电以逐字母选择，证明该状态下仍可能建立意志性沟通 (Chaudhary et al., 2022, Nat Commun)。两项均为单例报告，不能推广为人群层面的可行性与安全性结论。

**居家长期使用。** Holz 等（2015）报告一名 73 岁 ALS 闭锁患者使用 P300-BCI 控制绘画应用居家使用超过 14 个月，约 200 次会话，每周 1–3 次，单次绘画平均 81.86 分钟（标准差 52.15，最长 230.41）；满意度平均 7.4/10（标准差 3.24），主观负荷平均 40.61/100；设备架设由受训的家属与照护者承担；不满意主要来自研究初期的技术问题与控制波动 (Holz et al., 2015, Arch Phys Med Rehabil)。该案例的意义在于把「长期可用」与「由谁维护」放在同一份记录里。

**使用体验测量。** Peters 等（2016）让 12 名重度言语与躯体障碍者试用 BCI 拼写系统后填写改编问卷，问卷耗时不足 5 分钟；结果显示个体间对同一系统的反应差异很大，负荷与舒适度评分提供了客观绩效之外的信息 (Peters et al., 2016, Brain Comput Interfaces)。这支持把主观测量作为 AAC-BCI 评价的常规组成。

**儿童与青少年人群。** Orlandi 等（2021）的系统综述纳入 12 篇文献，其中 7 项针对沟通、5 项针对移动，证据多处于多案例或探索性研究水平，样本量有限 (Orlandi et al., 2021, Front Hum Neurosci)。这提示 AAC-BCI 的证据在年龄维度上更薄。

**弃用的机制性证据。** Moorcroft 等（2020）访谈 12 名曾拒绝或弃用其子女 AAC 系统的家长，提炼出四类外部相关者因素：受专业人员态度与经验影响、未感到言语治疗师的支持、相关者之间沟通不畅、缺乏支持性社群时难以使用 (Moorcroft et al., 2020, Int J Lang Commun Disord)。该研究针对儿童与家长，不能直接外推到成人 BCI-AAC，但揭示了「技术可用性」之外的弃用路径。

## 适用限制与不确定性

**证据层级的限制。** 本节点引用的 BCI-AAC 关键数据绝大多数来自单例、小样本或非实验设计研究，且部分研究以性能标准筛选受试者，使报告的成功率带有选择性 (Peters et al., 2022, Front Hum Neurosci)。目前缺乏针对 AAC-BCI 的随机对照试验，也缺乏跨中心、跨病因的标准结局集。任何把单例速率当作该人群预期表现的说法都超出证据支持范围。

**系统层面的限制。** 误触发在 AAC 场景中直接进入对话，纠错需伙伴配合，成本高于实验室错误率所反映的水平 (Brumberg et al., 2018, Am J Speech Lang Pathol)。校准与准备负担在非侵入方案中按会话重复发生，在侵入方案中转化为手术与长期可靠性风险 (Vansteensel et al., 2016, N Engl J Med)。照护者培训与设备架设目前无标准化流程，实际执行依赖个案安排 (Holz et al., 2015, Arch Phys Med Rehabil)。

**解释层面的限制。** 不同研究使用不同的正确率定义（字符级、词级、选择级）、不同的计时口径（是否含提示、休息、纠错）与不同的受试者纳入标准，跨研究比较速率与准确率缺乏共同基线 (Peters et al., 2022, Front Hum Neurosci)。SSVEP 类研究报告的高信息传输率多来自健康受试者与短时会话，不能直接外推到患者与日常使用 (Chen et al., 2015, Proc Natl Acad Sci U S A)。

**常见误用。** 其一，把 BCI 当作 AAC 的替代品而非接入通道，从而低估词表、伙伴与服务的分量 (Brumberg et al., 2018, Am J Speech Lang Pathol)。其二，用离线分类正确率代替交流成效，忽略在线闭环与真实对话中的退化。其三，把「闭锁综合征」与「完全闭锁」混用，二者的残余运动与残余意识水平不同，可用的接入通道也不同。

**尚未解决的问题。** 长期居家使用的持续率与弃用率尚缺乏定量证据，现有研究多为单例纵向描述；混合方案（如眼动与 BCI 切换使用）的系统性比较尚未见到可核对的定量证据；中文语境下的 AAC 临床共识与服务规范经检索未见可核题录，本页不做表述。

## 相关节点（按需）

- [[TBF-BS/ZH/05_应用与转化轴/神经工程/言语脑机接口|言语脑机接口]]：以神经信号直接合成或解码言语的技术路径，与本页的「输入通道」定位互补。
- [[TBF-BCI/ZH/知识节点/应用场景/沟通与表达/脑控字母拼写与文本输入|脑控字母拼写与文本输入]]：BCI-AAC 中最成熟的拼写实现形式。
- [[TBF-BCI/ZH/知识节点/概念与原理/评价指标与证据概念/C-104 沟通输出指标（WER、CER、每分钟正确字符数）|C-104 沟通输出指标（WER、CER、每分钟正确字符数）]]：本页所引速率与准确率指标的定义与口径。
- [[TBF-BCI/ZH/知识节点/概念与原理/评价指标与证据概念/C-099 交互效率与系统性能指标（ITR、目标获取、延迟、可用时间）|C-099 交互效率与系统性能指标（ITR、目标获取、延迟、可用时间）]]：信息传输率、延迟与可用时间的计量方式。
- [[TBF-BCI/ZH/知识节点/概念与原理/评价指标与证据概念/校准时间与训练负担|校准时间与训练负担]]：AAC-BCI 每次使用前的准备成本与长期训练投入。
- [[TBF-BCI/ZH/知识节点/概念与原理/临床与康复基础/活动与参与（ICF）|活动与参与（ICF）]]：把交流能力落到活动与参与层面的框架。
- [[TBF-BCI/ZH/知识节点/概念与原理/临床与康复基础/功能替代与功能恢复|功能替代与功能恢复]]：AAC 属于功能替代路径，与以恢复为目标的训练路径并列。
- [[TBF-BCI/ZH/知识节点/概念与原理/临床与康复基础/C-085 BCI 主要临床适用人群与功能障碍|C-085 BCI 主要临床适用人群与功能障碍]]：ALS、脑干卒中与闭锁综合征的人群界定。
- [[TBF-BCI/ZH/知识节点/概念与原理/评价指标与证据概念/研究证据等级与偏倚|研究证据等级与偏倚]]：本页单例与小样本证据的评级依据。
- （待建设：AAC 服务供给与设备获取落差）
- （待建设：混合接入通道与自动切换策略）

## 参考资料

| 正文引用 | 作者／机构、年份与题名 | 期刊／发布信息 | DOI／稳定链接 | 来源性质 | 主要支持与限制 |
| --- | --- | --- | --- | --- | --- |
| (ASHA, 2024, Practice Portal: AAC) | American Speech-Language-Hearing Association. Augmentative and Alternative Communication (Practice Portal) | ASHA Practice Portal， Professional Issues 栏目 | https://www.asha.org/practice-portal/professional-issues/augmentative-and-alternative-communication/ | 专业学会官方指南 | 官方指南核验。支持 AAC 定义、augmentative/alternative/temporary 三分、手段清单、适用人群与流行病学估算（含转引 Beukelman & Light 2020、Elliott et al. 2020、Funke et al. 2018）。该页为临床实践指引而非系统评价，其中的患病率数字为二次引用，未回原始队列核验。 |
| (Light, 1989, Augment Altern Commun) | Light, J. Toward a definition of communicative competence for individuals using augmentative and alternative communication systems | Augmentative and Alternative Communication, 5(2) | https://doi.org/10.1080/07434618912331275126 | 理论原始文献 | 仅题录核验。支持「交流能力由语言、操作、社会、策略四成分构成」这一框架归属；未读原文，四成分的具体表述与限定条件未逐句核对。 |
| (Light & McNaughton, 2014, Augment Altern Commun) | Light, J., & McNaughton, D. Communicative Competence for Individuals who require Augmentative and Alternative Communication: A New Definition for a New Era of Communication? | Augmentative and Alternative Communication, 30(1) | https://doi.org/10.3109/07434618.2014.885080 | 理论修订文献 | 仅题录核验。支持该框架在 2014 年被修订、交流能力被理解为互动中共同建构；未读原文，修订点的具体论证与例证未核对。 |
| (Elsahar et al., 2019, Sensors) | Elsahar, Y., Hu, S., Bouazza-Marouf, K., Kerr, D., & Mansor, A. Augmentative and Alternative Communication (AAC) Advances: A Review of Configurations for Individuals with a Speech Disability | Sensors, 19(8), 1911 | https://doi.org/10.3390/s19081911 | 综述（开放获取全文） | 全文核验。支持无辅助/辅助划分、低技术/高技术分层、眼动与头控、机械与机电方式、直接选择与扫描的机制描述、商业眼控产品举例、HAAT 模型与技术支持需求。为工程视角综述，临床效果数据有限。 |
| (Moorcroft et al., 2020, Int J Lang Commun Disord) | Moorcroft, A., Scarinci, N., & Meyer, C. 'We were just kind of handed it and then it was smoke bombed by everyone': How do external stakeholders contribute to parent rejection and the abandonment of AAC systems? | International Journal of Language & Communication Disorders, 55(1), 59–69 | https://doi.org/10.1111/1460-6984.12502 | 质性研究（摘要核验） | 摘要核验。支持 12 名家长访谈得到的四类外部相关者因素（专业人态度与经验、言语治疗师支持不足、相关者沟通不畅、缺乏支持性社群）。限于儿童与家长样本，不能外推到成人 BCI-AAC；无定量弃用率。 |
| (Brumberg et al., 2018, Am J Speech Lang Pathol) | Brumberg, J. S., Pitt, K. M., Mantie-Kozlowski, A., & Burnison, J. D. Brain-Computer Interfaces for Augmentative and Alternative Communication: A Tutorial | American Journal of Speech-Language Pathology, 27(1), 1–12 | https://doi.org/10.1044/2017\_AJSLP-16-0244 | 临床教程（摘要核验） | 摘要核验。支持「BCI 目前被设计为 AAC 的接入方式而非替代品」、言语治疗师可沿用既有 AAC 知识作为临床起点、疲劳影响使用。为教程性文章，非系统评价，不含疗效比较。 |
| (Pitt & Brumberg, 2018, Am J Speech Lang Pathol) | Pitt, K. M., & Brumberg, J. S. Guidelines for Feature Matching Assessment of BCIs for AAC | American Journal of Speech-Language Pathology, 27(3), 950–964 | https://doi.org/10.1044/2018\_AJSLP-17-0135 | 评估框架（摘要核验） | 摘要核验。支持以人为本的「特征匹配」评估框架及「仍属初步步骤、尚需研究」的限定。未读全文，具体匹配条目与评分方式未核对。 |
| (Akcakaya et al., 2014, IEEE Rev Biomed Eng) | Akcakaya, M., Peters, B., Moghadamfalahi, M., Mooney, A. R., Orhan, U., Oken, B., Erdogmus, D., & Fried-Oken, M. Noninvasive brain-computer interfaces for augmentative and alternative communication | IEEE Reviews in Biomedical Engineering, 7, 31–49 | https://doi.org/10.1109/RBME.2013.2295097 | 综述（摘要核验） | 摘要核验。支持 BCI 为 AAC 提供新接入通道的定位、家庭成员与照护者需在家中维护/架设/调试系统的要求、以及「尚未达到实用目标」的判断。未读全文，技术细节与纳入文献范围未核对。 |
| (Peters et al., 2022, Front Hum Neurosci) | Peters, B., Eddy, B., Galvin-McLaughlin, D., Betz, G., Oken, B., & Fried-Oken, M. A systematic review of research on augmentative and alternative communication brain-computer interface systems for individuals with disabilities | Frontiers in Human Neuroscience, 16, 952380 | https://doi.org/10.3389/fnhum.2022.952380 | 系统综述（PROSPERO CRD42018095345） | 摘要核验。支持 6065 条记录/73 项纳入、约半数研究残障受试者≤5 人、>60% 研究报告至少一个条件平均选择准确率≤70%、29 项同时纳入两类受试者但少有组间统计、结局指标报告缺乏统一标准。为领域证据图景的主要依据；摘要未给出各研究的个体数据。 |
| (Orlandi et al., 2021, Front Hum Neurosci) | Orlandi, S., House, S. C., Karlsson, P., Saab, R., & Chau, T. Brain-Computer Interfaces for Children With Complex Communication Needs and Limited Mobility: A Systematic Review | Frontiers in Human Neuroscience, 15, 643294 | https://doi.org/10.3389/fnhum.2021.643294 | 系统综述（摘要核验） | 摘要核验。支持儿童青少年 BCI 领域纳入 12 篇文献、7 项针对沟通 5 项针对移动、证据多为多案例或探索性水平。限于 2008–2020 年英文同行评议文献，不能代表成人证据。 |
| (Brannigan et al., 2024, J Neural Eng) | Brannigan, J. F. M., Liyanage, K., Horsfall, H. L., Bashford, L., Muirhead, W., & Fry, A. Brain-computer interfaces patient preferences: a systematic review | Journal of Neural Engineering, 21(6) | https://doi.org/10.1088/1741-2552/ad94a6 | 系统综述（摘要核验） | 摘要核验。支持 28 项研究、1701 名患者的偏好汇总；准确率在四项排序研究中均居首；现有系统速度与准确率已超出患者偏好但训练与架设负担不被多数患者接受；ALS 患者更重视沟通功能。为偏好证据，不等于疗效证据。 |
| (Farwell & Donchin, 1988, Electroencephalogr Clin Neurophysiol) | Farwell, L. A., & Donchin, E. Talking off the top of your head: toward a mental prosthesis utilizing event-related brain potentials | Electroencephalography and Clinical Neurophysiology, 70(6), 510–523 | https://doi.org/10.1016/0013-4694(88)90149-6 | 原始实验研究（摘要核验） | 摘要核验。支持 P300 行列闪烁范式与 0.20 bit/s（约每分钟 2.3 字符）的速率。受试为健康者，测试规模小，不能代表患者表现。 |
| (Nijboer et al., 2008, Clin Neurophysiol) | Nijboer, F., Sellers, E. W., Mellinger, J., Jordan, M. A., Matuz, T., Furdea, A., Halder, S., Mochty, U., Krusienski, D. J., Vaughan, T. M., Wolpaw, J. R., Birbaumer, N., & Kübler, A. A P300-based brain-computer interface for people with amyotrophic lateral sclerosis | Clinical Neurophysiology, 119(8), 1909–1916 | https://doi.org/10.1016/j.clinph.2008.03.034 | 原始实验研究（摘要核验） | 摘要核验。支持两阶段设计、6 名受试 12 个日期均值 1.2 选择/分钟与在线 62%/离线 82%、4 名受试 2.1 选择/分钟与在线 79%、P300 特征 40 周内稳定。样本小，速率口径与提示/休息是否计入未在摘要中说明。 |
| (Sellers et al., 2014, Sci Transl Med) | Sellers, E. W., Ryan, D. B., & Hauser, C. K. Noninvasive brain-computer interface enables communication after brainstem stroke | Science Translational Medicine, 6(257), 257re7 | https://doi.org/10.1126/scitranslmed.3007801 | 单例纵向研究（摘要核验） | 摘要核验。支持脑干卒中闭锁患者 13 个月内 62 次会话中 40 次成功操作、可拼写指定词并主动发起家庭对话。单例，无对照，不能推广为成功率估计。 |
| (Chen et al., 2015, Proc Natl Acad Sci U S A) | Chen, X., Wang, Y., Nakanishi, M., Gao, X., Jung, T.-P., & Gao, S. High-speed spelling with a noninvasive brain-computer interface | Proceedings of the National Academy of Sciences, 112(44), E6058–E6067 | https://doi.org/10.1073/pnas.1508080112 | 原始实验研究（摘要核验） | 摘要核验。支持联合频率-相位调制、40 字符/0.5 s 闪烁编码、在线拼写信息传输率最高 5.32 bit/s 的表述。受试构成与是否为患者未在摘要说明，不能外推到日常 AAC 使用。 |
| (Vansteensel et al., 2016, N Engl J Med) | Vansteensel, M. J., Pels, E. G. M., Bleichner, M. G., Branco, M. P., Denison, T., Freudenburg, Z. V., Gosselaar, P. H., Leinders, S., van den Boom, M. A., van Rijen, P. C., Aarnoutse, E. J., & Ramsey, N. F. Fully Implanted Brain-Computer Interface in a Locked-In Patient with ALS | New England Journal of Medicine, 375(21), 2060–2066 | https://doi.org/10.1056/NEJMoa1608085 | 单例植入研究（摘要核验） | 摘要核验。支持硬膜下电极+皮下发射器方案、植入 28 周后可独立控制打字、约每分钟 2 个字母、补充并有时替代眼控设备。单例，注册号 NCT02224469；长期可靠性与安全性未在摘要中给出。 |
| (Chaudhary et al., 2022, Nat Commun) | Chaudhary, U., Vlachos, I., Zimmermann, J. B., Espinosa, A., Tonin, A., Jaramillo-Gonzalez, A., Khalili-Ardali, M., Topka, H., Lehmberg, J., Friehs, G. M., Woodtli, A., Ganguly, K., Mathern, G. W., & Birbaumer, N. Spelling interface using intracortical signals in a completely locked-in patient enabled via auditory neurofeedback training | Nature Communications, 13(1), 1236 | https://doi.org/10.1038/s41467-022-28859-8 | 单例植入研究（摘要核验） | 摘要核验。支持完全闭锁 ALS 患者植入两个 64 通道微电极阵列（辅助运动区与初级运动皮层）、经听觉神经反馈逐字母选择、证明 CLIS 下仍可能实现意志性沟通。单例，方法学争议与可重复性未在本页展开。 |
| (Holz et al., 2015, Arch Phys Med Rehabil) | Holz, E. M., Botrel, L., Kaufmann, T., & Kübler, A. Long-term independent brain-computer interface home use improves quality of life of a patient in the locked-in state: a case study | Archives of Physical Medicine and Rehabilitation, 96(3 Suppl), S16–S26 | https://doi.org/10.1016/j.apmr.2014.03.035 | 单例纵向研究（摘要核验） | 摘要核验。支持居家使用>14 个月、约 200 次会话、每周 1–3 次、单次绘画 81.86±52.15 分钟（最长 230.41）、满意度 7.4±3.24/10、主观负荷 40.61/100、由受训家属与照护者架设。单例，满意度与负荷为自评量表，未设对照。 |
| (Andersen et al., 2012, Eur J Neurol) | Andersen, P. M., Abrahams, S., Borasio, G. D., de Carvalho, M., Chio, A., Van Damme, P., Hardiman, O., Kollewe, K., Morrison, K. E., Petri, S., Pradat, P.-F., Silani, V., Tomik, B., Werdelin, L., & Weber, M. EFNS guidelines on the clinical management of amyotrophic lateral sclerosis (MALS)—revised report of an EFNS task force | European Journal of Neurology, 19(3), 360–375 | https://doi.org/10.1111/j.1468-1331.2011.03501.x | 临床实践指南（摘要核验） | 摘要核验。支持「全程维持患者沟通能力与自主性至关重要」的原则性要求。指南未对具体 BCI 方案给出推荐强度；摘要未含分级证据表，具体推荐条目未逐条核对。 |
| (Peters et al., 2016, Brain Comput Interfaces) | Peters, B., Mooney, A., Oken, B., & Fried-Oken, M. Soliciting BCI user experience feedback from people with severe speech and physical impairments | Brain-Computer Interfaces, 3(1), 47–58 | https://doi.org/10.1080/2326263x.2015.1138056 | 方法学研究（摘要核验） | 摘要核验。支持 12 名重度言语与躯体障碍者试用后填写改编问卷、问卷耗时<5 分钟、个体反应差异大、负荷与舒适度提供绩效之外的信息。样本小且为一次性试用，不代表长期使用体验。 |
