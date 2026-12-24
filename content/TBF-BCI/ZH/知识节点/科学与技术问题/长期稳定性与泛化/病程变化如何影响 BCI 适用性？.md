---
publish: true
type: question
title: 病程变化如何影响 BCI 适用性？
description: 整理进行性神经疾病、卒中恢复阶段及短期临床状态变化对脑机接口需求、可操作性、信号稳定性、风险获益及持续使用的影响，结合纵向人体研究和康复证据明确复评依据。
aliases: []
review_status: needs_review
agent: GPT-6.2
---

# 病程变化如何影响 BCI 适用性？

> **核心问题：** 当患者的神经疾病进展、损伤后功能逐渐恢复或临床状态发生波动时，脑机接口（Brain–Computer Interface，BCI）的功能需求、可操作性、相对获益及风险会如何改变？哪些研究能够支持根据病程进行动态适配，哪些仍不足以确定最佳开始、转换或退出时点？

## 为什么重要？

患者初次满足研究入组要求或具备操作能力，并不意味着其长期适用性不变。进行性疾病可能使常规辅助技术逐渐无法使用，增加BCI的相对价值；但疾病也可能改变神经活动、认知与感觉能力、身体耐受性或照护条件。

肌萎缩侧索硬化症（Amyotrophic Lateral Sclerosis，ALS）长期植入通信BCI病例记录了这种双向变化：随着眼控能力下降，使用者对BCI的依赖增加；多年后BCI可靠性下降，最终停止使用 (Vansteensel et al., 2024, N Engl J Med)。

对于卒中康复，损伤后时间还关系到自然恢复与干预效果的解释。不同病程阶段的试验结果不能未经比较直接外推到其他阶段 (Bernhardt et al., 2017, Int J Stroke; Liang et al., 2026, Clin EEG Neurosci)。

## 问题范围与操作性定义

本节点聚焦成人临床BCI中随时间发生的适用性变化，主要采用ALS辅助通信和卒中上肢康复证据。慢性脊髓损伤等相对稳定的疾病状态用于概念比较；本轮未系统核验其不同阶段的专项疗效。短期疲劳、急性疾病及照护变化可以影响使用，但不应自动归为不可逆的疾病进展。

本文不重复患者初次筛选的全部标准，也不提供疾病分期诊断、手术时点推荐、临床用药方案或普遍适用的复评时间表。

| 术语 | 本节点采用的口径 |
| --- | --- |
| 病程（disease course） | 疾病或损伤发生后，症状、功能及其他临床状态随时间的变化 |
| 疾病进展（disease progression） | 疾病相关损害或功能障碍随时间发展，不预设所有功能同步变化 |
| 恢复阶段（recovery phase） | 根据损伤后时间及恢复过程描述的临床或研究阶段 |
| 状态波动（state fluctuation） | 短时间内可能变化或可逆的功能、注意、疲劳或健康状态 |
| 功能匹配（feature matching） | 患者能力、需求与设备操作要求和支持条件之间的对应评价 |
| 动态适用性 | 特定患者、设备、用途及环境的匹配随时间变化；为节点分析术语 |
| 增量获益（incremental benefit） | 相对于患者当时可获得的其他方案，BCI提供的额外功能或生活价值 |
| 重新适配（reassessment and adaptation） | 根据新状态重新评价需求、设备配置、替代方案或继续使用条件 |
| 竞争事件（competing event） | 影响目标事件发生或观察的其他事件，例如在长期使用研究中死亡可阻止后续使用 |

依据 Pitt & Brumberg, 2018, Am J Speech Lang Pathol; Van Damme et al., 2024, Eur J Neurol; Bernhardt et al., 2017, Int J Stroke; Wolpaw et al., 2018, Neurology。上述为节点操作性定义；疾病阶段、研究入组资格和具体器械适应证需分别核验。

## 已有认识与主要解释

### 1. 病程通过多个维度影响适用性

| 变化维度 | 可能增加BCI价值的情况 | 可能限制使用的情况 |
| --- | --- | --- |
| 运动及言语能力 | 常规开关、口语或眼控逐渐失效 | 与特定任务有关的神经活动或残余输出难以维持 |
| 感觉能力 | 需要新的可访问输入通道 | 视觉或听觉变化影响对应刺激与反馈 |
| 注意与认知 | 合适的界面可支持现有沟通需求 | 注意、语言理解或执行功能变化影响特定任务 |
| 身体与医学状态 | 患者目标需要更少的身体操作 | 疲劳、呼吸问题、急性病或手术风险影响耐受 |
| 功能恢复 | 训练有机会获得进一步功能改善 | 残余障碍减轻后原设备的增量价值可能下降 |
| 环境与支持 | 新的协助或专业服务扩大使用机会 | 病情变化导致照护者或服务需求超过可用资源 |

此表为基于功能匹配框架、ALS管理指南及长期家庭研究的综合归纳，不代表这些因素均已有独立因果效应估计 (Pitt & Brumberg, 2018, Am J Speech Lang Pathol; Van Damme et al., 2024, Eur J Neurol; Wolpaw et al., 2018, Neurology; Vansteensel et al., 2024, N Engl J Med)。

因此，疾病严重程度与BCI适用性并不具有已验证的普遍单调关系。功能需求可能上升，但可操作性或使用机会同时下降；相反，功能改善可能使患者能够使用更简单的辅助方案。

### 2. 进行性疾病：需求增加不保证持续控制能力

ALS的运动、言语及其他临床功能可能随疾病发展变化。BCI不依赖常规自主肌肉输出的特性，使其有可能在传统沟通方式逐渐失效时提供额外价值。

但疾病进展不只涉及外周运动输出。患者所需的注意、语言、感觉、运动意图及相关神经信号也可能受到不同程度的影响。特定BCI通道能否长期维持必须由直接记录与功能测试确定，不能仅根据疾病诊断或总体功能量表推断 (Silvoni et al., 2013, ALS FTD; Vansteensel et al., 2024, N Engl J Med)。

### 3. 恢复性病程：自然恢复、共同治疗与BCI效应必须区分

卒中后身体功能变化可能包含自然恢复、行为代偿、康复治疗及其他因素。若在早期阶段开始训练，仅观察干预前后的分数变化不足以识别BCI的独立作用。慢性阶段仍可能出现功能改善，但不能把慢性期效果直接当作早期阶段的预期值。

卒中恢复研究共识建议记录发病时间、干预开始与结束时间及结局随访时间。病程分组有助于解释研究差异，却不是每名患者神经可塑性或治疗潜力的直接测量 (Bernhardt et al., 2017, Int J Stroke)。

### 4. 短期波动与持久变化需要区别

某次操作失败可能与疲劳、急性疾病、体位、刺激呈现条件或可用协助有关，而不一定代表神经退化。家庭纵向研究显示，住院、疾病变化及协助者缺席均可能减少实际使用 (Wolpaw et al., 2018, Neurology)。

评价时应区分：

- 一次或少数时段的操作异常；
- 经重复测试仍存在的功能或信号改变；
- 设备硬件、软件及校准状态变化；
- 患者目标、偏好及使用环境变化。

这些类别可能共存。本节点建议将它们作为归因审查问题，而不是仅根据某个性能变化自动确定原因。

### 5. 应在当时可获得的替代方案下评价增量价值

同一设备的技术性能保持不变，其相对临床价值也可能因其他沟通或运动辅助技术的可用性变化而改变。反之，解码准确率下降时，只要患者缺少其他有效方式，仍可能保留有意义的功能价值。

Vansteensel等的ALS病例体现了既有眼控设备失效后对BCI依赖上升的过程 (Vansteensel et al., 2024, N Engl J Med)。该现象不意味着应等待患者失去所有其他功能才讨论BCI，也不证明提前植入一定产生更大净获益。相关决定还需考虑手术、训练、疾病进展及持续服务的不确定性。

## 关键研究与证据

### 1. ALS进展与通信技能稳定：纵向研究的正向证据

Silvoni等（2013）研究ALS患者的BCI通信技能与疾病进展关系，初始纳入24名患者，计划三年随访，同时评价修订版ALS功能评定量表（ALS Functional Rating Scale–Revised，ALSFRS-R）及BCI通信技能。

研究未发现BCI通信技能与疾病进展之间存在显著关系，接受后续评价者的BCI技能得以维持。但仅3名患者完成三年随访。

(Silvoni et al., 2013, ALS FTD)

这一结果支持部分患者在运动功能退化过程中仍可能维持BCI控制能力，是对“疾病加重必然导致BCI立即失效”的反例。但仅3人完成长期随访，存在显著的筛选与失访限制；未检出关联不等于已经证明疾病进展没有影响。研究考察进入闭锁状态前的病程，不代表所有完全闭锁患者。

ALSFRS-R描述总体临床功能，不是BCI专项能力量表。不能根据某个总分直接确定患者的解码表现或使用时点。本轮核验PubMed摘要与书目，未独立复核失访详细原因、个体曲线及统计模型。

### 2. 非侵入式家庭使用：病情进展影响实际使用路径

Wolpaw等（2018）在晚期ALS患者中研究基于脑电（Electroencephalography，EEG）的家庭通信BCI，计划观察最长18个月。

| 阶段或事件 | 原研究人数 |
| --- | ---: |
| 签署同意 | 42 |
| 符合研究条件 | 39 |
| 接受操作评估 | 37 |
| 能够使用BCI并进入下一阶段 | 28 |
| 获得家庭设备 | 27 |
| 完成培训、成为家庭使用者 | 14 |
| 整个研究过程中因死亡或疾病快速进展离开 | 12 |
| 因兴趣下降离开 | 6 |

(Wolpaw et al., 2018, Neurology，Abstract及Fig. 2相关正文)

在28名能够操作BCI者中，14人未进入家庭使用阶段，其中9人因死亡或疾病快速进展、4人因BCI局限、1人失访。14名家庭使用者的实际观察为2–17个月，之后也出现病情加重、死亡、协助者丧失及选择其他设备等情况。

这说明通过初次操作评估之后，仍存在临床和环境限制。12/42是整个研究中因死亡或疾病快速进展退出的人数比例，不是所有ALS患者在一定病程中失去BCI操作能力的概率。退出原因也不等于技术失效原因。

本轮核验PubMed及PMC摘要、受试者流程相关正文，未重新分析个体病程及使用日志。

### 3. 植入式通信BCI：多年获益与后期功能丧失

Vansteensel等（2024）报告先前2016年病例的长期随访。患者使用植入式通信BCI在家庭中主动发起沟通。

| 观察阶段 | 原研究描述 |
| --- | --- |
| 初期 | 主要在眼控技术无法充分发挥作用的情境中使用BCI |
| 随疾病进展 | 眼控能力下降，BCI使用增加 |
| 超过3年 | BCI为唯一使用的通信技术，也是主动引起照护者注意的方式 |
| 植入约6年后 | 控制可靠性和实际使用量逐渐下降 |
| 植入7.5年后 | 停止使用 |

(Vansteensel et al., 2024, N Engl J Med，Summary及Discussion)

研究未发现明确硬件故障迹象，并观察到神经信号振幅下降及影像显示进行性萎缩。作者认为疾病相关神经退行性变化可能解释后期功能丧失，同时保留其他解释。

不同任务在同一电极记录中的信号表现并不完全一致，这也是作者认为单纯硬件故障可能性较低的依据之一。然而，没有发现故障迹象不等于已穷尽所有器械因素，也不能仅根据影像和信号变化的并存证明唯一因果机制。

该病例有力支持适用性和相对价值可以随病程改变，但不能据此规定所有ALS患者的最佳植入时间或平均BCI寿命。2016年初次报告与2024年长期随访属于同一患者，不重复计为独立病例。本轮核验期刊正式摘要、讨论及PMC相关正文。

### 4. 较快获得通信能力不等于已验证最晚使用阶段

Card等（2024）报告一名ALS严重构音障碍患者的皮层内语音神经假体。初次使用时，小词汇条件下的准确率达到99.6%；进一步训练后，系统在植入后8.4个月期间报告维持97.5%准确率，并支持约32词/分钟的自主节奏对话，累计对话超过248小时。

(Card et al., 2024, N Engl J Med)

该病例支持在特定患者及信号仍可利用的条件下，语音神经假体可较快提供重要通信功能。但试验不比较不同疾病阶段的植入时点，也不证明所有已完全失去运动输出者均能够获得相同表现。后续数据和模型训练参与了性能变化，不能将结果单独归因于患者病程。

本轮核验PubMed正式版摘要，未将累计对话解释为完全独立家庭使用时长，也未复核全部错误率及支持条件。

### 5. 卒中病程分组与康复研究解释

卒中恢复和康复圆桌会议（Stroke Recovery and Rehabilitation Roundtable，SRRR）2017年共识提出按发病后时间描述恢复阶段，并强调应报告干预及测量时点。

| 阶段 | 共识提出的时间口径 |
| --- | --- |
| 超急性期（hyper-acute） | 0–24小时 |
| 急性期（acute） | 1–7天 |
| 早期亚急性期（early subacute） | 7天至3个月 |
| 晚期亚急性期（late subacute） | 3–6个月 |
| 慢性期（chronic） | 超过6个月 |

(Bernhardt et al., 2017, Int J Stroke)

该共识为研究报告提供相对一致的时间框架，并明确恢复的行为变化仍可能在卒中多年后出现。不同生物过程及功能恢复速度并不一定符合固定时间界线。上述阶段不是BCI的统一开始、禁止或停止治疗时点，也不能用于其他疾病的分期。

本轮核验出版方Timeline of stroke recovery正文及相关欧洲卒中组织共识在线文本中的分期。未逐项比较不同指南的边界日定义。

### 6. 2026年BCI-FES荟萃分析：亚急性阶段的可能差异

Liang等（2026）纳入12项随机对照试验（Randomized Controlled Trial，RCT）、619名卒中患者，评价BCI驱动功能性电刺激（Functional Electrical Stimulation，FES）的上肢康复效果。

| 指标 | 原摘要结果 |
| --- | --- |
| Fugl-Meyer上肢评定（FMA-UE）合并均数差 | 5.82分 |
| 95%置信区间 | 3.04–8.59 |
| 异质性 I² | 39% |
| 亚急性卒中亚组的合并均数差 | 8.45分 |

(Liang et al., 2026, Clin EEG Neurosci)

作者报告亚急性患者平均效应较大，总体证据确定性为中等；同时指出亚组及训练参数证据受到研究数量限制。

这是对病程可能影响康复效果的直接综合证据，但不能仅凭某个亚组均值较大确定病程与干预效果之间存在独立的统计交互作用。阶段组之间还可能存在基线严重程度、共同治疗、训练方式及试验设计差异。本轮未取得全部亚组比较及交互检验，不能认定亚急性期必然优于慢性期，也不据此推荐最佳训练剂量。

本轮核验PubMed及出版方正式版本摘要；论文于2026年4月15日在线发表，11月正式卷期出版。

### 7. 慢性卒中仍可能获得功能改善

Chen与Yun（2026）针对慢性卒中上肢BCI康复纳入21项RCT、650人，报告FMA-UE合并均数差2.50，95%置信区间0.60–4.40，95%预测区间−2.52至7.22。改良Barthel指数（MBI）平均改善，但上肢动作研究量表（ARAT）未达到统计显著性，随访获益未能维持。

(Chen & Yun, 2026, J Med Internet Res)

这一结果支持慢性阶段仍可能获得平均功能改善，也提示效果大小、结局及持续性存在不确定性。不能直接将该综述的2.50与Liang等亚急性亚组的8.45相减作为病程效应：两项综述的干预范围、研究集合与统计方法不同，可能存在纳入研究重叠。

本轮核验PubMed正式版摘要及出版方书目。未独立复核全部森林图、研究重叠及随访数据，不判定适用于所有患者的最佳康复阶段。

### 8. 临床指南与动态功能匹配

欧洲神经病学学会（European Academy of Neurology，EAN）等机构2024年ALS管理指南的通信章节建议，在多学科评价中持续检查患者的沟通需求和辅助与替代沟通（Augmentative and Alternative Communication，AAC）使用能力，并及时提供适当设备及专业人员支持。

(Van Damme et al., 2024, Eur J Neurol)

指南还提醒合并额颞叶痴呆等认知问题可能影响治疗决定能力，需要专业团队评价。该指南并未规定所有ALS患者应该接受BCI，也不等同于植入器械的适应证；它提供了随病程调整通信支持的临床原则。

Pitt与Brumberg（2018）的BCI功能匹配框架具体考虑感觉、运动、[[TBF-BCI/ZH/知识节点/概念与原理/神经表征与认知行为/运动想象|运动想象]]、认知、读写、医学及外部使用条件。其示例为假设病例，不是已经前瞻验证的预后模型 (Pitt & Brumberg, 2018, Am J Speech Lang Pathol)。

本轮核验EAN出版方通信章节与PubMed书目，以及功能匹配论文公开摘要、相关正文。两者均不能提供跨设备统一筛选分数或复评周期。

### 9. 已有证据如何用于动态复评？

以下是针对病程变化的证据审查归纳，作为上一节研究结果的应用说明，不是新的临床决策量表。

| 评价维度 | 需要比较的纵向资料 | 可能需要进一步核查的情形 |
| --- | --- | --- |
| 临床病程 | 诊断、发病时间、疾病严重程度及其变化 | 新的功能障碍或急性病 |
| 主要目标 | 患者实际希望保留或改善的活动 | 原目标已达成或需求改变 |
| 残余能力 | 沟通、感觉、认知及任务所需能力 | 原范式无法适配 |
| 神经记录 | 信号质量、任务相关信息、设备状态 | 跨次持续下降或异常变化 |
| 实际控制 | 成功率、错误、所需协助及真实任务 | 反复失败或控制不可信 |
| 替代技术 | 现有设备的能力、可获得性及负担 | 出现更合适方案或原方案失效 |
| 医学与风险 | 当前状态、手术或长期使用相关风险 | 风险获益发生实质变化 |
| 支持条件 | 家庭照护、训练、技术与临床服务 | 使用机会减少或服务中断 |
| 患者选择 | 当前偏好、理解及决定能力 | 意愿变化或需要新的沟通支持 |

依据：Vansteensel et al., 2024, N Engl J Med; Wolpaw et al., 2018, Neurology; Van Damme et al., 2024, Eur J Neurol; Pitt & Brumberg, 2018, Am J Speech Lang Pathol。

对于长期研究，应记录是否继续使用、实际暴露时长、设备状态及退出原因；死亡、疾病快速进展和选择替代技术不能全部归类为BCI失效。仅分析完成随访者可能低估整个临床路径中的困难。具体统计分析应根据研究目标处理失访、死亡和其他竞争事件。

复评可能支持继续使用、调整界面或训练、重新评价设备状态、转换其他辅助技术或停止使用；不能仅凭某一指标自动决定。停止或变更临床必需设备尤其需要考虑功能连续性，由患者与专业团队共同判断。

## 当前较稳妥的回答

1. **病程通过需求、可操作性及风险获益共同改变BCI适用性。** 功能障碍加重并不保证相对价值单向增加，也不意味着BCI必然立即失效。
2. **进行性疾病中的控制能力可能保持，也可能在后期下降。** ALS纵向研究支持部分患者长期维持技能，而多年植入病例显示相对获益上升后仍可能发生功能丧失。
3. **康复型BCI需要区分疾病阶段和自然恢复。** 亚急性研究中可能出现较大平均效应，慢性阶段也有改善证据，但不同综述及亚组不能直接确定个人最佳治疗时点。
4. **状态波动、设备变化和疾病进展应分别审查。** 一次异常或总体功能量表变化不足以判定神经信号失效或永久不适用。
5. **临床适用性需要动态复评。** 应结合患者目标、残余能力、替代技术、医学风险和实际支持条件，而非以首次评估或单一解码准确率作永久结论。

依据：Silvoni et al., 2013, ALS FTD; Wolpaw et al., 2018, Neurology; Vansteensel et al., 2024, N Engl J Med; Liang et al., 2026, Clin EEG Neurosci; Chen & Yun, 2026, J Med Internet Res; Van Damme et al., 2024, Eur J Neurol。

本轮证据不足以确定跨病种、跨架构的统一BCI开始时点、疾病严重程度阈值、复评间隔或退出标准。

## 证据质量与推断边界

- Silvoni等为纵向小样本研究，三年完成者仅3人；没有显著关联不能证明病程对所有患者均无影响。
- Wolpaw家庭研究为特定非侵入式系统的观察性证据，筛选和退出明显；未独立识别病程、设备负担及照护支持的因果贡献。
- Vansteensel长期研究与Card语音研究分别来自单病例。前者支持病程相关解释但仍存在替代机制；后者不比较疾病阶段或最佳植入时点。
- 卒中恢复阶段共识用于研究时间报告，并非BCI适应证。Liang与Chen、Yun的综合研究仅核验摘要及部分出版方资料；未复核完整亚组交互、研究重叠及长期结果。
- EAN指南为ALS综合临床管理原则，功能匹配框架为专业建议；不是已验证的BCI长期适用性预测工具。
- 本轮直接资料主要覆盖成人ALS和卒中；未全面核验多发性硬化、帕金森病、脊髓损伤不同阶段、儿童或意识障碍的专项适用性证据。
- 核验日期2026-12-08。本轮采用针对性检索，非系统综述；不构成个体医疗适应证或治疗时点判断。

## 未解决问题

- 哪些纵向临床指标及神经信号特征能够预测BCI未来的可操作性和实际功能价值？
- ALS等进行性疾病中，怎样估计不同开始时点的净获益、手术风险和未来沟通需求？
- 在统一干预与对照条件下，卒中不同恢复阶段是否具有可重复的治疗效应差异？
- 如何区分病程进展、慢性植入状态、模型变化和短期波动对性能下降的独立贡献？
- 如何建立可验证的动态功能匹配和重新适配流程，同时减少患者因设备调整或退出而失去必要沟通能力？

## 关键文献与资料

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| (Silvoni et al., 2013, ALS FTD) | Silvoni S, Cavinato M, Volpato C, et al. Amyotrophic lateral sclerosis progression and stability of brain-computer interface communication | Amyotrophic Lateral Sclerosis and Frontotemporal Degeneration 14(5–6), 390–396 | https://doi.org/10.3109/21678421.2013.770029 | 人体纵向研究 | PubMed摘要；初始24人、三年完成3人，技能稳定及失访限制 |
| (Wolpaw et al., 2018, Neurology) | Wolpaw JR, Bedlack RS, Reda DJ, et al. Independent home use of a brain-computer interface by people with amyotrophic lateral sclerosis | Neurology 91(3), e258–e267 | https://doi.org/10.1212/WNL.0000000000005812 | 人体家庭纵向研究 | 摘要及PMC流程正文；病情进展、家庭使用及退出 |
| (Vansteensel et al., 2024, N Engl J Med) | Vansteensel MJ, Leinders S, Branco MP, et al. Longevity of a Brain–Computer Interface for Amyotrophic Lateral Sclerosis | New England Journal of Medicine 391, 619–626 | https://doi.org/10.1056/NEJMoa2314598 | 长期单病例 | 正式摘要、讨论及PMC文本；需求、神经信号与长期使用变化 |
| (Card et al., 2024, N Engl J Med) | Card NS, Wairagkar M, Iacobacci C, et al. An Accurate and Rapidly Calibrating Speech Neuroprosthesis | New England Journal of Medicine 391, 609–618 | https://doi.org/10.1056/NEJMoa2314132 | 人体单病例研究 | 正式版PubMed摘要；语音通信可行性，非病程阶段比较 |
| (Bernhardt et al., 2017, Int J Stroke) | Bernhardt J, Hayward KS, Kwakkel G, et al. Agreed definitions and a shared vision for new standards in stroke recovery research: The Stroke Recovery and Rehabilitation Roundtable taskforce | International Journal of Stroke 12(5), 444–450 | https://doi.org/10.1177/1747493017711816 | 专家共识 | 出版方病程相关正文；恢复研究分期，不是BCI适应证 |
| (Liang et al., 2026, Clin EEG Neurosci) | Liang F, Chen X, Li B, Yang B. Brain-Computer Interface Combined with Functional Electrical Stimulation for Post-Stroke Upper Limb Motor Recovery: A Systematic Review and Meta-Analysis | Clinical EEG and Neuroscience 57(6), 529–541；2026-04-15在线 | https://doi.org/10.1177/15500594261441055 | 系统综述与荟萃分析 | 正式摘要；12项RCT、619人及亚急性亚组，未复核交互检验 |
| (Chen & Yun, 2026, J Med Internet Res) | Chen H, Yun G. Efficacy of Brain-Computer Interface Therapy for Upper Limb Rehabilitation in Chronic Stroke: Systematic Review and Meta-Analysis of Randomized Controlled Trials | Journal of Medical Internet Research 28, e79132 | https://doi.org/10.2196/79132 | 系统综述与荟萃分析 | 正式摘要；慢性卒中21项RCT、650人及随访限制 |
| (Van Damme et al., 2024, Eur J Neurol) | Van Damme P, Al-Chalabi A, Andersen PM, et al. European Academy of Neurology (EAN) guideline on the management of amyotrophic lateral sclerosis in collaboration with European Reference Network for Neuromuscular Diseases (ERN EURO-NMD) | European Journal of Neurology 31(6), e16264 | https://doi.org/10.1111/ene.16264 | 临床指南 | 出版方通信章节及一般说明；持续AAC复评，非BCI专用适应证 |
| (Pitt & Brumberg, 2018, Am J Speech Lang Pathol) | Pitt KM, Brumberg JS. Guidelines for Feature Matching Assessment of Brain–Computer Interfaces for Augmentative and Alternative Communication | American Journal of Speech-Language Pathology 27(3), 950–964 | https://doi.org/10.1044/2018\_AJSLP-17-0135 | 功能匹配框架 | 摘要及PMC正文；多维度能力匹配，假设病例而非预测模型 |
