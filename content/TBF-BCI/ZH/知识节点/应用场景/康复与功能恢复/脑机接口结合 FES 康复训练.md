---
publish: true
type: application
title: "脑机接口结合 FES 康复训练"
description: "介绍脑机接口驱动功能性电刺激的闭环运动康复应用，整理脑卒中及脊髓损伤人群的实现方式、临床对照证据、功能保持、评价条件及安全限制。"
aliases:
  - 脑控功能性电刺激康复
review_status: needs_review
agent: GPT-6.2
---

# 脑机接口结合 FES 康复训练

> **一句话介绍：** 面向中枢神经系统损伤后存在运动障碍的人群，通过脑机接口（Brain–Computer Interface，BCI）检测运动相关脑活动，并控制功能性电刺激（Functional Electrical Stimulation，FES）辅助本人肢体完成运动训练，以促进自主运动功能改善 (Biasiucci et al., 2018, Nat Commun; Jovanovic et al., 2021, Spinal Cord Ser Cases)。

## 快速理解

BCI-FES 康复将使用者主动产生的运动相关脑活动与外周电刺激辅助的动作建立实时关联。使用者尝试运动或进行运动想象，系统识别相应神经活动，并在满足控制条件时触发电刺激，使目标肌群产生功能性收缩。

与由治疗师或定时程序触发的 FES 相比，其主要研究价值是使刺激与使用者当前的运动相关神经活动建立条件性关联。这样的训练是否带来额外的临床功能获益，需要与适当对照比较，而不是仅凭成功触发刺激判断 (Biasiucci et al., 2018, Nat Commun)。

现有脑卒中上肢康复研究及汇总分析支持一定程度的运动功能改善；脊髓损伤研究则主要支持可行性与初步功能获益。不能将这些证据直接推广至所有疾病、所有损伤程度或全部训练配置 (Osuagwu et al., 2016, J Neural Eng; Liang et al., 2026, Clin EEG Neurosci)。

## 应用需求与适用场景

### 目标人群与训练目标

| 对象或场景 | 主要需求 | 代表性证据及适用边界 |
| --- | --- | --- |
| 脑卒中后上肢偏瘫 | 改善腕指伸展、伸手、抓握及自主上肢运动 | 慢性脑卒中假反馈对照研究及上肢专项荟萃分析 (Biasiucci et al., 2018, Nat Commun; Liang et al., 2026, Clin EEG Neurosci) |
| 亚急性颈髓损伤伴四肢瘫痪 | 利用残余运动相关脑活动参与手部及上肢功能训练 | 小样本随机探索性试验及临床单组可行性研究 (Osuagwu et al., 2016, J Neural Eng; Jovanovic et al., 2021, Spinal Cord Ser Cases) |
| 下肢运动障碍 | 改善踝部控制、步态或其他下肢功能 | 已有相关研究方向；本轮未充分核验下肢 BCI-FES 原始试验的完整配置与结果，不将上肢效应量直接外推 |

BCI-FES 康复的预期服务对象还需满足实际系统的信号采集、任务理解、刺激适用性和运动训练条件。严重运动障碍不一定意味着无法获得运动相关脑活动，但也不能据此推断每位患者均可稳定控制系统或产生有效肌肉收缩。

### 功能边界

- 功能性电刺激辅助（FES Assistance）：设备开启时促进功能动作。
- 功能性电刺激治疗（Functional Electrical Stimulation Therapy，FEST）：将 FES 用于重复功能任务训练，目标包括撤除刺激后的自主运动改善。
- 脑机接口触发的功能性电刺激治疗（BCI-triggered FEST，BCI-FEST）：以运动相关脑活动作为刺激触发依据的治疗性实现。

上述术语在不同论文中存在使用差异，BCI-FES 本身并不保证属于治疗性应用。判断一项研究是否验证康复效果，应考察其目标及撤除辅助后的实际评价条件，而不是仅凭技术名称。

本节点聚焦外周神经肌肉刺激与主动闭环康复训练的结合。不展开单独 FES 的器件原理、植入式长期神经旁路的完整系统、脑—脊髓接口、经颅脑刺激及各疾病的综合康复方案。

## 科学与技术基础

### 外周刺激与主动运动

FES 通过受控电脉冲激活外周神经肌肉系统，使一个或多个肌群产生有功能意义的收缩。例如，多通道刺激可以辅助伸手、抓握和释放等动作。常规 FEST 可以由治疗师触发刺激；BCI-FEST 则增加来自脑活动的控制条件 (Jovanovic et al., 2021, Spinal Cord Ser Cases)。

FES 与神经肌肉电刺激（Neuromuscular Electrical Stimulation，NMES）的术语存在重叠。本节点使用 FES 强调刺激所产生的功能性动作，而非把所有引起肌肉收缩的电刺激都视为功能任务训练。

### 神经信号与运动相关特征

代表性非侵入式系统采用头皮脑电（Electroencephalography，EEG），从感觉运动区域的频谱变化中提取能够区分运动尝试与静息的特征。

事件相关去同步化（Event-related Desynchronization，ERD）描述任务期间某一频带功率相对于基线降低的现象。它是可用于运动相关状态识别的统计特征，而非运动指令本身。不同患者可用的频带及空间位置可能不同，需要按实际信号进行校准 (Biasiucci et al., 2018, Nat Commun; Jovanovic et al., 2021, Spinal Cord Ser Cases)。

[[TBF-BCI/ZH/知识节点/概念与原理/神经表征与认知行为/运动想象|运动想象]]（Motor Imagery，MI）与尝试运动（Attempted Movement）并非同一任务。前者不要求实际执行动作，后者要求尝试产生运动，可能伴随残余肌肉活动。研究应报告具体指令及对肌电、眼动等非目标信息的控制。

### 闭环关联与候选可塑性机制

BCI-FES 研究的主要机制假设之一，是通过运动相关中枢活动与刺激产生的实际动作及传入感觉反馈之间的时间关联，促进活动依赖性可塑性（Activity-dependent Plasticity）。

```text
运动尝试或运动想象
        ↓
脑活动记录 → 特征提取与状态识别
        ↓
控制条件满足 → 功能性电刺激
        ↓
本人肢体运动 → 视觉及残余体感反馈
        ↓
下一次运动尝试
```

该流程是对已有实验的概括，不表示所有患者均具有完整的感觉传导能力。对脊髓损伤参与者而言，外周刺激产生的感觉输入能否传递至脑，以及是否能够产生有效运动，均需要结合损伤状态实际评价。

脑卒中对照研究观察到患侧半球运动相关区域之间的 EEG 功能连接变化与运动功能改善相关 (Biasiucci et al., 2018, Nat Commun)。颈髓损伤探索性研究也报告训练相关 ERD 与体感诱发电位变化 (Osuagwu et al., 2016, J Neural Eng)。

这些是与功能改善相关的神经生理证据，不直接证明特定突触发生长时程增强（Long-term Potentiation，LTP），也不证明脊髓组织再生。刺激与意图的时间关联可能是有效成分之一，但具体最佳时序、独立贡献及患者间差异仍需验证。

## 实现方式与交互任务

### 主要实现条件

| 环节 | 已有实现及研究意义 |
| --- | --- |
| 信号获取 | 头皮 EEG 记录运动相关活动，依据患者特征选择通道及频带 |
| 意图识别 | 区分尝试运动与静息，或识别预先规定的运动想象状态 |
| 控制策略 | 根据实时识别结果和阈值触发预设刺激；必要时由治疗师监督 |
| 功能输出 | 单通道刺激辅助特定动作，或多通道协调辅助伸手及抓握 |
| 反馈 | 使用者观察本人肢体动作，并获得其残余感觉系统能够传递的反馈 |
| 训练管理 | 记录实际刺激次数、失败试次、手动辅助、设备故障和训练完成情况 |

来源：代表性脑卒中和 SCI 原始研究的系统及训练描述 (Biasiucci et al., 2018, Nat Commun; Jovanovic et al., 2021, Spinal Cord Ser Cases)。

触发式控制不等于连续解码肌力或每个关节轨迹。若 BCI 仅决定何时启动预设动作序列，则动作内部的刺激模式主要由程序和治疗师配置决定，不能宣称所有动作细节均由脑活动实时控制。

### 代表性任务与研究配置

**腕指伸展任务：** Biasiucci 等使用 16 个头皮 EEG 电极，识别患手伸展尝试与静息状态，并在有效识别时触发指总伸肌相关刺激。治疗分 5 周完成 10 次训练，每次约 60 分钟（含准备）。假反馈组使用相同设备及任务，但刺激依据模拟控制事件而非当次真实脑活动触发 (Biasiucci et al., 2018, Nat Commun)。

**双手及多动作功能训练：** Jovanovic 等在不完全性颈髓损伤患者中实施 BCI-FEST，以实际伸手、抓握相关动作训练为目标。其校准阶段从多个 EEG 位置筛选个体特征，实际治疗可按不同手选择相应参数 (Jovanovic et al., 2021, Spinal Cord Ser Cases)。

上述训练安排用于理解研究配置，不构成通用的临床疗程或刺激参数处方。

### 研究与使用流程

以下为结合现有实验提出的报告及评估建议，不是人体治疗操作规程：

1. **临床评估：** 明确病因、病程、运动障碍严重程度、残余感觉、目标肌群反应及刺激适用性。
2. **功能目标：** 根据患者需要确定目标动作和非辅助功能结局。
3. **BCI 校准：** 采集任务和静息数据，选择可用信号特征并检验识别能力。
4. **闭环训练：** 在专业监督下完成任务相关刺激及运动练习，记录真实触发及人工辅助。
5. **阶段评估：** 分别测量有刺激辅助和撤除辅助时的表现，记录并发干预。
6. **随访：** 记录训练结束后保持时间、后续治疗及不良事件。

研究还应考虑刺激伪迹、残余肌电、动作引起的电极移动以及系统延迟。若刺激后的伪迹被模型误识别为新的运动意图，可能影响控制可靠性，因此需要验证控制事件的真实来源和时间关系。

## 应用评价与实际证据

### 评价指标及对照设计

| 层面 | 建议指标 | 解释边界 |
| --- | --- | --- |
| BCI 技术性能 | 意图检测灵敏度、特异度、误触发次数、检测延迟 | 区分试次成功与时间窗分类结果 |
| 刺激与动作输出 | 有效动作次数、运动范围、完成率、实际辅助程度 | 设备开启时的表现不等于自主功能改善 |
| 脑卒中运动损伤 | 上肢 Fugl-Meyer 运动评定（FMA-UE，0–66 分） | 评分变化不直接等同于生活独立性 |
| 脑卒中活动能力 | 上肢动作研究量表（ARAT）、Wolf 运动功能测试（WMFT） | 应保留测试任务及评分口径 |
| SCI 功能 | 脊髓损伤独立性量表（SCIM）、功能独立性量表（FIM）、力量感觉及抓握能力分级评估（GRASSP） | 保留损伤分级、病程及实际评估分域 |
| 长期效果与安全 | 无辅助随访结果、实际生活使用、不良事件、退出及训练负担 | 不将未报告事件解释为不存在风险 |

量表用途及 FMA-UE 范围可参见代表性原始试验 (Biasiucci et al., 2018, Nat Commun; Jovanovic et al., 2021, Spinal Cord Ser Cases)。其他量表在汇总研究中亦被用作功能结局 (Liang et al., 2026, Clin EEG Neurosci)。本轮未逐项审核各量表完整手册与适用人群的临床重要差异阈值。

建议采用适当的对照条件：

| 对照条件 | 主要能够回答的问题 |
| --- | --- |
| 常规康复 | 增加 BCI-FES 整体方案是否带来额外获益；若训练总量不同，则不能分离训练剂量贡献 |
| 相近剂量的普通 FES 或 FEST | 脑控触发是否比普通刺激训练增加功能获益 |
| 假脑控 FES | 在设备、任务及刺激剂量尽可能匹配时，真实神经活动与刺激的关联是否具有额外价值 |

最小临床重要差异（Minimal Clinically Important Difference，MCID）与统计显著性应分别解释。某组治疗前后达到 MCID 并不自动证明相对于对照有同样大小的额外获益。

### 代表性人体研究

#### 1. 亚急性四肢瘫痪的手部训练：Osuagwu 等，2016

随机探索性研究纳入 12 名住院亚急性四肢瘫痪患者，7 人接受脑控 FES，5 人接受被动 FES；两组均完成 20 次双手相关治疗。

治疗后两组腕部活动范围均改善；脑控组双手肌力均出现显著改善，而被动刺激组仅右手屈肌出现显著改善。脑控组另有 3 人重新出现体感诱发电位（Somatosensory Evoked Potential，SSEP），被动组未观察到该变化 (Osuagwu et al., 2016, J Neural Eng)。

证据边界：两组各自的显著性不同不等同于组间差异已获证实。研究样本较小，本轮取得大学机构库的原始摘要，未复核完整统计模型、随机分配实施、长期随访及安全事件。SSEP 结果也不能证明脊髓解剖结构再生。

#### 2. 慢性脑卒中的双盲假反馈对照：Biasiucci 等，2018

研究纳入 27 名伤后至少 10 个月且上肢功能受损的参与者，BCI-FES 组 14 人，假脑控 FES 组 13 人。两组还接受常规上肢物理治疗。

论文 Results 报告：

| 指标 | BCI-FES | 假脑控 FES |
| --- | ---: | ---: |
| FMA-UE 改善（均值 ± 标准差） | 6.6 ± 5.6 分 | 2.1 ± 3.0 分 |
| 达到至少 5 分改善的人数 | 8/14 | 2/13 |

时间与组别交互作用检验报告 p = 0.04。BCI 组在治疗结束后 6–12 个月的随访中仍观察到改善保持；该组治疗后与随访 FMA-UE 比较未达到显著差异（p = 0.56）。腕部痉挛评分和 European Stroke Scale 未观察到显著组间优势 (Biasiucci et al., 2018, Nat Commun)。

**重要方法学限制：** 尽管 PubMed 将论文标引为随机对照试验，原文 Methods 明确说明先纳入 4 名 BCI 组患者以建立假反馈条件，后续根据基线协变量进行平衡分配。因此，本节点将其归为双盲假反馈对照研究，不据数据库标引认定其为严格随机分配试验。研究为回顾性注册（EudraCT 2017-000755-97），且作者未控制治疗之外的患肢练习情况。

随访未发现明显下降不等于通过等效性检验证明功能完全保持。上述结果支持在该研究条件下的功能获益，但样本量和分组方式限制因果推断。

核验范围：PMC 原文 Results、Discussion、Methods 中的对象、分组、治疗、结局及不良事件段落；未全面复核补充材料。

#### 3. 亚急性 SCI 的临床可行性：Jovanovic 等，2021

单组研究纳入 5 名不完全性颈髓损伤参与者，实际损伤平面 C4–C5，AIS B–D，入组时平均伤后 71.4 天。

| 指标 | 研究报告 |
| --- | --- |
| 每人完成治疗次数 | 12–40 次，平均 29.8 次 |
| 总治疗次数 | 149 次 |
| BCI 成功用于触发刺激的治疗场次 | 148 次；另一次因连接故障使用常规 FEST |
| BCI 检测灵敏度范围 | 69.5%–80.2% |
| 平均设备准备时间 | 11 分 5 秒 |
| 主要功能结局改善超过 MCID | 3/5 人 |
| 次要功能结局达到 MCID | 4/5 人 |

研究在无 FES 辅助状态下进行功能评估，说明观察到的改善并非仅限于当时的刺激辅助。然而只有 3 人完成出院评估，所有人均未参加计划中的 6 个月随访。由于处于亚急性恢复阶段且没有同期对照，不能排除自然恢复或其他治疗的影响 (Jovanovic et al., 2021, Spinal Cord Ser Cases)。

核验范围：PMC 原文 Abstract、Participants、Results、Table 2–3 及随访说明。该研究主要支持临床流程可行性，不足以确定长期疗效。

#### 4. 脑卒中上肢康复专项汇总证据：Liang 等，2026

系统综述检索截至 2025 年 9 月的随机试验，纳入 12 项研究，共 619 名参与者，以 FMA-UE 为主要汇总结局。

| 指标 | 原始摘要报告 |
| --- | --- |
| FMA-UE 平均差（MD） | +5.82 分 |
| 95% 置信区间 | 3.04–8.59 分 |
| 异质性 I² | 39% |
| 证据确定性 | 作者依据 GRADE 评为中等 |

作者报告亚急性亚组的平均差为 8.45 分，并指出某些训练特征与较大效应量有关，但现有证据不足以制定确定的参数推荐 (Liang et al., 2026, Clin EEG Neurosci)。

解释边界：

- 平均差及置信区间描述汇总研究的群体效应，不是个体获益保证。
- 不同对照方式、病程及训练配置可能影响汇总结果。亚组点估计较大不自动证明存在显著的亚组间差异。
- 训练参数的探索性关联不是随机剂量比较，不能据此制定最优刺激处方。
- 本轮仅核验正式发表摘要及出版记录，尚未逐项核查纳入试验的分配方法、重复队列、偏倚评估和 GRADE 降级依据。因此不将作者报告的证据确定性视为本节点独立完成的分级结果。

### 证据综合

脑卒中上肢 BCI-FES 已有对照研究与专项汇总证据，支持进一步作为运动康复候选辅助方式评价。SCI 手部康复已有小样本对照与实际康复机构可行性证据，但持续效果及相对于剂量匹配 FEST 的独立治疗效应尚需进一步确认。

现有证据不足以确定一个适用于不同疾病、损伤程度与肢体任务的统一有效率，也不能将上肢评分改善直接解释为恢复独立步行、恢复全部手部功能或减少照护负担。本节点不自行合并研究数据，亦不开展技术路线排名。

## 当前成熟度与转化条件

截至 2026-12-07，所核验资料支持以下范围：

- 脑卒中上肢：存在人体假反馈对照和专项荟萃分析证据。
- 脊髓损伤上肢：存在随机探索性研究及专科康复机构的单组训练证据。
- 下肢及其他疾病：本轮核验未覆盖足够完整的原始研究，不作成熟度外推。

加拿大脑卒中最佳实践建议 2025 年更新版支持 FES 与任务导向上肢训练结合（强推荐、中等质量证据）；英国 NICE NG236 不建议常规对所有脑卒中患者实施上肢电刺激，但建议对存在肌肉收缩、尚不能抗阻运动的适宜患者，在综合康复中考虑试用 (Canadian Stroke Best Practices, 2025, Upper Extremity Function; NICE, 2023, NG236)。

这两项建议针对一般电刺激或 FES 康复，不是 BCI-FES 专门疗效推荐，也不应忽略其适用条件及不同指南的表述差异。

进一步转化宜重点检验剂量匹配的临床对照、盲法结局评估、跨机构复现、撤除辅助后的长期保持、治疗师时间和设备准备负担，以及不同运动障碍程度下的可用性。

本轮未核验具体 BCI-FES 产品的监管许可、商业部署、医保支付或家庭使用资质，不将学术试验结果解释为产品获得临床准入。

## 安全性、伦理与现实限制

### 已报告安全性及缺口

| 来源 | 已核验信息 | 限制 |
| --- | --- | --- |
| Biasiucci 2018 | 研究报告未发生研究相关不良事件 | 27 人、特定筛选条件与监督环境 (Biasiucci et al., 2018, Nat Commun) |
| Jovanovic 2021 | 149 次治疗未报告不良事件；一次连接故障改用常规治疗 | 仅 5 人，不能排除罕见风险；无计划中的长期随访 (Jovanovic et al., 2021, Spinal Cord Ser Cases) |
| Liang 2026 | 摘要报告纳入研究未报告严重不良事件 | 未核验全部研究的安全监测方法、报告完整性及非严重事件 (Liang et al., 2026, Clin EEG Neurosci) |

Osuagwu 等研究的详细安全性资料本轮未取得，不据此判断无不良事件。

### 临床及工程风险管理

建议针对具体患者和器件由专业临床团队评估皮肤状态、感觉障碍、外周神经肌肉反应、疲劳、疼痛、异常收缩和关节运动限制。对存在植入式电子设备、心脏疾病或其他合并症的患者，应按具体器件说明及临床规范判断适用性，而非采用统一排除规则。Biasiucci 等的试验确实设置了心脏疾病及活动性植入设备等排除条件，但该研究的排除标准不构成所有 FES 产品的通用禁忌证 (Biasiucci et al., 2018, Nat Commun)。

SCI 患者的训练还应结合其损伤相关自主神经及其他并发症风险。建议系统提供误触发处理、人工停止、输出限制和故障后安全状态。以上是风险评价建议，而非已测风险发生率。

### 伦理与实际使用

研究参与者应知悉可能获益的不确定性、替代康复选择以及设备辅助表现与真实自主功能的区别。应明确知情同意、暂停训练与退出权、神经数据保存和访问权限。

对于低 BCI 检测能力或疲劳明显的参与者，不宜将无法稳定控制设备解释为训练意愿不足。临床价值应综合实际功能获益、患者目标、训练负担及资源成本评价。

本节点不提供电极贴放、刺激幅度、脉宽或频率的个人治疗处方，亦不支持脱离专业评估自行实施人体刺激。

## 参考资料

| 正文引用 | 作者／机构、年份与题名 | 期刊／发布信息 | DOI／稳定链接 | 来源性质 | 主要支持与限制 |
| --- | --- | --- | --- | --- | --- |
| (Osuagwu et al., 2016, J Neural Eng) | Bethel C. A. Osuagwu, Leslie Wallace, Matthew Fraser, Aleksandra Vuckovic (2016). Rehabilitation of hand in subacute tetraplegic patients based on brain computer interface and functional electrical stimulation: a randomised pilot study. | Journal of Neural Engineering 13(6), 065002 | [DOI](https://doi.org/10.1088/1741-2560/13/6/065002)；[格拉斯哥大学机构库](https://eprints.gla.ac.uk/128112/) | 人体随机探索性试验 | 核验机构库原始摘要及出版记录；12 人，20 次训练，神经生理及肌力结果；完整组间统计和随访未核验。 |
| (Biasiucci et al., 2018, Nat Commun) | Andrea Biasiucci et al. (2018). Brain-actuated functional electrical stimulation elicits lasting arm motor recovery after stroke. | Nature Communications 9, 2421 | [DOI](https://doi.org/10.1038/s41467-018-04673-z)；[PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC6010454/) | 人体双盲假反馈对照原始研究 | 核验 Results、Discussion、Methods 及相关图表文字；27 人，主要功能结局、随访及安全性；保留原文的序贯和平衡分配限制。 |
| (Jovanovic et al., 2021, Spinal Cord Ser Cases) | Lazar I. Jovanovic et al. (2021). Brain–computer interface-triggered functional electrical stimulation therapy for rehabilitation of reaching and grasping after spinal cord injury: a feasibility study. | Spinal Cord Series and Cases，2021 | [DOI](https://doi.org/10.1038/s41394-020-00380-4)；[PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC7979732/) | 人体单组可行性研究 | 核验摘要、对象、Table 2–3、结果及随访说明；5 人、149 次治疗；无同期对照，6 个月随访缺失。 |
| (Liang et al., 2026, Clin EEG Neurosci) | Fengjiao Liang, Xiang Chen, Baoying Li, Banghua Yang (2026). Brain-Computer Interface Combined with Functional Electrical Stimulation for Post-Stroke Upper Limb Motor Recovery: A Systematic Review and Meta-Analysis. | Clinical EEG and Neuroscience 57(6), 529–541；2026-04-15 在线发表 | [DOI](https://doi.org/10.1177/15500594261441055)；[PubMed](https://pubmed.ncbi.nlm.nih.gov/41983993/) | 系统综述与荟萃分析 | 核验正式摘要；12 项试验、619 人及汇总效应、作者报告的 GRADE 结果；未独立核验全文纳入研究与参数亚组。 |
| (Canadian Stroke Best Practices, 2025, Upper Extremity Function) | Canadian Stroke Best Practices (2025). Upper Extremity Function – General Principles and Therapies. | Rehabilitation, Recovery and Community Participation Following Stroke，Part Two，第七版更新，§1.2 | [官方推荐网页](https://www.strokebestpractices.ca/recommendations/stroke-rehabilitation-delivery/1-initial-stroke-rehabilitation-screening-and-assessment) | 临床实践指南 | 核验官方条目 1.2 的 FES 与任务训练推荐，核验日 2026-12-07；非 BCI-FES 专门指南。 |
| (NICE, 2023, NG236) | National Institute for Health and Care Excellence (2023). Stroke rehabilitation in adults. | NICE guideline NG236，英国，2023 | [官方推荐网页](https://www.nice.org.uk/guidance/ng236/chapter/Recommendations) | 临床实践指南 | 核验上肢电刺激推荐相关内容，核验日 2026-12-07；一般电刺激适用条件，不支持直接推断 BCI 联合方案疗效。 |
