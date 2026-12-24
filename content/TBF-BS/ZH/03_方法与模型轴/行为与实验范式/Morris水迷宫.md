---
publish: true
type: method
title: "Morris水迷宫"
axis: 方法与模型
category: "行为与实验范式"
core: false
description: "让啮齿类在不透明水池中依靠池外远端线索寻找位置固定但不可见的平台，用逃避过程与探针搜索分布推断空间参考记忆；成绩受水温、应激、物种品系与所选指标制约。"
aliases:
  - Morris water maze
  - MWM
  - Morris水迷宫
  - 莫里斯水迷宫
  - 水迷宫
tags:
  - 类型/方法
  - 层/观测
review_status: needs_review
agent: "DeepSeek-V4.1-Flash"
---

# Morris水迷宫

> **一句话介绍：** 把动物放进注满不透明水的水池，迫使它游向一个位置固定、水面之下看不见的平台；用「找到平台的过程」推断它是否记住了平台相对于池外远端线索（distal cues）的位置。

## 快速理解

**装置与动机。** 一个圆形水池，水面加乳白色染料或其他不透明处理，水面之下若干厘米处放一个浸没的平台，动物从池壁不同位置入水，游到平台即可离开水面。整个任务不使用食物剥夺，也不施加足部电击，驱动力是逃避浸水本身；这一设计使成绩相对不易受体重与活动量差异的干扰，也是它被大量用于药理学与基因操纵研究的直接原因 (Vorhees & Williams, 2006, Nat Protoc)。

**动物要学什么。** 平台位置固定时，动物可以把平台所在位置与池外房间内的远端线索（门、架子、墙面图案等）建立关联，形成异我中心导航（allocentric navigation，以环境外部参照系定位）；这是空间参考记忆（spatial reference memory）的操作定义。与之相对的是自我中心导航（egocentric navigation，依靠自身运动与近端线索），二者在神经基础上不同：前者依赖海马与内嗅皮层及其邻近结构，后者依赖背侧纹状体及相连结构 (Vorhees & Williams, 2014, ILAR J)。同一装置通过改变平台规则，可以在参考记忆、工作记忆与反转学习之间切换，但这三种用法在解释上并不等价。

**为什么平台必须看不见。** 该范式的核心设计是去掉目标处的局部线索。早期实验的直接结论是：只要池外远端线索可用，大鼠就能学会定位一个没有局部标记的目标位置 (Morris, 1981, Learn Motiv)。在同一设计逻辑下加入局部线索或改用可见平台，任务性质就从空间定位转向线索学习，这正是「可见平台对照」的用途——它检验的是感觉与运动因素是否足以解释成绩差异，而不检验空间记忆本身 (Vorhees & Williams, 2006, Nat Protoc)。

**读出什么。** 常规记录包括每次试次的逃避潜伏期、游泳路径长度、累积接近度（cumulative proximity，路径到目标位置的平均距离）、探针试次（probe trial，撤去平台的自由搜索）中目标象限停留时间、目标区域穿越次数与首次到达目标的潜伏期，以及搜索策略分类（贴壁、随机、扫描、趋向、直接定位） (Maei et al., 2009, Front Integr Neurosci; Graziano et al., 2003, J Neurosci Methods)。多指标而非单一潜伏期，是该任务从早期协议起就采用的做法 (Morris, 1984, J Neurosci Methods)。

**关键限度。** 潜伏期与路径长度是「表现」，不是「记忆」本身。水温导致的低体温、浸水应激、感觉运动障碍、物种与品系差异、以及不依赖空间线索的贴壁或扫描策略，都能改变这些数字；把它直接读作「海马依赖的空间记忆」需要额外对照与策略证据 (Iivonen et al., 2003, Behav Brain Res; Harrison et al., 2009, Behav Brain Res; Gerlai, 2001, Behav Brain Res)。

## 原理与操作流程

**1. 装置与线索布置。** 池径、水深、平台大小与线索布置在各实验室之间并不统一。早期协议已包含三类变体：自动追踪的空间定位任务、测量工作记忆的变体、以及非空间辨别学习变体 (Morris, 1984, J Neurosci Methods)。对已发表文献的梳理显示，技术变量（池尺寸、线索数量与配置、试次数、水温、入水点安排）在早期就被各研究组以差异很大的方式使用 (Brandeis et al., 1989, Int J Neurosci)。这些参数不是无关细节：综述明确指出，仅池大小、视觉地标的数量与配置、试次数这类简单参数，就可能决定某项操纵（例如成体神经发生）是否表现为成绩差异 (Garthe & Kempermann, 2013, Front Neurosci)。

**2. 适应与预训练。** 正式训练前让动物熟悉「游泳—找到平台—离开水面」这一操作序列。这一步对结论的影响远大于其名称所暗示的程度：预先在另一个水池中训练过的大鼠，在给予 NMDA 受体拮抗剂后几乎不出现学习成绩缺陷；而用非空间任务预训练则不能消除该缺陷 (Bannerman et al., 1995, Nature)。非空间预训练同样能让 NMDA 拮抗剂处理的大鼠在水迷宫中正常学习，即使齿状回长时程增强（long-term potentiation, LTP）已被阻断 (Saucier & Cain, 1995, Nature; Cain et al., 1997, Behav Brain Res)。性别差异也受此影响：接受过非固定位置隐蔽平台训练的大鼠，雄性的获得与保持优势消失，部分指标上甚至出现方向相反的结果 (Perrot-Sinal et al., 1996, Behav Neurosci)。

**3. 获得训练。** 平台位置固定，每日多试次，连续数日，入水点按伪随机顺序变化，迫使动物不能依靠固定的游泳路线解题。训练天数与每日试次是可调参数，也是不同研究之间结果分歧的主要来源之一。

**4. 探针试次。** 撤去平台，让动物自由搜索固定时长（各实验室多在数十秒量级），以目标象限停留时间（occupancy）、目标区域穿越次数（counting）、或到目标位置的平均距离（proximity）量化保持。这三类指标并不可互换：对五个数据库、超过 1600 次小鼠探针试次的重新抽样显示，接近度指标在检出组间差异上稳定优于象限时间、目标区域时间与穿越次数，且不受样本量或效应量大小影响 (Maei et al., 2009, Front Integr Neurosci)。

**5. 反转与移位试次。** 训练后把平台移到对侧位置，测量动物放弃旧位置、建立新位置关联的速度。反转与移位能提高对空间缺陷的检出率 (Vorhees & Williams, 2006, Nat Protoc)；在成体神经发生被替莫唑胺抑制的小鼠中，正是反转阶段的成绩出现高度特异的缺陷，而初始获得阶段的差异较小 (Garthe et al., 2009, PLoS ONE)。

**6. 对照条件。** 可见平台版（平台露出水面或加明显标记）用于排除视觉、运动与动机因素。但这套对照并不干净：在 APV 处理下，动物的贴壁游泳、越过并滑离平台、异常泳姿与多动同时出现，而这些感觉运动障碍与隐蔽平台、可见平台两种版本的获得成绩都相关；已熟悉任务策略的大鼠在同样剂量下表现正常 (Cain et al., 1996, Behav Neurosci)。因此「可见平台正常」只能排除一部分解释，不能单独证明空间记忆完好。

**7. 工作记忆变体。** 每日更换平台位置，比较同一日内第 1 试次与后续试次的差距，即匹配位置任务（matching-to-place）。该变体对海马依赖性的检验更严格：慢性脑室内或急性海马内给予 D-AP5 造成的记忆缺陷呈延迟依赖，组与记忆间隔的交互在两项成绩指标上均显著（记忆间隔在 15 秒至 2 小时之间变动） (Steele & Morris, 1999, Hippocampus)。

**8. 记录与量化。** 视频追踪给出逐帧坐标；在此基础上可计算累积接近度、把路径按策略类别自动分类（判别分析对预设策略类别的正确识别率约 98%），或用通用软件对路径数据做扩展分析 (Dalm et al., 2000, Behav Res Methods Instrum Comput; Graziano et al., 2003, J Neurosci Methods; Wolfer et al., 2001, Physiol Behav)。指标选择的差异会直接改变结论：累积接近度与目标象限时间相关，但与潜伏期、穿越次数不相关；训练前的泳姿模式也不能预测训练后的模式 (Dalm et al., 2000, Behav Res Methods Instrum Comput)。

## 能回答什么，不能回答什么？

| 层次 | 内容 | 依据与边界 |
| --- | --- | --- |
| 直接测量 | 潜伏期、路径长度、累积接近度、探针象限时间、目标穿越次数、策略类别 | 由摄像与追踪系统记录，属行为层面的可观测量 (Maei et al., 2009, Front Integr Neurosci) |
| 代理量 | 「空间参考记忆」 | 前提是动物确实使用了池外远端线索；需策略分类或探针设计支持 (Graziano et al., 2003, J Neurosci Methods) |
| 条件性推断 | 「海马依赖性」 | 需配合损伤、可逆失活、基因操纵或在体记录；单一行为成绩不足 (Moser et al., 1993, J Neurosci) |
| 不能回答 | 学习与表现的分离、空间与非空间的分离、具体分子机制 | 需可见平台对照、预训练控制、策略编码与独立的感觉运动筛查 (Cain et al., 1996, Behav Neurosci) |

**能回答的。** 第一，在平台位置固定的条件下，动物能否把某一位置与远端线索绑定，并在无强化物的探针中表现出对该位置的偏好。第二，不同年龄、品系、基因型或脑区操纵条件下该能力的组间差异。第三，动物能否在反转阶段更新已建立的关联，以及在每日更换位置的变体中能否形成一次性（单试次）空间记忆——大鼠在该变体上可表现出单试次学习，小鼠则不能 (Whishaw, 1995, Physiol Behav)。

**不能回答的。** 第一，不能把「潜伏期长」直接读作「记忆差」：运动速度、探索动机与应激水平都进入同一数字。第二，不能在没有策略分类的情况下区分空间学习与串行搜索：贴壁游泳、绕池扫描与逐个区域试错都能产生看似「在学习」的曲线，而贴壁程度本身是焦虑指标，受致焦虑与抗焦虑药物双向调节 (Simon et al., 1994, Behav Brain Res)。第三，不能由行为成绩反推海马参与：海马、[[TBF-BS/ZH/02_研究对象与尺度轴/脑区与核团/纹状体|纹状体]]、基底前脑、小脑与新皮层的损伤都可损害该任务成绩，切断脑区之间的连接同样可以造成损害 (D'Hooge & De Deyn, 2001, Brain Res Rev)。第四，不能跨实验室比较绝对数值：在装置、协议与环境被严格统一的条件下，三个实验室对同一批品系仍得到系统性差异，且遗传效应的大小依赖具体实验室 (Crabbe et al., 1999, Science; Wahlsten et al., 2003, J Neurobiol)。

**海马依赖性的证据梯度。** 较强的一端是损伤与失活：不同方式的海马损伤（电解、海人藻酸损毁 CA3–CA4、秋水仙素损毁齿状回）中，除单侧 CA3 损伤组外均出现定位缺陷 (Sutherland et al., 1983, Behav Brain Res)；背侧海马吸除损伤需超过海马总体积的 20% 才延长最终逃避潜伏期，而获得速率与探针精度对更小的背侧损伤即敏感，腹侧损伤除非几乎全部去除否则不出现缺陷 (Moser et al., 1993, J Neurosci)；用 AMPA/海人藻酸受体拮抗剂可逆关闭背侧海马突触传递，会同时影响空间记忆的编码与提取，以及巩固或长期存储 (Riedel et al., 1999, Nat Neurosci)。在品系比较中，C57BL/6J 与 B6D2F1 小鼠海马损伤后无法学会该任务，而 DBA/2J 的对照组本身就没学会，形成地板效应 (Logue et al., 1997, Behav Neurosci)。

**LTP 与学习的争论。** 药理学证据最初指向 NMDA 受体与 LTP：慢性脑室内给予 D,L-AP5 选择性损害位置学习而不影响视觉辨别学习，其 L 型异构体无行为效应，同一处理在体抑制了 LTP (Morris et al., 1986, Nature)；剂量-效应研究进一步显示 AP5 不影响已获得空间信息的保持，且当时观察到的感觉运动干扰与空间学习损害在统计上相互独立 (Morris, 1989, J Neurosci)。反方证据同样具体：阻断齿状回 LTP 而不影响经非空间预训练大鼠的空间学习 (Saucier & Cain, 1995, Nature)；在另一个水池中预训练可几乎完全消除 AP5 的学习缺陷 (Bannerman et al., 1995, Nature)；以简化、分步方式教会被试所需行为策略后，即使齿状回与 CA1 的 NMDA 依赖 LTP 被阻断，动物仍能学会策略并完成初始与反转位置的定位 (Hoh et al., 1999, J Neurosci)。遗传学证据位于另一侧：把 NMDAR1 基因缺失限制在 CA1 锥体细胞，成年小鼠 CA1 突触失去 NMDA 受体电流与 LTP，空间记忆受损而非空间学习不受损 (Tsien et al., 1996, Cell)。综述层面的处理是把争论重新定位：缺失海马 NMDA 受体的转基因小鼠确实挑战了「LTP 样机制编码长时空间记忆」的假说，但更可能需要修正的是对海马功能范围的界定——同一结构同时参与记忆与焦虑 (Bannerman et al., 2014, Nat Rev Neurosci)。此外，「海马＝空间地图」这一理论框架本身也被修正过：配置性联结学习理论提出后，作者本人基于反例承认其基本假设不能成立，并主张关键神经基础位于海马之外的皮层环路 (Rudy & Sutherland, 1995, Hippocampus)。

**阴性结果的解释顺序。** 检出「无差异」时，先排查预训练是否已把任务变成策略执行而非空间学习 (Bannerman et al., 1995, Nature)，再排查参数难度是否不足（试次数、池大小与线索配置都会改变检出概率） (Garthe & Kempermann, 2013, Front Neurosci)，然后核对指标选择（接近度优于象限时间与穿越次数） (Maei et al., 2009, Front Integr Neurosci)，最后才考虑模型本身确实无缺损。反向的假阳性风险同样存在：突变类型与实验参数的组合可以产生假阳性或假阴性结论 (Gerlai, 2001, Behav Brain Res)。

## 空间、时间尺度与适用对象

**空间尺度。** 池径、平台直径与水深在已发表协议之间差异明显，且随物种与实验目的大小不一；池壁外必须有稳定、可区分的远端线索，线索数量与配置需在预实验中确认可用 (Garthe & Kempermann, 2013, Front Neurosci)。入水点应覆盖池壁四周并伪随机化，否则动物可用固定的自我中心路线解题。

**时间尺度。** 获得阶段常以「日」为单位、持续数日至两周；单试次上限受低体温限制（见下节）；探针试次通常数十秒；工作记忆变体的记忆间隔可覆盖 15 秒至 2 小时量级 (Steele & Morris, 1999, Hippocampus)。老化研究的时间尺度更长：在 1.5 至 26 月龄的 F-344 大鼠中，成绩从最早年龄段起持续下降并接近线性，未见「损害／未损害」的双峰分布 (Lindner, 1997, Neurobiol Learn Mem)。

**物种。** 大鼠在该任务上的表现优于小鼠：单次位置任务与匹配位置任务中，大鼠获得更快、渐近成绩更好，并表现出一试次学习，小鼠没有 (Whishaw, 1995, Physiol Behav)。这种差异不宜直接解释为空间能力差异：在放射臂迷宫等干地任务上，C57BL/6 小鼠的成绩与 Long-Evans 大鼠相当，差异只出现在水池任务中 (Whishaw & Tomie, 1996, Physiol Behav)。对小鼠而言，若研究目标要求最优的位置学习成绩，干地任务可能更合适。

**品系与遗传背景。** 同一操纵在不同背景品系上的效应可以不同甚至相反；把认知成绩归因于某个基因时，必须同时报告背景品系与对照方式 (Lipp & Wolfer, 1998, Curr Opin Neurobiol)。对 3003 只小鼠的标准化测试做主成分分析，并配合荟萃分析显示：仅遗传背景与环境两项就足以覆盖多数行为变量的全部变异范围，从而掩盖或伪造突变效应 (Wolfer & Lipp, 2000, Exp Physiol)。

**性别与年龄。** 荟萃分析给出方向性结论：大鼠在放射臂迷宫与水迷宫上存在稳定且较大的雄性优势，预训练方案会缩小该优势；小鼠研究则呈现不同模式，在水迷宫中可见小的雌性优势，且各范式均存在品系差异 (Jonasson, 2005, Neurosci Biobehav Rev)。年龄效应的量化需要连续指标：把训练期与探针期的空间接近度合成为学习指数，可把老化损害表达为连续分级量，用于与其他神经生物学指标做相关分析 (Gallagher et al., 1993, Behav Neurosci)。

## 质量控制与典型伪迹

**水温与低体温。** 这是小鼠该任务最被低估的混杂。20 °C 水中五次 45 秒游泳、间隔 30 秒，足以使小鼠直肠温度下降达 9 °C，并伴随游泳速度下降；雌性比雄性更易低体温，携带 APP/PS1 突变的转基因小鼠比同窝非转基因更易低体温。把水温提高到 24 °C 可缓解但不能消除 30 秒间隔下的核心温度下降；把间隔从 30 秒延长到 13 分钟才消除五次试次的净降温效应 (Iivonen et al., 2003, Behav Brain Res)。因此「水温」与「试次间隔」必须与「试次数」一起报告，否则组间成绩差异可能来自体温而非记忆。

**应激。** 与环形平台（Barnes 迷宫）相比，水迷宫训练后 30 分钟血浆皮质酮升幅更大；在水迷宫中空间学习成绩与皮质酮水平呈负相关，在环形平台中则不见该相关 (Harrison et al., 2009, Behav Brain Res)。这意味着当实验操纵本身影响应激反应时，水迷宫成绩的组间差异可能被应激放大或掩盖。

**感觉运动混杂。** NMDA 拮抗剂引起的贴壁游泳、滑离平台、泳姿异常与多动，与获得成绩的损害相关，且在可见平台版本中同样出现；熟悉任务策略的动物在同等剂量下表现正常 (Cain et al., 1996, Behav Neurosci)。凡涉及影响运动或应激的处理，需在解释中保留这一替代路径。

**指标不可互换。** 累积接近度与象限时间相关，但与潜伏期、穿越次数不相关；接近度对组间差异的检出能力也更强 (Dalm et al., 2000, Behav Res Methods Instrum Comput; Maei et al., 2009, Front Integr Neurosci)。只报告潜伏期是常见但代价明确的简化。

**「损害／未损害」二分。** 老化研究中个体差异稳健且真实，但年龄只解释个体间方差的一部分，且不存在与其他个体性质不同的亚群；把动物二分为「损害」与「未损害」依赖任意切点，跨研究不可比 (Lindner, 1997, Neurobiol Learn Mem)。

**实验室效应。** 装置、协议与大量环境变量被严格等同后，品系差异仍在，且跨实验室存在系统性差异；对某些测验，遗传效应的大小本身依赖实验室 (Crabbe et al., 1999, Science)。八组基因型、三个实验室、六项行为的同步测试进一步显示基因型与实验室的交互作用显著 (Wahlsten et al., 2003, J Neurobiol)。因此跨研究比较前应核对协议细节，而不是只核对任务名称。

## 代表性实验或应用

**海马损伤与位置导航。** 海马损伤后位置导航受损，是该范式最常被引用的应用之一 (Morris, 1982, Nature)；此后不同损伤方式与范围的系统比较把「海马参与」细化为「背侧、且达到一定体积比例才稳定出现潜伏期缺陷」 (Sutherland et al., 1983, Behav Brain Res; Moser et al., 1993, J Neurosci)。

**药理学分离。** 慢性脑室内 AP5 选择性损害位置学习而不影响视觉辨别，L 型异构体无效，同一处理在体抑制 LTP (Morris et al., 1986, Nature)；后续研究补充了「不影响已获得信息的保持」与「感觉运动干扰不能解释该损害」两条限定 (Morris, 1989, J Neurosci)。这些结果为「NMDA 受体参与空间学习」提供了直接支持，但不足以单独确立 LTP 是学习机制——预训练与遗传学证据给出了方向不同的结论 (Bannerman et al., 1995, Nature; Tsien et al., 1996, Cell)。

**可逆失活。** 用可溶性 AMPA/海人藻酸受体拮抗剂在训练前后不同时间点关闭背侧海马，可把「编码」「提取」与「巩固或长期存储」在同一范式内分开检验 (Riedel et al., 1999, Nat Neurosci)。这类设计比永久损伤更能约束解释。

**成体神经发生。** 以替莫唑胺抑制成体神经发生的小鼠在含反转阶段的参考记忆版本中出现高度特异的缺陷，提示该范式能否检出神经发生效应取决于协议设计（尤其是是否包含「熟悉情境中的新变化」） (Garthe et al., 2009, PLoS ONE)。同一批作者随后指出，文献中结果不一致在很大程度上可由协议与装置的多样性解释 (Garthe & Kempermann, 2013, Front Neurosci)。

**需要注意的表述边界。** 上述研究多数把「水迷宫成绩」与「海马功能」并置陈述。严格地说，行为成绩与神经机制之间是相关加操纵性证据的关系，而不是同一层面的直接测量；把某一基因或某类细胞的效应写成「决定了空间记忆」，超出了单一行为范式的证据能力 (Gerlai, 2001, Behav Brain Res)。

## 与其他方法的关系

**与环形平台（Barnes 迷宫）。** 两者都测异我中心定位，但驱动力不同：环形平台用强光与开阔区，水迷宫用浸水。水迷宫应激反应更强，且成绩与皮质酮的相关只在水迷宫中成立 (Harrison et al., 2009, Behav Brain Res)。选择哪一种，取决于实验操纵是否影响应激轴，而不是哪一种「更准」。

**与干地空间任务。** 放射臂迷宫等干地任务可分离参考记忆与工作记忆，且在小鼠上不出现水池特有的物种劣势 (Whishaw & Tomie, 1996, Physiol Behav)。当小鼠成绩在水池中落后于大鼠时，优先考虑任务与物种的匹配，而不是空间能力差异。

**与情境恐惧条件化。** 两者都依赖海马，但可分离：同一批海马损伤小鼠在水迷宫与情境恐惧中都出现缺陷，而线索性恐惧只在部分品系受影响 (Logue et al., 1997, Behav Neurosci)。组合使用可区分「空间定位」与「情境表征」。

**与在体记录、即早基因成像、光遗传学干预。** 行为范式提供终点，机制需要另一层读出。可逆失活已把行为时间窗与神经活动时间窗对齐 (Riedel et al., 1999, Nat Neurosci)；进一步的空间特异性需要与记录或通路特异性操纵结合，而非由行为指标反推。

**与计算模型。** 策略分类（贴壁、扫描、趋向、直接定位）本质上是对搜索过程的粗粒度建模，其效度依赖预设类别与判别规则；不同分类体系给出的「策略转变时点」不可直接互换 (Graziano et al., 2003, J Neurosci Methods)。

## 相关节点

- [[TBF-BS/ZH/03_方法与模型轴/03_方法与模型轴|方法与模型轴]]

- [[TBF-BS/ZH/04_证据与推理轴/证据质量/可重复性|可重复性]]

- [[TBF-BS/ZH/03_方法与模型轴/行为与实验范式/Barnes迷宫|Barnes迷宫]]（同轴同分类，已交付但未发布，与本节点构成干地／水池对照）

- [[TBF-BS/ZH/03_方法与模型轴/行为与实验范式/Go-No-Go任务|Go-No-Go任务]]（同轴同分类，反应抑制范式，与本节点的「策略与抑制」讨论互补）

- 放射臂迷宫、情境恐惧条件化、海马位置细胞、长时程增强、可逆失活与化学遗传学

- 空间参考记忆与工作记忆的区分、老化与空间认知

## 关键文献与资料

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| (Morris, 1981, Learn Motiv) | Morris RGM (1981). Spatial localization does not require the presence of local cues. | Learn Motiv 12(2):239–260 | [原文入口](https://doi.org/10.1016/0023-9690%2881%2990020-5) | 原始实验 | 支持「无局部线索时仍可定位」，是隐藏平台设计的直接依据；Europe PMC 无摘要存库，具体试次参数需查原文 |
| (Morris, 1982, Nature) | Morris RGM; Garrud P; Rawlins JNP; O'Keefe J (1982). Place navigation impaired in rats with hippocampal lesions. | Nature 297(5868):681–683 | [原文入口](https://doi.org/10.1038/297681a0) | 原始实验 | 支持海马损伤损害位置导航；Europe PMC 无摘要，损伤范围与对照条件以原文为准 |
| (Sutherland et al., 1983, Behav Brain Res) | Sutherland RJ; Whishaw IQ; Kolb B (1983). A behavioural analysis of spatial localization following electrolytic, kainate- or colchicine-induced damage to the hippocampal formation in the rat. | Behav Brain Res 7(2):133–153 | [原文入口](https://doi.org/10.1016/0166-4328%2883%2990188-2) | 原始实验 | 支持多种海马损伤均致定位缺陷，单侧 CA3 损伤组例外；提示损伤方式影响结论 |
| (Morris, 1984, J Neurosci Methods) | Morris R (1984). Developments of a water-maze procedure for studying spatial learning in the rat. | J Neurosci Methods 11(1):47–60 | [原文入口](https://doi.org/10.1016/0165-0270%2884%2990007-4) | 方法学原始文献 | 给出自动追踪、工作记忆与非空间辨别三类变体；参数为 1980 年代装置，现代协议已多有改动 |
| (Morris et al., 1986, Nature) | Morris RGM; Anderson E; Lynch GS; Baudry M (1986). Selective impairment of learning and blockade of long-term potentiation by an N-methyl-D-aspartate receptor antagonist, AP5. | Nature 319(6056):774–776 | [原文入口](https://doi.org/10.1038/319774a0) | 原始实验 | 支持 AP5 选择性损害位置学习而不影响视觉辨别，并抑制在体 LTP；剂量与给药途径需与后续研究对照 |
| (Brandeis et al., 1989, Int J Neurosci) | Brandeis R; Brandys Y; Yehuda S (1989). The use of the Morris Water Maze in the study of memory and learning. | Int J Neurosci 48(1–2):29–69 | [原文入口](https://doi.org/10.3109/00207458909002151) | 同行评议综述 | 记录早期技术变量的巨大差异；发表于范式普及初期，未覆盖此后的标准化努力 |
| (Morris, 1989, J Neurosci) | Morris R (1989). Synaptic plasticity and learning: selective impairment of learning in rats and blockade of long-term potentiation in vivo by the N-methyl-D-aspartate receptor antagonist AP5. | J Neurosci 9(9):3040–3057 | [原文入口](https://doi.org/10.1523/jneurosci.09-09-03040.1989) | 原始实验（5 个实验系列） | 支持 AP5 不影响已获得信息的保持、感觉运动干扰与学习损害统计独立；单一实验室、单一品系 |
| (Gallagher et al., 1993, Behav Neurosci) | Gallagher M; Burwell R; Burchinal M (1993). Severity of spatial learning impairment in aging: development of a learning index for performance in the Morris water maze. | Behav Neurosci 107(4):618–626 | [原文入口](https://doi.org/10.1037/0735-7044.107.4.618) | 方法学原始文献 | 提出接近度指标与连续学习指数；基于雄性 Long-Evans 大鼠的老化样本，跨品系外推需验证 |
| (Moser et al., 1993, J Neurosci) | Moser E; Moser M; Andersen P (1993). Spatial learning impairment parallels the magnitude of dorsal hippocampal lesions, but is hardly present following ventral lesions. | J Neurosci 13(9):3916–3925 | [原文入口](https://doi.org/10.1523/jneurosci.13-09-03916.1993) | 原始实验 | 支持损害程度与背侧损伤体积相关（>20% 才延长潜伏期），腹侧损伤影响小；吸除损伤与兴奋毒损毁不可直接互推 |
| (Simon et al., 1994, Behav Brain Res) | Simon P; Dupuis R; Costentin J (1994). Thigmotaxis as an index of anxiety in mice. Influence of dopaminergic transmissions. | Behav Brain Res 61(1):59–64 | [原文入口](https://doi.org/10.1016/0166-4328%2894%2990008-6) | 原始实验 | 支持贴壁程度可作为小鼠焦虑指标（致焦虑药升高、抗焦虑药降低）；在开阔箱中建立，迁用到水池需另证 |
| (Bannerman et al., 1995, Nature) | Bannerman DM; Good MA; Butcher SP; Ramsay M; Morris RGM (1995). Distinct components of spatial learning revealed by prior training and NMDA receptor blockade. | Nature 378(6553):182–186 | [原文入口](https://doi.org/10.1038/378182a0) | 原始实验 | 支持预训练可几乎完全消除 AP5 缺陷，且非空间预训练不能；直接限制了「AP5 缺陷＝空间学习缺陷」的推论 |
| (Rudy & Sutherland, 1995, Hippocampus) | Rudy JW; Sutherland RJ (1995). Configural association theory and the hippocampal formation: an appraisal and reconfiguration. | Hippocampus 5(5):375–389 | [原文入口](https://doi.org/10.1002/hipo.450050502) | 理论评述（作者自我修正） | 承认原理论基本假设不成立并提出修正；说明海马功能理论本身仍在演化，不宜作为定论引用 |
| (Saucier & Cain, 1995, Nature) | Saucier D; Cain DP (1995). Spatial learning without NMDA receptor-dependent long-term potentiation. | Nature 378(6553):186–189 | [原文入口](https://doi.org/10.1038/378186a0) | 原始实验 | 支持齿状回 LTP 被完全阻断时空间学习仍可正常；依赖非空间预训练，且未排除其他形式可塑性 |
| (Whishaw, 1995, Physiol Behav) | Whishaw IQ (1995). A comparison of rats and mice in a swimming pool place task and matching to place task: some surprising differences. | Physiol Behav 58(4):687–693 | [原文入口](https://doi.org/10.1016/0031-9384%2895%2900110-5) | 原始实验（种间比较） | 支持大鼠在单次位置与匹配位置任务上优于小鼠，小鼠无一试次学习；物种差异来源未定 |
| (Cain et al., 1996, Behav Neurosci) | Cain DP; Saucier D; Hall J; Hargreaves EL; Boon F (1996). Detailed behavioral analysis of water maze acquisition under APV or CNQX: contribution of sensorimotor disturbances to drug-induced acquisition deficits. | Behav Neurosci 110(1):86–102 | [原文入口](https://doi.org/10.1037/0735-7044.110.1.86) | 原始实验（行为分解） | 支持药物性感觉运动障碍与获得成绩损害相关，且在可见平台版本中同样出现；是「可见平台对照不干净」的关键证据 |
| (Perrot-Sinal et al., 1996, Behav Neurosci) | Perrot-Sinal TS; Kostenuik MA; Ossenkopp KP; Kavaliers M (1996). Sex differences in performance in the Morris water maze and the effects of initial nonstationary hidden platform training. | Behav Neurosci 110(6):1309–1320 | [原文入口](https://doi.org/10.1037/0735-7044.110.6.1309) | 原始实验 | 支持非空间预训练改变性别差异的方向；单一大鼠品系，不能外推到小鼠 |
| (Tsien et al., 1996, Cell) | Tsien JZ; Huerta PT; Tonegawa S (1996). The essential role of hippocampal CA1 NMDA receptor-dependent synaptic plasticity in spatial memory. | Cell 87(7):1327–1338 | [原文入口](https://doi.org/10.1016/s0092-8674%2800%2981827-9) | 原始实验（条件性基因敲除） | 支持 CA1 区域 NMDA 受体缺失导致 LTP 与空间记忆受损而非空间学习不受损；区域限制性敲除，发育代偿未完全排除 |
| (Whishaw & Tomie, 1996, Physiol Behav) | Whishaw IQ; Tomie JA (1996). Of mice and mazes: similarities between mice and rats on dry land but not water mazes. | Physiol Behav 60(5):1191–1197 | [原文入口](https://doi.org/10.1016/s0031-9384%2896%2900176-x) | 原始实验（种间比较） | 支持小鼠在干地任务上与大鼠相当、仅在水池中落后；单一小鼠品系与单一 rat 品系 |
| (Cain et al., 1997, Behav Brain Res) | Cain DP; Saucier D; Boon F (1997). Testing hypotheses of spatial learning: the role of NMDA receptors and NMDA-mediated long-term potentiation. | Behav Brain Res 84(1–2):179–193 | [原文入口](https://doi.org/10.1016/s0166-4328%2896%2900149-0) | 原始实验 | 支持非空间预训练后齿状回 LTP 被阻断而学习正常，并报告拮抗剂在 Y 迷宫与可见平台辨别上的小幅损害 |
| (Lindner, 1997, Neurobiol Learn Mem) | Lindner MD (1997). Reliability, distribution, and validity of age-related cognitive deficits in the Morris water maze. | Neurobiol Learn Mem 68(3):203–220 | [原文入口](https://doi.org/10.1006/nlme.1997.3782) | 原始实验（大样本纵向） | 支持成绩随年龄连续线性下降、个体差异稳健、无「损害／未损害」双峰；单一品系（F-344） |
| (Logue et al., 1997, Behav Neurosci) | Logue SF; Paylor R; Wehner JM (1997). Hippocampal lesions cause learning deficits in inbred mice in the Morris water maze and conditioned-fear task. | Behav Neurosci 111(1):104–113 | [原文入口](https://doi.org/10.1037/0735-7044.111.1.104) | 原始实验 | 支持 C57BL/6J 与 B6D2F1 依赖海马完成该任务；DBA/2J 对照本身未学会，构成地板效应，限制跨品系推论 |
| (Lipp & Wolfer, 1998, Curr Opin Neurobiol) | Lipp HP; Wolfer DP (1998). Genetically modified mice and cognition. | Curr Opin Neurobiol 8(2):272–280 | [原文入口](https://doi.org/10.1016/s0959-4388%2898%2980151-7) | 同行评议综述 | 支持遗传背景与行为特征会偏倚转基因小鼠的认知结论；综述性判断，非系统评价 |
| (Crabbe et al., 1999, Science) | Crabbe JC; Wahlsten D; Dudek BC (1999). Genetics of mouse behavior: interactions with laboratory environment. | Science 284(5420):1670–1672 | [原文入口](https://doi.org/10.1126/science.284.5420.1670) | 多中心原始实验 | 支持装置与协议严格等同后仍存在实验室系统性差异；六项行为、三个实验室，未单独覆盖全部水迷宫指标 |
| (Hoh et al., 1999, J Neurosci) | Hoh T; Beiko J; Boon F; Weiss S; Cain DP (1999). Complex behavioral strategy and reversal learning in the water maze without NMDA receptor-dependent long-term potentiation. | J Neurosci 19(10):RC2 | [原文入口](https://doi.org/10.1523/jneurosci.19-10-j0003.1999) | 原始实验 | 支持 LTP 被阻断时仍可学会行为策略与反转位置；采用分步训练，与常规一次性训练的可比性需注意 |
| (Riedel et al., 1999, Nat Neurosci) | Riedel G; Micheau J; Lam AGM; Roloff EVL; Martin SJ; Bridge H; de Hoz L; Poeschel B; McCulloch J; Morris RGM (1999). Reversible neural inactivation reveals hippocampal participation in several memory processes. | Nat Neurosci 2(10):898–905 | [原文入口](https://doi.org/10.1038/13202) | 原始实验（可逆失活） | 支持背侧海马活动参与编码与提取，以及巩固或长期存储；药物扩散范围与时间窗决定结论粒度 |
| (Steele & Morris, 1999, Hippocampus) | Steele RJ; Morris RGM (1999). Delay-dependent impairment of a matching-to-place task with chronic and intrahippocampal infusion of the NMDA-antagonist D-AP5. | Hippocampus 9(2):118–136 | [原文入口](https://doi.org/10.1002/%28sici%291098-1063%281999%299:2%3C118::aid-hipo4%3E3.0.co;2-8) | 原始实验 | 支持 D-AP5 造成延迟依赖的记忆缺陷（间隔 15 秒至 2 小时），并在海马内给药时重现；单试次变体的统计功效有限 |
| (Dalm et al., 2000, Behav Res Methods Instrum Comput) | Dalm S; Grootendorst J; De Kloet ER; Oitzl MS (2000). Quantification of swim patterns in the Morris water maze. | Behav Res Methods Instrum Comput 32(1):134–139 | [原文入口](https://doi.org/10.3758/bf03200795) | 方法学原始文献 | 支持累积接近度与象限时间相关、与潜伏期和穿越次数不相关；样本为小鼠，策略分类依赖预设规则 |
| (Wolfer & Lipp, 2000, Exp Physiol) | Wolfer DP; Lipp HP (2000). Dissecting the behaviour of transgenic mice: is it the mutation, the genetic background, or the environment? | Exp Physiol 85(6):627–634 | [原文入口](https://doi.org/10.1111/j.1469-445x.2000.02095.x) | 原始分析＋[[TBF-BS/ZH/04_证据与推理轴/研究设计/荟萃分析\|荟萃分析]] | 支持背景与环境即可覆盖多数行为变量的变异范围；基于标准化协议下的 3003 只小鼠，实验室外推需谨慎 |
| (D'Hooge & De Deyn, 2001, Brain Res Rev) | D'Hooge R; De Deyn PP (2001). Applications of the Morris water maze in the study of learning and memory. | Brain Res Rev 36(1):60–90 | [原文入口](https://doi.org/10.1016/s0165-0173%2801%2900067-4) | 同行评议综述 | 支持多脑区损伤与连接切断均可损害成绩，且成绩受性别、物种品系、年龄、营养、应激与感染影响；综述未做定量合并 |
| (Gerlai, 2001, Behav Brain Res) | Gerlai R (2001). Behavioral tests of hippocampal function: simple paradigms complex problems. | Behav Brain Res 125(1–2):269–277 | [原文入口](https://doi.org/10.1016/s0166-4328%2801%2900296-0) | 方法学评述 | 支持突变类型与参数组合可产生假阳性或假阴性；结论以论证为主，未提供新数据 |
| (Wolfer et al., 2001, Physiol Behav) | Wolfer DP; Madani R; Valenti P; Lipp HP (2001). Extended analysis of path data from mutant mice using the public domain software Wintrack. | Physiol Behav 73(5):745–753 | [原文入口](https://doi.org/10.1016/s0031-9384%2801%2900531-5) | 方法学原始文献（工具） | 支持对路径数据做超出常规指标的扩展分析；工具效度依赖追踪系统精度与参数设置 |
| (Graziano et al., 2003, J Neurosci Methods) | Graziano A; Petrosini L; Bartoletti A (2003). Automatic recognition of explorative strategies in the Morris water maze. | J Neurosci Methods 130(1):33–44 | [原文入口](https://doi.org/10.1016/s0165-0270%2803%2900187-0) | 方法学原始文献 | 支持搜索策略可被自动分类（识别率约 98%，新路径约 96%）；类别体系由研究者预设，跨实验室需重新校准 |
| (Iivonen et al., 2003, Behav Brain Res) | Iivonen H; Nurminen L; Harri M; Tanila H; Puoliväli J (2003). Hypothermia in mice tested in Morris water maze. | Behav Brain Res 141(2):207–213 | [原文入口](https://doi.org/10.1016/s0166-4328%2802%2900369-8) | 原始实验 | 支持 20 °C 下五次 45 秒游泳可致核心温度下降达 9 °C，水温与试次间隔共同决定降温；仅小鼠数据 |
| (Wahlsten et al., 2003, J Neurobiol) | Wahlsten D; Metten P; Phillips TJ; Boehm SL; Burkhart-Kasch S; Dorow J; Doerksen S; Downing C; Fogarty J; Rodd-Henricks K; Hen R; McKinnon CS; Merrill CM; Nolte C; Schalomon M; Schlumbohm JP; Sibert JR; Wenger CD; Wolfer DP; Crabbe JC (2003). Different data from different labs: lessons from studies of gene-environment interaction. | J Neurobiol 54(1):283–311 | [原文入口](https://doi.org/10.1002/neu.10173) | 多中心原始实验 | 支持基因型与实验室的交互作用；六项行为中仅含可见平台水逃逸，不等同于隐蔽平台空间任务 |
| (Jonasson, 2005, Neurosci Biobehav Rev) | Jonasson Z (2005). Meta-analysis of sex differences in rodent models of learning and memory: a review of behavioral and biological data. | Neurosci Biobehav Rev 28(8):811–825 | [原文入口](https://doi.org/10.1016/j.neubiorev.2004.10.006) | [[TBF-BS/ZH/04_证据与推理轴/研究设计/荟萃分析\|荟萃分析]] | 支持大鼠存在稳定雄性优势、预训练缩小该优势、小鼠模式不同；纳入未发表数据，存在发表偏倚控制不确定性 |
| (Vorhees & Williams, 2006, Nat Protoc) | Vorhees CV; Williams MT (2006). Morris water maze: procedures for assessing spatial and related forms of learning and memory. | Nat Protoc 1(2):848–858 | [原文入口](https://doi.org/10.1038/nprot.2006.116) | 方法学协议 | 提供参考记忆、反转与移位、可见平台对照的标准流程；协议性建议，不等于对所有品系的实证最优参数 |
| (Garthe et al., 2009, PLoS ONE) | Garthe A; Behr J; Kempermann G (2009). Adult-generated hippocampal neurons allow the flexible use of spatially precise learning strategies. | PLoS ONE 4(5):e5464 | [原文入口](https://doi.org/10.1371/journal.pone.0005464) | 原始实验 | 支持抑制成体神经发生后出现高度特异的反转阶段缺陷；替莫唑胺存在脱靶效应，需与遗传学抑制互证 |
| (Harrison et al., 2009, Behav Brain Res) | Harrison FE; Hosseini AH; McDonald MP (2009). Endogenous anxiety and stress responses in water maze and Barnes maze spatial memory tasks. | Behav Brain Res 198(1):247–251 | [原文入口](https://doi.org/10.1016/j.bbr.2008.10.015) | 原始实验 | 支持水迷宫训练后皮质酮升幅大于环形平台，且仅水迷宫中成绩与皮质酮负相关；小鼠数据，30 分钟单时间点取样 |
| (Maei et al., 2009, Front Integr Neurosci) | Maei HR; Zaslavsky K; Teixeira CM; Frankland PW (2009). What is the most sensitive measure of water maze probe test performance? | Front Integr Neurosci 3:4 | [原文入口](https://doi.org/10.3389/neuro.07.004.2009) | 原始分析（方法学比较） | 支持接近度指标稳定优于象限时间、区域时间与穿越次数（五个数据库、逾 1600 次探针）；基于小鼠数据与蒙特卡洛模拟 |
| (Garthe & Kempermann, 2013, Front Neurosci) | Garthe A; Kempermann G (2013). An old test for new neurons: refining the Morris water maze to study the functional relevance of adult hippocampal neurogenesis. | Front Neurosci 7:63 | [原文入口](https://doi.org/10.3389/fnins.2013.00063) | 同行评议综述 | 支持协议与装置多样性可解释结果不一致，池大小、地标数量与试次数是关键参数；以神经发生领域为论证背景 |
| (Bannerman et al., 2014, Nat Rev Neurosci) | Bannerman DM; Sprengel R; Sanderson DJ; McHugh SB; Rawlins JNP; Monyer H; Seeburg PH (2014). Hippocampal synaptic plasticity, spatial memory and anxiety. | Nat Rev Neurosci 15(3):181–192 | [原文入口](https://doi.org/10.1038/nrn3677) | 同行评议综述（理论整合） | 支持把 LTP-记忆假说的困难重新解释为海马功能界定问题，并纳入焦虑；属整合性论证，未提供新实验 |
| (Vorhees & Williams, 2014, ILAR J) | Vorhees CV; Williams MT (2014). Assessing spatial learning and memory in rodents. | ILAR J 55(2):310–332 | [原文入口](https://doi.org/10.1093/ilar/ilu013) | 同行评议综述 | 区分异我中心与自我中心导航的神经基础，并比较水迷宫与其他异我中心任务；综述性比较，含作者自身方法偏好 |
