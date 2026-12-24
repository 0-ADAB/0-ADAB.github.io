---
publish: true
type: concept
title: "连续解码指标（相关系数、R²、RMSE）"
description: "连续解码用相关系数、决定系数与均方根误差衡量解码轨迹与真实轨迹的接近程度；三者回答的问题不同，且都对尺度、偏移与异常值有各自的敏感性。"
aliases: []
review_status: needs_review
agent: DeepSeek-V4.1-Flash
source: "⟲ 主题对应脑科学森林（2026-12-07 二阶段核对记录，判定与候选见 帮助文档/二阶段⟲重叠核对台账.md；本页已由 DeepSeek-V4.1-Flash 建实，不替换正文）"
---

# 连续解码指标（相关系数、R²、RMSE）

> **一句话定义：** 连续解码指标是一组把「解码出的连续量」与「真实连续量」逐时刻比对后压缩成单一数值的度量，核心是相关系数、决定系数（R²）与均方根误差（RMSE），它们分别刻画波形一致性、解释比例与绝对偏差幅度 (Wolpaw et al., 2002, Clin Neurophysiol)。

## 快速理解

连续解码与分类解码是两种不同的问题设定：分类要求把每个时间窗判进有限个离散类别，连续解码则要求逐时刻回归出一个实数（或实数向量），例如光标位置、手部关节角、运动速度、语音包络。这一差别决定了评价方式必须改变——分类里「对／错」的二分法在连续量上不存在，取而代之的是「差多远」。

由此产生三个互相不可替代的问题。第一，解码轨迹与真实轨迹的**形状**是否同步，用相关系数回答。第二，解码轨迹能在多大程度上**解释**真实轨迹的方差，用决定系数回答。第三，解码轨迹在**绝对量纲**上偏离多少，用均方根误差回答。一个解码器可以波形高度相关却在幅度上整体缩小，也可以幅度接近却在时间上滞后，这两类问题在单一指标下会互相掩盖。

阅读本页时请带着三个追问：这个数值是在什么尺度上算的？它对时间滞后、幅度缩放与离群点分别有多敏感？报告者有没有说明参考基线（例如「用真实速度均值预测」这种平凡基线）？BCI 文献在这三点上的报告规范程度参差不齐，本页各节会分别指出证据边界。

与相邻页面的分工：本页只管「连续量回归得准不准」；分类任务的准确率、灵敏度、AUC 见《C-096 分类与检测指标》；速度与准确率合成的交互效率见《C-099 交互效率与系统性能指标》；字符级输出错误见《C-104 沟通输出指标》；这些指标能否对应到使用者的实际获益见《C-108 临床与用户结局指标》。

## 连续解码的相关系数与决定系数（R²）

### 定义

连续解码（continuous decoding）的输出是光标位置、手部轨迹、语音包络这类连续量，评价关注解码轨迹与真实轨迹的同步程度。皮尔逊相关系数（Pearson correlation coefficient）衡量二者的线性同步，决定系数（coefficient of determination，R²）衡量解码轨迹解释了真实轨迹多少方差。

单变量含截距的简单线性回归中二者满足 r² = R²，这是 BCI 文献把它们当作同义词的来源；解码器为多变量、映射非线性，或对预测做过缩放与偏移校正时，该等式不再成立。Kvalseth 指出 R² 至少有数种互不等价的口径，把它当成单一确定量本身就不严谨(Kvalseth, 1985, Am Stat)。

### 计算公式

Pearson 相关系数 r = Σ(xᵢ−x̄)(yᵢ−ȳ) / √\[Σ(xᵢ−x̄)²·Σ(yᵢ−ȳ)²]，x 为解码输出、y 为真实值，求和跨全部时间点或试次。该系数的历史出处可追溯到 Pearson 对回归与遗传的讨论（Pearson, 1895, Proc R Soc Lond），其数值等于两序列标准化后内积的平均。

R² 有两种口径：决定系数口径为 1 − SS\_res/SS\_tot，SS\_res = Σ(yᵢ−ŷᵢ)²、SS\_tot = Σ(yᵢ−ȳ)²，衡量相比均值预测减少了多少误差；相关系数平方口径即 r²，只反映线性关联强度，不惩罚斜率偏离 1 与常数偏移。Spiess 与 Neumeyer 用蒙特卡洛模拟显示非线性模型中 R² 可被抬高或压低(Spiess & Neumeyer, 2010, BMC Pharmacol)。BCI 论文常写「R²」而实际算的是 r²。

### 取值范围

r ∈ \[−1, 1]，0 表示无线性关联，负值表示反向；r² ∈ \[0, 1]，平方抹去方向信息。决定系数口径的 R² 上界为 1、下界为负无穷：残差平方和大于均值预测的平方和时即为负，说明解码器比一律预测均值还差，跨会话迁移或交叉验证失败时会出现。

文献常见的 0.6–0.9 多对应 r 或 r²，即对单个速度或位置分量求相关后平方；换成决定系数口径通常更低，存在偏移或增益失配时差距更大。小样本下点估计区间极宽，Varoquaux 指出交叉验证误差棒常被低估(Varoquaux, 2018, Neuroimage)。

### 对异常值与尺度的敏感性

相关系数对线性缩放与整体偏移不变：解码输出乘以 0.5 再加常数，r 一字不变。因此「幅度只有真实一半」这类增益失配在 r 上不留痕迹，而它在闭环控制中致命——形状跟得上，位置到不了目标。

r 对离群点敏感，协方差项是乘积求和，单个极端点即可改变数值；对时间滞后更敏感，错开几帧（数十至数百毫秒）r 就明显下降，而因果滤波器的滞后几乎不可避免。决定系数口径的 R² 对偏移与缩放均敏感，能捕捉增益失配，但同样受离群点主导，且 SS\_tot 随数据自身波动，跨被试不可直接比较。

### 与分类指标的差异

分类指标有明确的随机水平：N 类均衡任务的准确率为 1/N，二分类 AUC 为 0.5。连续解码 r 的名义随机水平是 0，但 0 几乎从不是有意义的基准：神经信号自相关强，用上一时刻真实值预测就能得到不低的 r，用训练集均值预测也能得到非零 R²。判断解码器是否有效须与平凡预测器对比而非与 0 对比，这是本节最关键的批判点。

Kim 等解码人类运动皮层脉冲控制光标速度时分别报告离线相关与在线闭环(Kim et al., 2008, J Neural Eng)；Wolpaw 与 McFarland 的二维光标控制则以闭环任务完成度为主要终点(Wolpaw & McFarland, 2004, Proc Natl Acad Sci USA)。Combrisson 与 Jerbi 指出小样本下「超过理论 chance level」的判断系统性偏松(Combrisson & Jerbi, 2015, J Neurosci Methods)，基线应由数据估计而非公式假定。

### 报告规范

可复核的报告至少写明：口径是 r、r² 还是 1 − SS\_res/SS\_tot；时间窗长度与是否重叠、平滑核宽度；是否做滞后对齐及搜索范围；平凡预测器的形式与数值；被试数、试次数与记录时长；离线交叉验证还是在线闭环。

现有检索范围内未见统一的 BCI 连续解码报告规范，也未见被广泛引用的报告清单；期刊多依通用统计要求，对口径与基线不作强制规定。上述条目应视为最低可复核要求，而非行业标准。

## 均方根误差（RMSE）

### 定义

均方根误差（root mean square error, RMSE）把解码值与真实值之差的平方求均值再开方，量纲与原始信号一致，解位置得厘米、解关节角得度，可直接读作平均偏离多少；均方误差（mean square error, MSE）只差一次开方，通常仅作训练目标。

它与平均绝对误差（mean absolute error, MAE）满足 RMSE ≥ MAE，等号仅在误差绝对值全相等时成立；误差集中时两者接近，误差稀疏且个别极大时 RMSE 远高于 MAE (Willmott & Matsuura, 2005, Clim Res)。可见 RMSE 同时编码平均偏差与离散度，误差近高斯时这恰是所需性质，且它满足距离度量的三角不等式 (Chai & Draxler, 2014, Geosci Model Dev)。

### 计算公式

RMSE = sqrt( (1/N) · Σ (ŷᵢ − yᵢ)² )，N 须写明是试次数、时间点数，还是样本乘输出维度的总元素数，同一解码器在三种口径下给出三个数值。

多输出须区分逐维平均（各维先算 RMSE 再取算术平均）与整体平均（各维各时刻误差混在一起一次计算）；量纲不同时（关节角为度、位移为厘米、抓握力为牛顿），整体平均由量纲大的维度主导，两种口径不可比。归一化 RMSE（nRMSE）以真实值极差或标准差为分母，依据是尺度依赖型误差不能跨序列比较 (Hyndman & Koehler, 2006, Int J Forecast)，但分母不同则数值不同，报 nRMSE 必须同时报分母定义。

### 取值范围

取值区间为 \[0, +∞)，下界 0 仅在每个样本精确命中时取到，没有上界，一个跑飞的试次就能把数值推到远离其余样本的量级。

因此不存在跨任务通用的「好」阈值：同一数值在像素坐标下可能很差，在毫米级末端位移下可能很好。BCI 文献常绕开绝对值，改报相对基线的下降百分比或 nRMSE；也有相当一部分工作只报任务级指标（成功率、完成时间、路径效率）而非 RMSE 本身 (Kim et al., 2008, J Neural Eng)。本次检索范围内未见针对连续解码 RMSE 的统一量级门槛。

### 对异常值与尺度的敏感性

平方运算使 RMSE 对离群值高度敏感：误差为典型值三倍的试次贡献九倍平方项，少数严重偏离即可决定整体数值；误差重尾时 RMSE 实际描述尾部而非主体表现，这正是它随误差离散度变化的具体机制 (Willmott & Matsuura, 2005, Clim Res)。

对单位敏感来自定义本身：误差从厘米换算到毫米，RMSE 乘十，模型并未变好。对整体偏移同样敏感，轨迹系统性偏上两厘米则偏移全额进入误差项，相关系数对此不敏感。对时间滞后也敏感，但滞后相对信号变化尺度通常不大，上升较温和。故 RMSE 小而 r 低意味着幅度对但波形不同步，r 高而 RMSE 大意味着波形对但幅度被缩放，两者必须并列报告。

### 与分类指标的差异

分类没有距离概念：把 A 判成 B 与判成 C 的代价在准确率、平衡准确率、kappa、AUC 中默认相等，评价建立在混淆矩阵之上。连续解码天然带距离，而 RMSE 隐含了代价与误差平方成正比的假设，等价于高斯噪声下的极大似然目标。

实际使用中的代价往往不是平方的：光标或机械臂越界是硬阈值事件，超出工作空间即失败，代价不随超出量增长；碰撞是阶跃且方向不对称。连续侧还有与分类共有的陷阱：恒定输出均值的平凡解其 RMSE 恰等于真实值标准差，任何模型必须先打败该基线。

### 报告规范

一份可复现的报告至少应含：单位与量纲；维度平均方式；是否归一化及分母定义；是否剔除异常试次及规则（阈值、比例、剩余试次数）；数据划分方式（时间序列不得随机打乱，须按时间块或 session 划分）；以及是否给出平凡基线。

还应交代误差分布是否重尾、有效样本量、评估为在线闭环还是离线开环，闭环下误差会改变后续输入分布，两者不可直接比较。连续轨迹解码也常转写为下游离散指标，例如手写解码以字符错误率为主指标 (Willett et al., 2021, Nature)。本次检索范围内未见 BCI 领域针对连续解码指标的统一报告规范，跨研究直接比较 RMSE 绝对值通常不成立。

## 关键文献与资料

| 归属小节 | 正文引用 | 作者／机构、年份与题名 | 期刊／发布信息 | DOI／稳定链接 | 来源性质 | 主要支持与限制 |
| --- | --- | --- | --- | --- | --- | --- |
| 连续解码的相关系数与决定系数（R²） | (Pearson, 1895, Proc R Soc Lond) | Pearson K. Note on regression and inheritance in the case of two parents. | Proc R Soc Lond. 1895;58:240-242. | https://doi.org/10.1098/rspl.1895.0041 | 同行评议原始文献（历史统计学） | 仅题录核验（Crossref 元数据）；仅支持相关系数的历史出处与「回归」概念来源，不支持任何 BCI 语境下的指标口径主张 |
| 连续解码的相关系数与决定系数（R²） | (Kvalseth, 1985, Am Stat) | Kvalseth TO. Cautionary Note about R2. | Am Stat. 1985;39(4):279. | https://doi.org/10.2307/2683704 | 同行评议方法学评论 | 仅题录核验；Crossref 仅记起始页 279，完整页码未见；支持「R² 存在多种互不等价口径」，不含 BCI 数据 |
| 连续解码的相关系数与决定系数（R²） | (Spiess & Neumeyer, 2010, BMC Pharmacol) | Spiess AN, Neumeyer N. An evaluation of R2 as an inadequate measure for nonlinear models in pharmacological and biochemical research: a Monte Carlo approach. | BMC Pharmacol. 2010;10:6. | https://doi.org/10.1186/1471-2210-10-6 | 同行评议方法学研究（蒙特卡洛模拟） | 仅题录核验；证据来自药理与生化剂量-反应模型，不能外推到神经轨迹解码；支持「非线性下 R² 可被操纵」 |
| 连续解码的相关系数与决定系数（R²）；均方根误差（RMSE） | (Kim et al., 2008, J Neural Eng) | Kim SP, Simeral JD, Hochberg LR, Donoghue JP, Black MJ. Neural control of computer cursor velocity by decoding motor cortical spiking activity in humans with tetraplegia. | J Neural Eng. 2008;5(4):455-476. | https://doi.org/10.1088/1741-2560/5/4/010 | 同行评议原始研究（人体颅内记录） | 仅摘要核验；2 例四肢瘫被试、光标速度解码任务；以指向设备标准指标评价，未以 RMSE 为主指标；仅用于说明任务级指标的实际使用，不能支持任何 RMSE 数值或阈值 |
| 连续解码的相关系数与决定系数（R²） | (Wolpaw & McFarland, 2004, Proc Natl Acad Sci USA) | Wolpaw JR, McFarland DJ. Control of a two-dimensional movement signal by a noninvasive brain-computer interface in humans. | Proc Natl Acad Sci USA. 2004;101(51):17849-17854. | https://doi.org/10.1073/pnas.0403504101 | 同行评议原始研究（人体 EEG） | 仅题录核验；卷期页来自 Crossref 记录，未逐页核对终点定义；支持「以闭环任务完成度为主要终点」的实例，不支持相关系数的统计性质 |
| 连续解码的相关系数与决定系数（R²） | (Combrisson & Jerbi, 2015, J Neurosci Methods) | Combrisson E, Jerbi K. Exceeding chance level by chance: The caveat of theoretical chance levels in brain signal classification and statistical assessment of decoding accuracy. | J Neurosci Methods. 2015;250:126-136. | https://doi.org/10.1016/j.jneumeth.2015.01.010 | 同行评议方法学研究 | 仅题录核验；原文针对离散分类的理论 chance level，本节仅作类比引用，不能据此断言连续解码的基线问题已被该文处理 |
| 连续解码的相关系数与决定系数（R²） | (Varoquaux, 2018, Neuroimage) | Varoquaux G. Cross-validation failure: Small sample sizes lead to large error bars. | Neuroimage. 2018;180:68-77. | https://doi.org/10.1016/j.neuroimage.2017.06.061 | 同行评议方法学评论 | 仅题录核验；讨论对象为神经影像交叉验证，非 BCI 在线闭环；支持「小样本误差棒被低估」，不支持任何 BCI 指标阈值 |
| 均方根误差（RMSE） | (Willmott & Matsuura, 2005, Clim Res) | Willmott CJ, Matsuura K. Advantages of the mean absolute error (MAE) over the root mean square error (RMSE) in assessing average model performance. | Clim Res. 2005;30(2):79-82. | https://doi.org/10.3354/cr030079 | 同行评议方法学（技术札记） | 仅摘要核验（出版社摘要页）；讨论对象为一维维度化误差统计，不涉及多维输出与 BCI；支持「RMSE 随误差离散度变化、MAE 更接近平均误差」，不能支持其「以 MAE 取代 RMSE」的规范主张，也不能给出任何 BCI 阈值 |
| 均方根误差（RMSE） | (Chai & Draxler, 2014, Geosci Model Dev) | Chai T, Draxler RR. Root mean square error (RMSE) or mean absolute error (MAE)? – Arguments against avoiding RMSE in the literature. | Geosci Model Dev. 2014;7(3):1247-1250. | https://doi.org/10.5194/gmd-7-1247-2014 | 同行评议技术札记（开放获取） | 摘要与正文要点核验；论证限于误差近似高斯与距离度量的三角不等式，不涉及时间滞后、多关节角或神经解码；作者明确否认 RMSE 优越性、主张多指标并用，不能支持「RMSE 普遍优于 MAE」 |
| 均方根误差（RMSE） | (Hyndman & Koehler, 2006, Int J Forecast) | Hyndman RJ, Koehler AB. Another look at measures of forecast accuracy. | Int J Forecast. 2006;22(4):679-688. | https://doi.org/10.1016/j.ijforecast.2006.03.001 | 同行评议方法学 | 仅题录核验（出版社屏蔽摘要，Crossref 元数据确认卷期页）；仅支持「尺度依赖型误差不可跨序列比较、需相对度量」，不含 nRMSE 的具体分母定义，故不能作为 nRMSE 定义出处 |
| 均方根误差（RMSE） | (Willett et al., 2021, Nature) | Willett FR, Avansino DT, Hochberg LR, Henderson JM, Shenoy KV. High-performance brain-to-text communication via handwriting. | Nature. 2021;593(7858):249-254. | https://doi.org/10.1038/s41586-021-03506-2 | 同行评议原始研究（n=1） | 仅摘要核验；1 例被试，手写解码以字符错误率为主要口径；仅用于说明连续解码常转为下游离散指标报告，不能支持 RMSE 报告规范或阈值 |
| 连续解码的相关系数与决定系数（R²）；均方根误差（RMSE） | (Wolpaw et al., 2002, Clin Neurophysiol) | Wolpaw JR, Birbaumer N, McFarland DJ, Pfurtscheller G, Vaughan TM. Brain-computer interfaces for communication and control | Clin Neurophysiol, 2002; 113(6): 767-791 | 10.1016/S1388-2457(02)00057-3 | 综述／领域框架文献 | 支持连续解码作为 BCI 输出层评价对象的总体框架；限制：仅核验书目元数据，未取全文，不用于任何数值陈述 |

## 相关节点

- [[TBF-BCI/ZH/知识节点/概念与原理/评价指标与证据概念/C-096 分类与检测指标（准确率、灵敏度、AUC）|C-096 分类与检测指标（准确率、灵敏度、AUC）]]：分类任务的对错判据与阈值无关度量，与本页的连续量回归指标构成互补的两套评价语言。
- [[TBF-BCI/ZH/知识节点/概念与原理/评价指标与证据概念/C-099 交互效率与系统性能指标（ITR、目标获取、延迟、可用时间）|C-099 交互效率与系统性能指标（ITR、目标获取、延迟、可用时间）]]：把速度与准确率合成为单一效率数值；连续解码的 RMSE 常被换算成路径效率后进入这一层。
- [[TBF-BCI/ZH/知识节点/概念与原理/评价指标与证据概念/C-104 沟通输出指标（WER、CER、每分钟正确字符数）|C-104 沟通输出指标（WER、CER、每分钟正确字符数）]]：当连续解码服务于语音合成时，轨迹精度最终要通过字符错误率体现。
- [[TBF-BCI/ZH/知识节点/概念与原理/评价指标与证据概念/C-108 临床与用户结局指标（MCID、ADL、生活质量）|C-108 临床与用户结局指标（MCID、ADL、生活质量）]]：解码指标的改善是否构成使用者可感知的获益，需在这一层判断。
- [[运动想象|运动想象]]：连续解码最常用的非侵入范式来源，其信号的信噪比与可分性直接决定回归精度上限。
- [[TBF-BCI/ZH/知识节点/概念与原理/临床与康复基础/C-085 BCI 主要临床适用人群与功能障碍|C-085 BCI 主要临床适用人群与功能障碍]]：不同人群的残存信号带宽不同，连续解码指标的典型量级因此不能跨人群外推。
- [[TBF-BCI/ZH/知识节点/方法与技术/深度学习与序列解码/M-081 深度解码模型族（EEGNet RNN-TCN Transformer 自监督 基础模型）|M-081 深度解码模型族（EEGNet RNN-TCN Transformer 自监督 基础模型）]]（待建设）
- [[TBF-BCI/ZH/知识节点/方法与技术/传统解码与连续估计/卡尔曼滤波解码|卡尔曼滤波解码]]（待建设）
- [[TBF-BCI/ZH/知识节点/方法与技术/校准、泛化与适应/个体化解码器校准|个体化解码器校准]]（待建设）
- [[TBF-BCI/ZH/知识节点/科学与技术问题/可观测性与可解码性/离线解码能力能否转化为在线控制？|离线解码能力能否转化为在线控制？]]（待建设）
