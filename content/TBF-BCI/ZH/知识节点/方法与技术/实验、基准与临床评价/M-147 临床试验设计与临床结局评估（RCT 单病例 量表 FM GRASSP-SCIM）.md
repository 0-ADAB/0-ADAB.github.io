---
publish: true
type: method
title: "临床试验设计与临床结局评估（RCT/单病例/量表/FM/GRASSP-SCIM）"
description: "BCI 的临床有效性不能由解码准确率推出：它必须经由与问题匹配的设计（RCT、单病例、交叉）、可算的样本量、可行的对照与盲法、以及分层级的结局量表来证明，而现有 BCI 试验在这四项上普遍薄弱。"
aliases: []
review_status: needs_review
agent: DeepSeek-V4.1-Flash
source: "⟲ 主题对应脑科学森林（2026-12-07 二阶段核对记录，判定与候选见 帮助文档/二阶段⟲重叠核对台账.md；本页已由 DeepSeek-V4.1-Flash 建实，不替换正文）"
---

# 临床试验设计与临床结局评估（RCT/单病例/量表/FM/GRASSP-SCIM）

> **一句话定义：** 临床结局评估是用标准化、经心理测量学验证的工具测量 BCI 干预后患者功能状态的变化，其证据强度由试验设计、对照设置与量表选择的匹配程度共同决定，而非由技术指标推导 (Cervera et al., 2018, Ann Clin Transl Neurol)。

## 快速理解

BCI 领域长期存在一个推理跳跃：解码准确率提升了，于是认为患者获益提升了。这条链条中间缺了至少三环——**技术可行性**、**实际功能获益**、**临床有效性**。这一页处理的是后两环。

读这一页时抓住四组区分。

第一组是**设计对应的问题**。随机对照试验（randomized controlled trial, RCT）回答「平均而言是否优于对照」，它需要足够大的样本与可信的对照；单病例实验设计（single-case experimental design, SCED）回答「对这一个人，干预是否改变了目标行为」，它靠的是重复的基线—干预—撤除相位而不是靠样本量；交叉设计回答「同一个体在两种条件下是否有差异」，它省样本但引入携带效应。选错设计，结论无效，与 p 值无关。

第二组是**对照与盲法**。BCI 的假刺激对照极难做：被试看得见反馈是否存在，治疗师知道设备有没有驱动患肢。多数声称「双盲」的 BCI 试验实际上只做到了评估者盲。读文献时必须追问：盲的是谁、怎么盲的、盲法是否被检验过。

第三组是**结局的层级**。技术层（解码准确率、ITR）、功能层（Fugl-Meyer、ARAT、SCIM）、参与层（ICF 的活动与参与）、患者报告层（PRO、生活质量）。四层不可互相替代。用技术层指标声称临床有效性，是本领域最常见的越级。

第四组是**量表的适用人群**。同一量表在不同人群的 MCID 不同，同一量表的不同语言版本信效度需分别验证。Fugl-Meyer 是卒中上肢的经典量表，SCIM 是脊髓损伤的功能独立量表，GRASSP 是脊髓损伤上肢的专项量表——三者的适用边界不能混。

阅读路径：先读 RCT 与假刺激对照（证据等级最高、实施最难），再读单病例与交叉设计（小样本人群的现实选择），然后读量表选择（怎么选对工具），最后读 FM 与 GRASSP/SCIM 两节（两个最常用工具的具体操作与陷阱）。

## 随机对照试验（RCT）与假刺激对照

### 设计类型与适用问题

随机对照试验 (randomized controlled trial, RCT) 分平行组与交叉两类。平行组把受试者随机分入互斥组别、各接受一种干预，报告遵循 CONSORT 2010 (Schulz et al., 2010, BMJ)；交叉设计让同一受试者按随机序列先后接受两种干预，自身对照、省样本，报告遵循 CONSORT 交叉试验扩展 (Dwan et al., 2019, BMJ)。卒中后康复的效应难以洗脱：功能改善与皮层改变在干预停止后仍持续，洗脱期再长也回不到基线，携带效应无法靠延长间隔消除，故康复类 BCI 试验几乎一律用平行组。设计须与问题配对：平行组 RCT 只回答「平均而言是否优于对照」；它不回答「哪类患者更可能获益」，后者只能来自预设亚组分析或预测因子研究。

### 样本量与功效

样本量由五要素决定：预期效应量、显著性水平 (常取双侧 $\alpha=0.05$)、把握度 (常取 $1-\beta=0.80$)、脱落率与分配比。效应量不确定：早期研究多为单中心小样本，估计方差极大，用小样本估计值反推样本量会使后续试验系统性把握度不足——以预试验效应量指导功效计算，最可能的结局是值得做的研究被中止，或留下的研究把握度不够 (Kraemer et al., 2006, Arch Gen Psychiatry)。被试库小：肌萎缩侧索硬化与闭锁综合征可招募者常以个位数计，一项慢性卒中试验为纳入 32 例筛查了 504 人 (Ramos-Murguialday et al., 2013, Ann Neurol)。脱落率高，源于器械不适、搬迁与病情进展。对策是保守取值，用效应量置信区间下限而非点估计，或改用贝叶斯设计与预设中期分析的自适应设计。

### 对照设置

对照设置决定结论能归因于什么。BCI 试验常用三类：常规康复 (treatment as usual)、剂量匹配的假 BCI (sham BCI，设备在场、流程相同而反馈与脑活动脱钩)、主动对照 (另一种真实干预，如不加 BCI 的同等运动想象训练) (Pichiorri et al., 2015, Ann Neurol)。假刺激无法完全遮蔽：受试者看得见光标是否随意图移动，治疗师也知道设备有没有驱动患肢，对双方同时设盲近乎不可能，故多数研究只做到评估者盲 (assessor-blinded)，由不知分组的评估员评定量表，三臂单盲是常见折中 (Ang et al., 2014, Front Neuroeng)。声称双盲的试验必须交代遮蔽手段、遮蔽对象与盲法是否被检验：有研究以两组期望问卷无差异作遮蔽成功的旁证 (Ramos-Murguialday et al., 2013, Ann Neurol)，而一项高影响力 BCI-FES 试验只交代假组佩戴相同硬件、接受相同指令、电刺激随机发放，未见盲法交代 (Biasiucci et al., 2018, Nat Commun)。

### 结局指标

结局指标须分层且预设。主要结局只能有一个，须在方案与注册中预先指定；次要结局可多个，但要交代多重比较处理。最常见的越级是把解码准确率当主要结局——那属技术层，说明系统能否读出意图，不说明患肢能否运动。主要结局应落在功能层或参与层：卒中上肢用 Fugl-Meyer 上肢部分 (FMA-UE) 或 Action Research Arm Test，脊髓损伤用 SCIM 与 GRASSP，参与层用 ICF 活动与参与域，患者报告结局单列。选定量表后还须预设最小临床重要差异 (minimal clinically important difference, MCID)，否则统计学显著无法翻译为患者受益；FMA-UE 在轻中度慢性卒中的锚定估计为 4.25 至 7.25 分，不能外推到重度人群 (Page et al., 2012, Phys Ther)。元分析显示 BCI 组达 MCID 者多于对照，但纳入研究样本小、随访短 (Cervera et al., 2018, Ann Clin Transl Neurol)。

### 在 BCI 试验中的实施难点

实施难点有四。设备与技术支持成本：EEG 帽每次需重新准备，电极阻抗漂移常使整场会话作废，试验期需常驻工程师，人力通常不进预算。训练周期长：有效方案动辄十余至数十次会话，含准备、校准与任务，依从性随周期恶化。场景迁移：实验室内成功不等于家庭可用，家庭缺治疗师监督、电磁环境复杂、自戴电极位置难复现。伦理与迭代：植入式 BCI 的知情同意须说明长期植入风险与试验结束后器械归属，而技术迭代常快于试验周期，中途设备停产或厂商退出会让已完成数据失去可解释性。截至 2026 年 12 月的注册库检索显示，BCI 试验计划样本量多停在个位数至数十例，与上述成本结构一致 (ClinicalTrials.gov, 2026, 试验注册库)。

## 单病例与交叉设计

### 设计类型与适用问题

单病例实验设计（single-case experimental design, SCED）的核心是同一被试在多个相位之间的重复对比，而不是「样本量为 1 的病例报告」；后者只描述一次观察，没有基线—干预的结构性对照，因而不构成实验。SCED 回答的是「对这一个人，干预是否改变了目标行为」，证据强度来自相位内数据的稳定性与相位间差异在多次引入、撤除或跨行为复制中的可重复性。常见相位结构有 A-B-A 与 A-B-A-B 撤除设计、跨行为或跨情境的多基线设计（multiple-baseline）与交替治疗设计（alternating treatments），报告时须交代相位序列、相位长度与切换标准(Tate et al., 2016, Phys Ther)。[[TBF-BS/ZH/04_证据与推理轴/研究设计/交叉设计|交叉设计]]（crossover）是组水平设计，同一批被试按随机顺序先后接受两种条件，回答「同一个体在两种条件下是否有差异」，其统计基础是把两阶段的个体内差值作为原始数据(Wellek et al., 2012, Dtsch Arztebl Int)。

### 样本量与功效

SCED 的功效不来自被试数，而来自相位内的观测密度与效应复制的次数：按 What Works Clearinghouse 的单病例标准，效应需在至少 3 个目标行为或 3 名被试上重复，每相位的数据点也须达到可判读的密度(Kratochwill et al., 2013, Remedial Spec Educ)；已发表的随机化多基线研究常按每相位 3–5 个数据点布置并随机分配基线长度(Hanniffy et al., 2025, Behav Sci (Basel))。随机化检验的蒙特卡洛结果显示，把握度只在观测数与可能的干预起点数较多、效应量大、相位内自相关较低时才可接受(Levin et al., 2011, J Sch Psychol)；非重叠类指标可用 Tau-U 控制基线不良趋势(Parker et al., 2011, Behav Ther)。交叉设计的样本量取决于个体内相关系数 $\rho$，两阶段差值的方差为 $2\sigma^{2}(1-\rho)$，平行设计为 $2\sigma^{2}$，故所需例数约按 $(1-\rho)$ 折扣；$\rho$ 只能从既往同类研究借用，估错就等于把握度不足。

### 对照设置

SCED 的对照是被试自身在不同相位，个体差异被完全吸收，威胁主要来自时间：自然恢复、季节、熟练度与设备漂移会与相位同步变化，撤除相位与多基线的错开启动正是为排除这些解释(Kazdin, 2011, Oxford Univ Press)。交叉设计靠随机化与洗脱期平衡顺序效应，携带效应无法排除时只能退回第一阶段的组间比较(Wellek et al., 2012, Dtsch Arztebl Int)。康复类 BCI 的死结在于洗脱期逻辑上不存在：一次 BCI-FES 训练带来的功能增益在治疗结束后仍可维持 6–12 个月(Biasiucci et al., 2018, Nat Commun)，两种干预各 1 个月随机接续实施时，后一阶段必然在前一阶段的残留效应上开始(Cantillo-Negrete et al., 2021, Front Hum Neurosci)。盲法同样受限：报告须写明谁被盲、如何盲(Tate et al., 2016, Phys Ther)，而 BCI 反馈可被被试感知，通常只能做到被试单盲，例如用随机解码器产生与意图无关的手部影像(Yanagisawa et al., 2020, Neurology)，治疗师则无法对设备是否驱动患肢设盲(Biasiucci et al., 2018, Nat Commun)。

### 结局指标

SCED 要求目标行为可重复测量、对变化敏感，且测量本身不引入干预。指标须分层：技术层是解码准确率、每分钟正确字符数一类系统指标，例如 BCI 性能随训练从 54% 升至 72%(Cantillo-Negrete et al., 2021, Front Hum Neurosci)；功能层是 FMA-UE、ARAT 与自主抓握次数；参与层是 ICF 的活动与参与；患者报告结局单列，如疼痛视觉模拟量表。技术层不能替代功能层，解码性能提升与临床获益之间并无稳定映射。应避免「是否能用 BCI」这类二值结局，它没有基线变异可供比较，也算不出非重叠量。相位内须逐次或逐日观测，才能读出水平、趋势与稳定性；视觉分析者之间的一致性加权后约为 0.76，仅属中等(Ninci et al., 2015, Behav Modif)，因此报告应同时给出原始数据与效应量，并说明两者结论是否一致(Hesam-Shariati et al., 2025, J Pain)。

### 在 BCI 试验中的实施难点

BCI 场景下 SCED 的第一障碍是设备：多基线设计要求同一系统在数周内反复安装、标定与拆除，而植入式接口的解码性能在单日之内即可漂移(Perge et al., 2013, J Neural Eng)，相位间差异可能来自设备而非干预。第二是学习效应与相位顺序的混淆，被试一旦学会调制脑信号便回不到基线状态。第三是伦理，A-B-A 的撤除相位等于撤回已被证明有效的干预，在功能恢复期人群中常不可接受，替代做法是用多基线而非撤除。第四是病例稀少，跨被试复制常常做不到，只能靠跨行为或跨情境复制补足，并如实报告复制次数(Tate et al., 2016, Phys Ther)。尤须区分的是，单被试长期植入研究不是 SCED：两名四肢瘫被试以 96 通道微电极阵列控制机械臂的研究报告的是可行性，没有相位对比，不能作为干预有效的证据(Hochberg et al., 2012, Nature)。

## 临床结局量表选择

### 设计类型与适用问题

结局量表的选择首先是设计问题。按国际功能、残疾与健康分类（International Classification of Functioning, Disability and Health, ICF）的三层结构，身体功能与结构层测损伤本身，活动层测任务完成能力，参与层连同患者报告结局（patient-reported outcome, PRO）与生活质量（quality of life, QoL）测患者自己认定的获益，条目按 ICF 类目归类的规则已经标准化 (Cieza et al., 2005, J Rehabil Med)。解释性随机对照试验以身体功能层为终点，回答的是损伤是否减轻；实用性试验以 PRO 为终点，回答的是患者是否觉得值得；单病例设计以同一被试在基线期与干预期反复测量的目标行为为终点，回答这一个人是否改变。用身体功能层终点去支撑改善生活的结论，是换掉问题，不是做实证据。

### 样本量与功效

量表精度直接决定所需样本。双侧检验的要素是效应量 $\Delta$、标准差 $\sigma$、显著性水平 $\alpha$、把握度 $1-\beta$ 与脱落率，$n=2(z_{1-\alpha/2}+z_{1-\beta})^{2}\sigma^{2}/\Delta^{2}$。难处在于 $\Delta$ 的来源：取自该人群的最小临床重要差异（minimal clinically important difference, MCID）而量表测量误差又大时，所需样本会膨胀到 BCI 被试库无法支撑的规模；取自预试验的观察效应，则 $\sigma$ 估计不稳，算出的 $n$ 只是下限。可检测的最小变化由测量误差决定，$MDC_{95}=1.96\times\sqrt{2}\times SEM$；当 MCID 小于 MDC，任何达到统计学显著的组间差异都可能落在测量噪声之内。卒中与脊髓损伤的合格被试本就有限，报告样本量时须同时交代筛选库规模与预计招募期。

### 对照设置

量表对对照条件是否敏感，取决于它在基线附近还剩多少分辨力。Fugl-Meyer 运动域存在天花板效应，功能较好的慢性期患者分数接近上限，组间差异被压缩，阴性结果不能读作无效 (Gladstone et al., 2002, Neurorehabil Neural Repair)；严重损伤端出现地板效应时同样失去分辨力。盲法在 BCI 中是不对称的：结局评定者可以设盲，被试与治疗师基本不能，因为反馈是否存在、设备是否驱动患肢都可被感知。声称双盲的试验须写明谁被盲、如何实现、是否做过盲法成功性检验，否则应按评估者盲来读。对照组还须匹配治疗剂量与接触时间，否则量表测到的是接触量差异。

### 结局指标

结局指标的核心是心理测量学属性，而属性只在具体人群里成立。COSMIN 共识把测量属性拆为内部一致性、信度、测量误差、内容效度、结构效度、效标效度、反应度与解释性，并明确解释性本身不属于测量属性 (Mokkink et al., 2010, Qual Life Res)。上肢 Fugl-Meyer 在卒中人群的重测与评定者间信度良好、结构效度充分，但效标效度与重要差异长期缺位 (Gladstone et al., 2002, Neurorehabil Neural Repair)；其重要差异在慢性期轻中度损伤者为 4.25 至 7.25 分 (Page et al., 2012, Phys Ther)，BCI 荟萃分析采用的阈值是 5.25 分 (Cervera et al., 2018, Ann Clin Transl Neurol)，两者不可互换。SCIM 在脊髓损伤人群的评定者间相关为 0.91 至 0.99，且比功能独立性测量更敏感 (Catz et al., 1997, Spinal Cord)；GRASSP 在四肢瘫人群各分测验的评定者间与重测信度均高于 0.80 (Kalsi-Ryan et al., 2012, J Neurotrauma)；CETI 由患者亲属评定，属代理报告而非患者自评 (Lomas et al., 1989, J Speech Hear Disord)。通用 PRO 如 EQ-5D 在卒中人群有效度证据 (Dorman et al., 1997, Stroke)，但对小样本康复试验的反应度有限。简化中文版 Fugl-Meyer 的信效度验证于 2026 年发表，样本为 60 例亚急性与慢性期患者 (Ahmad et al., 2026, Disabil Rehabil)；其余量表的中文版验证在检索截至 2026 年 12 月的范围内未逐项核实。常见错误是用未在目标人群验证的量表、跨量表直接比较分数、把 MDC 当 MCID、只报组均值不报个体反应率。

### 在 BCI 试验中的实施难点

实施层面有三个障碍。评估负担：完整上肢 Fugl-Meyer 与 ARAT 耗时较长，BCI 被试多为慢性期且易疲劳，单次访视内叠加设备调试与量表评定会引入顺序效应与疲劳效应，须固定评定顺序并在方案中写明。评定者培训：ARAT 已有标准化操作手册与评分细则，按手册执行时评定者内与评定者间信度优良 (Yozbatiran et al., 2008, Neurorehabil Neural Repair)，可见信度是实施质量的函数而非量表的固有属性，多中心试验须做认证与复核。远程评估：ARAT 与 Box and Block 依赖实物道具，其远程施测的效度在本次检索范围内未见验证；可远程替代的是 PRO 与问卷，但仍需处理代理评定与设备可及性带来的偏倚。

## Fugl-Meyer 运动功能评估方法

### 设计类型与适用问题

Fugl-Meyer 评定（Fugl-Meyer Assessment, FMA）测的是国际功能分类（International Classification of Functioning, Disability and Health, ICF）身体功能层的运动损伤，条目按 Brunnstrom 恢复阶段编排，故它回答的是「干预是否改变偏瘫侧运动损伤程度」，而非「患者是否更能干」。配对设计是评定者设盲的平行组随机对照试验：慢性卒中上肢运动试验的专家共识把 FMA 上肢部分（FMA-UE）与下肢部分（FMA-LE）列为主要结局首选(Bushnell et al., 2015, Circ Cardiovasc Qual Outcomes)。单病例设计亦可用，但判据须超过最小可检测变化（minimal detectable change, MDC）而非组间显著性(See et al., 2013, Neurorehabil Neural Repair)。它不能证明解码准确率等于临床获益，不能替代活动与参与层结论，也不能外推到非卒中人群，因条目与常模均出自卒中偏瘫患者(Fugl-Meyer et al., 1975, Scand J Rehabil Med)。

### 样本量与功效

样本量由要检出的差值除以测量噪声决定，两独立组每臂为 $n = 2(z_{1-\alpha/2}+z_{1-\beta})^2\sigma^2/\Delta^2$，$\Delta$ 取最小临床重要差异（minimal clinically important difference, MCID），$\sigma$ 为变化量标准差且含评定者误差。要素是：慢性期轻中度损伤人群 FMA-UE 的 MCID 为 4.25–7.25 分，随上肢运动侧面而变(Page et al., 2012, Phys Ther)；其 MDC 为 3.2 分(See et al., 2013, Neurorehabil Neural Repair)，小于此值的个体变化无法与误差区分。评定者培训直接改变 $\sigma$：标准化培训使 FMA 方差降约 20%，在检出 7 分差异的假设试验中把所需样本量从 137 降到 88(See et al., 2013, Neurorehabil Neural Repair)。重度损伤的地板效应压缩可观测的 $\Delta$，BCI 还须计入被试库小带来的招募上限与脱落率。

### 对照设置

FMA 由评定者打分而非被试自报，可设盲的是评定者而非被试，故 BCI 试验只能做到单盲：被试能感知反馈与设备是否驱动患肢，假刺激（sham）无法完全伪装，治疗师也无法对设备状态设盲。已发表的 BCI-功能性电刺激试验把光标输出只给治疗师看、患者只看患手，使患者对分组不知情(Biasiucci et al., 2018, Nat Commun)；凡声称双盲的 BCI 试验都应交代这类细节。另一个敏感点是天花板与地板效应：基线处于高、低两端者的分数变化显著更小(See et al., 2013, Neurorehabil Neural Repair)，两组基线不均衡会压缩组间差值，需按基线分层随机。

### 结局指标

原版 FMA 含 5 个域、113 个条目、满分 226 分，5 域为上肢运动、下肢运动、平衡、感觉、关节活动度与疼痛(Llamas-Ramos et al., 2023, Front Neurol)。运动域合计 100 分，其中上肢 66 分、下肢 34 分(Gladstone et al., 2002, Neurorehabil Neural Repair; Lee et al., 2015, Int J Rehabil Res)，感觉域满分 24 分(Lee et al., 2015, Int J Rehabil Res)。两个数必须分清：临床与 BCI 文献最常报的是 FMA-UE 的 0–66 分，它只是运动域的上肢部分，不是「FMA 总分」；把 66 分制说成 100 分制、把 226 分制说成「FMA 总分 100」，都是本领域高频错误。上肢内部再分肩肘、腕（10 分）、手（14 分）与协调速度(Biasiucci et al., 2018, Nat Commun)。计分为 0/1/2 三级，0 不能完成、1 部分完成或动作不正确、2 正确完成，依据直接观察实际动作而非自述(Llamas-Ramos et al., 2023, Front Neurol)。属性须落到人群：31 例卒中患者中 FMA-UE 的评定者间与评定者内组内相关系数（intraclass correlation coefficient, ICC）为 0.98–0.99(See et al., 2013, Neurorehabil Neural Repair)；29 例慢性期轻度损伤者腕/手子量表 ICC 为 0.97、与上肢动作研究量表（Action Research Arm Test, ARAT）相关 0.72(Page et al., 2012, Arch Phys Med Rehabil)；慢性期存在天花板效应且上肢权重高于下肢，反应度则仅有初步证据(Gladstone et al., 2002, Neurorehabil Neural Repair)。亚急性期与重度损伤人群的 MCID，现有检索范围内未见可直接引用的报告。

### 在 BCI 试验中的实施难点

难点之一是时间成本：FMA-UE 被明确描述为耗时且需受训临床人员执行，这正是可穿戴传感器替代评估的动因，已有方案把动作集压缩到 7 个动作、目标 10 分钟内完成(Liu et al., 2025, Sensors)；全量表与上肢部分各需多少分钟，现有检索范围内未见统一计时研究，只能定性地说属数十分钟量级，对需长时间运动想象或持续注意的 BCI 被试则是叠加疲劳，与训练同日时后测可能混入疲劳效应。之二是评定者资质：标准化培训约需 1.5 小时，培训后评分偏差由 3.8±6.2 分降至 0.9±4.9 分(See et al., 2013, Neurorehabil Neural Repair)，多评定者而未培训会引入与分组无关的系统偏移。之三是与同类量表的冲突：ARAT 与 Wolf 运动功能测试（Wolf Motor Function Test, WMFT）同测上肢功能，全测成倍拉长评估时长，只报其一又使跨试验比较失效，须预先声明主结局。之四是分辨率：66 分中腕仅 10 分、手 14 分(Biasiucci et al., 2018, Nat Commun)，而抓握类条目只有 5 项(Llamas-Ramos et al., 2023, Front Neurol)，BCI 常针对的恰是指伸与抓握，总分变化会掩盖远端改善，故应同时报腕、手子项。

## GRASSP 与 SCIM 功能评估

### 设计类型与适用问题

GRASSP（Graded Redefined Assessment of Strength, Sensibility and Prehension）回答身体功能层问题：颈段损伤者的上肢力量、感觉与抓握是否改变；SCIM（Spinal Cord Independence Measure）回答活动层问题：整体功能独立是否改变。前者只适用于四肢瘫（tetraplegia），对象限于创伤性颈段损伤、AIS A 至 D、平面 C2 至 C8 (Kalsi-Ryan et al., 2019, J Spinal Cord Med)；后者适用于所有节段。二者不可互换：用 SCIM 评价上肢专项干预，效应会被移动与括约肌条目稀释；把 GRASSP 用于胸段损伤则超出适用人群。已有随机对照试验以 GRASSP 感觉亚分为主要结局，计划 30 例、两组 (Colamarino et al., 2023, BMC Neurol)。

### 样本量与功效

功效计算需要效应量来源、显著性水平、把握度与脱落率四个要素，效应量不应凭空假定，须以最小可检测差异（minimal detectable difference, MDD）或最小临床重要差异（minimal clinically important difference, MCID）为下限。GRASSP 第 2 版在 72 例慢性颈段损伤中给出单侧 MDD：掌侧感觉与抓握表现各 3 至 4 分、力量 10 分，满分分别为 12、20、50 分 (Kalsi-Ryan et al., 2019, J Spinal Cord Med)；第 1 版 MCID 为力量 13 分、抓握表现 3 分 (Kalsi-Ryan et al., 2022, J Neurotrauma)。以 3 分作效应量所需样本远大于以 13 分，这是定主要结局前先要算清的一步。SCIM 的 MCID 随平面与完全性变化，完全性四肢瘫 12 分，不完全性胸段损伤 45.3 分 (Corallo et al., 2017, Eur J Phys Rehabil Med)。真正的约束是被试库：颈段完全损伤者有限，多中心 30 例已属可观。

### 对照设置

量表对干预的敏感性决定对照臂能否显出差异。GRASSP 界定上肢感觉与运动完整性时比国际脊髓损伤神经学分类标准敏感约 50% (Kalsi-Ryan et al., 2012, J Neurotrauma)；SCIM 比功能独立量表（Functional Independence Measure, FIM）敏感，FIM 漏掉了 SCIM 检出变化中的 26% (Catz et al., 1997, Spinal Cord)。盲法只能做到评估者盲：GRASSP 的力量与抓握表现要求被试主动发力，施测者知道设备是否驱动患肢；SCIM 由多学科团队按统一流程评定，自评版 SCIM-SR 更取消了施测者的判断余地 (Fekete et al., 2013, Spinal Cord)。可行做法是由不知分组与时间点的评估者按固定顺序施测，并交代盲法是否经过检验。

### 结局指标

GRASSP 第 1 版含力量、背侧感觉、掌侧感觉、抓握能力与抓握表现五个亚量表；第 2 版将感觉点由每手 6 处减为 3 处并取消背侧感觉、抓握表现由 6 项减为 4 项、力量改为等长测试，单侧满分为力量 50、掌侧感觉 12、抓握能力 12、抓握表现 20 分 (Kalsi-Ryan et al., 2019, J Spinal Cord Med)。其心理测量学证据落在颈段损伤人群：第 1 版在 72 例神经学稳定的四肢瘫者中评定者间组内相关系数 0.84 至 0.96、重测 0.86 至 0.98 (Kalsi-Ryan et al., 2012, J Neurotrauma)；第 2 版在 72 例慢性与 127 例急性样本中为 0.849 至 0.971，与 SCIM 及自我照护亚分的相关为 0.530 至 0.830。SCIM 分三域，自我照护 0 至 20、呼吸与括约肌管理 0 至 40、移动 0 至 40 分，总分 0 至 100 分 (Catz et al., 1997, Spinal Cord)；第 3 版在 6 国 13 个脊髓损伤单元的 425 例中组内相关系数高于 0.94、Cronbach α 高于 0.7 (Itzkovich et al., 2007, Disabil Rehabil)。版本必须写明：SCIM 有原版、第 2 版、第 3 版与自评版，GRASSP 有第 1、2 版，不同版本不可横向比较。层级上 GRASSP 属身体功能层、SCIM 属活动层，均不能替代参与层指标与患者报告结局。

### 在 BCI 试验中的实施难点

脊髓损伤人群的特殊性有三处。被试库小，颈段尤其完全损伤的合格者有限，多中心招募是常态。恢复潜力有限：伤后 6 个月自发恢复趋于平台，而 GRASSP 的 MCID 正按此时点的患者整体变化自评锚定 (Kalsi-Ryan et al., 2022, J Neurotrauma)，故基线窗口与随访时点须与自然恢复曲线对齐，否则干预效应无法与自然恢复分离。自主神经功能障碍：T6 以上损伤者易发体位性低血压与体位不耐受，症状含头晕、视物模糊乃至晕厥 (Wecht et al., 2018, Auton Neurosci)，而抓握表现与 SCIM 移动条目都要求较长时间保持坐位。实施上宜记录测试前血压与体位、允许分次完成，并说明头戴设备与线缆是否限制上肢活动而影响计分。本节文献于 2026 年 12 月 7 日核验。

## 关键文献与资料

| 归属小节 | 正文引用 | 作者／机构、年份与题名 | 期刊／发布信息 | DOI／稳定链接 | 来源性质 | 主要支持与限制 |
| --- | --- | --- | --- | --- | --- | --- |
| 随机对照试验（RCT）与假刺激对照 | (Ang et al., 2014, Front Neuroeng) | Ang KK, Guan C, Phua KS, et al. Brain-computer interface-based robotic end effector system for wrist and hand rehabilitation: results of a three-armed randomized controlled trial for chronic stroke. | Front Neuroeng. 2014;7:30. | https://doi.org/10.3389/fneng.2014.00030 | 原始随机对照试验 | 摘要级核验。支持「三臂、单盲、21 例 (7/8/7)」的折中形态及「各时点组间无差异」的结果；样本过小，不能据此判断 BCI 无效。 |
| 随机对照试验（RCT）与假刺激对照；单病例与交叉设计；Fugl-Meyer 运动功能评估方法 | (Biasiucci et al., 2018, Nat Commun) | Biasiucci A, Leeb R, Iturrate I, Perdikis S, Al-Khodairy A, Corbet T, Schnider A, Schmidlin T, Zhang H, Bassolino M, Viceic D, Vuadens P, Guggisberg AG, Millán JDR. Brain-actuated functional electrical stimulation elicits lasting arm motor recovery after stroke. | Nat Commun. 2018;9(1):2421. | https://doi.org/10.1038/s41467-018-04673-z | 原始研究（RCT） | 全文级核验 (PMC6010454)。支持：假组佩戴相同硬件、接受相同指令而 FES 随机发放；主要结局 FMA-UE 组×时间 p=0.04、BCI 组 +6.6 分、随访 6 至 12 个月保留；两组每次训练轮数 6.0±0.7 与 5.9±0.7 (剂量匹配)。全文检索未见盲法表述，故只可称「未描述盲法」，不能断言其未设盲。 |
| 随机对照试验（RCT）与假刺激对照；临床结局量表选择 | (Cervera et al., 2018, Ann Clin Transl Neurol) | Cervera MA, Soekadar SR, Ushiba J, Millán JDR, Liu M, Birbaumer N, Garipelli G. Brain-computer interfaces for post-stroke motor rehabilitation: a meta-analysis. | Ann Clin Transl Neurol. 2018;5(5):651-663. | https://doi.org/10.1002/acn3.544 | 系统综述／[[TBF-BS/ZH/04_证据与推理轴/研究设计/荟萃分析\|荟萃分析]] | 摘要级核验。支持「9 项随机试验、235 例、FMA-UE 合并 SMD 0.79 (95%CI 0.37 至 1.20)、BCI 组达 MCID 者更多、作者明言需更大样本」；不能支持亚组疗效，也不能替代对单项试验偏倚风险的评级。 |
| 随机对照试验（RCT）与假刺激对照 | (ClinicalTrials.gov, 2026, 试验注册库) | ClinicalTrials.gov 注册库检索，检索式 query.term=brain-computer interface。 | 美国国立医学图书馆试验注册库，检索日期 2026 年 12 月。 | https://clinicaltrials.gov/api/v2/studies?query.term=brain-computer+interface | 试验注册库 | 条目级核验。支持「在研与已完成 BCI 试验的计划样本量多为个位数至数十例」的量级判断；计划样本量非实际入组，检索式宽泛会混入非康复类设备试验，不能用于估算领域试验总数。 |
| 随机对照试验（RCT）与假刺激对照 | (Dwan et al., 2019, BMJ) | Dwan K, Li T, Altman DG, Elbourne D. CONSORT 2010 statement: extension to randomised crossover trials. | BMJ. 2019;366:l4378. | https://doi.org/10.1136/bmj.l4378 | 报告规范 | 摘要级核验。支持「交叉设计适用于慢性病、参与者自身对照，其报告长期不完整」；不能支持任何 BCI 疗效结论，也不能量化携带效应大小。 |
| 随机对照试验（RCT）与假刺激对照 | (Kraemer et al., 2006, Arch Gen Psychiatry) | Kraemer HC, Mintz J, Noda A, Tinklenberg J, Yesavage JA. Caution regarding the use of pilot studies to guide power calculations for study proposals. | Arch Gen Psychiatry. 2006;63(5):484-489. | https://doi.org/10.1001/archpsyc.63.5.484 | 方法学述评 | 摘要级核验。支持「以预试验效应量指导功效计算，最可能的结果是研究被误中止或把握度不足」；属一般临床研究方法学结论，非 BCI 专有，不能给出 BCI 领域的偏差幅度。 |
| 随机对照试验（RCT）与假刺激对照；临床结局量表选择；Fugl-Meyer 运动功能评估方法 | (Page et al., 2012, Phys Ther) | Page SJ, Fulk GD, Boyne P. Clinically important differences for the upper-extremity Fugl-Meyer Scale in people with minimal to moderate impairment due to chronic stroke. | Phys Ther. 2012;92(6):791-798. | https://doi.org/10.2522/ptj.20110009 | 原始研究（锚定法） | 摘要级核验。支持 FMA-UE 在轻中度慢性卒中的临床重要差异为 4.25 至 7.25 分 (锚定法 ROC，n=146，AUC 0.61 至 0.70)；仅覆盖轻中度人群，不能外推到重度或亚急性期。 |
| 随机对照试验（RCT）与假刺激对照 | (Pichiorri et al., 2015, Ann Neurol) | Pichiorri F, Morone G, Petti M, et al. Brain-computer interface boosts motor imagery practice during stroke recovery. | Ann Neurol. 2015;77(5):851-865. | https://doi.org/10.1002/ana.24390 | 原始随机对照试验 | 摘要级核验。支持「主动对照＝同等运动想象但不加 BCI」这一形态确实存在，n=28 亚急性重度，FMA 为主要结局；样本小，不能用于效应量估计。 |
| 随机对照试验（RCT）与假刺激对照 | (Ramos-Murguialday et al., 2013, Ann Neurol) | Ramos-Murguialday A, Broetz D, Rea M, et al. Brain-machine interface in chronic stroke rehabilitation: a controlled study. | Ann Neurol. 2013;74(1):100-108. | https://doi.org/10.1002/ana.23879 | 原始对照试验 | 全文级核验 (PMC3700597)。支持：筛查 504 人纳入 32 例并 1:1 随机；对照组为矫形器随机运动即 sham feedback；主要结局 cFMA 组×时间交互显著 (差值 3.41 分，p=0.018)；两组期望问卷无差异。不能支持长期随访结论，也无法独立验证其遮蔽对治疗师是否完全成立。 |
| 随机对照试验（RCT）与假刺激对照 | (Schulz et al., 2010, BMJ) | Schulz KF, Altman DG, Moher D. CONSORT 2010 statement: updated guidelines for reporting parallel group randomised trials. | BMJ. 2010;340:c332. | https://doi.org/10.1136/bmj.c332 | 报告规范 | 仅题录级核验 (DOI、卷期页与 PubMed 记录一致)。支持平行组 RCT 报告清单的存在与主流地位；不能评价任何具体试验质量，也不能替代设计合理性判断。 |
| 单病例与交叉设计 | (Cantillo-Negrete et al., 2021, Front Hum Neurosci) | Cantillo-Negrete J, Carino-Escobar RI, Carrillo-Mora P, et al. Brain-Computer Interface Coupled to a Robotic Hand Orthosis for Stroke Patients' Neurorehabilitation: A Crossover Feasibility Study. | Front Hum Neurosci. 2021;15:656975. | https://doi.org/10.3389/fnhum.2021.656975 | 原始研究 | 摘要核验。支持：BCI 与常规治疗各 1 个月随机顺序交叉的可行性形态，两种治疗后 FMA-UE 与 ARAT 均高于基线而彼此无差异，BCI 性能由 54% 升至 72%。不能支持：是否设置洗脱期（摘要未载），亦不能支持疗效结论。 |
| 单病例与交叉设计 | (Hanniffy et al., 2025, Behav Sci (Basel)) | Hanniffy J, Kelly ME. Using Behavioural Skills Training with Healthcare Staff to Promote Greater Independence for People Living with Dementia: A Randomised Single-Case Experimental Design. | Behav Sci (Basel). 2025;15(7):870. | https://doi.org/10.3390/bs15070870 | 原始研究 | 全文核验。支持：随机化多基线设计的实操形态，按 WWC 口径每相位 3–5 个数据点、随机分配基线长度。不能支持：BCI 领域的效应量，该研究为痴呆照护人员培训。 |
| 单病例与交叉设计 | (Hesam-Shariati et al., 2025, J Pain) | Hesam-Shariati N, Alexander L, Stapleton F, et al. The effect of an EEG neurofeedback intervention for corneal neuropathic pain: A single-case experimental design with multiple baselines. | J Pain. 2025;32:105394. | https://doi.org/10.1016/j.jpain.2025.105394 | 原始研究 | 摘要核验。支持：BCI/神经反馈多基线 SCED 的实例，Tau-U 与 NAP 显示 3 人显著下降而视觉检查认为未达临床意义。不能支持：该干预对卒中或 SCI 人群的效应。 |
| 单病例与交叉设计 | (Hochberg et al., 2012, Nature) | Hochberg LR, Bacher D, Jarosiewicz B, et al. Reach and grasp by people with tetraplegia using a neurally controlled robotic arm. | Nature. 2012;485(7398):372-375. | https://doi.org/10.1038/nature11076 | 原始研究 | 摘要核验。支持：两名四肢瘫被试以 96 通道微电极阵列控制机械臂的可行性报告。不能支持：任何干预效应，该研究无相位对比，不属 SCED，正文据此作反例使用。 |
| 单病例与交叉设计 | (Kazdin, 2011, Oxford Univ Press) | Kazdin AE. Single-case research designs: Methods for clinical and applied settings. | Oxford University Press. 2011; 2nd ed. | 无 DOI（专著） | 专著 | 仅题录核验（Crossref 书评记录与 Kratochwill et al. 2013 参考文献表交叉确认）。支持：撤除、多基线、交替治疗等设计类型的时间效应威胁论述。不能支持：任何具体页码或原文措辞。 |
| 单病例与交叉设计 | (Kratochwill et al., 2013, Remedial Spec Educ) | Kratochwill TR, Hitchcock JH, Horner RH, et al. Single-Case Intervention Research Design Standards. | Remedial Spec Educ. 2013;34(1):26-38. | https://doi.org/10.1177/0741932512452794 | 方法学标准 | 摘要核验。支持：方法学质量三级评定与视觉分析的证据分级框架。不能支持：每相位最少数据点与最少复制次数的具体数字（摘要未载，正文数字未核到，正文已改写为「可判读的密度」）。 |
| 单病例与交叉设计 | (Levin et al., 2011, J Sch Psychol) | Levin JR, Lall VF, Kratochwill TR. Extensions of a versatile randomization test for assessing single-case intervention effects. | J Sch Psychol. 2011;49(1):55-79. | https://doi.org/10.1016/j.jsp.2010.09.002 | 方法学研究 | 摘要核验。支持：随机化检验的 I 类错误可接受，把握度依赖观测数、干预起点数、效应量与相位内自相关。不能支持：具体样本量或数据点数的推荐值。 |
| 单病例与交叉设计 | (Ninci et al., 2015, Behav Modif) | Ninci J, Vannest KJ, Willson V, et al. Interrater agreement between visual analysts of single-case data: a meta-analysis. | Behav Modif. 2015;39(4):510-541. | https://doi.org/10.1177/0145445515581327 | 元分析 | 摘要核验。支持：视觉分析者间一致性加权比例 0.76。不能支持：BCI 图表的专门一致性数据，亦不能支持视觉分析应否被统计方法取代。 |
| 单病例与交叉设计 | (Parker et al., 2011, Behav Ther) | Parker RI, Vannest KJ, Davis JL, et al. Combining nonoverlap and trend for single-case research: Tau-U. | Behav Ther. 2011;42(2):284-299. | https://doi.org/10.1016/j.beth.2010.08.006 | 方法学研究 | 摘要核验。支持：Tau-U 结合相位间不重叠与干预相位内趋势、可控制基线不良趋势、在 382 条已发表序列上无天花板效应。不能支持：临床意义阈值，作者自述仍需进一步研究。 |
| 单病例与交叉设计 | (Perge et al., 2013, J Neural Eng) | Perge JA, Homer ML, Malik WQ, et al. Intra-day signal instabilities affect decoding performance in an intracortical neural interface system. | J Neural Eng. 2013;10(3):036004. | https://doi.org/10.1088/1741-2560/10/3/036004 | 原始研究 | 摘要核验。支持：植入式接口解码性能在单日之内即不稳定，相位间差异可能源于设备。不能支持：经皮或非植入式 BCI 的稳定性。 |
| 单病例与交叉设计 | (Tate et al., 2016, Phys Ther) | Tate RL, Perdices M, Rosenkoetter U, et al. The Single-Case Reporting Guideline In BEhavioural Interventions (SCRIBE) 2016 Statement. | Phys Ther. 2016;96(7):e1-e10. | https://doi.org/10.2522/ptj.2016.96.7.e1 | 报告规范 | 全文核验（另见开放版 Aphasiology 2016;30(7):862-876）。支持：相位序列、切换标准、随机化与盲法的报告要求，A-B 属准实验、A-B 之上才属实验设计。不能支持：具体统计方法选择与设计优劣判断，规范本身声明不推荐设计与分析。 |
| 单病例与交叉设计 | (Wellek et al., 2012, Dtsch Arztebl Int) | Wellek S, Blettner M. On the proper use of the crossover design in clinical trials. | Dtsch Arztebl Int. 2012;109(15):276-281. | https://doi.org/10.3238/arztebl.2012.0276 | 方法学综述 | 摘要核验（PMC3345345 全文 XML 抓取失败）。支持：以个体内差值为原始数据、按顺序组分别分析、携带效应须排除否则退回第一阶段。不能支持：康复类 BCI 的具体洗脱期长度；$(1-\rho)$ 折扣系由个体内差值方差推导，非该文直接给出的公式。 |
| 单病例与交叉设计 | (Yanagisawa et al., 2020, Neurology) | Yanagisawa T, Fukuma R, Seymour B, et al. BCI training to move a virtual hand reduces phantom limb pain: A randomized crossover trial. | Neurology. 2020;95(4):e417-e426. | https://doi.org/10.1212/WNL.0000000000009858 | 原始研究 | 摘要核验。支持：随机单盲交叉设计，用随机解码器产生对照条件，VAS 由 45.3 降至 30.9 且维持 1 周。不能支持：双盲可行性，该研究仅被试单盲。 |
| 临床结局量表选择 | (Ahmad et al., 2026, Disabil Rehabil) | Ahmad I, Jehangir A, Feng Y, Zhang Q, Yin Y, Lehua Y, Tan B. Translation, cross-cultural adaptation, and validation of the simplified Chinese Fugl-Meyer assessment: a cross-sectional study in stroke patients. | Disabil Rehabil. 2026;48(18):6024-6037. | https://doi.org/10.1080/09638288.2026.2625553 | 原始研究（跨文化适配与信效度） | 摘要核验。支持 60 例、ICC=0.99、α=0.770–0.970、报告无天花板地板效应；为横断面设计、单中心、未做反应度与 MCID，不能支持纵向变化解释。 |
| 临床结局量表选择；GRASSP 与 SCIM 功能评估 | (Catz et al., 1997, Spinal Cord) | Catz A, Itzkovich M, Agranov E, Ring H, Tamir A. SCIM—spinal cord independence measure: a new disability scale for patients with spinal cord lesions. | Spinal Cord. 1997;35(12):850-856. | https://doi.org/10.1038/sj.sc.3100504 | 原始研究（量表研制与信度） | 摘要核验。支持：三域计分与 0-20／0-40／0-40、总分 0-100、n=30、评定者间 r=0.91-0.99、比 FIM 敏感（FIM 漏检 26%）。不能支持：SCIM III 的心理测量学；其信度系数为 Pearson r 而非 ICC。 |
| 临床结局量表选择 | (Cieza et al., 2005, J Rehabil Med) | Cieza A, Geyh S, Chatterji S, Kostanjsek N, Üstün B, Stucki G. ICF linking rules: an update based on lessons learned. | J Rehabil Med. 2005;37(4):212-218. | https://doi.org/10.1080/16501970510040263 | 方法学共识／规则文献 | 仅题录核验（Europe PMC lite 记录，未见摘要）。支持 ICF 类目归类规则已标准化这一陈述；不能支持任何具体量表的信效度数值。 |
| 临床结局量表选择 | (Dorman et al., 1997, Stroke) | Dorman PJ, Waddell F, Slattery J, Dennis M, Sandercock P. Is the EuroQol a valid measure of health-related quality of life after stroke? | Stroke. 1997;28(10):1876-1882. | https://doi.org/10.1161/01.str.28.10.1876 | 原始研究（效度检验） | 仅题录核验（Europe PMC lite 记录，未见摘要）。支持 EQ-5D 在卒中人群存在效度检验这一事实；不能支持其反应度、MCID 或在小样本康复试验中的表现。 |
| 临床结局量表选择；Fugl-Meyer 运动功能评估方法 | (Gladstone et al., 2002, Neurorehabil Neural Repair) | Gladstone DJ, Danells CJ, Black SE. The Fugl-Meyer assessment of motor recovery after stroke: a critical review of its measurement properties. | Neurorehabil Neural Repair. 2002;16(3):232-240. | https://doi.org/10.1177/154596802401105171 | 综述（测量属性评述） | 核验深度：摘要。支持「100 分运动域」表述、Brunnstrom 序列来源、天花板效应、上肢权重高于下肢、信度与结构效度良好。不能支持具体 ICC 数值、各域满分拆分与 MCID。 |
| 临床结局量表选择；GRASSP 与 SCIM 功能评估 | (Kalsi-Ryan et al., 2012, J Neurotrauma) | Kalsi-Ryan S, Beaton D, Curt A, Duff S, Popovic MR, Rudhe C, Fehlings MG, Verrier MC. The Graded Redefined Assessment of Strength Sensibility and Prehension: reliability and validity. | J Neurotrauma. 2012;29(5):905-914. | https://doi.org/10.1089/neu.2010.1504 | 原始研究（信效度验证） | 摘要核验。支持：GV1 五亚量表结构、n=72 神经学稳定四肢瘫、评定者间 ICC 0.84-0.96、重测 0.86-0.98、比 ISNCSCI 敏感约 50%。不能支持：GV2 数值；胸段损伤人群；MCID。 |
| 临床结局量表选择 | (Lomas et al., 1989, J Speech Hear Disord) | Lomas J, Pickard L, Bester S, Elbard H, Finlayson A, Zoghaib C. The communicative effectiveness index: development and psychometric evaluation of a functional communication measure for adult aphasia. | J Speech Hear Disord. 1989;54(1):113-124. | https://doi.org/10.1044/jshd.5401.113 | 原始研究（量表研制） | 摘要核验。支持条目由患者与配偶生成、由重要他人评定、内部一致性与重测信度可接受；样本仅 22 例失语者，不能支持非失语沟通障碍人群。 |
| 临床结局量表选择 | (Mokkink et al., 2010, Qual Life Res) | Mokkink LB, Terwee CB, Patrick DL, Alonso J, Stratford PW, Knol DL, Bouter LM, de Vet HCW. The COSMIN checklist for assessing the methodological quality of studies on measurement properties of health status measurement instruments: an international Delphi study. | Qual Life Res. 2010;19(4):539-549. | https://doi.org/10.1007/s11136-010-9606-8 | 方法学共识（Delphi） | 摘要核验。支持测量属性的八项分类与「解释性不属于测量属性」；不能支持任何量表的评分阈值或人群适用性。 |
| 临床结局量表选择 | (Yozbatiran et al., 2008, Neurorehabil Neural Repair) | Yozbatiran N, Der-Yeghiaian L, Cramer SC. A standardized approach to performing the action research arm test. | Neurorehabil Neural Repair. 2008;22(1):78-90. | https://doi.org/10.1177/1545968307305353 | 原始研究（标准化操作手册） | 摘要核验。支持标准化手册可降低评定者间变异、信度优良；未提供中文版或远程施测的验证。 |
| Fugl-Meyer 运动功能评估方法 | (Bushnell et al., 2015, Circ Cardiovasc Qual Outcomes) | Bushnell C, Bettger JP, Cockroft KM, Cramer SC, et al. Chronic Stroke Outcome Measures for Motor Function Intervention Trials: Expert Panel Recommendations. | Circ Cardiovasc Qual Outcomes. 2015;8(6 Suppl 3):S163-S169. | https://doi.org/10.1161/CIRCOUTCOMES.115.002098 | 专家共识 | 核验深度：摘要。系统检索 115 项慢性卒中运动试验、34 种量表，建议 FMA-UE 与 FMA-LE 作为慢性卒中亚组运动功能试验的主要结局。不能支持亚急性期、急性期或非卒中人群的推荐，也不能支持具体效应量。 |
| Fugl-Meyer 运动功能评估方法 | (Fugl-Meyer et al., 1975, Scand J Rehabil Med) | Fugl-Meyer AR, Jääskö L, Leyman I, Olsson S, Steglind S. The post-stroke hemiplegic patient. 1. a method for evaluation of physical performance. | Scand J Rehabil Med. 1975;7(1):13-31. | https://pubmed.ncbi.nlm.nih.gov/1135616/ | 量表原始文献 | 核验深度：摘要（PubMed efetch）。支持量表起源、累积计分与卒中偏瘫人群的纵向随访设计。不能支持任何分项分值、信度数值或评分细则。 |
| Fugl-Meyer 运动功能评估方法 | (Lee et al., 2015, Int J Rehabil Res) | Lee KB, Lim SH, Kim KH, Kim KJ, Kim YR, Chang WN, Yeom JW, Kim YD, Hwang BY. Six-month functional recovery of stroke patients: a multi-time-point study. | Int J Rehabil Res. 2015;38(2):173-180. | https://doi.org/10.1097/MRR.0000000000000108 | 原始研究（纵向队列） | 核验深度：全文（EuropePMC PMC4415968）。支持上下肢计分范围 0–66 与 0–34、感觉域满分 24。样本仅 20 例、单中心，不能支持心理测量学参数或人群常模。 |
| Fugl-Meyer 运动功能评估方法 | (Liu et al., 2025, Sensors) | Liu M, Lu HY, Tong SF, Liang D, Sun H, Xing T, Shi X, Yu H, Tong RK. Estimation of Fugl-Meyer Assessment Upper-Extremity Sub-Scores Using a Mixup-Augmented LSTM Autoencoder and Wearable Sensor Data. | Sensors (Basel). 2025;25(21):6663. | https://doi.org/10.3390/s25216663 | 原始研究（方法学） | 核验深度：全文（EuropePMC PMC12610982）。支持 FMA-UE「耗时且需受训临床人员」的定性表述，以及 7 动作、10 分钟替代方案的可行性。不能支持全量表或上肢部分的实际评定分钟数，该文无计时研究数据。 |
| Fugl-Meyer 运动功能评估方法 | (Llamas-Ramos et al., 2023, Front Neurol) | Llamas-Ramos R, Llamas-Ramos I, Pérez-Robledo F, Sánchez-González JL, Bermejo-Gil BM, Frutos-Bernal E, Martín-Nogueras AM. Validity of the telematic Fugl Meyer assessment scale - upper extremity (TFMA-UE) Spanish version. | Front Neurol. 2023;14:1226192. | https://doi.org/10.3389/fneur.2023.1226192 | 原始研究（量表改编与效度） | 核验深度：全文（EuropePMC PMC10449578）。支持原版 FMA 为 5 域、113 项、226 分，上肢维度 66 分，0/1/2 计分定义，以及抓握分项含 5 个条目（该文列举 TFMA-UE 删去的 5 个抓握条目）。属二手转述，不能支持平衡、关节活动度与疼痛各域的具体满分值，也未给出腕 10 分／手 14 分的拆分。 |
| Fugl-Meyer 运动功能评估方法 | (Page et al., 2012, Arch Phys Med Rehabil) | Page SJ, Levine P, Hade E. Psychometric properties and administration of the wrist/hand subscales of the Fugl-Meyer Assessment in minimally impaired upper extremity hemiparesis in stroke. | Arch Phys Med Rehabil. 2012;93(12):2373-2376.e5. | https://doi.org/10.1016/j.apmr.2012.06.017 | 原始研究 | 核验深度：摘要。n=29 慢性期轻度损伤，腕/手子量表 ICC 0.97、UE FM ICC 0.98、Cronbach α 0.88–0.90、与 ARAT 的 Spearman 相关 0.72。不能支持中重度损伤人群，作者亦声明样本量不足需进一步研究。 |
| Fugl-Meyer 运动功能评估方法 | (See et al., 2013, Neurorehabil Neural Repair) | See J, Dodakian L, Chou C, Chan V, McKenzie A, Reinkensmeyer DJ, Cramer SC. A standardized approach to the Fugl-Meyer assessment and its implications for clinical trials. | Neurorehabil Neural Repair. 2013;27(8):732-741. | https://doi.org/10.1177/1545968313491000 | 原始研究 | 核验深度：摘要（EuropePMC core）。n=31，ICC 0.98–0.99，效度 r 0.74–0.93，MDC 3.2 分，培训 1.5 小时，偏差由 3.8±6.2 降至 0.9±4.9，方差降 20% 使假设试验样本量由 137 降至 88，基线两端变化更小。不能支持下肢部分与亚急性期的同类参数。 |
| GRASSP 与 SCIM 功能评估 | (Colamarino et al., 2023, BMC Neurol) | Colamarino E, Lorusso M, Pichiorri F, Toppi J, Tamburella F, Serratore G, Riccio A, Tomaiuolo F, Bigioni A, Giove F, Scivoletto G, Cincotti F, Mattia D. DiSCIoser: unlocking recovery potential of arm sensorimotor functions after spinal cord injury by promoting activity-dependent brain plasticity by means of brain-computer interface technology: a randomized controlled trial to test efficacy. | BMC Neurol. 2023;23(1):414. | https://doi.org/10.1186/s12883-023-03442-w | 原始研究（RCT 方案） | 摘要核验。支持：以 GRASSP 感觉亚分为主要结局、30 例、两组、创伤性颈段亚急性期、注册号 NCT05637775。不能支持：试验结果与效应量；样本量计算细节摘要未给出。 |
| GRASSP 与 SCIM 功能评估 | (Corallo et al., 2017, Eur J Phys Rehabil Med) | Corallo V, Torre M, Ferrara G, Guerra F, Nicosia G, Romanelli E, Lopopolo A, Onesta MP, Fiore P, Falcone R, Bonavita J, Molinari M, Scivoletto G. What do spinal cord injury patients think of their improvement? A study of the minimal clinically important difference of the Spinal Cord Independence Measure III. | Eur J Phys Rehabil Med. 2017;53(4):508-515. | https://doi.org/10.23736/S1973-9087.17.04240-X | 原始研究（锚定法与分布法 MCID） | 摘要核验。支持：SCIM III 总分 MCID 从完全性四肢瘫 12 分到不完全性胸段损伤 45.3 分，亚量表 MCID 随平面与完全性变化。不能支持：SCIM 原版或第 2 版的 MCID；儿童与非创伤性人群。 |
| GRASSP 与 SCIM 功能评估 | (Fekete et al., 2013, Spinal Cord) | Fekete C, Eriks-Hoogland I, Baumberger M, Catz A, Itzkovich M, Lüthi H, et al. Development and validation of a self-report version of the Spinal Cord Independence Measure (SCIM III). | Spinal Cord. 2013;51(1):40-47. | https://doi.org/10.1038/sc.2012.87 | 原始研究（自评版开发与验证） | 摘要核验。支持：SCIM-SR 作为自评版经开发与验证、面向居家情境的 SCI 人群。不能支持：SCIM-SR 与观察版在临床试验中的等价性；完整 ICC 数值（摘要未列全）。 |
| GRASSP 与 SCIM 功能评估 | (Itzkovich et al., 2007, Disabil Rehabil) | Itzkovich M, Gelernter I, Biering-Sorensen F, Weeks C, Laramee MT, Craven BC, et al. The Spinal Cord Independence Measure (SCIM) version III: reliability and validity in a multi-center international study. | Disabil Rehabil. 2007;29(24):1926-1933. | https://doi.org/10.1080/09638280601046302 | 原始研究（多中心信效度） | 摘要核验。支持：425 例、13 个脊髓损伤单元、6 个国家、ICC>0.94、Cronbach α>0.7、SCIM III 在呼吸与括约肌管理及室内外移动上比 FIM 敏感。不能支持：Rasch 单维性结论（见 Catz 2007 的 Rasch 论文）；中文版信效度。 |
| GRASSP 与 SCIM 功能评估 | (Kalsi-Ryan et al., 2019, J Spinal Cord Med) | Kalsi-Ryan S, Chan C, Verrier M, Curt A, Fehlings M, Bolliger M, Velstra IM. The graded redefined assessment of strength sensibility and prehension version 2 (GV2): psychometric properties. | J Spinal Cord Med. 2019;42(Suppl 1):149-157. | https://doi.org/10.1080/10790268.2019.1616950 | 原始研究（心理测量学，事后分析） | 全文核验（PMC6781465）。支持：GV2 结构改动与单侧满分（力量 50、掌侧感觉 12、抓握能力 12、抓握表现 20）、单侧 MDD 数值、重测与评定者间信度 0.849-0.971、与 SCIM 及自我照护亚分相关 0.530-0.830、适用人群为创伤性颈段损伤 AIS A-D 且 NLI C2-C8。不能支持：胸段或非创伤性损伤的适用性；GV1 与 GV2 分数可直接互换。 |
| GRASSP 与 SCIM 功能评估 | (Kalsi-Ryan et al., 2022, J Neurotrauma) | Kalsi-Ryan S, Balbinot G, Wang JZ, Abel R, Bolliger M, Curt A, Fehlings MG, Jin D, Verrier M, Velstra IM. Minimal clinically important difference of Graded Redefined Assessment of Strength, Sensibility, and Prehension version 1 in acute cervical traumatic spinal cord injury. | J Neurotrauma. 2022;39(23-24):1645-1653. | https://doi.org/10.1089/neu.2021.0500 | 原始研究（锚定法 MCID） | 摘要核验。支持：GRASSP v1 的 MCID 为力量 13 分／抓握表现 3 分（better 层）、19／7 分（much better 层），完全性与不完全性分层值，样本 127 例，随访至伤后 6 个月。不能支持：GV2 的 MCID；6 个月以后时点的 MCID。 |
| GRASSP 与 SCIM 功能评估 | (Wecht et al., 2018, Auton Neurosci) | Wecht JM, Bauman WA. Implication of altered autonomic control for orthostatic tolerance in SCI. | Auton Neurosci. 2018;209:51-58. | https://doi.org/10.1016/j.autneu.2017.04.004 | 综述 | 摘要核验。支持：T6 以上损伤者易发体位性低血压与体位不耐受及其症状谱（头晕、视物模糊、晕厥）。不能支持：评估过程中的具体发生率；与 GRASSP 或 SCIM 施测的直接关联（属推论）。 |

## 相关节点

- [[TBF-BCI/ZH/知识节点/概念与原理/评价指标与证据概念/C-108 临床与用户结局指标（MCID、ADL、生活质量）|C-108 临床与用户结局指标（MCID、ADL、生活质量）]]：结局指标与 MCID 的一般定义以那一页为准，本页讲的是试验设计与量表操作。
- [[TBF-BCI/ZH/知识节点/方法与技术/实验、基准与临床评价/M-137 数据集划分与统计验证（交叉验证 跨被试 数据泄漏 置换检验）|M-137 数据集划分与统计验证（交叉验证 跨被试 数据泄漏 置换检验）]]：统计验证的一般原则，与临床试验的样本量与检验同源。
- [[TBF-BCI/ZH/知识节点/方法与技术/实验、基准与临床评价/M-142 离线评估、在线闭环评估与复现|M-142 离线评估、在线闭环评估与复现]]：技术层评估与临床层评估的衔接点。
- [[TBF-BCI/ZH/知识节点/概念与原理/评价指标与证据概念/C-099 交互效率与系统性能指标（ITR、目标获取、延迟、可用时间）|C-099 交互效率与系统性能指标（ITR、目标获取、延迟、可用时间）]]：技术层指标不能充当临床有效性证据，边界见那一页。
- [[TBF-BCI/ZH/知识节点/概念与原理/临床与康复基础/C-085 BCI 主要临床适用人群与功能障碍|C-085 BCI 主要临床适用人群与功能障碍]]：各人群的功能损伤范围决定了量表选择与设计可行性。
- [[TBF-BCI/ZH/知识节点/方法与技术/实验、基准与临床评价/M-158 公开 BCI 数据集使用与评估协议（BCIC-IV PhysioNet SSVEP P300 言语）|M-158 公开 BCI 数据集使用与评估协议（BCIC-IV PhysioNet SSVEP P300 言语）]]：公开数据集上的性能不构成临床证据，二者需明确区分。
