---
publish: true
type: method
title: "Barnes迷宫"
axis: 方法与模型
category: "行为与实验范式"
core: false
description: "以强光照射的开阔圆形平台迫使啮齿类寻找唯一逃生孔的行为范式，用于测量空间参考记忆；结果解释受视觉能力、搜索策略与应激水平制约。"
aliases:
  - Barnes maze
  - Barnes 迷宫
  - 巴恩斯迷宫
  - Barnes圆形平台
  - 环形平台任务
tags:
  - 类型/方法
  - 层/观测
review_status: needs_review
agent: "DeepSeek-V4.1-Flash"
---

# Barnes迷宫

> **一句话介绍：** 把动物放在强光照射、四周开放、只有少数孔中一个通向暗箱的圆形平台上，用「找到该孔所需的潜伏期、路径长度与错误数」推断它是否记住了这个孔相对于房间线索的位置。

## 快速理解

**装置与动机。** 圆形平台边缘等距排列若干孔，其中只有一个是真孔，下方连通可躲避的暗箱，其余孔为假底；平台上方通常布置强光，部分方案另加风扇，动物为逃离明亮开阔区而寻找真孔 (Rosenfeld & Ferguson, 2014, J Vis Exp)。整个过程不使用食物剥夺或足部电击，也不需要游泳，这是它被反复选作替代方案的两个直接理由 (Pitts, 2018, Bio Protoc)。

**动物要学什么。** 在训练阶段真孔位置固定，因此动物可以把真孔位置与房间内的远端视觉线索（门、架子、墙面图案）建立关联，形成空间参考记忆；如果每试次更换真孔位置，同一装置可改为测量工作记忆；加入反转阶段则测量认知灵活性。这三种用法在解释上并不等价，报告时必须说明用的是哪一种 (Gawel et al., 2019, Naunyn-Schmiedeberg's Arch Pharmacol)。

**为什么用干地任务。** 水迷宫训练后的血浆皮质酮升幅大于环形平台训练，且仅在水迷宫中成绩与皮质酮呈负相关；在小鼠直接比较中，干地上的位置学习成绩与大鼠相当，而在水池中明显落后。两条证据合起来支持「干地任务降低了游泳带来的物种与应激混杂」，而不是支持「干地任务更纯粹」 (Harrison et al., 2009, Behav Brain Res; Whishaw & Tomie, 1996, Physiol Behav)。

**读出什么。** 常规终点包括找到真孔的潜伏期、总路径长度、进入假孔的错误次数与错误等级、探针试次中首次到达目标孔的潜伏期、返回目标次数，以及搜索策略分类（随机、系统串行、直接朝向）。多终点而非单一潜伏期，是这类任务从早期小鼠版本起就采用的记录方式 (Pompl et al., 1999, J Neurosci Methods; Rosenfeld & Ferguson, 2014, J Vis Exp)。

**关键限度。** 潜伏期与路径长度是「表现」，不是「记忆」本身。视觉缺陷、运动能力、焦虑水平、应激反应，以及不依赖空间线索的串行搜索，都能改变这些数字；把成绩直接读作「海马依赖性空间记忆」需要额外的对照与策略证据 (Harrison et al., 2006, Learn Mem; Wong & Brown, 2006, Genes Brain Behav)。

## 原理与操作流程

**1. 装置。** 平台直径、孔数与孔间距在各实验室之间并不统一：早期小鼠版本使用 16 孔平台，以强光加风扇驱动 (Pompl et al., 1999, J Neurosci Methods)；创伤性脑损伤模型使用 40 孔平台与四盏顶置卤素灯 (Fox et al., 1998, J Neurotrauma)；改良版本使用直径 122 cm、40 个随机分布孔的桌面 (Illouz et al., 2020, J Neurosci Methods)。装置差异不是无关细节，它直接影响动物采用哪种搜索策略。就设计逻辑而言，该任务被表述为在无食物奖励、无强制游泳的条件下，让动物依靠远端线索定位一个固定位置 (Barnes, 1988, Trends Neurosci)。

**2. 线索布置。** 远端房间线索是空间解法的基础。部分方案在平台外缘加一圈围墙以提供舱内视觉线索，但实测显示：加墙并配合舱内线索会使小鼠的空间记忆表现显著变差，且在这些装置上小鼠并不依赖视空间线索定位。因此「加墙提高难度」的做法可能与设计意图相反 (O'Leary & Brown, 2012, J Neurosci Methods)。大鼠可有效使用远端线索，体型更小的野生鼠类则常需舱内线索与围挡配合 (Rosenfeld & Ferguson, 2014, J Vis Exp)。

**3. 适应阶段。** 在正式训练前让动物自由探索平台并进入暗箱，以降低首次暴露的开阔区恐惧。适应试次的数目对后续学习成绩影响有限，但对极端焦虑个体是否「完全不进入暗箱」有决定作用，需在预实验阶段确认 (O'Leary & Brown, 2012, J Neurosci Methods)。

**4. 采集阶段。** 每日多试次、连续数日。试次数量与每日试次数是可调参数，也是不同研究之间结果分歧的主要来源之一：15 次训练试次的常规方案在三转基因小鼠中未检出差异，缩短到 5 次试次后反而在探针日检出差异，并把检出月龄从 6 月龄提前到 4 月龄 (Attar et al., 2013, PLoS ONE)。

**5. 探针试次。** 撤去暗箱、封闭全部孔后让动物自由探索，用目标孔区域的停留时间、进入次数与首次到达目标孔的潜伏期评估保持。探针参数（正确区域大小、试次时长）对结果影响较小，装置设计的影响更大 (O'Leary & Brown, 2012, J Neurosci Methods)。

**6. 反转阶段（可选）。** 将真孔移至对侧位置，测量动物放弃旧位置、建立新位置关联的速度。反转成绩与前向采集成绩可以分离：在 16 月龄 APPswe/PS1dE9 小鼠中，采集与探针成绩受损而反转成绩未受损 (O'Leary & Brown, 2009, Behav Brain Res)。

**7. 对照条件。** 可见线索版（在真孔上方放置明显标记）用于排除视觉与运动缺陷造成的假阳性；创伤性脑损伤模型正是依靠这一对照排除了视运动障碍的解释 (Fox et al., 1998, J Neurotrauma)。但需要注意：常规做法的可见线索对照并不能分离空间能力与非空间能力，因为小鼠在标记明确时仍优先使用远端房间线索 (Harrison et al., 2006, Learn Mem)。

## 能回答什么，不能回答什么？

| 层次 | 内容 | 依据与边界 |
| --- | --- | --- |
| 直接测量 | 找到真孔的潜伏期、路径长度、错误数、首次到达目标、返回目标次数、策略分类 | 由摄像头与追踪软件记录，属行为层面的可观测量 (Rosenfeld & Ferguson, 2014, J Vis Exp) |
| 代理量 | 「空间参考记忆」 | 成立的前提是动物确实使用了远端线索，需策略分类或探针设计支持 (Harrison et al., 2006, Learn Mem) |
| 条件性推断 | 「海马依赖性」 | 需配合损伤、失活、基因操纵或在体记录；单一行为成绩不足以支撑 (Rosenzweig & Barnes, 2003, Prog Neurobiol) |
| 不能回答 | 学习与表现的分离、空间与非空间的分离、机制归属 | 需额外对照：可见线索版、策略编码、独立的感觉运动筛查 (Wahlsten et al., 2003, Trends Neurosci) |

**能回答的。** 在固定真孔位置的方案下，动物是否把某一位置与远端线索绑定，以及这种绑定能否在无强化物的探针中表现出来；不同年龄、品系、基因型或损伤条件下该能力的组间差异；同一动物在反转阶段能否更新已建立的关联 (Gawel et al., 2019, Naunyn-Schmiedeberg's Arch Pharmacol)。

**不能回答的。** 第一，不能把「潜伏期长」直接读作「记忆差」：运动速度、探索动机与焦虑水平都进入同一数字，这一点在水迷宫的大样本纵向数据中已被明确论证，年龄只解释个体间方差的一部分，且成绩随年龄连续下降而未出现双峰分布 (Lindner, 1997, Neurobiol Learn Mem)。第二，不能在没有策略分类的情况下区分空间学习与串行搜索：小鼠可以逐个孔试错并稳定缩短潜伏期，其成绩曲线与空间学习难以区分，而串行搜索会掩盖真实的空间记忆缺损 (Ferguson et al., 2025, Brain Res Bull)。第三，不能由行为成绩反推海马参与：老化引起的成绩下降与海马损伤后的表现有相似之处，但相似性不是同一机制的证据 (Rosenzweig & Barnes, 2003, Prog Neurobiol)。第四，不能跨实验室比较绝对数值：在装置、协议与环境被严格统一的条件下，三个实验室仍得到系统性差异，且遗传效应的大小依赖具体实验室 (Crabbe et al., 1999, Science)。

**阴性结果的解释顺序。** 检出「无差异」时，先排查协议难度是否不足（试次过多会掩盖组间差异） (Attar et al., 2013, PLoS ONE)，再排查测量选择是否只用了粗指标（潜伏期不如首次到达、返回目标次数敏感） (Gee et al., 2023, J Neurosci Methods)，最后才考虑模型本身确实无缺损。Tg2576 与 APP+PS1 模型在环形平台上的阴性结果与在 Y 迷宫、放射臂水迷宫上的阳性结果并存 (King & Arendash, 2002, Physiol Behav; Arendash et al., 2001, Brain Res)，系统综述亦显示环形平台在该模型中检出缺损的比例最低 (Stewart et al., 2011, J Alzheimers Dis)。

## 空间、时间尺度与适用对象

**空间尺度。** 已报道方案的平台尺寸与孔数差异很大：小鼠版本可用 16 孔平台，改良方案可用直径 122 cm、40 孔随机分布的桌面 (Pompl et al., 1999, J Neurosci Methods; Illouz et al., 2020, J Neurosci Methods)，而大小鼠方案在装置与线索布置上需分别设计 (Rosenfeld & Ferguson, 2014, J Vis Exp)。尺度选择影响线索可用性与策略偏好：目标孔位于平台外周或远端时成绩优于位于中心时 (Illouz et al., 2020, J Neurosci Methods)；小直径加围墙的装置会削弱视空间线索的使用 (O'Leary & Brown, 2012, J Neurosci Methods)。因此跨研究比较前必须核对装置参数，而不是只核对任务名称。

**时间尺度。** 采集通常跨数日，每日多试次；总试次数从 5 次到 15 次以上不等 (Attar et al., 2013, PLoS ONE)。缩短方案（6 天、每日 3 试次、加 1 天探针）在对照小鼠中把首次到达潜伏期与首次错误降低到传统 12 天方案的约五分之一，并提高了单位时间的检出效率 (Gee et al., 2023, J Neurosci Methods)。时间尺度与检出灵敏度之间不是单调关系，需要按模型与预期效应量选择；实践上通常需要 4 至 7 个测试试次才能观察到稳定的组间差异 (Rosenfeld & Ferguson, 2014, J Vis Exp)。

**适用对象。** 老年大鼠与小鼠标本、基因修饰小鼠、阿尔茨海默病样与创伤性脑损伤模型、应激与糖皮质激素暴露模型、药物筛选。原始任务为大鼠设计，小鼠版本的适配在 1990 年代末完成并随即用于转基因模型 (Barnes, 1979, J Comp Physiol Psychol; Pompl et al., 1999, J Neurosci Methods)；此后在脑损伤与应激模型中亦被常规采用 (Fox et al., 1998, J Neurotrauma; McLay et al., 1998, Physiol Behav)。

**不适用或需谨慎的对象。** 存在视网膜变性或白化品系视觉缺陷的品系，需先做视觉能力筛查 (Wong & Brown, 2006, Genes Brain Behav)；存在明显运动障碍、平衡障碍或严重焦虑表型的品系，行为成绩难以归因；需要分离工作记忆与参考记忆的实验，应改用每试次更换目标的方案或另设任务 (Gawel et al., 2019, Naunyn-Schmiedeberg's Arch Pharmacol)；需要精确控制游泳相关生理负荷的实验，本任务不提供该类负荷，应以水迷宫承担 (Vorhees & Williams, 2006, Nat Protoc)。

## 质量控制与典型伪迹

**1. 视觉能力未筛查。** 在 14 个近交系中，视网膜变性品系的视觉检测、图形辨别与视锐度成绩仅达随机水平，白化品系学习缓慢；同一课题组进一步在 13 个品系中发现视锐度可解释品系间学习记忆成绩的显著方差 (Wong & Brown, 2006, Genes Brain Behav; Brown & Wong, 2007, Learn Mem)。Barnes 迷宫依赖视觉线索，因此品系间差异在归因为「认知」之前必须先排除视觉差异。该结论的实验载体是水迷宫，迁移到本任务属合理推断而非直接测量。

**2. 应激与光照强度。** 强光既是动机来源也是应激源。水迷宫训练后的皮质酮升幅大于环形平台，且水迷宫成绩与皮质酮呈负相关而环形平台未见该相关 (Harrison et al., 2009, Behav Brain Res)；但连续三个月给予应激水平的糖皮质激素仍可显著损害环形平台成绩 (McLay et al., 1998, Physiol Behav)。这说明本任务的应激负荷较低但并非为零，光照强度与适应时长应作为报告参数。另需注意，开阔区回避本身不是纯焦虑指标：开阔场地范式对焦虑样行为的解释力有限，经典抗焦虑药中约三分之二有效，部分在其他焦虑障碍中有效的药物类别在该范式上无效 (Prut & Belzung, 2003, Eur J Pharmacol)；反过来，品系间活动量与情绪性差异也未必解释学习记忆差异，C57BL/6 与 DBA/2 的比较即显示品系效应在统计上不能被焦虑与活动量吸收 (Podhorna & Brown, 2002, Genes Brain Behav)。

**3. 搜索策略混杂。** 小鼠可用空间、可见线索或串行搜索三种方式解决任务，且即使存在明显可见标记仍偏好远端房间线索；常规可见线索对照因而无法分离空间与非空间能力 (Harrison et al., 2006, Learn Mem)。改进方向包括：改用外周或远端目标、在探针中评估探索模式 (Illouz et al., 2020, J Neurosci Methods)，以及用机器学习对策略做无偏分类。串行搜索会掩盖空间缺损，因为总潜伏期可能因试错效率提高而保持正常；在重复轻度脑损伤模型中，策略分类检出空间与非空间策略的双重受损，而粗指标未必然显示 (Ferguson et al., 2025, Brain Res Bull)。

**4. 装置设计差异。** 围墙与舱内线索的组合会显著降低空间记忆表现并改变线索使用方式，而探针参数（正确区域大小、试次时长）与适应试次数的影响较小 (O'Leary & Brown, 2012, J Neurosci Methods)。跨研究复现失败时，装置几何应优先于统计方法被检查。

**5. 协议长度与终点选择。** 训练试次过多会使组间差异在早期消失；只用潜伏期会漏掉在首次到达与返回目标上可见的差异 (Attar et al., 2013, PLoS ONE; Gee et al., 2023, J Neurosci Methods)。方案更新类研究显示，缩短日程与更换终点可以在同一模型上把「无差异」变为「有差异」，因此阴性结果必须同时报告协议参数 (Attar et al., 2013, PLoS ONE)。

**6. 个体差异与统计口径。** 在 1.5 至 26 月龄大鼠的水迷宫纵向数据中，成绩随年龄连续下降、呈线性趋势，年龄只解释个体间方差的一部分，且未出现「缺损」与「未缺损」的双峰分布；这意味着按任意切点分组会引入不稳定分类 (Lindner, 1997, Neurobiol Learn Mem)。以多指标合成学习指数并按连续变量分析是更稳妥的做法 (Gallagher et al., 1993, Behav Neurosci)。环形平台方面的对应现象是：老年大鼠的成绩分布呈双峰，且经过训练后仍保持双峰，而年轻大鼠趋于单峰 (Barnes et al., 1997, Nature)；多任务组合研究亦显示认知指标与睡眠、神经化学指标之间的相关模式存在明显个体差异 (Markowska et al., 1989, Neurobiol Aging)。

**7. 环境标准化与跨实验室外推。** 在装置、协议与多项环境变量被严格统一的三个实验室中，品系差异仍然存在系统性偏移，且部分行为的遗传效应大小依赖实验室 (Crabbe et al., 1999, Science)。过度标准化会产生只在该实验室成立的「局部真理」，而适度的环境异质化被认为有助于提高外部效度 (Richter et al., 2009, Nat Methods)；行为表型领域的共识是问题普遍存在但不足以否定模式动物的价值，改进方向在统计、方法与政策三个层面 (Kafkafi et al., 2018, Neurosci Biobehav Rev)。另需警惕「不执行任务」造成的极端分数虚高信度、以及动物取巧适应削弱效度这两类看似技术性、实则影响结论的问题 (Wahlsten et al., 2003, Trends Neurosci)。

**8. 盲法与随机化。** 行为学实验的处理分配、测试顺序与数据分析应设置盲法，且需在报告中说明；表型分析方案的设计原则包括缩小程序性伪迹与提高可重复性，这两点在多品系、多任务组合中尤为关键 (Crawley, 2008, Neuron)。

## 代表性实验或应用

**老化与突触可塑性。** 1979 年的原始研究比较 32 只衰老大鼠（28 至 34 月龄）与 32 只成年大鼠（10 至 16 月龄），发现衰老组对奖励位置的记忆更差；齿状回与穿通纤维通路的突触反应在三次短暂高频刺激后，年轻组维持增强至少 14 天，衰老组在第一次后即衰减，且增强幅度与环形平台成绩在组内与组间均相关 (Barnes, 1979, J Comp Physiol Psychol)。这是相关性证据，不是因果证据。同期另一项研究亦报告老年大鼠的空间记忆缺损 (Barnes et al., 1980, Can J Psychol)。后续研究报告老年大鼠的场所地图在同一记录段内稳定、但在记录段之间频繁整体重排，行为成绩与之对应的双峰分布提示地图多稳态 (Barnes et al., 1997, Nature)；同一批老年大鼠还表现出场所野的经验依赖性扩张缺失，而 theta 节律本身改变很小 (Shen et al., 1997, J Neurosci)。老化在海马不同亚区呈选择性改变，并非全面衰退；且老化表现与海马损伤后的表现部分相似，但相似性不等于同一机制 (Barnes, 1994, Trends Neurosci; Rosenzweig & Barnes, 2003, Prog Neurobiol)。

**分子与遗传操纵。** 携带 [[TBF-BS/ZH/02_研究对象与尺度轴/分子与递质/CaMKII|CaMKII]]-Asp286 突变的小鼠在高频刺激下长时程增强正常，但在 5 至 10 Hz 范围内频率反应曲线偏向长时程抑制；这些小鼠在 Barnes 迷宫中无法学会依据空间线索定位，而其中一个品系的情境恐惧条件化正常 (Bach et al., 1995, Cell)。这一分离被用来论证空间记忆与情境记忆虽同依赖海马，但可能由不同突触机制介导。

**阿尔茨海默病样模型：阳性与阴性并存。** 7 月龄 APP(SW) 小鼠在 16 孔环形平台上表现出可检出的认知损害 (Pompl et al., 1999, J Neurosci Methods)；16 月龄 APPswe/PS1dE9 小鼠在采集期与探针期均受损，且更少采用空间策略，但反转期未受损 (O'Leary & Brown, 2009, Behav Brain Res)。与之相对，APP+PS1 双转基因小鼠在 5 至 7 月龄与 15 至 17 月龄均未在环形平台上显示组间差异 (Arendash et al., 2001, Brain Res)，Tg2576 小鼠在 3 至 19 月龄的六项认知任务中仅在 Y 迷宫与可见平台任务上受损 (King & Arendash, 2002, Physiol Behav)。系统综述汇总 49 篇文献后指出，环形平台在该模型中检出显著损害的比例最低 (Stewart et al., 2011, J Alzheimers Dis)。这些结果共同说明：任务敏感度依赖模型、年龄与协议，不能以单篇阳性结果确立任务效力；专门比较各行为测试年龄敏感度的综述亦指出，不同测试的属性与限度不同，适用年龄段不能互换 (Kennard & Woodruff-Pak, 2011, Front Aging Neurosci)。

**创伤性脑损伤。** 控制性皮层撞击后，小鼠在 40 孔环形平台上的潜伏期更长、搜索策略效率更低，而可见线索版本无组间差异，据此排除了视运动缺陷 (Fox et al., 1998, J Neurotrauma)；更新的 6 天方案在损伤组与对照组之间从第 3 天起即可检出差异，探针期的首次到达潜伏期、首次错误与返回目标次数亦分离 (Gee et al., 2023, J Neurosci Methods)；策略分类进一步显示损伤后空间与系统串行策略同时受损 (Ferguson et al., 2025, Brain Res Bull)。

**应激与药物。** 连续三个月给予应激水平的糖皮质激素可显著损害环形平台成绩；该研究选择干地任务的理由是水迷宫本身应激过强、八臂迷宫依赖食物动机而糖皮质激素影响摄食，这两个混杂在干地任务中被削弱 (McLay et al., 1998, Physiol Behav)。

**方案改进与综述。** 缩短训练试次、改变目标孔位置、增加策略分类、采用机器学习对策略做无偏量化，均属近十年的方法学调整方向 (Attar et al., 2013, PLoS ONE; Illouz et al., 2020, J Neurosci Methods; Ferguson et al., 2025, Brain Res Bull)。系统综述对 T 迷宫、放射臂迷宫、水迷宫与本任务的优缺点做过横向比较 (Sharma et al., 2010, Life Sci)；方法学综述则主张通过扩展协议把学习、提取与认知灵活性分阶段测量，以利跨实验室标准化 (Gawel et al., 2019, Naunyn-Schmiedeberg's Arch Pharmacol)。

## 与其他方法的关系

**与 Morris 水迷宫。** 两者都测量依赖远端线索的参考记忆，但负荷不同：水迷宫以游泳为逃避手段，成绩相对不受体重与活动量差异影响，但应激更强 (Vorhees & Williams, 2006, Nat Protoc)；Barnes 迷宫以强光与开阔区为厌恶刺激，避免了游泳负荷，但更容易被串行搜索解决 (Harrison et al., 2006, Learn Mem)。在同一批小鼠上直接比较时，C57BL/6J 在 Barnes 迷宫与多选 T 迷宫上优于 CD1，而 CD1 在水迷宫上优于 C57BL/6J，说明任务与品系存在交互，单一任务不足以评估空间记忆 (Patil et al., 2009, Behav Brain Res)。小鼠在干地任务上与大鼠相当、在水池中落后，也从物种层面支持两类任务不可简单互换 (Whishaw & Tomie, 1996, Physiol Behav)。

**与放射臂迷宫、T 迷宫交替。** 放射臂迷宫可同时分离参考记忆与工作记忆，但依赖食物剥夺；T 迷宫交替对工作记忆更敏感，在 Tg2576 模型中检出率高于环形平台 (Stewart et al., 2011, J Alzheimers Dis)。选择哪一项任务取决于所要分离的记忆成分，而不是任务的新旧 (Sharma et al., 2010, Life Sci)。

**与情境恐惧条件化。** 两者可共同用于分离海马依赖的不同记忆类型；[[TBF-BS/ZH/02_研究对象与尺度轴/分子与递质/CaMKII|CaMKII]] 突变体在 Barnes 迷宫受损而情境恐惧条件化保留的结果即为典型用法 (Bach et al., 1995, Cell)。

**与旷场、[[TBF-BS/ZH/03_方法与模型轴/行为与实验范式/高架十字迷宫|高架十字迷宫]]。** 开阔区回避与趋触性是焦虑样行为指标，但开阔场地范式对焦虑的解释力有限，不能用旷场成绩单独校正本任务成绩；两者应在同一批动物上分别测量并作为协变量报告 (Prut & Belzung, 2003, Eur J Pharmacol; Harrison et al., 2009, Behav Brain Res)。

**与在体电生理。** 场所野记录提供了行为成绩与网络表征之间的中间层：同一批老年大鼠的行为双峰分布与场所地图的多稳态相对应，场所野的经验依赖性可塑性亦随年龄下降 (Barnes et al., 1997, Nature; Shen et al., 1997, J Neurosci)。这类组合设计能把「成绩差」推进到「表征不稳定」，但仍不构成因果链。

**组合建议。** 对空间记忆的稳健评估宜同时使用一项干地任务与一项水任务，并配合独立的视觉、运动与焦虑测量 (Patil et al., 2009, Behav Brain Res; Crawley, 2008, Neuron)；单任务、单终点、单实验室的结论应标注为待重复 (Crabbe et al., 1999, Science)。

## 相关节点

- [[TBF-BS/ZH/03_方法与模型轴/03_方法与模型轴|方法与模型轴]]
- [[TBF-BS/ZH/04_证据与推理轴/证据质量/可重复性|可重复性]]
- 同分类的相关节点（尚未发布，暂以纯文本列出）：[[TBF-BS/ZH/03_方法与模型轴/行为与实验范式/Morris水迷宫|Morris水迷宫]]、[[TBF-BS/ZH/03_方法与模型轴/行为与实验范式/放射状臂迷宫|放射状臂迷宫]]、[[TBF-BS/ZH/03_方法与模型轴/行为与实验范式/恐惧条件化|恐惧条件化]]、[[TBF-BS/ZH/03_方法与模型轴/行为与实验范式/旷场实验|旷场实验]]、[[TBF-BS/ZH/03_方法与模型轴/行为与实验范式/高架十字迷宫|高架十字迷宫]]、[[TBF-BS/ZH/03_方法与模型轴/行为与实验范式/新物体识别|新物体识别]]、[[TBF-BS/ZH/03_方法与模型轴/行为与实验范式/逆转学习任务|逆转学习任务]]、[[TBF-BS/ZH/03_方法与模型轴/行为与实验范式/延迟折扣任务|延迟折扣任务]]
- 跨轴的相关主题（尚未发布，暂以纯文本列出）：海马与空间记忆的关系、老化对认知的影响、阿尔茨海默病动物模型、创伤性脑损伤模型、行为表型分析的实验设计

## 关键文献与资料

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| (Barnes, 1979, J Comp Physiol Psychol) | Barnes CA (1979). Memory deficits associated with senescence: a neurophysiological and behavioral study in the rat. | J Comp Physiol Psychol 93(1):74–104 | [原文入口](https://doi.org/10.1037/h0077579) | 原始实验 | 环形平台任务的首篇系统报道；32 对 32 的年龄比较，成绩与齿状回突触增强相关；相关不等于因果，且未做海马损伤操纵 |
| (Barnes et al., 1980, Can J Psychol) | Barnes CA; Nadel L; Honig WK (1980). Spatial memory deficit in senescent rats. | Can J Psychol 34(1):29–39 | [原文入口](https://doi.org/10.1037/h0081022) | 原始实验 | 同期老年大鼠空间记忆缺损的独立报告；两库均无摘要，具体数值未逐项核对 |
| (Barnes, 1988, Trends Neurosci) | Barnes CA (1988). Spatial learning and memory processes: the search for their neurobiological mechanisms in the rat. | Trends Neurosci 11(4):163–169 | [原文入口](https://doi.org/10.1016/0166-2236%2888%2990143-9) | 同行评议综述 | 早期对空间学习任务与神经机制关系的梳理；无摘要存库，仅作背景引用 |
| (Markowska et al., 1989, Neurobiol Aging) | Markowska AL; Stone WS; Ingram DK; Reynolds J; Gold PE; Conti LH; Pontecorvo MJ; Wenk GL; Olton DS (1989). Individual differences in aging: behavioral and neurobiological correlates. | Neurobiol Aging 10(1):31–43 | [原文入口](https://doi.org/10.1016/s0197-4580%2889%2980008-9) | 原始实验 | 老年大鼠多任务组合（含环形平台）与神经化学、睡眠指标的个体差异；相关性分析，样本为单一品系 |
| (Gallagher et al., 1993, Behav Neurosci) | Gallagher M; Burwell R; Burchinal MR (1993). Severity of spatial learning impairment in aging: development of a learning index for performance in the Morris water maze. | Behav Neurosci 107(4):618–626 | [原文入口](https://doi.org/10.1037/0735-7044.107.4.618) | 原始实验 | 提出以多指标合成学习指数处理个体差异；对象为水迷宫而非环形平台，方法学可迁移但不可直接等同 |
| (Barnes, 1994, Trends Neurosci) | Barnes CA (1994). Normal aging: regionally specific changes in hippocampal synaptic transmission. | Trends Neurosci 17(1):13–18 | [原文入口](https://doi.org/10.1016/0166-2236%2894%2990029-9) | 同行评议综述 | 老化在海马不同亚区呈选择性改变，反驳「全面衰退」的笼统表述；综述性结论，不含新数据 |
| (Bach et al., 1995, Cell) | Bach ME; Hawkins RD; Osman M; Kandel ER; Mayford M (1995). Impairment of spatial but not contextual memory in [[TBF-BS/ZH/02_研究对象与尺度轴/分子与递质/CaMKII\|CaMKII]] mutant mice with a selective loss of hippocampal LTP in the range of the theta frequency. | Cell 81(6):905–915 | [原文入口](https://doi.org/10.1016/0092-8674%2895%2990010-1) | 原始实验 | [[TBF-BS/ZH/02_研究对象与尺度轴/分子与递质/CaMKII\|CaMKII]]-Asp286 小鼠在 Barnes 迷宫中无法依据空间线索定位，情境恐惧条件化正常；仅一个品系的情境记忆正常，外推需谨慎 |
| (Whishaw & Tomie, 1996, Physiol Behav) | Whishaw IQ; Tomie JA (1996). Of mice and mazes: similarities between mice and rats on dry land but not water mazes. | Physiol Behav 60(5):1191–1197 | [原文入口](https://doi.org/10.1016/s0031-9384%2896%2900176-x) | 原始实验 | 小鼠在干地任务上与大鼠相当、在水池中落后，支持干地任务的物种公平性；任务为放射臂与位置任务，非 Barnes 迷宫本身 |
| (Barnes et al., 1997, Nature) | Barnes CA; Suster MS; Shen J; McNaughton BL (1997). Multistability of cognitive maps in the hippocampus of old rats. | Nature 388(6639):272–275 | [原文入口](https://doi.org/10.1038/40859) | 原始实验 | 老年大鼠场所地图在同一记录段内稳定、段间频繁重排，行为成绩双峰；行为任务为空间记忆任务，样本量小 |
| (Lindner, 1997, Neurobiol Learn Mem) | Lindner MD (1997). Reliability, distribution, and validity of age-related cognitive deficits in the Morris water maze. | Neurobiol Learn Mem 68(3):203–220 | [原文入口](https://doi.org/10.1006/nlme.1997.3782) | 原始实验 | 大样本纵向数据显示成绩随年龄连续下降、无双峰分布、年龄仅解释部分方差；对象为水迷宫，结论迁移到环形平台属推断 |
| (Shen et al., 1997, J Neurosci) | Shen J; Barnes CA; McNaughton BL; Skaggs WE; Weaver KL (1997). The effect of aging on experience-dependent plasticity of hippocampal place cells. | J Neurosci 17(17):6769–6782 | [原文入口](https://doi.org/10.1523/jneurosci.17-17-06769.1997) | 原始实验 | 1437 个 CA1 神经元记录显示老年大鼠场所野的经验依赖性扩张缺失，theta 特性改变很小；相关记录，未操纵行为成绩 |
| (Fox et al., 1998, J Neurotrauma) | Fox GB; Fan L; LeVasseur RA; Faden AI (1998). Effect of traumatic brain injury on mouse spatial and nonspatial learning in the Barnes circular maze. | J Neurotrauma 15(12):1037–1046 | [原文入口](https://doi.org/10.1089/neu.1998.15.1037) | 原始实验 | 40 孔平台加四盏卤素灯；控制性皮层撞击后潜伏期延长、策略效率下降，可见线索版无差异；单一位点损伤模型 |
| (McLay et al., 1998, Physiol Behav) | McLay RN; Freeman SM; Zadina JE (1998). Chronic corticosterone impairs memory performance in the Barnes maze. | Physiol Behav 63(5):933–937 | [原文入口](https://doi.org/10.1016/s0031-9384%2897%2900529-5) | 原始实验 | 三个月糖皮质激素暴露损害环形平台成绩；剂量与给药途径单一，未分离焦虑与记忆效应 |
| (Crabbe et al., 1999, Science) | Crabbe JC; Wahlsten D; Dudek BC (1999). Genetics of mouse behavior: interactions with laboratory environment. | Science 284(5420):1670–1672 | [原文入口](https://doi.org/10.1126/science.284.5420.1670) | 原始实验 | 三实验室、六项行为、装置与协议严格统一后仍出现系统性实验室差异；行为清单不含 Barnes 迷宫 |
| (Pompl et al., 1999, J Neurosci Methods) | Pompl PN; Mullan MJ; Bjugstad K; Arendash GW (1999). Adaptation of the circular platform spatial memory task for mice: use in detecting cognitive impairment in the APPSW transgenic mouse model for Alzheimer's disease. | J Neurosci Methods 87(1):87–95 | [原文入口](https://doi.org/10.1016/s0165-0270%2898%2900169-1) | 原始实验 | 16 孔小鼠版本；以去除视觉线索证明任务的空间性；7 月龄 APP(SW) 小鼠受损；单模型单年龄 |
| (Arendash et al., 2001, Brain Res) | Arendash GW; King DL; Gordon MN; Morgan D; Hatcher JM; Hope CE; Diamond DM (2001). Progressive, age-related behavioral impairments in transgenic mice carrying both mutant amyloid precursor protein and presenilin-1 transgenes. | Brain Res 891(1-2):42–53 | [原文入口](https://doi.org/10.1016/s0006-8993%2800%2903186-3) | 原始实验 | APP+PS1 小鼠在 5–7 与 15–17 月龄的水迷宫与放射臂水迷宫受损，而环形平台等任务无差异；阴性结果为该任务敏感度的边界证据 |
| (King & Arendash, 2002, Physiol Behav) | King DL; Arendash GW (2002). Behavioral characterization of the Tg2576 transgenic model of Alzheimer's disease through 19 months. | Physiol Behav 75(5):627–642 | [原文入口](https://doi.org/10.1016/s0031-9384%2802%2900639-x) | 原始实验 | 六项认知任务跨 3–19 月龄的纵向比较，仅 Y 迷宫与可见平台受损，环形平台无差异；提示模型与任务双重依赖 |
| (Podhorna & Brown, 2002, Genes Brain Behav) | Podhorna J; Brown RE (2002). Strain differences in activity and emotionality do not account for differences in learning and memory performance between C57BL/6 and DBA/2 mice. | Genes Brain Behav 1(2):96–110 | [原文入口](https://doi.org/10.1034/j.1601-183x.2002.10205.x) | 原始实验 | 以协方差分析检验活动量与情绪性是否解释品系间学习差异；任务为水迷宫与物体识别，非环形平台 |
| (Prut & Belzung, 2003, Eur J Pharmacol) | Prut L; Belzung C (2003). The open field as a paradigm to measure the effects of drugs on anxiety-like behaviors: a review. | Eur J Pharmacol 463(1-3):3–33 | [原文入口](https://doi.org/10.1016/s0014-2999%2803%2901272-x) | 同行评议综述 | 开阔场地对焦虑样行为的解释力有限（约三分之二经典抗焦虑药有效，部分类别无效）；用于说明不能用旷场单独校正本任务成绩 |
| (Rosenzweig & Barnes, 2003, Prog Neurobiol) | Rosenzweig ES; Barnes CA (2003). Impact of aging on hippocampal function: plasticity, network dynamics, and cognition. | Prog Neurobiol 69(3):143–179 | [原文入口](https://doi.org/10.1016/s0301-0082%2802%2900126-0) | 同行评议综述 | 汇总老化海马的突触与网络改变，并指出老化表现与海马损伤后表现部分相似；相似性不等于同一机制 |
| (Wahlsten et al., 2003, Trends Neurosci) | Wahlsten D; Rustay NR; Metten P; Crabbe JC (2003). In search of a better mouse test. | Trends Neurosci 26(3):132–136 | [原文入口](https://doi.org/10.1016/s0166-2236%2803%2900033-x) | 方法学评论 | 指出「不执行任务」造成的极端分数会虚高信度、动物的取巧适应会削弱效度；为设计原则，非实证比较 |
| (Harrison et al., 2006, Learn Mem) | Harrison FE; Reiserer RS; Tomarken AJ; McDonald MP (2006). Spatial and nonspatial escape strategies in the Barnes maze. | Learn Mem 13(6):809–819 | [原文入口](https://doi.org/10.1101/lm.334306) | 原始实验 | 任务可由空间、可见线索或串行搜索解决，小鼠偏好远端房间线索；常规可见线索对照不能分离空间与非空间能力，是本法最重要的解释边界 |
| (Vorhees & Williams, 2006, Nat Protoc) | Vorhees CV; Williams MT (2006). Morris water maze: procedures for assessing spatial and related forms of learning and memory. | Nat Protoc 1(2):848–858 | [原文入口](https://doi.org/10.1038/nprot.2006.116) | 方法协议 | 水迷宫的对照逻辑（可见平台试次排除非空间因素）与本任务同源；游泳逃避相对不受体重与活动量影响，与本任务形成互补 |
| (Wong & Brown, 2006, Genes Brain Behav) | Wong AA; Brown RE (2006). Visual detection, pattern discrimination and visual acuity in 14 strains of mice. | Genes Brain Behav 5(5):389–403 | [原文入口](https://doi.org/10.1111/j.1601-183x.2005.00173.x) | 原始实验 | 14 个品系的视觉能力差异显著，视网膜变性品系仅达随机水平；未直接测量环形平台，属前置筛查依据 |
| (Brown & Wong, 2007, Learn Mem) | Brown RE; Wong AA (2007). The influence of visual ability on learning and memory performance in 13 strains of mice. | Learn Mem 14(3):134–144 | [原文入口](https://doi.org/10.1101/lm.473907) | 原始实验 | 视锐度可解释品系间水迷宫成绩的显著方差；结论基于水迷宫，推广到本任务属推断 |
| (Crawley, 2008, Neuron) | Crawley JN (2008). Behavioral phenotyping strategies for mutant mice. | Neuron 57(6):809–818 | [原文入口](https://doi.org/10.1016/j.neuron.2008.03.001) | 同行评议综述 | 表型分析的设计原则：缩小程序性伪迹、提高可重复性；未针对本任务给出参数 |
| (Harrison et al., 2009, Behav Brain Res) | Harrison FE; Hosseini AH; McDonald MP (2009). Endogenous anxiety and stress responses in water maze and Barnes maze spatial memory tasks. | Behav Brain Res 198(1):247–251 | [原文入口](https://doi.org/10.1016/j.bbr.2008.10.015) | 原始实验 | 水迷宫训练后皮质酮升幅大于环形平台，且仅水迷宫成绩与皮质酮负相关；单时间点采样，应激史未分层 |
| (O'Leary & Brown, 2009, Behav Brain Res) | O'Leary TP; Brown RE (2009). Visuo-spatial learning and memory deficits on the Barnes maze in the 16-month-old APPswe/PS1dE9 mouse model of Alzheimer's disease. | Behav Brain Res 201(1):120–127 | [原文入口](https://doi.org/10.1016/j.bbr.2009.01.039) | 原始实验 | 采集期与探针期受损、反转期未受损，并存在性别差异；单一模型单一月龄 |
| (Patil et al., 2009, Behav Brain Res) | Patil SS; Sunyer B; Höger H; Lubec G (2009). Evaluation of spatial memory of C57BL/6J and CD1 mice in the Barnes maze, the Multiple T-maze and in the Morris water maze. | Behav Brain Res 198(1):58–68 | [原文入口](https://doi.org/10.1016/j.bbr.2008.10.029) | 原始实验 | 品系与任务交互：C57BL/6J 在干地任务占优、CD1 在水迷宫占优；作者据此主张至少使用水、陆两套系统 |
| (Richter et al., 2009, Nat Methods) | Richter SH; Garner JP; Würbel H (2009). Environmental standardization: cure or cause of poor reproducibility in animal experiments? | Nat Methods 6(4):257–261 | [原文入口](https://doi.org/10.1038/nmeth.1312) | 方法学评论 | 以多实验室品系差异为例论证过度标准化可能制造「局部真理」；属观点与方法学论证 |
| (Sharma et al., 2010, Life Sci) | Sharma S; Rakoczy S; Brown-Borg H (2010). Assessment of spatial memory in mice. | Life Sci 87(17-18):521–536 | [原文入口](https://doi.org/10.1016/j.lfs.2010.09.004) | 同行评议综述 | 汇总 T 迷宫、放射臂迷宫、水迷宫与环形平台的优缺点及与长时程增强的关联；综述性比较，未提供新数据 |
| (Kennard & Woodruff-Pak, 2011, Front Aging Neurosci) | Kennard JA; Woodruff-Pak DS (2011). Age sensitivity of behavioral tests and brain substrates of normal aging in mice. | Front Aging Neurosci 3:9 | [原文入口](https://doi.org/10.3389/fnagi.2011.00009) | 同行评议综述 | 比较环形平台、水迷宫、[[TBF-BS/ZH/03_方法与模型轴/行为与实验范式/恐惧条件化\|恐惧条件化]]、眨眼条件化与转棒的年龄敏感度；敏感度排序为定性判断 |
| (Stewart et al., 2011, J Alzheimers Dis) | Stewart S; Cacucci F; Lever C (2011). Which memory task for my mouse? A systematic review of spatial memory performance in the Tg2576 Alzheimer's mouse model. | J Alzheimers Dis 26(1):105–126 | [原文入口](https://doi.org/10.3233/jad-2011-101827) | 系统综述 | 汇总 49 篇文献：环形平台在 Tg2576 中检出损害的比例最低；文献异质性大，作者自述结论为提示性而非定论 |
| (O'Leary & Brown, 2012, J Neurosci Methods) | O'Leary TP; Brown RE (2012). The effects of apparatus design and test procedure on learning and memory performance of C57BL/6J mice on the Barnes maze. | J Neurosci Methods 203(2):315–324 | [原文入口](https://doi.org/10.1016/j.jneumeth.2011.09.027) | 原始实验 | 装置设计显著影响记忆表现，围墙加舱内线索使小鼠不再依赖视空间线索；探针参数与适应试次影响较小；单一品系 |
| (Attar et al., 2013, PLoS ONE) | Attar A; Liu T; Chan WTC; Hayes J; Nejad M; Lei K; Bitan G (2013). A shortened Barnes maze protocol reveals memory deficits at 4-months of age in the triple-transgenic mouse model of Alzheimer's disease. | PLoS ONE 8(11):e80355 | [原文入口](https://doi.org/10.1371/journal.pone.0080355) | 原始实验 | 15 试次方案未检出差异、5 试次方案在探针日检出差异，并把检出月龄提前到 4 月；单一模型，缩短方案的外部效度待验证 |
| (Rosenfeld & Ferguson, 2014, J Vis Exp) | Rosenfeld CS; Ferguson SA (2014). Barnes maze testing strategies with small and large rodent models. | J Vis Exp (84):e51194 | [原文入口](https://doi.org/10.3791/51194) | 方法协议 | 大小鼠方案差异、通常需 4–7 个测试试次、策略分类与追踪终点；视频材料为主，参数需按装置调整 |
| (Kafkafi et al., 2018, Neurosci Biobehav Rev) | Kafkafi N; Agassi J; Chesler EJ; Crabbe JC; Crusio WE; Eilam D; Gerlai R; Golani I; Gomez-Marin A; Heller R; Iraqi F; Jaljuli I; Karp NA; Morgan H; Nicholson G; Pfaff DW; Richter SH; Stark PB; Stiedl O; Stodden V; Tarantino LM; Tucci V; Valdar W; Williams RW; Würbel H; Benjamini Y (2018). Reproducibility and replicability of rodent phenotyping in preclinical studies. | Neurosci Biobehav Rev 87:218–232 | [原文入口](https://doi.org/10.1016/j.neubiorev.2018.01.003) | 方法学共识 | 认为重复性问题普遍存在但不足以否定模式动物价值，主张在统计、方法与政策层面改进；共识性文件，非定量汇总 |
| (Pitts, 2018, Bio Protoc) | Pitts MW (2018). Barnes maze procedure for spatial learning and memory in mice. | Bio Protoc 8(5):e2744 | [原文入口](https://doi.org/10.21769/bioprotoc.2744) | 方法协议 | 小鼠版本的完整装置与流程说明，强调免除游泳混杂；未报告方案间比较数据 |
| (Gawel et al., 2019, Naunyn-Schmiedeberg's Arch Pharmacol) | Gawel K; Gibula E; Marszalek-Grabska M; Filarowska J; Kotlinska JH (2019). Assessment of spatial learning and memory in the Barnes maze task in rodents—methodological consideration. | Naunyn-Schmiedeberg's Arch Pharmacol 392(1):1–18 | [原文入口](https://doi.org/10.1007/s00210-018-1589-y) | 同行评议综述 | 系统梳理各阶段可测成分（学习、提取、认知灵活性）与混杂因素，提出扩展协议以利标准化；建议性方案，未经多中心验证 |
| (Illouz et al., 2020, J Neurosci Methods) | Illouz T; Madar R; Okun E (2020). A modified Barnes maze for an accurate assessment of spatial learning in mice. | J Neurosci Methods 334:108579 | [原文入口](https://doi.org/10.1016/j.jneumeth.2020.108579) | 原始实验 | 指出常规装置偏向非空间串行搜索，提出 122 cm、40 孔随机分布并测试目标距离；外周与远端目标成绩优于中心；单实验室验证 |
| (Gee et al., 2023, J Neurosci Methods) | Gee CC; Steffen R; Kievit FM (2023). An updated Barnes maze protocol for assessing the outcome of controlled cortical impact mouse models of traumatic brain injury. | J Neurosci Methods 392:109866 | [原文入口](https://doi.org/10.1016/j.jneumeth.2023.109866) | 原始实验 | 6 天、每日 3 试次加 1 天探针的短方案在第 3–6 天即可分离损伤组，探针指标亦分离；对照组的首次到达潜伏期与错误降至传统方案约五分之一；单一损伤模型 |
| (Ferguson et al., 2025, Brain Res Bull) | Ferguson S; Hahn-Townsend C; Mouzon B; Yathiraj S; Brunetti G; Saltiel N; Lynch CE; Mullan M; Crawford F (2025). Neural network classification of Barnes maze search strategy utilization. | Brain Res Bull 230:111483 | [原文入口](https://doi.org/10.1016/j.brainresbull.2025.111483) | 原始实验 | 用机器学习对搜索策略做无偏分类，指出串行搜索会掩盖空间缺损，并在重复轻度脑损伤模型中检出空间与非空间策略双重受损；算法与训练集绑定，跨装置迁移待验证 |
