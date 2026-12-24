---
publish: true
type: concept
title: "脑机接口（BCI）"
description: "脑机接口的经典界定、与神经调控/神经假体/人机接口/辅助沟通的分野判据，以及信号—解码—输出—反馈的原理链条与低带宽、需校准等关键性质。"
aliases:
 - BCI
 - 脑机接口
 - Brain-Computer Interface
 - 脑—计算机接口
 - 脑机交互
review_status: needs_review
agent: DeepSeek-V4.1-Flash
---

## 快速理解

脑机接口（brain-computer interface, BCI）从**中枢神经系统**（central nervous system, CNS）采集神经活动，实时解码为控制命令，驱动外部设备或作用于使用者自身身体。其承诺是：当常规输出通路被疾病或损伤切断，仍存在一条可用的通信与控制通道。术语由 Vidal 于 1973 年提出，他把以脑电（electroencephalography, EEG）为输入的实时人机交互设想为"直接的脑—计算机通信"，并主张它需要一套独立的方法论(Vidal, 1973, Annu Rev Biophys Bioeng)。流传最广的界定来自 Wolpaw 等人：BCI 提供不依赖外周神经与肌肉、由中枢神经活动直接驱动的通信与控制通道，服务对象是肌萎缩侧索硬化、脑干卒中、脊髓损伤等重度神经肌肉障碍者(Wolpaw et al., 2002, Clin Neurophysiol)。该文同时强调，使用者与系统在使用初期及整个过程中需相互适应，性能数字必须连同训练史与校准条件一起读。

## 概念界定与边界

判定一个系统是否属于 BCI，看两条判据的合取：控制信号是否**直接取自**中枢神经活动，输出是否**替代或恢复了**被损伤阻断的输出通路。缺一即落入相邻范畴。

**神经调控**（neuromodulation）与本领域的分野在信息流方向。[[TBF-BS/ZH/03_方法与模型轴/因果干预/经颅磁刺激|经颅磁刺激]]、深部脑刺激把信息写入神经系统，使用者不承担逐次控制意图，也不存在"从脑中读出命令"的环节；BCI 读出神经活动并转成对外部世界的动作。二者在闭环刺激中重叠：神经信号作为调节回路的反馈量时更接近闭环调控，被解码为用户意图并驱动外部设备时才构成 BCI（见 [[TBF-BCI/ZH/知识节点/概念与原理/领域边界与分类/神经调控与脑机接口的边界|神经调控与脑机接口的边界]]）。

**[[TBF-BCI/ZH/知识节点/概念与原理/领域边界与分类/神经假体|神经假体]]**（neuroprosthesis）的分野在通路环节。人工耳蜗、视网膜假体、功能性电刺激（functional electrical stimulation, FES）以电刺激激活神经或肌肉，关键动作是"写入"；BCI 的关键动作是"读出"。两者常被串联：皮层信号解出抓握意图后驱动 FES 或机械臂，再以体感刺激回传状态，属性取决于讨论的是哪一段通路（见 [[TBF-BCI/ZH/知识节点/概念与原理/领域边界与分类/神经假体|神经假体]]）。

**普通人机接口**（human-computer interface, HCI）的分野在输入来源。键盘、语音、眼动仪与肌电开关都经由残余的外周输出产生输入，故眼动沟通板属于 HCI，尽管临床上与 BCI 并列作为重度障碍者的备选方案；混合系统同时用 EEG 与眼电、肌电时，按主控信号判断（见 [[TBF-BCI/ZH/知识节点/概念与原理/领域边界与分类/混合脑机接口|混合脑机接口]]）。

**辅助与替代沟通**（augmentative and alternative communication, AAC）的分野在范畴性质。AAC 是按功能需要界定的临床服务与工具集合，不限定信号来源；BCI 可作为其中一种输入技术（BCI-AAC），应用面还包括运动恢复、环境控制与神经康复。混谈会掩盖一处差别：AAC 成熟、可居家长期使用，BCI 的可及性仍受设备复杂度与校准负担约束。

## 核心原理与关键性质

### 1. 信号获取与神经活动来源

BCI 的起点是把神经活动转成可采样信号。非侵入路线以头皮脑电为主，辅以脑磁图与功能性近红外光谱；侵入路线包括皮层表面脑电（electrocorticography, ECoG）与皮层内微电极阵列记录的群体放电。二者在空间分辨率、信噪比与长期稳定性之间此消彼长：EEG 便携、时间分辨率达毫秒级，但空间模糊且易受肌电、眼动与工频干扰；皮层内记录可解精细运动意图，代价是电极长期稳定性与组织反应，这构成侵入式系统最主要的工程约束(Lebedev & Nicolelis, 2017, Physiol Rev)。信号源实际限定了可用范式与信息传输率的上限。

### 2. 特征与解码

解码把高维连续信号压缩为少数控制量。范式按诱发方式分为主动、反应式与被动三类（见 [[TBF-BCI/ZH/知识节点/概念与原理/领域边界与分类/主动、反应式与被动脑机接口的交互分类|主动、反应式与被动脑机接口的交互分类]]），可用特征随之不同：诱发电位的幅值与潜伏期、感觉运动节律的事件相关去同步、频带功率、空间协方差模式。从线性判别到卷积与循环网络，模型容量提升并不自动带来在线性能提升，因为在线性能受非平稳性与延迟约束（见 [[TBF-BCI/ZH/知识节点/方法与技术/传统解码与连续估计/M-069 经典分类器族（LDA 逻辑回归 SVM 朴素贝叶斯 随机森林）|M-069 经典分类器族（LDA 逻辑回归 SVM 朴素贝叶斯 随机森林）]]）。评估必须区分离线交叉验证与在线闭环，跨被试泛化不足与数据泄漏是性能被高估的主要来源（见 [[TBF-BCI/ZH/知识节点/方法与技术/深度学习与序列解码/M-081 深度解码模型族（EEGNet RNN-TCN Transformer 自监督 基础模型）|M-081 深度解码模型族（EEGNet RNN-TCN Transformer 自监督 基础模型）]]）。

### 3. 输出与反馈（含闭环）

解码结果必须落到具体执行端：光标与拼写器、机械臂与外骨骼、FES 刺激器、环境控制设备。反馈质量决定使用者能否维持有效调节策略，视觉反馈最常用，听觉与触觉在视觉通路受损或视线被占用时不可替代（见 [[TBF-BCI/ZH/知识节点/方法与技术/神经写入与反馈技术/M-111 视觉、听觉与触觉反馈设计|M-111 视觉、听觉与触觉反馈设计]]）。当反馈不仅告知结果、还改变后续神经活动，系统进入闭环：使用者经操作性学习塑造自身脑信号，解码器随信号漂移在线更新，形成"用户—解码器共同适应"；皮层内系统进一步以电刺激回传感觉，构成双向链路，这也是长期使用后工具被身体图式同化的机制背景(Lebedev & Nicolelis, 2017, Physiol Rev)。代价是非平稳性，策略漂移与阻抗变化都要求重校准（见 [[TBF-BCI/ZH/知识节点/概念与原理/领域边界与分类/开环与闭环脑机接口|开环与闭环脑机接口]]），神经反馈的效应边界另见系统综述(Sitaram et al., 2017, Nat Rev Neurosci)。

### 4. 关键性质

**低带宽**最根本：Wolpaw 等给出的上限约为每分钟 10 至 25 比特，远低于自然言语(Wolpaw et al., 2002, Clin Neurophysiol)；近年皮层内手写与语音解码把等效速率推近自然交流量级，但样本极小且依赖大量校准数据(Willett et al., 2021, Nature；Willett et al., 2023, Nature)。**需校准**源于信号非平稳性，跨会话零校准仍是开放问题（见 [[TBF-BCI/ZH/知识节点/概念与原理/评价指标与证据概念/校准时间与训练负担|校准时间与训练负担]]）。**个体差异**显著，相当比例使用者在运动想象范式中表现不佳，该比例随范式与判据差异很大，本文不引具体数值（待核验）。**可靠性约束**决定系统形态：误触发与漏检代价不对称，实用系统须提供拒识机制、置信度输出与安全停止路径。

## 与脑机接口的关系

本页是整个知识库的根节点，它给出的两条判据是其余节点默认接受的前提；各子页在"信号获取—特征解码—输出执行—反馈调节"这条链上各取一个切面收紧论述。

**信号类**节点处理神经活动的来源与测量；**方法类**处理从原始信号到控制量的变换；**硬件类**处理电极、模拟前端与嵌入式实现；**系统类**即本组其余九页，从侵入方式、信息交互方向、交互分类、混合架构、同步异步、开环闭环六个维度刻画系统形态，其中 [[TBF-BCI/ZH/知识节点/概念与原理/领域边界与分类/脑机接口的侵入方式分类|脑机接口的侵入方式分类]] 与 [[TBF-BCI/ZH/知识节点/概念与原理/领域边界与分类/脑机接口的信息交互方向|脑机接口的信息交互方向]] 最基础；**应用类**处理适用人群与场景（见 [[TBF-BCI/ZH/知识节点/概念与原理/临床与康复基础/C-085 BCI 主要临床适用人群与功能障碍|C-085 BCI 主要临床适用人群与功能障碍]]）；**评价类**把"性能"拆成分类指标、信息传输率、连续解码误差、沟通输出质量与临床用户结局。另有三页承担外延与时间维度：[[TBF-BCI/ZH/知识节点/概念与原理/领域边界与分类/神经假体|神经假体]] 与 [[TBF-BCI/ZH/知识节点/概念与原理/领域边界与分类/神经调控与脑机接口的边界|神经调控与脑机接口的边界]] 划定外部轮廓，[[TBF-BCI/ZH/知识节点/概念与原理/领域边界与分类/脑机接口发展史与关键范式演变|脑机接口发展史与关键范式演变]] 说明判据如何随范式更替被重新表述。

## 关键研究与证据（按需）

概念源头是 Vidal 1973 的论文，它确立了"直接的脑—计算机通信"这一问题域(Vidal, 1973, Annu Rev Biophys Bioeng)。定义与学科框架的定型来自 Wolpaw 等的综述，该文整理信号类型（慢皮层电位、P300、感觉运动节律、皮层神经元活动）、实时转换流程与当时的信息传输率上限，并批评了媒体的夸大宣传(Wolpaw et al., 2002, Clin Neurophysiol)；教科书层面的整理见 Wolpaw 与 Wolpaw 主编的专著(Wolpaw & Wolpaw, 2012, Oxford Univ Press)。

临床里程碑有两条线。非侵入线以 Birbaumer 等的拼写装置为代表，控制信号取自慢皮层电位(Birbaumer et al., 1999, Nature)；该文以通讯形式发表，本文仅按题名与文献类型引用，不引其字符率。侵入线以 BrainGate 系列为代表：一位四肢瘫使用者经植入初级运动皮层的 96 通道阵列，在伤后多年仍能以意图性手部运动调制放电，并用"神经光标"收发邮件(Hochberg et al., 2006, Nature)；后续两名使用者用神经控制的机械臂完成三维抓取与饮水，其中一人植入已满五年(Hochberg et al., 2012, Nature)。近年速率有实质进展：解码"尝试手写"实现每分钟 90 字符、在线 94.1%，离线加通用纠错后超过 99%(Willett et al., 2021, Nature)；语音神经假体在 50 词表下词错误率 9.1%，125000 词表下升至 23.8%，语速约每分钟 62 词(Willett et al., 2023, Nature)。

综述层面给出平衡。Lebedev 与 Nicolelis 把脑机接口界定为活体脑与人工执行器之间的实时双向链路(Lebedev & Nicolelis, 2017, Physiol Rev)；Birbaumer 与 Cohen 则指出侵入式研究的承诺同临床现实存在巨大差距，完全闭锁状态下的 BCI 训练失败，作者归因于目标导向思维与意图之间缺乏偶联(Birbaumer & Cohen, 2007, J Physiol)。

## 适用限制与不确定性

讨论 BCI 的能力必须区分三个层次：**技术可行性**问受控条件下能否解出足够准确的意图；**实际功能获益**问使用者能否在真实环境中完成日常任务并持续使用；**临床有效性**问对照试验中预设结局的改善是否超过最小临床重要差异。高分类准确率只证明第一层，单例演示即使惊艳也只证明第一层加上有限的功能获益线索。

\*\*实验室演示不等于可用产品。\*\*演示通常被试少且经过筛选、任务固定、时程以小时或数日计、有技术人员值守、失败试次可在离线分析中剔除。产品需要跨月跨年的电极与信号稳定性、使用者或照护者可独立完成的校准、故障时的安全退化路径、居家安全与监管路径。Birbaumer 与 Cohen 对"承诺与临床现实之间差距"的判断针对的正是这一落差(Birbaumer & Cohen, 2007, J Physiol)。

其余不确定性有三处：**性能数字的可比性**，范式与评价口径不同，跨文献比较字符率缺乏意义（见 [[TBF-BCI/ZH/知识节点/方法与技术/实验、基准与临床评价/M-158 公开 BCI 数据集使用与评估协议（BCIC-IV PhysioNet SSVEP P300 言语）|M-158 公开 BCI 数据集使用与评估协议（BCIC-IV PhysioNet SSVEP P300 言语）]]）；**长期效应**，电极记录质量衰减与家庭依从性缺乏大样本纵向数据；**证据等级**，本页所引研究多数仅完成摘要级核验，Birbaumer 等 1999 未取得全文，Vidal 1973 与 Wolpaw & Wolpaw 2012 仅书目层核验（见 [[TBF-BCI/ZH/知识节点/概念与原理/评价指标与证据概念/研究证据等级与偏倚|研究证据等级与偏倚]]）。

## 相关节点（按需）

- [[TBF-BCI/ZH/知识节点/概念与原理/领域边界与分类/脑机接口的侵入方式分类|脑机接口的侵入方式分类]]：本页"信号是否取自中枢"这一判据在电极位置维度上的展开。
- [[TBF-BCI/ZH/知识节点/概念与原理/领域边界与分类/脑机接口的信息交互方向|脑机接口的信息交互方向]]：界定读出与写入两类通路，是本页边界判据的直接来源。
- [[TBF-BCI/ZH/知识节点/概念与原理/领域边界与分类/主动、反应式与被动脑机接口的交互分类|主动、反应式与被动脑机接口的交互分类]]：范式分类决定可用特征族。
- [[TBF-BCI/ZH/知识节点/概念与原理/领域边界与分类/混合脑机接口|混合脑机接口]]：多信号源并联时如何判定主控信号。
- [[TBF-BCI/ZH/知识节点/概念与原理/领域边界与分类/同步与异步脑机接口控制模式|同步与异步脑机接口控制模式]]：控制时序对误触发率与自由度的约束。
- [[TBF-BCI/ZH/知识节点/概念与原理/领域边界与分类/开环与闭环脑机接口|开环与闭环脑机接口]]：反馈是否参与调节，决定校准负担与自适应策略。
- [[TBF-BCI/ZH/知识节点/概念与原理/领域边界与分类/神经假体|神经假体]]：以写入为主的邻近范畴，与本页构成读出—写入对照。
- [[TBF-BCI/ZH/知识节点/概念与原理/领域边界与分类/神经调控与脑机接口的边界|神经调控与脑机接口的边界]]：信息流方向判据的逐案辨析。
- [[TBF-BCI/ZH/知识节点/概念与原理/领域边界与分类/脑机接口发展史与关键范式演变|脑机接口发展史与关键范式演变]]：本页判据本身的历史形成过程。
- [[TBF-BCI/ZH/知识节点/概念与原理/临床与康复基础/C-085 BCI 主要临床适用人群与功能障碍|C-085 BCI 主要临床适用人群与功能障碍]]：适用对象与排除标准的细化。
- [[运动想象|运动想象]]：主动范式最常用的控制策略。
- [[TBF-BCI/ZH/知识节点/概念与原理/评价指标与证据概念/校准时间与训练负担|校准时间与训练负担]]：需校准这一性质的量化讨论。
- [[TBF-BCI/ZH/知识节点/概念与原理/评价指标与证据概念/C-099 交互效率与系统性能指标（ITR、目标获取、延迟、可用时间）|C-099 交互效率与系统性能指标（ITR、目标获取、延迟、可用时间）]]：低带宽与延迟的度量方式。
- [[TBF-BCI/ZH/知识节点/概念与原理/评价指标与证据概念/C-104 沟通输出指标（WER、CER、每分钟正确字符数）|C-104 沟通输出指标（WER、CER、每分钟正确字符数）]]：沟通类 BCI 的性能口径。
- [[TBF-BCI/ZH/知识节点/概念与原理/评价指标与证据概念/C-108 临床与用户结局指标（MCID、ADL、生活质量）|C-108 临床与用户结局指标（MCID、ADL、生活质量）]]：临床有效性层次的结局选择。
- [[TBF-BCI/ZH/知识节点/方法与技术/实验、基准与临床评价/M-142 离线评估、在线闭环评估与复现|M-142 离线评估、在线闭环评估与复现]]：演示与产品之间评估鸿沟的方法学讨论。
- [[TBF-BCI/ZH/知识节点/概念与原理/评价指标与证据概念/研究证据等级与偏倚|研究证据等级与偏倚]]：证据分级的通用框架。
- [[TBF-BCI/ZH/知识节点/器件与硬件/非侵入电生理器件/H-001 EEG 电极类型（湿式 干式 半干式 主动被动 电容式 耳电 柔性）|H-001 EEG 电极类型（湿式 干式 半干式 主动被动 电容式 耳电 柔性）]]：非侵入信号获取的器件基础。

## 关键文献与资料

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| (Vidal, 1973, Annu Rev Biophys Bioeng) | Vidal JJ, 1973, Toward direct brain-computer communication | Annu Rev Biophys Bioeng, 2: 157–180 | 10.1146/annurev.bb.02.060173.001105 | 期刊综述（历史原始文献） | 支持 BCI 术语与"直接脑—计算机通信"问题域的提出；仅书目层核验（PMID 4583653，PubMed 无摘要），未取得全文，故不引其具体系统参数 |
| (Wolpaw et al., 2002, Clin Neurophysiol) | Wolpaw JR, Birbaumer N, McFarland DJ, Pfurtscheller G, Vaughan TM, 2002, Brain–computer interfaces for communication and control | Clin Neurophysiol, 113(6): 767–791 | 10.1016/S1388-2457(02)00057-3 | 期刊综述（定义性文献） | 支持本文经典界定、适用人群、信号类型、"用户—系统相互适应"与 10–25 bits/min 上限；仅摘要级核验(PMID 12048038)，未取得全文 |
| (Birbaumer et al., 1999, Nature) | Birbaumer N, Ghanayim N, Hinterberger T, Iversen I, Kotchoubey B, Kübler A, Perelmouter J, Taub E, Flor H, 1999, A spelling device for the paralysed | Nature, 398(6725): 297–298 | 10.1038/18581 | 期刊通讯（Letter） | 支持"以慢皮层电位实现瘫痪者拼写"这一里程碑的存在；PubMed 记为 Letter 且无摘要(PMID 10192330)，未取得全文，故不引其准确率、字符率与训练时长 |
| (Hochberg et al., 2006, Nature) | Hochberg LR, Serruya MD, Friehs GM, Mukand JA, Saleh M, Caplan AH, Branner A, Chen D, Penn RD, Donoghue JP, 2006, Neuronal ensemble control of prosthetic devices by a human with tetraplegia | Nature, 442(7099): 164–171 | 10.1038/nature04970 | 期刊研究论文（单例） | 支持皮层内 96 通道阵列长期记录、神经光标与机械臂控制；仅摘要级核验（PMID 16838014）；单被试、短时程，不可外推为群体疗效 |
| (Hochberg et al., 2012, Nature) | Hochberg LR, Bacher D, Jarosiewicz B, Masse NY, Simeral JD, Vogel J, Haddadin S, Liu J, Cash SS, van der Smagt P, Donoghue JP, 2012, Reach and grasp by people with tetraplegia using a neurally controlled robotic arm | Nature, 485(7398): 372–375 | 10.1038/nature11076 | 期刊研究论文（两例） | 支持三维抓取与植入五年后仍可用；仅摘要级核验（PMID 22596161）；作者自述速度与精度不及健全人 |
| (Willett et al., 2021, Nature) | Willett FR, Avansino DT, Hochberg LR, Henderson JM, Shenoy KV, 2021, High-performance brain-to-text communication via handwriting | Nature, 593(7858): 249–254 | 10.1038/s41586-021-03506-2 | 期刊研究论文（单例） | 支持 90 字符/分、在线 94.1%、离线 >99%；摘要级核验（PMC8163299）；单被试，性能含离线语言模型后处理 |
| (Willett et al., 2023, Nature) | Willett FR, Kunz EM, Fan C, Avansino DT, Wilson GH, Choi EY, Kamdar F, Glasser MF, Hochberg LR, Druckmann S, Shenoy KV, Henderson JM, 2023, A high-performance speech neuroprosthesis | Nature, 620(7976): 1031–1036 | 10.1038/s41586-023-06377-x | 期刊研究论文（单例） | 支持 62 词/分与 9.1%／23.8% 词错误率；摘要级核验（PMC10468393）；错误率随词表规模显著上升 |
| (Birbaumer & Cohen, 2007, J Physiol) | Birbaumer N, Cohen LG, 2007, Brain-computer interfaces: communication and restoration of movement in paralysis | J Physiol, 579(Pt 3): 621–636 | 10.1113/jphysiol.2006.125633 | 期刊综述 | 支持"承诺与临床现实的差距"、完全闭锁状态训练失败、慢皮层电位与感觉运动节律训练在难治性癫痫与注意缺陷障碍中的效应；摘要级核验（PMC2151357） |
| (Lebedev & Nicolelis, 2017, Physiol Rev) | Lebedev MA, Nicolelis MAL, 2017, Brain-Machine Interfaces: From Basic Science to Neuroprostheses and Neurorehabilitation | Physiol Rev, 97(2): 767–837 | 10.1152/physrev.00027.2016 | 期刊综述 | 支持双向实时链路、感觉反馈回传、工具的身体图式同化与长期使用相关的功能恢复；仅摘要级核验（PMID 28275048） |
| (Sitaram et al., 2017, Nat Rev Neurosci) | Sitaram R, Ros T, Stoeckel L, Haller S, Scharnowski F, Lewis-Peacock J, Weiskopf N, Blefari ML, Rana M, Oblak E, Birbaumer N, Sulzer J, 2017, Closed-loop brain training: the science of neurofeedback | Nat Rev Neurosci, 18(2): 86–100 | 10.1038/nrn.2016.164 | 期刊综述 | 支持闭环训练与神经反馈的机制与效应边界；勘误见 2019, 20(5): 314, DOI 10.1038/s41583-019-0161-1；仅摘要级核验（PMID 28003656） |
| (Wolpaw & Wolpaw, 2012, Oxford Univ Press) | Wolpaw JR, Wolpaw EW (eds.), 2012, Brain–Computer Interfaces: Principles and Practice（含首章 Brain–Computer Interfaces: Something New under the Sun, pp. 3–12） | Oxford University Press, New York | 10.1093/acprof:oso/9780195388855.001.0001 | 学术专著（编者综述章） | 支持教科书层面的框架整理与"脑的新输出通路"定位；仅书目层核验，未取得正文，本文不引其具体论断与数据 |
