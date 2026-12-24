---
publish: true
type: concept
title: "交互效率与系统性能指标（ITR、目标获取、延迟、可用时间）"
description: "BCI 中衡量「用起来多快、多稳、多可依赖」的指标族——信息传输率、目标获取时间与任务成功率、Fitts 定律与吞吐量、误触发率与拒绝率、端到端延迟与抖动、系统可用时间与故障率——各自的定义、测量口径、典型量级与报告规范。"
aliases: []
review_status: needs_review
agent: DeepSeek-V4.1-Flash
source: "⟲ 主题对应脑科学森林（2026-12-07 二阶段核对记录，判定与候选见 帮助文档/二阶段⟲重叠核对台账.md；本页已由 DeepSeek-V4.1-Flash 建实，不替换正文）"
---

# 交互效率与系统性能指标（ITR、目标获取、延迟、可用时间）

> **一句话定义：** 交互效率与系统性能指标是把「这套脑机接口好不好用」拆成可测量的若干维度的度量族——信息传输率回答单位时间能传递多少比特，目标获取时间与任务成功率回答完成一次操作要多久、成功多少，Fitts 定律与吞吐量把难度归一化后比较不同任务，误触发率与拒绝率回答系统在用户不想操作时会不会自作主张，端到端延迟与抖动回答系统的响应是否跟得上意图，系统可用时间与故障率回答它能连续用多久 (Wolpaw et al., 2000, IEEE Trans Rehabil Eng；Wolpaw et al., 2002, Clin Neurophysiol)。

## 快速理解

本页六个小节不是六个可互相替代的分数，而是六个**不同问题**的答案。**先问「一次操作有多快」**：若系统是离散选择（拼写、菜单），用信息传输率（information transfer rate, ITR）或目标获取时间；若系统是连续控制（光标、机械臂），用吞吐量。**再问「系统会不会误动作」**：自定节奏（self-paced）系统在任意时刻都要判断用户是否在控制，误触发率与拒绝率是它独有的代价，同步系统可以不报这一项。**再问「响应跟不跟得上」**：延迟决定用户能否做闭环修正，抖动决定用户能否适应。**最后问「能不能长期用」**：可用时间与故障率把实验室里的单次性能换算成日常可依赖程度。

这四问的顺序不能颠倒。原因是一旦系统在真实使用中频繁误触发或经常掉线，前面测得的 ITR 与吞吐量都不再是可实现的数值——它们是在受控条件下测得的**上限**，不是使用中的**期望值**。

本页与相邻页的分工：本页处理**系统级与交互级**度量；判别任务的正确率、灵敏度、特异度、F1 与 AUC 见 `C-096`；连续解码任务的相关系数、R²、RMSE 见 `C-100`；沟通类系统的输出质量（词错误率、每分钟正确字符数）见 `C-104`；临床与用户结局（MCID、ADL、生活质量）见 `C-108`。四族指标量纲不同，不能跨族换算，也不能用其中一族的高分推出另一族的高分。

阅读顺序建议：先读「信息传输率（ITR）」理解「速度 × 准确率」如何被压缩成单一数值及其前提，再读「目标获取时间与任务成功率」理解端到端口径，然后读「Fitts 定律与吞吐量」理解归一化的代价，最后三节（误触发、延迟、可用时间）构成「真实使用条件下指标如何衰减」的一组。

## 信息传输率（ITR）

### 定义

Wolpaw 等 2000 年在首届国际 BCI 会议综述中把信息传输率（information transfer rate, ITR）确立为 BCI 的核心性能度量，单位为 bits/min (Wolpaw et al., 2000, IEEE Trans Rehabil Eng)。它把速度与准确率压缩成单一数值，用以估计使用者每分钟从意图中可靠传出的比特数；该公式的原始出处实为 Wolpaw 等 1998 年的响应验证研究 (Thompson et al., 2014, J Neural Eng)。

其本质是把 BCI 视为有噪离散信道，ITR 即对该信道互信息的估计，因此继承信息论的全部前提，而不是速度乘准确率的经验打分 (Thompson et al., 2014, J Neural Eng)。作为派生量，它也带来可比性缺口：2005 至 2012 年的 72 篇沟通型 BCI 论文共使用了 12 种不同的指标组合 (Thompson et al., 2013, Biomed Eng Online)。

### 计算公式或测量方法

Wolpaw 式写作 B = (1/c)\[log2 N + P log2 P + (1−P) log2((1−P)/(N−1))]，其中 B 为 bits/s，c 为每次选择耗时（秒），N 为可选目标数，P 为正确选择概率 (Thompson et al., 2014, J Neural Eng)。方括号内是每次选择的比特数，乘以 60/c 得 bits/min；P=1 时后两项为零，退化为 log2 N，P=0 按 0·log0=0 的极限处理。

P 落到机会水平 1/N 时方括号并不归零，而趋近 log2(N/(N−1))，N=36 时约 0.04 bits/选择，纯随机系统也能得到非零 ITR。Nykopp 的推广把比特率直接写成输入输出互信息，与上式等价却不必显式估计联合分布，并可在含拒绝态时对所有边缘输入概率取最大互信息定义吞吐量 (Thompson et al., 2013, Biomed Eng Online)；含拒绝态的闭式解在现有检索范围内未见统一取值，须数值计算。

### 典型量级

Wolpaw 等 2002 年综述给出的当时上限为 10–25 bits/min (Wolpaw et al., 2002, Clin Neurophysiol)。SSVEP 拼写器高出一个数量级：40 字符、0.5 s 用户特异刺激的在线系统报告最高 5.32 bits/s，约合 319 bits/min (Chen et al., 2015, Proc Natl Acad Sci U S A)；采用任务相关成分分析的 40 类系统，20 名被试提示引导拼写平均 325.33 ± 38.17 bits/min，10 名被试自由拼写平均 198.67 ± 50.48 bits/min (Nakanishi et al., 2018, IEEE Trans Biomed Eng)。

P300 侧低得多：听觉 P300 拼写器 10 名被试在末次 session 平均约 2 bits/min，机会水平 2.8% (Klobassa et al., 2009, Clin Neurophysiol)。侵入式多以相对值报告，3 名瘫痪被试的皮层内 BCI 吞吐量较既往提高 2.2–4.0 倍，摘要未给绝对值 (Pandarinath et al., 2017, eLife)。还须区分离线与在线：离线常以交叉验证回代预测算 P、以试次窗口算 T，系统性高估，只有在线值代表可用吞吐 (Yuan et al., 2013, J Neural Eng)。

### 影响因素

N 与 T 相互耦合：log2 N 随目标数增长缓慢，扩大菜单若同时拉长选择时间，净收益可能为负。准确率的作用是非线性的，以 N=36 代入，P 由 0.99 降至 0.95 再降至 0.90，每次选择的比特数由 5.04 降到 4.63 再降到 4.19，即 5 个百分点的准确率损失对应约 9.5% 的 ITR 下降。

拒绝态会改变 N 的有效取值并使错误不再均匀分布；训练与疲劳使同一系统跨 session 波动；类别不平衡则使「各目标准确率相同」的假设失效，单一 P 无法概括系统行为，须回到混淆矩阵或直接计算互信息 (Thompson et al., 2014, J Neural Eng)。

### 与其他指标的关系

与分类正确率（C-096）相比，ITR 是准确率与时间的联合函数，只报准确率不含时间维度，无法比较选择时间不同的系统；与目标获取时间（C-102）相比，T 是 ITR 的直接输入，其口径含不含反馈与字符间间隔一变，ITR 即随之改变 (Thompson et al., 2014, J Neural Eng)。

与每分钟正确字符数（C-104）相比，后者是含语言模型与纠错的任务层输出量，ITR 是信道层量；Thompson 等据此把 BCI-AAC 性能分为控制模块、选择增强模块与使用效果三层，跨层数值不可互换 (Thompson et al., 2013, Biomed Eng Online)。ITR 亦不能跨范式比较：P300 的 N 是字符数、SSVEP 的 N 是刺激频率数，T 的起止定义不同，并列 bits/min 排榜并无意义 (Yuan et al., 2013, J Neural Eng)。

### 报告规范

报告 ITR 须同时给出 N 与 c 的测量口径、是否包含反馈呈现与字符间间隔，说明 P 是逐试次、逐序列还是交叉验证回代，标明在线或离线，并给出被试数与每人试次数 (Thompson et al., 2014, J Neural Eng)。清单还包括被试人口学、任务时序图，以及哪些时间段被排除在指标计算之外。

由于 ITR 是派生量，宜并列报告原始准确率与选择时间，便于读者复算；凡与四条假设（无记忆稳定离散信道、目标等概率、各目标准确率相同、错误在其余目标间均匀分布）不符之处应显式声明，实践中系统常违反后两条 (Thompson et al., 2014, J Neural Eng)。该文亦不建议以 ITR 作为参数优化目标，理由是它是理论量，与实测达成性能的跟踪很差。

## 目标获取时间与任务成功率

### 定义

目标获取时间（target acquisition time）指从被试开始尝试选择到目标被系统确认为选中的时长，含决策、信号采集、解码与反馈确认；点对点任务中亦称运动时间（movement time），即光标由一处移到目标所经历的时间 (Sadtler et al., 2015, J Neural Eng)。

起止点口径不同会明显改变数值：起点取目标出现而非开始尝试，就并入提示与准备期；终点取光标进入目标边界而非停留判定完成，就扣掉停留时间。Felton 等以光标出现为起点、光标中心进入目标周界为终点，把 500 ms 停留排除在运动时间之外，但停留仍是判定成功的必要条件 (Felton et al., 2009, J Neural Eng)。

任务成功率是正确选中试次占全部试次的比例，属端到端口径，超时、误触发、中途取消均计为失败；分类准确率只在被截取的有效试次上统计解码输出是否正确。

### 计算公式或测量方法

离散选择范式（拼写矩阵、菜单）按试次计时，成功率等于正确试次数除以总试次数。连续控制范式（光标、机械臂）无天然试次边界，须设定进入目标区域并停留 D 秒作为选中判据，D 直接决定时间与成功率，必须报告。

参照参数：单维任务 7 个难度指数（0.58–3.70 bits）、二维任务 2 个，停留阈值 500 ms，未接触目标超过 15 s 判失败 (Felton et al., 2009, J Neural Eng)；另一项二维光标任务设 8 个外围目标、单试次限时 10 s，超时判未命中 (Wolpaw & McFarland, 2004, Proc Natl Acad Sci U S A)。时间指标应报分布：获取时间非正态时改用秩和检验并报中位数 (Sadtler et al., 2015, J Neural Eng)。

### 典型量级

健康被试的 EEG 二维光标任务中，4 名用户在 10 s 限时内命中率为 89%、70%、78% 与 92%，且随训练会话提高；这是在线闭环结果，通常低于同批数据的离线回代准确率 (Wolpaw & McFarland, 2004, Proc Natl Acad Sci U S A)。

临床用户须连同任务报告：3 名四肢瘫痪受试者用皮层内 BCI 操作未改装平板电脑，完成 7 项日常任务的平均耗时为 15.4、33.5 与 19.8 分钟，属任务级总时长，不可换算成单次获取时间 (Nuyujukian et al., 2018, PLoS One)。单次获取时间在数秒量级，现有检索范围内未见跨研究统一的取值区间。

### 影响因素

目标数量与布局改变时间结构：直接选择把目标数转化为空间密度，目标越多越小则难度指数越高；扫描式把目标数转化为扫描步数，时间近似线性增长。Thompson 等据此区分控制模块的输出级指标与选择增强模块的语义级指标，两级不可混用 (Thompson et al., 2013, Biomed Eng Online)。

反馈延迟越长，被试越依赖预测性调整，路径变长、停留更难满足；缺少撤销机制时，一次误触发即吞掉整个试次。疲劳与学习曲线叠加：成绩随训练会话提升 (Wolpaw & McFarland, 2004, Proc Natl Acad Sci U S A)，练习段取舍会移动均值；会话内信号劣化表现为后段成功率下滑，须分段统计才可见。

### 与其他指标的关系

与信息传输率（ITR）是倒数式关系但不等于倒数：Fitts 框架下吞吐量取运动时间对难度指数回归斜率的倒数，单位为 bits/s (Felton et al., 2009, J Neural Eng)，而 ITR 还含目标数与正确率项，成功率下降会同时压低 ITR。

与吞吐量的区别在归一化：吞吐量把时间除以难度指数，得到与目标大小、距离无关的设备级指标；获取时间保留原始秒数，含具体布局与停留阈值。与准确率的区别在是否含超时与取消：未满足停留的试次若计为失败，成功率即下降 (Sadtler et al., 2015, J Neural Eng)。C-096、C-100 与 C-104 分属不同层级，不可与本页端到端口径互换。

### 报告规范

须报告起止点定义、目标数与布局、停留阈值 D、超时阈值与试次总数；缺任一项，数值都无法与文献对照。还须声明练习段与异常值处理：排除首会话、剔除偏离均值三个标准差以上的离群值会抬高成功率，必须明写 (Felton et al., 2009, J Neural Eng)。

须报分布。只报均值会掩盖长尾：少数极慢试次多来自注意力波动或信号劣化，恰是可用性最差的部分。建议给出中位数、四分位距与超时试次占比，并按试次顺序分段呈现，以暴露会话内漂移。

## Fitts 定律与吞吐量

### 定义

Fitts 定律（Fitts' law）描述指向性动作的运动时间（movement time, MT）如何随目标获取任务的难度线性增长。Fitts 1954 以信息论为类比，把「移动距离 A、目标宽度 W」的任务折算为若干比特，称难度指数（index of difficulty, ID），并假定运动系统以近似恒定速率传输该信息，故 MT 与 ID 成线性关系 (Fitts, 1954, J Exp Psychol)。该定律后被移植到屏幕点选任务，成为评测指点设备的基准模型 (MacKenzie, 1992, Hum Comput Interact)。

吞吐量（throughput, TP）是由此派生的效率指标，定义为 ID 与 MT 之比，单位为比特每秒（bits/s）。它把不同难度下的 MT 折算到同一尺度，使难度设置不同的研究可以横向比较。

### 计算公式或测量方法

原始形式为 MT = a + b·log2(2A/W)，a、b 为拟合常数。MacKenzie 提出 Shannon 形式 ID = log2(A/W + 1)，直接对应 Shannon 信道容量 C = B·log2(S/N + 1) (MacKenzie, 1992, Hum Comput Interact)。Shannon 形式更常用，因为 W 接近或大于 A 时原始式会给出负 ID，破坏难度非负的语义；该形式在 A 趋于 0 时 ID 趋于 0 且恒为正。

TP 的聚合口径有两种，数值不可混用。其一是逐条件求 ID/MT 再取平均，等价于平均 ID 除以平均 MT；其二是把全部试次的 MT 对 ID 回归，取斜率倒数 1/b。前者对各条件等权，后者按试次分布加权，难度间隔不等时结果不同 (Soukoreff & MacKenzie, 2004, Int J Hum Comput Stud)。本文采用第一种。

### 典型量级

手部基准可参考 Fitts 1954 原始数据：16 名被试以 1 盎司触笔做序列敲击，A 取 2、4、8、16 英寸，W 取 0.25、0.5、1、2 英寸，ID 覆盖 1 至 7 比特，平均 MT 391.5 ms，平均 TP 约 10.1 bits/s (MacKenzie, 2018, Handb Hum Comput Interact)。鼠标与触笔在同类任务上的 TP 大致为数 bits/s 至约 10 bits/s。

BCI 侧数值更低且稀少。EEG 驱动二维光标点选时，有研究报告平均命中率 56.8%、平均吞吐量 0.18 bits/s (Nappenfeld & Giefing, 2018, IEEE Int Conf Syst Man Cybern)。两名四肢瘫被试以侵入式皮层接口完成八目标点选，错误率低于 3%，但未给出 bits/s 汇总值 (Kim et al., 2011, IEEE Trans Neural Syst Rehabil Eng)。现有检索范围内，BCI 光标与机械臂控制任务的 TP 未见统一区间，比手部低约一到两个数量级。

### 影响因素

目标宽度 W 的判定直接改变 ID。名义宽度是屏幕尺寸，有效目标宽度 We 由命中分布反推，常用 We = 4.133·SD（SD 为命中点沿运动轴的标准差），或按错误率做离散误差修正；错误率高时 We 大于 W，反之小于 W (MacKenzie, 2018, Handb Hum Comput Interact)。

延迟与抖动改变 MT 的构成。Willett 等指出皮层接口解码器输出含与信号无关的噪声，造成光标基线漂移，被试无法靠放慢或静止消除，于是小目标无论 A/W 比如何都需更长 MT，MT 对 ID 失去对数比例性 (Willett et al., 2017, J Neural Eng)。开环规划者的 MT 主要随 ID 增长，闭环修正者把时间花在末段微调 (Felton et al., 2009, J Neural Eng)。

### 与其他指标的关系

与目标获取时间的关系是归一化。MT 是绝对量，受难度设置、试次结构与停留判定影响；TP = ID/MT 除以该条件难度，得到与难度无关的效率量。故单独报 MT 无法跨研究比较，TP 可以；但 TP 不能反推 MT，除非同时给出 ID。

与信息传输率（information transfer rate, ITR）的区别在于计算路径。ITR 按 Shannon 信道容量从可选目标数与准确率算出，衡量单位时间传递多少决策信息；TP 按运动难度归一化，衡量单位难度消耗多少时间。二者量纲同为 bits/s，含义不同，不可互换，也不能由 ITR 高低推断 TP 高低 (Soukoreff & MacKenzie, 2004, Int J Hum Comput Stud)。

### 报告规范

报告 TP 须给出完整难度设置：A 与 W 的取值、由此得到的 ID 范围，且难度条件不少于三个，否则无法区分斜率与截距。同时报每条件试次数、被试数与试次结构，因序列式中前一试次终点即下一试次起点，MT 切分方式不同。

聚合口径须写明：逐条件 ID/MT 取平均还是取回归斜率倒数，是否使用 We，是否剔除异常试次及标准。只报单一难度下的 MT 无法推出 TP，因缺 ID 这一分母 (Felton et al., 2009, J Neural Eng)。停留判定与超时的计入方式同样须交代，该时间计入与否会显著改变 TP。

## 误触发率与拒绝率

### 定义

异步脑机接口（asynchronous BCI，自定节奏）连续监视脑电，随时判断用户处于有意控制（IC）还是无控制（NC）状态，故须同时约束误触发与漏检；同步接口只在提示后的固定窗内解码，不作此判断 (Mason & Birch, 2000, IEEE Trans Biomed Eng)。

误触发率在异步语境下特指 NC 期的误报，分母是连续时间而非试次数，因 NC 期远长于 IC 期 (Yong et al., 2012, J Neuroeng Rehabil)。拒绝指系统主动输出「无法判定」而不给指令，Lotte 等把自定节奏接口形式化为模式拒绝问题：NC 须被拒绝、IC 须被接受并正确分类 (Lotte et al., 2008, Proc Int Conf Pattern Recognit)；另有文献把被拒绝的误报占原误报总数的比例也称拒绝率 (Song et al., 2022, Front Neurorobot)。

### 计算公式或测量方法

NC 总时长 T 内误触发 N 次，每小时次数即 N/T×60。各系统每秒判决数不同，仅比比例会失真，故用时间归一化误触发率（TNFPR）＝误报比例/100×判决率×60；判决率 8 次/秒、误报比例 0.42% 即 2 次/分钟 (Yong et al., 2012, J Neuroeng Rehabil)。

匹配容差直接决定计数：真阳性窗常取手开关激活前 0.5 s 至后 1.0 s，窗外任何激活计为误触发 (Yong et al., 2012, J Neuroeng Rehabil)；另一类实现用 3 s 窗、50 Hz 步进，任务期检出计真阳性、休息期检出计误触发、冷却期不计 (Song et al., 2022, Front Neurorobot)。误触发能否撤销、撤销是否回算，以及拒绝率采「误报拒绝比例」还是「拒绝态时间占比」，均须写明 (Song et al., 2022, Front Neurorobot)。

### 典型量级

低频异步开关（LF-ASD）离线原型命中率 38%–81%、误报比例 0.3%–11.6% (Mason & Birch, 2000, IEEE Trans Biomed Eng)；在线时 2 名健康被试命中率高于 70%、误报低于 3%，2 名高位脊髓损伤被试为 45%–48% 与低于 1% (Birch et al., 2002, IEEE Trans Neural Syst Rehabil Eng)；汇总值为激活率 73%、误触发错误率 2% (Borisoff et al., 2006, IEEE Trans Neural Syst Rehabil Eng)。

按时间归一化，7 名被试的混合系统在驻留时间（dwell time）0 s 时真阳性率 11.1%、TNFPR 2.0 次/分钟，驻留 1.0 s 时真阳性率 62.8% 而 TNFPR 不变 (Yong et al., 2012, J Neuroeng Rehabil)。8 名健康与 9 名卒中被试在线测试，卒中组误报 13.70%、1.03 次/分钟，健康组约 10% (Song et al., 2022, Front Neurorobot)；融合三类神经现象特征的系统在 4 名健康被试上报告显著提升，摘要未给具体误报值 (Fatourechi et al., 2008, J Neural Eng)。

### 影响因素

阈值最直接：抬高阈值同时压低误触发与命中率，且最优阈值随日间漂移，故有研究在线由操作员实时微调相关系数阈值 (Song et al., 2022, Front Neurorobot)；延长驻留时间把输出限制在注视点停留足够久的时段，亦可压低 NC 期误触发 (Yong et al., 2012, J Neuroeng Rehabil)。

其次是训练集不平衡，NC 段远多于 IC 段，按样本加权会把边界推向 IC 一侧。再次是两态可分性：眼动与肌电伪迹既制造误报，又迫使拒绝策略屏蔽大量数据、缩短可用控制时间 (Yong et al., 2012, J Neuroeng Rehabil)；用感兴趣区外通道拒绝伪运动想象事件可去掉约四分之三误报 (Song et al., 2022, Front Neurorobot)。被试自主抑制能力个体差异明显，现有检索范围内未见统一量化取值。

### 与其他指标的关系

与灵敏度、特异度是同一混淆矩阵的不同投影：NC 段按时间切窗后误触发即假阳性，差别只在分母——分类以试次或窗口计，误触发以时间计，二者须经判决频率桥接而不可直接换算 (Yong et al., 2012, J Neuroeng Rehabil)。

与信息传输率的关系是带宽净损耗：误触发在文本输入中直接选错字符，用户须先撤销再重选，而漏检只需重发一次，故同命中率下误触发高者有效吞吐更低 (Yong et al., 2012, J Neuroeng Rehabil)；与目标获取时间的关系表现为额外的重试开销。拒绝则以降低通信速率换取正确率 (Lotte et al., 2008, Proc Int Conf Pattern Recognit)。

### 报告规范

须报告 NC 总时长、误触发的操作化定义与容差窗起止、冷却期处理、是否允许撤销 (Yong et al., 2012, J Neuroeng Rehabil)；须说明阈值是训练集定死、测试集调优还是在线调整 (Song et al., 2022, Front Neurorobot)；应优先报告每小时或每分钟次数，给比例时附判决频率 (Yong et al., 2012, J Neuroeng Rehabil)。

建议同时报告拒绝率与拒绝之后的正确率并明确口径 (Song et al., 2022, Front Neurorobot; Lotte et al., 2008, Proc Int Conf Pattern Recognit)。其背景是 BCI 领域缺乏统一词汇与共同功能模型 (Mason & Birch, 2003, IEEE Trans Neural Syst Rehabil Eng)。

## 端到端延迟与抖动

### 定义

端到端延迟（end-to-end latency）指神经事件发生到执行器动作呈现之间的总时间，必须分段报告：神经延迟、采集与缓冲、滤波与特征窗、解码计算、通信、执行器响应。只报总量而不分段，问题便无法定位到具体环节 (Wilson et al., 2010, IEEE Trans Biomed Eng)。

解码器「需要多长的信号窗」与「需要多长时间计算」是两个不同的量：前者决定时间分辨率的下限，后者决定处理延迟，二者相加才是响应延迟。抖动（jitter）指延迟的标准差或分位数散布；被试能适应稳定的延迟，却难以补偿随机延迟，闭环中其危害常大于同等幅度的均值延迟 (Turner et al., 2026, Exp Brain Res; Rohde et al., 2014, J Vis)。

### 计算公式或测量方法

系统延迟可写为 L = L 采集 + L 处理 + L 输出：采集段为末次采样数字化到软件可取用，处理段为特征提取与映射完成，输出段为调用输出函数到物理变化实际发生；抖动取同一配置下多次测量所得 L 的标准差 (Wilson et al., 2010, IEEE Trans Biomed Eng)。采样率决定可测的时间分辨率，512 Hz 与 4800 Hz 分别对应约 1.95 ms 与 0.21 ms。

软件时间戳只能覆盖处理段，输出段须借助光电或机械打点，TTL 同步用于对齐刺激时钟与记录时钟；显示器光栅延迟逐行累积，随刺激位置与刷新率变化，需单独标定并校正 (Nagel et al., 2018, J Neurosci Methods)。滤波器群延迟计入处理段，非因果的零相位滤波用到未来样本，只能用于离线分析 (Widmann et al., 2015, J Neurosci Methods)。

### 典型量级

采集段通常不足一个采样：g.USBamp 多数配置小于单采样，g.MOBIlab+ 在 256 Hz、16 通道下为 3.91 ms；处理段随任务上升，二维与三维光标任务峰值 49.63 ms，P300 拼写器 24 ms；输出段 CRT 为 5.06 ms，60 Hz 液晶为 15.22 ± 5.31 ms；块时长抖动 0.46 ms (Wilson et al., 2010, IEEE Trans Biomed Eng)。

离线与在线给出的最优窗长相反：早期离线研究提示 200 至 300 ms 最优，闭环测试中 25 至 50 ms 的短窗一致更好 (Cunningham et al., 2011, J Neurophysiol)。侵入式系统缓冲与平滑环节少，解码延迟更短，代价是输出平滑度；无线传输已在两名四肢瘫被试上达到与有线相当的通信比特率 (Hochberg et al., 2021, IEEE Trans Biomed Eng)。

非侵入式脑电受采样率、窗长与叠加平均限制，端到端延迟通常更高，其统一取值在现有检索范围内未见。

### 影响因素

采样率与块长决定缓冲下限；特征窗长、分类器复杂度、平滑与后处理（卡尔曼滤波、速度阻尼）逐级累加。显示器刷新率与光栅位置带来毫秒级附加偏移，报告时须与算法延迟分开列出 (Nagel et al., 2018, J Neurosci Methods)。

无线链路引入排队与重传抖动，需以误码率与丢包率评估其代价 (Hochberg et al., 2021, IEEE Trans Biomed Eng)。延迟对闭环性能的破坏在短窗条件下被放大，故窗长、计算量与传输方式须一并优化 (Cunningham et al., 2011, J Neurophysiol)。

### 与其他指标的关系

延迟通过压缩有效决策时间进入信息传输率（ITR）的计算 (Wolpaw et al., 2002, Clin Neurophysiol)。目标获取时间直接包含延迟项；在 Fitts 定律框架下延迟对难度指数呈乘性作用，225 ms 滞后使移动时间与错误率分别上升 64% 与 214% (MacKenzie & Ware, 1993, Proc SIGCHI Conf Hum Factors Comput Syst)。

该框架已用于脑机接口目标获取任务，说明延迟经由闭环修正环节降低有效吞吐量 (Felton et al., 2009, J Neural Eng)。分类正确率与连续解码精度的定义见相邻节点，本页不重复。

### 报告规范

必须写明测量点，即从哪一环节量到哪一环节；须同时给出均值与分位数（P50、P95），声明是否包含显示刷新与网络传输、是否已扣除显示器光栅延迟 (Nagel et al., 2018, J Neurosci Methods)。

还须说明抖动是单次会话内标准差还是跨会话变异 (Wilson et al., 2010, IEEE Trans Biomed Eng)。只报平均延迟而不报抖动，会掩盖实际可用性问题。

## 系统可用时间与故障率

### 定义

系统可用时间（uptime）指观测窗口内系统处于可被调用状态的时间比例，故障率指单位时间内不可用事件的频次。脑机接口（BCI）的可用性至少含三层：硬件在线率（电极、放大器、连接）、信号可用率（仍在采集但阻抗漂移、伪迹或电极失效致无法解码的时段）、被试可用率（疲劳或注意力波动使当天无法使用）。层次不明则不同研究的数字无法比较。

长期植入中最常见的落差是硬件仍在而信号已不可用，文献据此把信号中断分为瞬时、可逆、不可逆可补偿与不可逆不可补偿四类 (Dunlap et al., 2020, Front Neurorobot)。

平均无故障时间（MTBF）以大批量同型器件与明确失效判据为前提，而 BCI 被试以个位计、判据随研究而异，直接套用会给出虚假精度。

### 计算公式或测量方法

最简形式为可用时长除以观测总时长，计划外停机是否计入须写明；按会话统计则以可完成任务会话数除以计划会话数，更贴近家用体验。

信号可用率以通道为单位测量：先定有效判据（峰峰值高于 100 µV、信噪比阈值或阻抗区间），再统计合格通道比例随时间的变化 (Hughes et al., 2021, J Neural Eng)，判据不同会显著改变结论。

故障事件宜独立判定：以统计过程控制在解码性能序列上检出突变，再用阻抗谱与原始波形回溯根因，归入三类并记录处理措施 (Dunlap et al., 2020, Front Neurorobot)。

### 典型量级

家用单例中，一例 51 岁肌萎缩侧索硬化（ALS）被试以感觉运动节律电极帽在家独立使用逾 2.5 年，护理者自行准备，准确率全程约 83% 且无显著时间趋势 (Sellers et al., 2010, Amyotroph Lateral Scler)；另一例 73 岁闭锁被试以 P300 绘画系统在家使用逾 14 个月、约 200 次会话、平均单次 81.86 分钟 (Holz et al., 2015, Arch Phys Med Rehabil)。二者均为非穿透式单例。

穿透式方面，27 只猕猴的 78 个硅基阵列记录 0–2104 天、中位 182 天，62 个完全失效、平均失效 332 天，56% 的失效发生在首年 (Barrese et al., 2013, J Neural Eng)；人体犹他阵列 448 次会话逾 5 年，信号质量首年快降后转缓而解码性能仍高 (Colachis et al., 2021, J Neural Eng)；另一例人体记录质量 1500 天内持续下降，微刺激阈值由第 100 天中位 31.5 µA 降至 10.4 µA (Hughes et al., 2021, J Neural Eng)。「性能维持」依赖重校准与通道筛选；以 MTBF 为口径的数值，现有检索范围内未见统一取值。

### 影响因素

电极类型与阻抗稳定性居首：硅基阵列急性机械失效占 48%，其中 83% 源于连接器，生物性失效占 24%，脑膜反应致阵列与脑实质分离占 14.5% (Barrese et al., 2013, J Neural Eng)。

流程亦压缩可用时间：头皮系统每次需佩戴、注导电膏、调阻抗，护理者支持是家用维持的前提 (Sellers et al., 2010, Amyotroph Lateral Scler)；另有约 15%–30% 使用者始终无法获得有效控制 (Vidaurre & Blankertz, 2010, Brain Topogr)，这类「从未可用」须与「可用后失效」分开统计。

### 与其他指标的关系

与信息传输率（ITR）是乘法关系：单位时间 ITR 乘可用时间比例才是日有效通信量；文献中的高 ITR 多来自短时理想会话，若可用率仅五成，日有效通信量即被腰斩。

可用性下降常先表现为误触发与选择错误上升而非停机，与分类正确率族（C-096）、连续解码（C-100）、沟通输出（C-104）的指标在数值上重叠而成因不同，须标注可用状态后解读；证据上，可用性数据多为个案或单臂小样本，不宜与受控试验的性能数字并列 (Wolpaw et al., 2002, Clin Neurophysiol)。

### 报告规范

须报观测总时长与随访起止、可用率定义口径（按时间、按会话或按通道）、失效判定与处理、被试数与脱落原因；只写「成功使用 X 年」而不给期间失效次数与中断时长，会系统性高估可用性。

穿透式阵列应加报有效通道数随时间的曲线与判据阈值 (Colachis et al., 2021, J Neural Eng)；家用系统应报准备时间与单次会话时长分布 (Holz et al., 2015, Arch Phys Med Rehabil)。

## 关键文献与资料

| 归属小节 | 正文引用 | 作者／机构、年份与题名 | 期刊／发布信息 | DOI／稳定链接 | 来源性质 | 主要支持与限制 |
| --- | --- | --- | --- | --- | --- | --- |
| 信息传输率（ITR） | (Wolpaw et al., 2000, IEEE Trans Rehabil Eng) | Wolpaw JR, Birbaumer N, Heetderks WJ, McFarland DJ, Peckham PH, Schalk G, Donchin E, Quatrano LA, Robinson CJ, Vaughan TM，2000，Brain-computer interface technology: a review of the first international meeting | IEEE Trans Rehabil Eng, 8(2):164–173 | 10.1109/tre.2000.847807 | 原始方法学文献（会议综述） | 支持 ITR 作为核心度量的确立与 bits/min 单位；仅题录核验，未读正文，具体表述以 Thompson 等 2014 的转述为准 |
| 信息传输率（ITR） | (Thompson et al., 2014, J Neural Eng) | Thompson DE, Quitadamo LR, Mainardi L, Laghari KUR, Gao S, Kindermans PJ, Simeral JD, Fazel-Rezai R, Matteucci M, Falk TH, Bianchi L, Chestek CA, Huggins JE，2014，Performance measurement for brain–computer or brain–machine interfaces: a tutorial | J Neural Eng, 11(3):035001 | 10.1088/1741-2560/11/3/035001 | 方法学教程（全文核验） | 支持公式形式、四条假设、退化处理、报告清单与「不宜以 ITR 优化性能」的论断；局限为面向通用 BCI，未给出各范式的量级取值 |
| 信息传输率（ITR）；目标获取时间与任务成功率 | (Thompson et al., 2013, Biomed Eng Online) | Thompson DE, Blain-Moraes S, Huggins JE, 2013, Performance assessment in brain-computer interface-based augmentative and alternative communication | Biomed Eng Online, 12:43 | 10.1186/1475-925X-12-43 | 综述与指标审计（部分全文核验） | 支持 72 篇文献 12 种指标组合、Nykopp 互信息等价形式与三级测量框架；含拒绝态的闭式解未给出，故正文标注为待核验 |
| 信息传输率（ITR）；端到端延迟与抖动；与其他指标的关系 | (Wolpaw et al., 2002, Clin Neurophysiol) | Wolpaw JR, Birbaumer N, McFarland DJ, Pfurtscheller G, Vaughan TM. (2002). Brain-computer interfaces for communication and control | Clin Neurophysiol, 113(6): 767–791 | 10.1016/S1388-2457(02)00057-3 | 综述／领域框架文献 | 支持 BCI 作为通信与控制通道的总体框架及证据等级讨论；限制：仅核验书目元数据，未取全文，不用于任何数值陈述 |
| 信息传输率（ITR） | (Chen et al., 2015, Proc Natl Acad Sci U S A) | Chen X, Wang Y, Nakanishi M, Gao X, Jung TP, Gao S，2015，High-speed spelling with a noninvasive brain–computer interface | Proc Natl Acad Sci U S A, 112(44):E6058–E6067 | 10.1073/pnas.1508080112 | 原始实验研究 | 支持 40 字符在线拼写 5.32 bits/s；仅摘要核验，被试数与逐被试分布未核，319 bits/min 为本文换算值 |
| 信息传输率（ITR） | (Nakanishi et al., 2018, IEEE Trans Biomed Eng) | Nakanishi M, Wang Y, Chen X, Wang YT, Gao X, Jung TP，2018，Enhancing detection of SSVEPs for a high-speed brain speller using task-related component analysis | IEEE Trans Biomed Eng, 65(1):104–112 | 10.1109/tbme.2017.2694818 | 原始实验研究 | 支持 20 名被试 325.33 ± 38.17 bits/min 与 10 名被试 198.67 ± 50.48 bits/min；仅摘要核验，T 的口径未核 |
| 信息传输率（ITR） | (Klobassa et al., 2009, Clin Neurophysiol) | Klobassa DS, Vaughan TM, Brunner P, Schwartz NE, Wolpaw JR, Neuper C, Sellers EW，2009，Toward a high-throughput auditory P300-based brain-computer interface | Clin Neurophysiol, 120(7):1252–1261 | 10.1016/j.clinph.2009.04.019 | 原始实验研究 | 支持 10 名被试末次 session 约 2 bits/min 与 2.8% 机会水平；仅摘要核验，session 数与试次数未核 |
| 信息传输率（ITR） | (Pandarinath et al., 2017, eLife) | Pandarinath C, Nuyujukian P, Blabe CH, Sorice BL, Saab J, Willett FR, Hochberg LR, Shenoy KV, Henderson JM，2017，High performance communication by people with paralysis using an intracortical brain-computer interface | eLife, 6:e18554 | 10.7554/elife.18554 | 原始实验研究 | 支持 3 名瘫痪被试、吞吐量提高 2.2–4.0 倍；仅摘要核验，摘要未给绝对 bits/min，故本页不列绝对数值 |
| 信息传输率（ITR） | (Yuan et al., 2013, J Neural Eng) | Yuan P, Gao X, Allison B, Wang Y, Bin G, Gao S，2013，A study of the existing problems of estimating the information transfer rate in online brain–computer interfaces | J Neural Eng, 10(2):026014 | 10.1088/1741-2560/10/2/026014 | 方法学批判性研究 | 支持离线高估与跨范式不可比的判断；仅摘要与题录核验，其提出的修正算法细节未核 |
| 目标获取时间与任务成功率 | (Sadtler et al., 2015, J Neural Eng) | Sadtler PT, Ryu SI, Tyler-Kabara EC, Yu BM, Batista AP, 2015, Brain-computer interface control along instructed paths | J Neural Eng, 12(1):016015 | 10.1088/1741-2560/12/1/016015 | 原始方法学文献 | 支持运动时间与成功率定义、停留要求、非正态分布与中位数报告；限制：恒河猴点对点与路径任务，未给人类临床用户数值，全文核验 |
| 目标获取时间与任务成功率；Fitts 定律与吞吐量；端到端延迟与抖动 | (Felton et al., 2009, J Neural Eng) | Felton EA, Radwin RG, Wilson JA, Williams JC, 2009，Evaluation of a modified Fitts law brain-computer interface target acquisition task in able and motor disabled individuals | J Neural Eng, 6(5), 056002 | 10.1088/1741-2560/6/5/056002 | 原始方法学文献 | 支持 500 ms 停留、15 s 超时、难度指数取值、起止点定义、吞吐量取回归斜率倒数、离群值与首会话剔除；限制：单中心 EEG [[TBF-BCI/ZH/知识节点/概念与原理/神经表征与认知行为/运动想象\|运动想象]]，全文核验（PMC 作者稿） |
| 目标获取时间与任务成功率 | (Wolpaw & McFarland, 2004, Proc Natl Acad Sci U S A) | Wolpaw JR, McFarland DJ, 2004, Control of a two-dimensional movement signal by a noninvasive brain-computer interface in humans | Proc Natl Acad Sci U S A, 101(51):17849-17854 | 10.1073/pnas.0403504101 | 原始研究 | 支持 4 名用户、8 目标、10 s 限时下命中率 89/70/78/92% 及随训练提升；限制：小样本混合人群，仅该任务布局，全文核验 |
| 目标获取时间与任务成功率 | (Nuyujukian et al., 2018, PLoS One) | Nuyujukian P, Albites Sanabria J, Saab J, et al., 2018, Cortical control of a tablet computer by people with paralysis | PLoS One, 13(11):e0204566 | 10.1371/journal.pone.0204566 | 原始研究 | 支持 3 名四肢瘫痪受试者完成 7 项平板任务的平均耗时 15.4/33.5/19.8 分钟；限制：任务级总时长，非单次目标获取时间，全文核验 |
| Fitts 定律与吞吐量 | (Fitts, 1954, J Exp Psychol) | Fitts P M，1954，The information capacity of the human motor system in controlling the amplitude of movement | J Exp Psychol, 47(6), 381–391 | 10.1037/h0055392 | 原始方法学文献 | 支持原始式 MT = a + b·log2(2A/W) 与 ID 的比特定义；限制：任务为触笔往复敲击而非屏幕点选，被试为健全成人 |
| Fitts 定律与吞吐量 | (MacKenzie, 1992, Hum Comput Interact) | MacKenzie I S，1992，Fitts' law as a research and design tool in human-computer interaction | Human-Computer Interaction, 7(1), 91–139 | 10.1207/s15327051hci0701\_3 | 方法学综述 | 支持 Shannon 形式 ID = log2(A/W+1) 的提出与论证、定律向人机交互的移植；限制：以手部指点设备为对象，未涉及神经信号控制 |
| Fitts 定律与吞吐量 | (Soukoreff & MacKenzie, 2004, Int J Hum Comput Stud) | Soukoreff W R、MacKenzie I S，2004，Towards a standard for pointing device evaluation, perspectives on 27 years of Fitts' law research in HCI | International Journal of Human-Computer Studies, 61(6), 751–789 | 10.1016/j.ijhcs.2004.09.001 | 方法学规范文献 | 支持两种 TP 聚合口径的区分与 ISO 9241-9 报告建议；限制：面向指点设备评测，未覆盖 BCI 的停留判定与解码延迟 |
| Fitts 定律与吞吐量 | (MacKenzie, 2018, Handb Hum Comput Interact) | MacKenzie I S，2018，Fitts' law，载 Norman K L、Kirakowski J 编 Handbook of Human-Computer Interaction | Wiley，章节页码未核验 | 10.1002/9781118976005.ch17 | 教材章节／数据二次分析 | 支持 Fitts 1954 数据重分析（16 名被试、平均 MT 391.5 ms、平均 TP 10.10 bits/s）与 We = 4.133·SD；限制：数值为对原始数据的再计算，非新实验 |
| Fitts 定律与吞吐量 | (Nappenfeld & Giefing, 2018, IEEE Int Conf Syst Man Cybern) | Nappenfeld M、Giefing M，2018，Applying Fitts' Law to a Brain-Computer Interface Controlling a 2D Pointing Device | 2018 IEEE International Conference on Systems, Man, and Cybernetics | 10.1109/SMC.2018.00025 | 会议论文 | 支持 EEG 二维光标点选的平均命中率 56.8% 与平均吞吐量 0.18 bits/s；限制：仅摘要核验，被试数与试次数未取到 |
| Fitts 定律与吞吐量 | (Kim et al., 2011, IEEE Trans Neural Syst Rehabil Eng) | Kim S P、Simeral J D、Hochberg L R、Donoghue J P、Friehs G M、Black M J，2011，Point-and-click cursor control with an intracortical neural interface system by humans with tetraplegia | IEEE Trans Neural Syst Rehabil Eng, 19(2), 193–203 | 10.1109/TNSRE.2011.2107750 | 原始实验研究 | 支持两名四肢瘫被试完成八目标点选、错误率低于 3%；限制：仅摘要核验，未报告 bits/s 汇总值，不能用于 TP 量级 |
| Fitts 定律与吞吐量 | (Willett et al., 2017, J Neural Eng) | Willett F R 等，2017，Signal-independent noise in intracortical brain-computer interfaces causes movement time properties inconsistent with Fitts' law | J Neural Eng，卷期页码未核验 | 10.1088/1741-2552/aa5990 | 原始实验研究 | 支持信号无关噪声使 MT 不符 Fitts 定律；限制：两名被试、线性速度解码器，结论外推需谨慎 |
| 定义、典型量级 | (Mason & Birch, 2000, IEEE Trans Biomed Eng) | Mason S G, Birch G E. 2000. A brain-controlled switch for asynchronous control applications | IEEE Trans Biomed Eng, 47(10): 1297–1307 | 10.1109/10.871402 | 原始方法学文献 | 支持异步开关的设计动机与离线命中率 38%–81%、误报 0.3%–11.6%；仅摘要核验，未获全文，容差窗细节未核验 |
| 定义、计算公式或测量方法、典型量级、影响因素、与其他指标的关系、报告规范 | (Yong et al., 2012, J Neuroeng Rehabil) | Yong X, Fatourechi M, Ward R K, Birch G E. 2012. Automatic artefact removal in a self-paced hybrid brain-computer interface system | J Neuroeng Rehabil, 9: 50 | 10.1186/1743-0003-9-50 | 原始方法学文献（开放获取，全文已核验） | 支持 NC 期长于 IC 期、FPR 不宜作汇总指标、TNFPR 定义与 0.42%→2 次/分钟算例、真阳性窗 −0.5 s/+1.0 s、驻留时间与真阳性率对应值、误触发致撤销与重试；限制为 7 名被试的混合系统与伪在线测试 |
| 定义、与其他指标的关系、报告规范 | (Lotte et al., 2008, Proc Int Conf Pattern Recognit) | Lotte F, Mouchere H, Lecuyer A. 2008. Pattern rejection strategies for the design of self-paced EEG-based Brain-Computer Interfaces | Proc Int Conf Pattern Recognit (ICPR 2008), Tampa FL, pp. 1–5 | 10.1109/ICPR.2008.4761454 | 方法学会议论文 | 支持「自定节奏 BCI 即模式拒绝问题、NC 须被拒绝、IC 须被接受并正确分类」的框架；仅题录与摘要核验，全文因站点反爬未获取，未引用其具体数值 |
| 定义、计算公式或测量方法、典型量级、影响因素、报告规范 | (Song et al., 2022, Front Neurorobot) | Song M, Jeong H, Kim J, Jang S-H, Kim J. 2022. An EEG-based asynchronous MI-BCI system to reduce false positives with a small number of channels for neurorehabilitation: A pilot study | Front Neurorobot, 16: 971547 | 10.3389/fnbot.2022.971547 | 原始实验研究（开放获取，全文已核验） | 支持灵敏度/选择度/FP 率/FPM/拒绝率的公式、3 s 窗 50 Hz 步进、在线阈值微调、卒中组 13.70% 与 1.03 次/分钟、健康组约 10%、误报拒绝率约四分之三；限制为单中心试点、样本量小、健康组仅 8 人 |
| 典型量级 | (Birch et al., 2002, IEEE Trans Neural Syst Rehabil Eng) | Birch G E, Bozorgzadeh Z, Mason S G. 2002. Initial on-line evaluations of the LF-ASD brain-computer interface with able-bodied and spinal-cord subjects using imagined voluntary motor potentials | IEEE Trans Neural Syst Rehabil Eng, 10(4): 219–224 | 10.1109/TNSRE.2002.806839 | 原始实验研究 | 支持在线条件下健康被试命中率高于 70%、误报低于 3% 与脊髓损伤被试 45%–48%、低于 1% 的分组差异；仅摘要核验，每组仅 2 名被试 |
| 典型量级 | (Borisoff et al., 2006, IEEE Trans Neural Syst Rehabil Eng) | Borisoff J F, Mason S G, Birch G E. 2006. Brain interface research for asynchronous control applications | IEEE Trans Neural Syst Rehabil Eng, 14(2): 160–164 | 10.1109/TNSRE.2006.875526 | 研究进展报告 | 支持平均激活率 73%、误触发错误率 2% 的汇总值；仅摘要核验，未给出被试数与范式细节 |
| 典型量级 | (Fatourechi et al., 2008, J Neural Eng) | Fatourechi M, Ward R K, Birch G E. 2008. A self-paced brain–computer interface system with a low false positive rate | J Neural Eng, 5(1): 9–23 | 10.1088/1741-2560/5/1/002 | 原始方法学文献 | 支持 4 名健康被试与三类神经现象特征、相对此前系统的显著提升；仅摘要核验，摘要未给出具体误报数值，故正文仅作定性引用 |
| 报告规范 | (Mason & Birch, 2003, IEEE Trans Neural Syst Rehabil Eng) | Mason S G, Birch G E. 2003. A general framework for brain-computer interface design | IEEE Trans Neural Syst Rehabil Eng, 11(1): 70–85 | 10.1109/TNSRE.2003.810426 | 理论框架文献 | 支持 BCI 领域缺乏统一词汇与共同功能模型、需客观比较方法的论断；仅摘要核验，其框架中与「拒绝」相关的具体条款未核验 |
| 端到端延迟与抖动 | (Wilson et al., 2010, IEEE Trans Biomed Eng) | Wilson JA, Mellinger J, Schalk G, Williams J, 2010，A procedure for measuring latencies in brain-computer interfaces | IEEE Trans Biomed Eng, 57(7): 1785–1797 | 10.1109/TBME.2010.2047259 | 原始方法学文献 | 支持延迟三段分解、抖动定义、采样率对应的时间分辨率与各段实测值；全文核验，数值限于其测试的放大器、显示器与任务配置 |
| 端到端延迟与抖动 | (Turner et al., 2026, Exp Brain Res) | Turner LJ, Wiederman SD, O'Rielly JL, Ma-Wyatt A, 2026，The impact of varying cursor latency on visuomotor tracking | Exp Brain Res, 244(6): 105 | 10.1007/s00221-026-07291-0 | 原始实验文献 | 支持延迟可变时补偿受限、次运动重组；仅摘要与引言核验，未取具体被试数与量化结果 |
| 端到端延迟与抖动 | (Rohde et al., 2014, J Vis) | Rohde M, van Dam LCJ, Ernst MO, 2014，Predictability is necessary for closed-loop visual feedback delay adaptation | J Vis, 14(3): 4 | 10.1167/14.3.4 | 原始实验文献 | 支持延迟适应依赖参考信号可预测性、训练延迟为 200 ms；仅摘要核验 |
| 端到端延迟与抖动 | (Nagel et al., 2018, J Neurosci Methods) | Nagel S, Dreher W, Rosenstiel W, Spüler M, 2018，The effect of monitor raster latency on VEPs, ERPs and Brain–Computer Interface performance | J Neurosci Methods, 295: 45–50 | 10.1016/j.jneumeth.2017.11.018 | 原始方法学文献 | 支持光栅延迟随位置与刷新率变化、校正后目标预测误差由 7.98% 降至 4.61%；仅摘要核验，未取显示器型号与实测毫秒值 |
| 端到端延迟与抖动 | (Widmann et al., 2015, J Neurosci Methods) | Widmann A, Schröger E, Maess B, 2015，Digital filter design for electrophysiological data – a practical approach | J Neurosci Methods, 250: 34–46 | 10.1016/j.jneumeth.2014.08.002 | 方法学综述 | 支持滤波器延迟与因果性应作为报告参数；仅摘要核验，未取具体群延迟数值 |
| 端到端延迟与抖动 | (Cunningham et al., 2011, J Neurophysiol) | Cunningham JP, Nuyujukian P, Gilja V, Chestek CA, Ryu SI, Shenoy KV, 2011，A closed-loop human simulator for investigating the role of feedback control in brain-machine interfaces | J Neurophysiol, 105(4): 1932–1949 | 10.1152/jn.00503.2010 | 原始实验文献 | 支持积分窗宽同时决定更新步长与延迟、在线与离线最优窗长相反；全文核验，被试为 9 名健康人加 1 只猕猴 |
| 端到端延迟与抖动 | (Hochberg et al., 2021, IEEE Trans Biomed Eng) | Hochberg LR 等, 2021，Home use of a percutaneous wireless intracortical brain-computer interface by individuals with tetraplegia | IEEE Trans Biomed Eng, 68(7): 2313–2325 | 10.1109/TBME.2021.3069119 | 原始临床研究 | 支持无线与有线配置通信比特率相当、需评估误码率与丢包率；仅摘要核验，被试 2 名，未取延迟毫秒值 |
| 端到端延迟与抖动 | (MacKenzie & Ware, 1993, Proc SIGCHI Conf Hum Factors Comput Syst) | MacKenzie IS, Ware C, 1993，Lag as a determinant of human performance in interactive systems | Proc SIGCHI Conf on Hum Factors in Computing Systems (CHI '93), 488–493 | 10.1145/169059.169431 | 原始实验文献 | 支持 225 ms 滞后使移动时间增 64%、错误率增 214%，滞后对难度指数呈乘性作用；仅摘要核验，非脑机接口被试 |
| 定义 | (Dunlap et al., 2020, Front Neurorobot) | Dunlap CF, Colachis SC, Meyers EC, Bockbrader MA, Friedenberg DA. (2020). Classifying Intracortical Brain-Machine Interface Signal Disruptions Based on System Performance and Applicable Compensatory Strategies: A Review | Front Neurorobot 14:76 | 10.3389/fnbot.2020.558987 | 综述／方法学框架 | 支持信号中断四分类与补偿策略；限制：综述性质，未给出可用率定量口径，仅摘要核验 |
| 计算公式或测量方法 | (Hughes et al., 2021, J Neural Eng) | Hughes CL, Flesher SN, Weiss JM, Downey JE, Boninger M, Collinger JL, Gaunt RA. (2021). Neural stimulation and recording performance in human sensorimotor cortex over 1500 days | J Neural Eng 18(4)，页码未核验 | 10.1088/1741-2552/ac18ad | 原始纵向随访研究 | 支持以峰峰值、信噪比、噪声为通道有效判据的纵向测量；限制：n=1，仅摘要核验 |
| 典型量级 | (Sellers et al., 2010, Amyotroph Lateral Scler) | Sellers EW, Vaughan TM, Wolpaw JR. (2010). A brain-computer interface for long-term independent home use | Amyotroph Lateral Scler 11(5):449–455 | 10.3109/17482961003777470 | 原始个案研究 | 支持家用逾 2.5 年、准确率约 83% 无时间趋势、护理者自行操作；限制：n=1、非穿透式电极，仅摘要核验 |
| 典型量级 | (Holz et al., 2015, Arch Phys Med Rehabil) | Holz EM, Botrel L, Kaufmann T, Kübler A. (2015). Long-term independent brain-computer interface home use improves quality of life of a patient in the locked-in state: a case study | Arch Phys Med Rehabil 96(3 Suppl):S16–S26 | 10.1016/j.apmr.2014.03.035 | 原始个案研究 | 支持家用逾 14 个月、约 200 次会话、平均单次 81.86 分钟；限制：n=1、P300 范式，仅摘要核验 |
| 典型量级 | (Barrese et al., 2013, J Neural Eng) | Barrese JC, Rao N, Paroo K, Triebwasser C, Vargas-Irwin C, Franquemont L, Donoghue JP. (2013). Failure mode analysis of silicon-based intracortical microelectrode arrays in non-human primates | J Neural Eng 10(6):066014 | 10.1088/1741-2560/10/6/066014 | 原始失效模式分析 | 支持 78 阵列、记录 0–2104 天、62 个完全失效、平均失效 332 天、56% 首年失效、机械失效 48%（83% 连接器）、生物性 24%；限制：非人灵长类，人体外推需谨慎，仅摘要核验 |
| 典型量级 | (Colachis et al., 2021, J Neural Eng) | Colachis SC IV, Dunlap CF, Annetta NV, Tamrakar SM, Bockbrader MA, Friedenberg DA. (2021). Long-term intracortical microelectrode array performance in a human: a 5 year retrospective analysis | J Neural Eng 18(4):0460d7 | 10.1088/1741-2552/ac1add | 原始回顾性纵向研究 | 支持 448 次会话逾 5 年、信号质量首年快降后转缓、解码性能仍高；限制：n=1、犹他阵列，仅摘要核验 |
| 影响因素 | (Vidaurre & Blankertz, 2010, Brain Topogr) | Vidaurre C, Blankertz B. (2010). Towards a Cure for BCI Illiteracy | Brain Topogr 23(2):194–198 | 10.1007/s10548-009-0121-6 | 原始方法学研究 | 支持约 15%–30% 用户无法有效控制；限制：健康被试、未涉长期可用性，仅摘要核验 |

## 相关节点

- [[TBF-BCI/ZH/知识节点/概念与原理/评价指标与证据概念/C-096 分类与检测指标（准确率、灵敏度、AUC）|C-096 分类与检测指标（准确率、灵敏度、AUC）]]：判别任务的正确率族；本页的误触发率与拒绝率是同一混淆矩阵在时间维度上的投影，灵敏度与特异度则是其在比例维度上的投影。
- [[TBF-BCI/ZH/知识节点/概念与原理/评价指标与证据概念/C-100 连续解码指标（相关系数、R²、RMSE）|C-100 连续解码指标（相关系数、R²、RMSE）]]：连续控制任务的解码精度族；本页的吞吐量与目标获取时间衡量的是同一批系统的交互效率，二者需同时报告才能区分「解码准」与「用得快」。
- [[TBF-BCI/ZH/知识节点/概念与原理/评价指标与证据概念/C-104 沟通输出指标（WER、CER、每分钟正确字符数）|C-104 沟通输出指标（WER、CER、每分钟正确字符数）]]：沟通类系统的输出质量；每分钟正确字符数是 ITR 在语言任务上的替代口径，两者不可换算。
- [[TBF-BCI/ZH/知识节点/概念与原理/评价指标与证据概念/C-108 临床与用户结局指标（MCID、ADL、生活质量）|C-108 临床与用户结局指标（MCID、ADL、生活质量）]]：临床意义的判断层；本页所有指标都是「系统性能」，不构成临床获益证据。
- [[运动想象|运动想象]]：ITR 与吞吐量最常被报告的非侵入式范式之一；范式不同则 ITR 不可横向比较。
- [[TBF-BCI/ZH/知识节点/概念与原理/临床与康复基础/C-085 BCI 主要临床适用人群与功能障碍|C-085 BCI 主要临床适用人群与功能障碍]]：各人群对「速度、准确、可用」三者的权重不同，本页指标需按人群取舍，不存在通用最优。
