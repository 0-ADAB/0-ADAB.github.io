---
publish: true
type: concept
title: 分类与检测指标（准确率、灵敏度、AUC）
description: BCI 中判别类任务的性能度量族——准确率与平衡准确率、灵敏度与特异度、精确率、F1 分数与 ROC AUC——各自的定义、计算公式、在类别不平衡下的失效方式与报告规范。
aliases: []
review_status: needs_review
agent: DeepSeek-V4.1-Flash
source: "⟲ 主题对应脑科学森林（2026-12-07 二阶段核对记录，判定与候选见 帮助文档/二阶段⟲重叠核对台账.md；本页已由 DeepSeek-V4.1-Flash 建实，不替换正文）"
---

# 分类与检测指标（准确率、灵敏度、AUC）

> **一句话定义：** 分类与检测指标是把「模型输出」与「真实标签」比对后压缩成单一数值的一族度量，用于回答两个不同的问题——模型判得对不对（准确率、F1），以及模型能否把两类分开、在何种阈值下分开（灵敏度、特异度、ROC AUC）；在脑机接口（brain-computer interface, BCI）中，同一套指标因类别极不平衡而频繁失效，故指标选择本身就是方法学决策 (Sokolova & Lapalme, 2009, Inf Process Manag；Fawcett, 2006, Pattern Recognit Lett)。

## 快速理解

本页三个小节不是三个并列的指标，而是一条决策链。**先问类别分布**：若阳性占比接近 1/2（如运动想象的两类），准确率尚可一用；若阳性占比远小于 1/2（如 P300 拼写的目标刺激占比约 1/6 至 1/12，癫痫检测中发作片段占比常低于 1%），准确率会被多数类淹没，「全判为阴性」即可得到很高的准确率，此时必须改用平衡准确率或 AUC。**再问代价结构**：漏检与误报的代价是否对称。P300 拼写中漏掉目标字符与误选字符的代价不同；意识障碍的指令跟随检测中，把无意识者误判为有意识（假阳性）的伦理后果远重于反向错误。代价不对称时，单一的综合分数（F1、AUC）掩盖了权衡方向，必须把灵敏度与特异度分项报告。**最后问阈值**：AUC 与阈值无关，F1 与准确率依赖阈值——报告后者却不写阈值，等于没报告。

本页与相邻页的分工：本页处理**离散判别**任务（每个试次归入某一类）；连续解码任务的性能度量（相关系数、R²、RMSE）见 `C-100`；沟通类系统的输出质量（词错误率、每分钟正确字符数）见 `C-104`；交互效率与系统级性能（信息传输率、延迟、可用时间）见 `C-099`。四族指标不能互相换算，也不能用「性能更好」跨族比较。

阅读顺序建议：先读「分类准确率与平衡准确率」理解不平衡为何使准确率失效，再读「灵敏度、特异度与精确率」理解阈值与患病率的作用，最后读「F1 分数与 ROC AUC」理解综合分数的适用边界。三节共用的混淆矩阵与随机水平概念只在第一节展开，后两节不再重复。

## 分类准确率与平衡准确率

### 定义

准确率（accuracy）是预测正确样本占总样本的比例，多类时等于混淆矩阵主对角线之和除以样本总数，含义是「随机抽一个样本被答对的概率」。平衡准确率（balanced accuracy, BA）先算每一类的召回率（recall），再取算术平均；二分类时它等于灵敏度（sensitivity, TPR）与特异度（specificity, TNR）的均值 (Brodersen et al., 2010, ICPR)。

两者只在类别分布不均时分歧：准确率按样本量加权，多数类主导总分；BA 对各类等权，衡量模型是否在每一类上都做得好 (Sokolova & Lapalme, 2009, Inf Process Manag)。类别平衡时两者接近。

### 计算公式

记混淆矩阵四格为 TP、TN、FP、FN，准确率 `Acc = (TP + TN) / (TP + TN + FP + FN)`；两类召回率 `TPR = TP / (TP + FN)`、`TNR = TN / (TN + FP)`，于是 `BA = (TPR + TNR) / 2`。它与 Youden 指数 J = TPR − FPR 满足 BA = (J + 1) / 2，故 BA 基线为 0.5 而非 0。

多类下设类别数 K、第 k 类召回率 Recall\_k，则 `BA = (1/K) Σ Recall_k`，即宏平均召回率（macro-averaged recall）。它与按样本加权的 micro 平均（此时等价于准确率）不是同一个量，两者的数值差距随类别不平衡程度增大，报告须写明用哪一种 (Sokolova & Lapalme, 2009, Inf Process Manag)。

### 取值范围与解释

两者取值均在 \[0, 1]，1 表示全部分类正确。二分类时 BA 的随机水平是 0.5，K 类时是 1/K，与类别分布无关，这是它可解释性的来源。准确率的随机水平则是多数类先验占比：若阳性仅占 1/6——P300 拼写逐闪烁判别的典型比例——全判阴性的「模型」准确率即 5/6 ≈ 83.3%，而 BA 为 (0 + 1) / 2 = 0.5 (Krusienski et al., 2006, J Neural Eng)。

所以不平衡数据上 80% 以上的准确率不能推出模型有效；应看 BA 相对 1/K 的增益，而非准确率相对多数类占比的增益。

### 类别不平衡时的影响

准确率的偏置可由期望式看清：E\[Acc] = Σ p\_k · Recall\_k，p\_k 为第 k 类占比。某类占比接近 1 时该项几乎单独决定准确率，少数类召回率为 0 也拉低不了多少 (Sokolova & Lapalme, 2009, Inf Process Manag)。

BCI 中的不平衡因范式而异。P300 拼写每次闪烁的 12 个行/列分组中只有 2 个含目标字符，目标占比约 1/6 (Krusienski et al., 2006, J Neural Eng)；癫痫检测中发作片段占比常低于 1% (Ali et al., 2024, R Soc Open Sci)；运动想象二分类通常接近平衡，准确率与 BA 差异不大。前两类场景只报准确率会误导，「识别出目标」与「全判背景」能得到相近数字。

### 报告规范

报告准确率须同时交代类别分布（各类样本数与占比）、随机水平基线、以及一个对不平衡稳健的指标（BA 或 AUC）。缺基线则数字无法解释，缺稳健指标则多数类偏置无法察觉 (Fawcett, 2006, Pattern Recognit Lett)。不确定性同样必须报告：给出置信区间或交叉验证标准差，并写明折数、划分粒度（被试内或跨被试）与是否分层抽样 (Jayaram & Barachant, 2018, J Neural Eng)。

还应说明判决阈值与后处理规则。BA 与准确率依赖固定阈值，AUC 遍历所有阈值，两者不可直接互换；若用了平滑、投票或事件级合并，需说明参数是否在训练集外调优。

### 代表性文献

平衡准确率的定义与后验分布估计出自 Brodersen 等人，该文使 BA 成为可做统计推断的估计量 (Brodersen et al., 2010, ICPR)。Sokolova 与 Lapalme 综述了准确率、召回率与宏／微平均的关系，指出准确率在不平衡数据上的失效条件 (Sokolova & Lapalme, 2009, Inf Process Manag)。Fawcett 的 ROC 导论给出 AUC 的定义与使用前提 (Fawcett, 2006, Pattern Recognit Lett)。

在 BCI 一侧，Krusienski 等人比较 P300 拼写的多种分类器，其 6×6 矩阵范式确立了逐闪烁二分类的评估设定 (Krusienski et al., 2006, J Neural Eng)；Jayaram 与 Barachant 的 MOABB 框架把数据划分与跨被试评估固化为可复现流程 (Jayaram & Barachant, 2018, J Neural Eng)；Ali 等人把连续 EEG 的类别不平衡列为被普遍忽视的问题 (Ali et al., 2024, R Soc Open Sci)。

## 灵敏度、特异度与精确率

### 定义

混淆矩阵给出真阳性（TP）、假阳性（FP）、真阴性（TN）、假阴性（FN）四个计数，四个基础指标由此派生：灵敏度（sensitivity，亦称召回率 recall、真正率 TPR）为正例中被检出的比例；特异度（specificity，真负率 TNR）为负例中被排除的比例；精确率（precision，阳性预测值 PPV）为判为阳性者中真正为阳的比例；阴性预测值（NPV）为判为阴性者中真正为阴的比例(Altman & Bland, 1994, BMJ)。

关键差别在条件方向。TPR 与 TNR 以真实类别为分母，属检测器固有属性，阈值不变则换人群、换患病率都不变；PPV 与 NPV 以判决结果为分母，随患病率漂移，同一检测器在高危与普通人群中 PPV 可差数倍(Altman & Bland, 1994, BMJ)。混用两组量是 BCI 文献常见的指标误用(Sokolova & Lapalme, 2009, Inf Process Manag)。

### 计算公式

四式为 `TPR = TP/(TP+FN)`、`TNR = TN/(TN+FP)`、`PPV = TP/(TP+FP)`、`NPV = TN/(TN+FN)`；前两式分母是真实类别规模，后两式是预测类别规模，仅在类别平衡且阈值取 0.5 时 TPR 与 PPV 才偶然接近。

PPV 与患病率 π 的贝叶斯关系为 `PPV = TPR·π / (TPR·π + (1−TNR)·(1−π))`。PPV 随 π 单调增：π 趋近 0 时 PPV 趋近 0，无论 TPR 多高；π 趋近 1 时趋近 1，无论 TNR 多低。以 (1−TNR) 作假阳性率，该式即「后验几率 = 先验几率 × 似然比」，故脱离患病率的 PPV 不可移植(Fawcett, 2006, Pattern Recognit Lett)。

### 取值范围与解释

四指标均取值 \[0,1]；漏报率 = 1 − 灵敏度，假阳性率（FPR）= 1 − 特异度。以 FPR 为横轴、TPR 为纵轴滑动阈值即得 ROC 曲线，曲线上每点对应一个阈值而非一个模型，故脱离阈值的「灵敏度 90%」无法定位(Fawcett, 2006, Pattern Recognit Lett)。

BCI 中孰先孰后取决于代价结构。P300 拼写器漏检只是多输一轮，误选则输出错误并需撤销；意识障碍的指令跟随检测中，把无意识患者误判为能遵从指令会波及治疗与生命维持决策，假阳性的伦理后果远重于假阴性，阈值应偏向高特异度。

### 类别不平衡时的影响

不平衡只改变 PPV 与 NPV，不改变 TPR 与 TNR。灵敏度、特异度均 90% 的检测器用于患病率 1% 的人群：每万人 100 名真例检出 90，9900 名负例误报 990，PPV 约 8.3%，假阳性约为真正例的 11 倍；同一检测器用于患病率 50% 的人群则升至 90%(Sokolova & Lapalme, 2009, Inf Process Manag)。

BCI 中 P300 拼写器 6×6 矩阵下每字符仅对应 12 次闪烁中的 2 次，目标约占 1/6，更大矩阵可低至 1/12(Farwell & Donchin, 1988, EEG Clin Neurophysiol)；运动想象两类大致平衡；癫痫长程记录中发作片段占比常低于 1%（现有检索范围内未见可绑定的公开统计值；检索口径：Crossref 与 Semantic Scholar 关键词检索）。此时仅报准确率会被多数类主导，须补平衡准确率、AUC 或逐类指标(Jayaram & Barachant, 2018, J Neural Eng)。

### 报告规范

报告须同时给出判定阈值（连续解码器转二分类时取训练集分位数、约登指数最大点或按代价比设定）、患病率或类别分布、以及置信区间——数十试次的单受试者结果不确定度可达 ±10 个百分点；基线取随机水平还是多数类比例，会使显著性判断相反(Billinger et al., 2012, Towards Practical Brain-Computer Interfaces)。

多类问题须声明归约方式：一对多（one-vs-rest）时灵敏度为列归一化、精确率为行归一化，一对一（one-vs-one）不可与前者直接比较；宏平均对少数类敏感、微平均由多数类主导，不平衡时可差十余个百分点，故须写明口径并优先给逐类结果(Sokolova & Lapalme, 2009, Inf Process Manag)。

### 代表性文献

Altman 与 Bland 的 BMJ 统计学笔记给出灵敏度、特异度与预测值的标准定义，并明确前两者不随患病率变化而预测值随之变化(Altman & Bland, 1994, BMJ)。Fawcett 的 ROC 导论整理 TPR／FPR 空间、阈值扫描与曲线下面积，并讨论类别偏斜对精确率—召回率分析的影响(Fawcett, 2006, Pattern Recognit Lett)。

Sokolova 与 Lapalme 系统梳理二类与多类情形下精确率、召回率的定义差异及宏平均／微平均口径(Sokolova & Lapalme, 2009, Inf Process Manag)。Farwell 与 Donchin 的 P300 拼写器确立 6×6 矩阵与行列闪烁范式，直接决定目标刺激约占 1/6(Farwell & Donchin, 1988, EEG Clin Neurophysiol)。

Billinger 等人的指南章节讨论随机水平基线、离线与在线分析差异、统计检验与小样本置信区间缺失(Billinger et al., 2012, Towards Practical Brain-Computer Interfaces)。Jayaram 与 Barachant 的 MOABB 基准指出 BCI 评估中的数据划分泄漏与指标口径不一致(Jayaram & Barachant, 2018, J Neural Eng)。

## F1 分数与 ROC AUC

### 定义

F1 分数（F1 score）是精确率（precision）与召回率（recall）的调和平均（harmonic mean）。调和平均由较小的一项主导，因此精确率或召回率只要有一项接近 0，F1 就接近 0，只有两者同时处于高位 F1 才高。其一般形式 Fβ 用参数 β 对召回率加权，β>1 偏向召回率，β<1 偏向精确率，β=1 即 F1 (van Rijsbergen, 1979, Information Retrieval)。

ROC 曲线（receiver operating characteristic curve）以假正率（FPR）为横轴、真正率（TPR，即灵敏度）为纵轴，把分类器的连续输出分数逐点作为阈值扫描而成；AUC 是曲线下面积，等价于「随机取一个正例与一个负例，正例得分高于负例的概率」，即 Mann-Whitney U 统计量 (Hanley & McNeil, 1982, Radiology；Fawcett, 2006, Pattern Recognit Lett)。

两者的根本差别在阈值：AUC 由整条曲线积分，评价分数的排序能力，与阈值无关；F1 必须先在某个阈值上把分数二值化才能数出 TP、FP、FN，只评价一个工作点。同一条 ROC 曲线可对应许多个 F1，脱离阈值谈 F1 没有定义。

### 计算公式

记 TP、FP、FN、TN 为真正例、假正例、假负例、真负例，精确率 P = TP/(TP+FP)，召回率 R = TP/(TP+FN)，则 F1 = 2·P·R/(P+R) = 2TP/(2TP+FP+FN)，含权形式为 Fβ = (1+β²)·P·R/(β²·P+R)。第二种写法显示分子分母都不含 TN，这是后面讨论不平衡的起点。

AUC = ∫TPR d(FPR)。离散计算时把曲线化为若干 (FPR, TPR) 顶点用梯形法求和，分数存在并列时须成组移动阈值，否则面积被高估。等价的成对比较式为 AUC = \[Σ1(s\_i>s\_j) + 0.5·Σ1(s\_i=s\_j)]/(n₊·n₋)，s\_i 取遍正例分数、s\_j 取遍负例分数。

比较同一批样本上的两条相关 ROC 曲线时不能按独立样本检验。DeLong 等基于 U 统计量结构给出协方差矩阵估计与正态近似检验，无需假设分数分布 (DeLong et al., 1988, Biometrics)。

### 取值范围与解释

F1 与 AUC 都取 \[0, 1]。AUC 的 0.5 对应无判别力的随机分类器，低于 0.5 说明分数方向被系统性反转，1.0 表示存在能把正负例完全分开的阈值。文献中 0.7–0.8 可接受、0.8–0.9 优良、>0.9 优秀的分档属经验惯例而非统计定义，未计入样本量、类别比例与任务代价。

AUC 有两个已知缺陷。其一，对极度不平衡不敏感：FPR 的分母是负例总数，负例极多时少量误判只轻微改变 FPR。其二，全曲线等权积分会稀释只在局部区间有用的差异——临床筛查仅在高特异度段可用，其余区间反而干扰判断。为此提出部分 AUC（partial AUC, pAUC），只在预先指定的 FPR 区间积分并归一化 (McClish, 1989, Med Decis Making)。

### 类别不平衡时的影响

F1 不含 TN，无法体现「多数时间正确保持静默」这一性能。放到脑机接口（brain-computer interface, BCI）里，这恰是异步系统的核心优点：一个几乎不输出正判的保守分类器与一个频繁误触发的分类器可能拿到相近的 F1。P300 拼写范式中目标刺激只占闪现事件的一小部分 (Farwell & Donchin, 1988, EEG Clin Neurophysiol)，若以单次闪现为单位计算 F1，多数类的正确拒绝几乎不计入。

AUC 因 TPR 与 FPR 各自在类内归一化而不受类别比例直接影响，但负例分数整体略低于正例时它仍可能很高，于是出现「高 AUC、固定阈值下 F1 很差」的情形：排序能力尚可却找不到既能压住误报又保住召回的阈值。这类情形宜同时报告精确率-召回率曲线及其面积。

### 报告规范

报告 F1 须给出所用阈值及其选取依据（验证集上按 F1 最大化、按固定误报率，还是按任务代价），并列出精确率与召回率的分项值。只报一个 F1 会掩盖权衡方向：同样的数值可能来自高精确低召回，也可能相反，两者在 BCI 场景中的后果不同。阈值若在测试集上扫出，该 F1 是乐观偏倚估计，须声明。

报告 AUC 须说明是二分类还是多类；多类时须写明宏平均（macro）、微平均（micro）还是一对一（one-vs-one），三者不可直接比较。AUC 应附置信区间，可用 DeLong 法或 bootstrap，跨被试研究还须说明重采样单位是试次还是被试 (DeLong et al., 1988, Biometrics)。此外须说明是否存在数据泄漏，包括归一化是否用了全量数据、同一被试的相邻试次是否被切到训练与测试两侧。基准比较可参照可重复的评测框架 (Jayaram & Barachant, 2018, J Neural Eng)，并交代度量选择的理由，因为不同度量对同一分类器给出不同排序 (Sokolova & Lapalme, 2009, Inf Process Manag)。

### 代表性文献

F 度量的形式化可追溯到 van Rijsbergen 的信息检索专著，该书给出以 β 加权召回率的效率度量，后来的 F 度量由此演化；该书为教科书，无 DOI。F1 作为固定名称进入评测惯例一般归于第四次消息理解会议（MUC-4）的指标文档，此后成为该系列评测的默认指标 (Chinchor, 1992, MUC-4 Proceedings)。

Fawcett 的导论系统整理 ROC 图的构造、AUC 计算与分类器比较，并讨论不平衡与代价敏感下的判读，是该主题引用最多的入门综述 (Fawcett, 2006, Pattern Recognit Lett)。Hanley 与 McNeil 给出 AUC 的概率解释与基于双正态假设的标准误估计 (Hanley & McNeil, 1982, Radiology)。DeLong 等解决相关 ROC 曲线的比较问题，其非参数协方差估计至今仍是 AUC 置信区间的常用实现 (DeLong et al., 1988, Biometrics)。McClish 针对全曲线积分被无关区间稀释提出部分 ROC 曲线分析，是 pAUC 的标准出处 (McClish, 1989, Med Decis Making)。Sokolova 与 Lapalme 系统梳理分类任务的常用度量，逐项分析适用条件与失效情形 (Sokolova & Lapalme, 2009, Inf Process Manag)。

## 关键文献与资料

| 归属小节 | 正文引用 | 作者／机构、年份与题名 | 期刊／发布信息 | DOI／稳定链接 | 来源性质 | 主要支持与限制 |
| --- | --- | --- | --- | --- | --- | --- |

| 定义；代表性文献 | (Brodersen et al., 2010, ICPR) | Brodersen K H, Ong C S, Stephan K E, et al., 2010, The Balanced Accuracy and Its Posterior Distribution | 2010 20th International Conference on Pattern Recognition (ICPR): 3121-3124 | 10.1109/ICPR.2010.764 | 原始方法学文献（会议论文） | 给出平衡准确率定义及其后验分布／置信区间估计框架，支持「BA 二分类等于 TPR 与 TNR 均值」；会议论文，未涉及 BCI 报告细则 |
| 定义；计算公式；灵敏度、特异度与精确率；F1 分数与 ROC AUC | (Sokolova & Lapalme, 2009, Inf Process Manag) | Sokolova, M., & Lapalme, G., 2009, A systematic analysis of performance measures for classification tasks | Inf Process Manag 45(4): 427-437 | 10.1016/j.ipm.2009.03.002 | 综述（方法学） | 梳理准确率、召回率、F 值与宏／微平均的定义及相互关系，指出准确率在不平衡数据上的局限；面向文本分类，非 BCI 专用 |
| 报告规范；代表性文献；灵敏度、特异度与精确率；F1 分数与 ROC AUC | (Fawcett, 2006, Pattern Recognit Lett) | Fawcett, T., 2006, An introduction to ROC analysis | Pattern Recognit Lett 27(8): 861-874 | 10.1016/j.patrec.2005.10.010 | 综述（方法学导论） | 给出 ROC／AUC 定义、概率解释与使用条件，支持「不平衡时以 AUC 补充准确率」；不涉及 EEG 数据特性 |
| 取值范围与解释；类别不平衡时的影响；代表性文献 | (Krusienski et al., 2006, J Neural Eng) | Krusienski D J, Sellers E W, Cabestaing F, et al., 2006, A comparison of classification techniques for the P300 Speller | J Neural Eng 3(4): 299-305 | 10.1088/1741-2560/3/4/007 | 原始研究（BCI 方法学比较） | 6×6 字符矩阵范式下逐闪烁二分类的分类器比较，支持「目标刺激约占 1/6」；该文未以平衡准确率作为主要报告指标 |
| 报告规范；代表性文献；F1 分数与 ROC AUC；灵敏度、特异度与精确率 | (Jayaram & Barachant, 2018, J Neural Eng) | Jayaram, V., & Barachant, A., 2018, MOABB: trustworthy algorithm benchmarking for BCIs | J Neural Eng 15(6): 066011 | 10.1088/1741-2552/aadea0 | 基准框架（原始方法学文献） | 提出跨数据集、跨被试的可复现评测流程，支持「须写明折数与划分粒度」；以运动想象与 SSVEP 数据集为主 |
| 类别不平衡时的影响；代表性文献 | (Ali et al., 2024, R Soc Open Sci) | Ali E, Angelova M, Karmakar C, 2024, Epileptic seizure detection using CHB-MIT dataset: The overlooked perspectives | Royal Society Open Science 11(5) | 10.1098/rsos.230601 | 原始研究 | 指出连续 EEG 类别不平衡、跨被试变异与事件级评估三项被忽视的问题，支持「癫痫检测发作片段占比低」；仅摘要核验，未核对全文数据表 |
| 灵敏度、特异度与精确率 | (Altman & Bland, 1994, BMJ) | Altman, D. G., Bland, J. M., 1994, Statistics Notes: Diagnostic tests 1: sensitivity and specificity | BMJ 308(6943):1552 | 10.1136/bmj.308.6943.1552 | 原始方法学文献（统计学笔记） | 支持灵敏度／特异度定义及不随患病率变化的性质；篇幅极短，未展开多类归约 |
| 灵敏度、特异度与精确率；F1 分数与 ROC AUC | (Farwell & Donchin, 1988, EEG Clin Neurophysiol) | Farwell, L. A., & Donchin, E., 1988, Talking off the top of your head: toward a mental prosthesis utilizing event-related brain potentials | EEG Clin Neurophysiol 70(6): 510–523 | 10.1016/0013-4694(88)90149-6 | 原始实验文献（BCI 范式源头） | 支持 P300 范式中目标刺激占比偏低这一不平衡形态；仅摘要核验，未取具体占比数值 |
| 灵敏度、特异度与精确率 | (Billinger et al., 2012, Towards Practical Brain-Computer Interfaces) | Billinger, M., Daly, I., Kaiser, V., et al., 2012, Is It Significant? Guidelines for Reporting BCI Performance | Towards Practical Brain-Computer Interfaces, Springer, pp 333-354 | 10.1007/978-3-642-29746-5\_17 | 专著章节／报告规范 | 支持 BCI 性能报告的基线、统计检验与置信区间要求；需订阅，仅摘要与章节结构核验 |
| F1 分数与 ROC AUC | (van Rijsbergen, 1979, Information Retrieval) | van Rijsbergen, C. J., 1979, Information Retrieval (2nd ed.) | Butterworths, London | 无 DOI（ISBN 书目记录） | 教科书 | 支持 F 度量与 β 加权形式的出处；Crossref 无该版 DOI，仅书目记录核验，未读正文 |
| F1 分数与 ROC AUC | (Chinchor, 1992, MUC-4 Proceedings) | Chinchor, N., 1992, MUC-4 evaluation metrics | Proceedings of the 4th Conference on Message Understanding (MUC-4), 1992 | 10.3115/1072064.1072067 | 原始方法学文献（评测规范） | 支持 F1 成为评测默认指标的由来；会议论文无卷期页码，仅书目核验 |
| F1 分数与 ROC AUC | (Hanley & McNeil, 1982, Radiology) | Hanley, J. A., & McNeil, B. J., 1982, The meaning and use of the area under a receiver operating characteristic (ROC) curve | Radiology 143(1): 29–36 | 10.1148/radiology.143.1.7063747 | 原始方法学文献 | 支持 AUC 的概率解释与标准误估计；基于双正态假设 |
| F1 分数与 ROC AUC | (DeLong et al., 1988, Biometrics) | DeLong, E. R., DeLong, D. M., & Clarke-Pearson, D. L., 1988, Comparing the areas under two or more correlated receiver operating characteristic curves: a nonparametric approach | Biometrics 44(3): 837 | 10.2307/2531595 | 原始方法学文献 | 支持相关 ROC 曲线的非参数比较与置信区间；Crossref 仅登记起始页 837，终止页未核验 |
| F1 分数与 ROC AUC | (McClish, 1989, Med Decis Making) | McClish, D. K., 1989, Analyzing a portion of the ROC curve | Med Decis Making 9(3): 190–195 | 10.1177/0272989X8900900307 | 原始方法学文献 | 支持部分 AUC（pAUC）的提出与归一化方法；仅摘要核验 |

## 相关节点

- [[TBF-BCI/ZH/知识节点/概念与原理/评价指标与证据概念/C-099 交互效率与系统性能指标（ITR、目标获取、延迟、可用时间）|C-099 交互效率与系统性能指标（ITR、目标获取、延迟、可用时间）]]：本页的判别性能经时间与吞吐量换算后进入系统级评价，信息传输率即建立在此处准确率与时间的关系上。
- [[TBF-BCI/ZH/知识节点/概念与原理/评价指标与证据概念/C-100 连续解码指标（相关系数、R²、RMSE）|C-100 连续解码指标（相关系数、R²、RMSE）]]：连续解码任务不使用本页指标；两页共同构成「离散 vs 连续」的度量分工。
- [[TBF-BCI/ZH/知识节点/概念与原理/评价指标与证据概念/C-104 沟通输出指标（WER、CER、每分钟正确字符数）|C-104 沟通输出指标（WER、CER、每分钟正确字符数）]]：拼写与语音解码系统的最终输出质量，须与本页的分类准确率区分——后者是中间环节，不能直接换算为沟通速率。
- [[TBF-BCI/ZH/知识节点/概念与原理/评价指标与证据概念/C-108 临床与用户结局指标（MCID、ADL、生活质量）|C-108 临床与用户结局指标（MCID、ADL、生活质量）]]：指标从「模型判得准不准」推进到「患者是否获益」，是本页之上的一层证据判断。
- [[运动想象|运动想象]]：本页多数指标在 BCI 中的典型应用场景之一，二分类类别大致平衡，是准确率尚可一用的少数情形。
- [[TBF-BCI/ZH/知识节点/概念与原理/临床与康复基础/C-085 BCI 主要临床适用人群与功能障碍|C-085 BCI 主要临床适用人群与功能障碍]]：本页指标在意识障碍的指令跟随检测与 P300 拼写中的具体用法与代价结构，见该页各节的证据等级部分。
