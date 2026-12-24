---
publish: true
type: method
title: "空间滤波与模板特征（CSP/FBCSP/CCA/FBCCA/TRCA/xDAWN）"
description: "六种把多通道脑电投影到少数判别方向上的方法：CSP 与 FBCSP 用于运动想象，CCA 与 FBCCA 用于 SSVEP，TRCA 用于任务相关成分，xDAWN 用于诱发响应增强；共享同一套「用类别结构定义投影」的逻辑。"
aliases: []
review_status: needs_review
agent: DeepSeek-V4.1-Flash
---

# 空间滤波与模板特征（CSP/FBCSP/CCA/FBCCA/TRCA/xDAWN）

> **一句话定义：** 空间滤波把 $C$ 个电极的脑电投影到少数几个空间方向上，使投影后的信号在类别之间差异最大或与模板最相关，从而把「通道数远大于样本数」的原始数据压成可训练的低维特征 (Ramoser et al., 2000, IEEE Trans Biomed Eng)。

## 快速理解

这六种方法看着分散，其实是**同一个思路的六种参数化**：都用数据本身的类别结构（或模板结构）来定义投影方向，而不是用固定的解剖先验。CSP 用两类协方差的同时对角化找方差比最大的方向；FBCSP 把这件事在多个频带上各做一遍再选特征；CCA 不用类别标签，而是找与参考正弦最相关的投影；FBCCA 把 CCA 在子带上重复；TRCA 用试次间的一致性定义投影；xDAWN 用诱发响应的信噪比定义投影。

读这一页时抓住四个问题。第一是**目标函数是什么**：CSP 最大化方差比、CCA 最大化相关系数、TRCA 最大化试次间相关、xDAWN 最大化诱发成分与背景的比值——目标不同，失效条件就不同。第二是**需不需要标签**：CSP、FBCSP、TRCA、xDAWN 需要类别或试次结构，CCA、FBCCA 不需要训练标签（这是 SSVEP 免校准的基础）。第三是**输入输出维度怎么变**：$C$ 通道变成 $2m$ 个 CSP 分量、或变成 1 个相关系数、或变成 $C\times N_t$ 的模板。第四是**样本量够不够**：协方差估计的维度是 $C\times C$，试次数少于通道数时协方差矩阵病态，这是所有这类方法在小样本 BCI 上的共同软肋。

一个容易忽略的共性：这些方法都是**线性且无监督地定义投影、有监督地使用投影**（CCA 除外），所以它们对通道位置、参考方式、滤波参数的依赖极强。换一套电极布置或换一个参考，投影方向就变了，跨被试迁移必须重新估计或做对齐。

阅读路径：做运动想象读第一节与第二节；做 SSVEP 读第三节与第四节；做 ERP 或需要模板匹配读第五节与第六节。

## 共空间模式（CSP）

### 算法原理与目标函数

共空间模式（Common Spatial Patterns, CSP）寻找线性投影 $w$，使一类试次投影后的方差尽量大、另一类尽量小。记两类带通滤波试次的协方差均值为 $C_1$、$C_2$，目标写成 $\max_w \frac{w^T C_1 w}{w^T C_2 w}$，驻点满足广义特征值问题 $C_1 w = \lambda C_2 w$，特征值 $\lambda$ 即两类投影方差之比；等价实现是先对 $C_1 + C_2$ 白化、再对白化后的 $C_1$ 做特征分解，即把两个协方差同时对角化，该构造见统计模式识别专著 (Fukunaga, 1990, Academic Press)。$C$ 个方向中只有两端有用：中间分量的特征值接近 1，两类方差相当、判别信息少而噪声占比高；取前 $m$ 与后 $m$ 个即得 $2m$ 个判别分量。CSP 优化的是方差比而非分类错误率，二者联系是间接的，两类情形下它最大化的是分量与类别标签间互信息的一个近似 (Grosse-Wentrup & Buss, 2008, IEEE Trans Biomed Eng)。

### 输入输出维度

输入为分段后的试次矩阵 $X \in \mathbb{R}^{C \times N_t}$，$C$ 为电极通道数、$N_t$ 为带通滤波后的时间点数；逐试次估计 $C \times C$ 空间协方差，再按类别平均得 $C_1$ 与 $C_2$。输出为 $C$ 个投影方向，实践只取两端各 $m$ 个、共 $2m$ 个分量，投影后对每个分量取对数方差 $\log \mathrm{var}(w_i^T X)$，组成 $2m$ 维特征送入分类器。$m$ 常取 1 到 3，即把数十个通道压成 2 到 6 维。这一压缩是 CSP 在少试次下仍可训练的原因，代价是两端之外的方向被整体丢弃，若判别信息恰落在中间特征值区段便取不出来。

### 训练与预测流程

流程依次为带通滤波 (运动想象常用 8–30 Hz，或更窄的 μ 与 β 子带)、按事件标记分段、逐试次估计协方差 $XX^T$ 并除以迹 $\mathrm{tr}(XX^T)$ 归一化、按类别平均、广义特征分解、取两端 $2m$ 个分量、对数方差特征、线性判别分析 (Linear Discriminant Analysis, LDA)。除以迹消除试次间整体幅度差异，否则功率偏高的试次会主导类别均值。正则化同样必要，收缩 $C_i \leftarrow (1-\gamma) C_i + \gamma \nu I$ 把病态协方差朝良态拉回，是试次数接近通道数时不崩的关键 (Blankertz et al., 2008, IEEE Signal Process Mag; Lotte & Guan, 2011, IEEE Trans Biomed Eng)。预测时投影固定，新试次只做同样的滤波、分段、投影与对数方差，故滤波参数、参考电极与通道顺序必须与训练一致。

### 适用范式

CSP 最早用于左手与右手运动想象的单试次判别，三名被试的离线正确率分别为 90.8%、92.7% 与 99.7%，此后成为运动想象脑机接口的基线方法 (Ramoser et al., 2000, IEEE Trans Rehabil Eng)。其思想源头是临床脑电中用共同空间模式分离异常成分、再按成分重建并作地形定位的工作 (Koles, 1991, Electroencephalogr Clin Neurophysiol)，因此也用于临床脑电中异常成分的提取与源定位。运动执行与运动想象共享 μ 与 β 节律的事件相关去同步机制，同一流程可直接套用。二分类是它最自然的设定；多类问题可拆成若干 one-vs-rest 二分类再投票，或对各类协方差作联合近似对角化并挑选互信息最大的分量，后者在 BCI Competition IIIa 上相对启发式多类 CSP 把平均正确率提高了 23.4% (Grosse-Wentrup & Buss, 2008, IEEE Trans Biomed Eng)。

### 已知局限与失效条件

协方差是 $C \times C$ 矩阵，每类试次数少于通道数时估计严重病态、特征向量对扰动极不稳定，须收缩正则化或先做通道降维 (Lotte & Guan, 2011, IEEE Trans Biomed Eng)。协方差是二次型，一个幅值偏大的坏试次 (眼动、肌电、电极脱落) 即可主导类别平均并把投影方向翻转，试次筛选与伪迹剔除不可省略。它还对频带与通道配置敏感，通带移动、参考改变或电极位置偏移都会改变协方差结构，投影随之失效，跨被试不能直接迁移。多类扩展依赖对角化近似，类别数增加时稳定性下降；CSP 特征对信号性质变化不具不变性，而脑电本身非平稳，电极伪迹、肌电与任务投入的变化都会使协方差漂移，长时程使用需周期性重估投影，或将 CSP 正则化到平稳子空间 (Samek et al., 2012, J Neural Eng)。

## 滤波器组共空间模式（FBCSP）

### 算法原理与目标函数

滤波器组共空间模式（filter bank common spatial pattern, FBCSP）把 CSP 的单次带通与投影扩展为在多个子带上各做一次再汇合筛选。依据是事件相关去同步与同步（ERD/ERS）在频域上分布不均，可分信息落在不同频段且峰值位置有个体差异 (Pfurtscheller, 1999, Clin Neurophysiol)，故不存在对所有被试都最优的带通区间 (Ang, 2012, Front Neurosci)。它以因果切比雪夫 II 型滤波器组取代单一带通，取 9 个带宽 4 Hz 的相邻子带覆盖 4–40 Hz，逐子带求解 $W_b=\mathrm{eig}(S_1^b,\,S_1^b+S_2^b)$，取两端各 $m$ 个特征向量构成投影，每子带产出 $2m$ 维对数方差特征 (Ang, 2012, Front Neurosci)；再逐维计算与标签的互信息（mutual information），降序保留前 $k$ 维 (Ang, 2012, Pattern Recognit)。目标函数分两段：段内最大化一类相对另一类的投影方差比，段间最大化所选维与标签的互信息。

### 输入输出维度

输入与 CSP 相同：按试次切分的「试次 × 通道 × 采样点」张量并附类别标签，FBCSP 不改动输入，只改动其后的处理链。输出分两级。候选池维度为 $B\times 2m$，$B$ 为子带数、$m$ 为每子带保留的空间模式对数；原文在 2a 取 $B=9$、$m=2$ 得 36 维，在 2b 取 $m=1$ 得 18 维 (Ang, 2012, Front Neurosci)。选择后取前 $k=4$ 维，又因空间模式成对出现、选中一维时配对维一并纳入，最终维数 $d$ 落在 4 至 8 之间 (Ang, 2012, Front Neurosci)。这是先扩张再选择的结构，与 CSP 直接给出定维输出不同：FBCSP 先造过完备的频带—空间字典，再由标签挑出稀疏子集。

### 训练与预测流程

链条为带通滤波器组、逐子带 CSP、逐子带对数方差、互信息排序与选择、分类器。前三步是确定性变换，第四步是唯一依赖标签评价的环节；原文以朴素贝叶斯 Parzen 窗（NBPW）分类，并把互信息选择限制在交叉验证的训练折内 (Ang, 2012, Front Neurosci)。预测须复用训练阶段冻结的两组参数：各子带投影矩阵与选中特征下标；若推理时重新估计子带或重排互信息，训练与推理即不一致。最易出错的是选择的位置：先在全体样本上算互信息再划分折，测试折标签已通过「哪些维被保留」泄漏进模型，交叉验证精度被系统性高估；原文交叉验证确实高于官方评估集（2a 上 one-versus-rest 平均 kappa 0.663 对 0.569），落差中既有评估集难度差异，也提示嵌套选择在实现中易被简化 (Ang, 2012, Front Neurosci)。

### 适用范式

主要适用面是运动想象与运动执行引发的感觉运动节律调制，要求被试在提示后数百毫秒至数秒内产生可重复的 ERD/ERS，原文使用提示后 0.5–2.5 s 时间窗 (Ang, 2012, Front Neurosci)。它在 BCI Competition IV 数据集 2a（四类运动想象）与 2b（两类）上作经典基线，多类情形通过一对一、成对或决策树式分解把二类 CSP 推广到多类 (Ang, 2012, Front Neurosci)；该数据集的任务定义与官方评测流程见竞赛报告 (Tangermann, 2012, Front Neurosci)。流程由带通、协方差、特征分解与互信息等可解释算子组成，故常作深度模型的对照参照，EEGNet 原文即引用其竞赛基线结果 (Lawhern, 2018, J Neural Eng)。边界在标签：每类需足够试次估计子带协方差，无标签或试次极少时不适用。

### 已知局限与失效条件

子带数与带宽是超参数：原文虽称其他滤波器组配置同样有效，但 9 子带、4 Hz 带宽是按频率响应稳定性与 4–40 Hz 覆盖范围选定的，并非各数据集最优解 (Ang, 2012, Front Neurosci)。特征选择位置最易引入泄漏，交叉验证内外的落差原文已可见 (Ang, 2012, Front Neurosci)。计算量随子带数线性增长，每子带都要独立估计协方差并做一次广义特征分解。通道数或采样率偏低时，可用空间维度与子带可分分辨率同时下降，扩张收益随之收缩；此条由流程结构推出，现有检索范围内未见针对该条件的系统量化。对个体峰值频率（IAF）偏移的鲁棒性缺直接证据：以 PubMed 与 Crossref 检索 individual alpha frequency 与 filter bank common spatial pattern 的组合，未获针对 FBCSP 子带个体化的系统比较；按 IAF 定制子带在原理上更贴合个体节律，但需额外校准，净收益在现有检索范围内未见系统量化。

## 典型相关分析（CCA）

### 算法原理与目标函数

典型相关分析（canonical correlation analysis, CCA）由 Hotelling 提出，用于刻画两组变量间的多元相关：各取一个线性组合，使两个组合的皮尔逊相关系数最大 (Hotelling, 1936, Biometrika)。设脑电 $X\in\mathbb{R}^{C\times N_t}$ 与参考信号 $Y\in\mathbb{R}^{2N_h\times N_t}$ 按列对应同一时刻并已去均值，$C_{xx}$、$C_{yy}$、$C_{xy}$ 为相应的协方差与互协方差，目标即 $\max_{w_x,w_y} w_x^{T}C_{xy}w_y/\sqrt{w_x^{T}C_{xx}w_x\cdot w_y^{T}C_{yy}w_y}$。该比值对权向量的尺度不变，解归结为广义特征值问题 $C_{xy}C_{yy}^{-1}C_{yx}w_x=\lambda^{2}C_{xx}w_x$，最大特征值即最大典型相关系数的平方 $\rho^{2}$。用于 SSVEP 时 $Y$ 并非实测数据，而是按候选频率 $f_k$ 及各次谐波解析构造的正弦与余弦序列，CCA 因而把「脑电中是否存在该频率的窄带成分」转换为「脑电与这组正弦基的相关有多强」 (Lin et al., 2006, IEEE Trans Biomed Eng)。

### 输入输出维度

$X$ 的维度为 $C\times N_t$，$C$ 是参与计算的电极数、$N_t$ 是该段数据的采样点数；$Y$ 的维度为 $2N_h\times N_t$，$N_h$ 是谐波数，每阶谐波占两行（$\sin 2\pi h f_k t$ 与 $\cos 2\pi h f_k t$），故行数为谐波数的两倍。一次分解给出一对投影与一个标量 $\rho$，而识别只需要标量：对第 $k$ 个候选频率构造 $Y_k$ 单独求解，得 $\rho_k$，判定为 $\hat{k}=\arg\max_k\rho_k$。此处须强调，每个候选频率都要各算一次，$K$ 个目标对应 $K$ 次独立的广义特征值分解，$Y_k$ 不同则 $w_x$ 亦不同，计算量随目标数线性增长，而不是一次分解同时给出全部频率的得分。

### 训练与预测流程

标准 CCA 没有训练阶段：$Y_k$ 由 $f_k$ 与 $N_h$ 解析生成，无需任何被试数据拟合参数，这是 SSVEP 免校准（calibration-free）检测的基础，也使标准 CCA 成为各类校准型扩展方法的对照基线 (Nakanishi et al., 2015, PLoS One)。预测流程是截取刺激后长度 $N_t$ 的数据段并去均值，对每个候选频率构造 $Y_k$、解一次广义特征值问题、取最大典型相关系数，再取 $\arg\max$；若最大值低于阈值则拒识，阈值一般由离线空试次的 $\rho$ 分布确定。Bin 等据此实现六目标在线系统，枕顶区九个导联、2 s 窗长、一阶谐波，12 名被试平均正确率 95.3%、信息传输率约 58 bit/min (Bin et al., 2009, J Neural Eng)。若需检验 $\rho_k$ 是否显著，统计上常用 Bartlett 近似 (Bartlett, 1941, Biometrika)，本页不展开其形式与适用条件。

### 适用范式

适用面取决于能否写出解析参考信号。最主要的是稳态视觉诱发电位（steady-state visual evoked potential, SSVEP）：刺激以固定频率闪烁，枕区脑电在该频率及谐波上出现窄带响应，把每个候选频率写成参考信号即可判别注视目标，典型任务是字符拼写器与光标控制 (Lin et al., 2006, IEEE Trans Biomed Eng; Bin et al., 2009, J Neural Eng)。同一逻辑可平移到听觉通道：以调制频率构造参考信号，用 CCA 估计听觉稳态反应（auditory steady-state response, ASSR）的强度，已有研究在 37 Hz 刺激下用 CCA 提取 ASSR 成分并分解其幅度与频率调制 (Lee et al., 2022, J Clin Med)，也有工作以基于 CCA 的方法比较帕金森病丘脑底核深部脑刺激开、关条件下的 ASSR 强度 (Pirenne et al., 2025, Int J Neural Syst)；后两例中 CCA 是单频率成分的强度估计工具，而非多目标分类器。

### 已知局限与失效条件

局限首先来自 $N_h$ 与 $N_t$ 的取舍：$N_t$ 越长相关估计越稳，但判决延迟增加、信息传输率下降；$N_h$ 增大会引入更多待估参数并抬高过拟合风险，高阶谐波信噪比又普遍偏低；Bin 等用离线数据扫描窗长与谐波数后，在线系统采用的是一阶谐波配 2 s 窗长 (Bin et al., 2009, J Neural Eng)。其次是频率分辨率：候选频率间隔越近，正弦基之间相关性越高，$\rho_k$ 曲线越平坦，判别越困难，目标数因而受限于刺激频率的可分间隔。第三是相位：标准 CCA 不对参考相位施加约束，判别量对相位差不敏感，在相位信息可稳定利用时不如引入个体模板的方法，系统比较显示加入校准数据的模板型 CCA 明显优于标准 CCA (Nakanishi et al., 2015, PLoS One)。第四是背景脑电的非白性：自发脑电干扰直接恶化检测性能 (Nakanishi et al., 2015, PLoS One)，且显著性推断假设观测独立同分布，实际脑电的时间相关性使 $\rho$ 的经验分布偏离理论分布。第五是被试间差异：标准 CCA 不含个体信息，加入校准数据即显著提升，可见个体差异是其性能瓶颈 (Nakanishi et al., 2015, PLoS One)。

## 滤波器组典型相关分析（FBCCA）

### 算法原理与目标函数

FBCCA（filter bank canonical correlation analysis，滤波器组典型相关分析）把标准 CCA（canonical correlation analysis，典型相关分析）在滤波器组产生的 $N$ 个子带上各执行一次，再把各子带的相关系数融合成一个判别分数。设候选频率为 $f_k$，参考信号取基频与前 $N_h$ 次谐波的正余弦对 $\mathbf{Y}_k$，第 $n$ 个子带滤波后的脑电为 $\mathbf{X}^{(n)}$，CCA 在该子带上给出最大典型相关系数 $\rho_k^{(n)}$；FBCCA 的判别分数为 $\tilde\rho_k=\sum_{n=1}^{N} w_n\left(\rho_k^{(n)}\right)^2$，权重 $w_n=n^{-1.25}+0.25$ 随子带序号 $n$（自 1 起）单调递减。这样加权的依据是稳态视觉诱发电位（steady-state visual evoked potential, SSVEP）的能量集中在基频与低次谐波、高次谐波的信噪比明显更低，因此按序号压低高频子带的贡献比等权平均更稳 (Chen et al., 2015, J Neural Eng)。滤波器组是一组通带上限固定为 90 Hz、下限自 6 Hz 起逐级递增的带通滤波器；原文比较了等带宽划分、按单个谐波频带划分、覆盖多个谐波频带三种设计，第三种在 40 目标拼写器上表现最好 (Chen et al., 2015, J Neural Eng)。需要说明的是，融合式在文献中多写作对 $\rho$ 取平方的加权和，而公开参考实现直接对 $\rho$ 线性加权，两种写法排序接近但不等价 (Nakanishi, 2017, TRCA-SSVEP 参考实现)。

### 输入输出维度

输入与 CCA 相同，是一段 $C$ 通道、$N_s$ 个采样点的单试次脑电 $\mathbf{X}\in\mathbb{R}^{C\times N_s}$，以及一组 $N_f$ 个候选频率；区别在于 $\mathbf{X}$ 必须先通过 $N$ 个子带滤波器，得到 $N$ 个同维度的副本，实际参与相关分析的数据量因此是 CCA 的 $N$ 倍。参考信号维度为 $2N_h\times N_s$，$N_h$ 为谐波数。输出是一个长度为 $N_f$ 的分数向量，每个候选频率对应一个标量 $\tilde\rho_k$，判定规则为 $\hat k=\arg\max_{k}\tilde\rho_k$。与 CCA 一样，这个分数不是概率，跨试次比较或做拒识判定时需要额外归一化或设定阈值，否则无法直接当作置信度使用。

### 训练与预测流程

FBCCA 不需要训练标签，也没有任何拟合步骤：预测时对每个候选频率与每个子带各解一次 CCA 广义特征值问题得到 $\rho_k^{(n)}$，再按上式加权求和、取最大者作为输出，被试无需提供校准数据即可直接解码，这正是它成为 SSVEP 免校准基线的原因 (Chen et al., 2015, J Neural Eng)。代价是计算量随子带数线性增长，为单次 CCA 的 $N$ 倍；工程上通常让所有候选频率共享同一份子带滤波结果，并把子带数与谐波数控制在个位数，公开参考实现默认取 5 个子带、3 次谐波 (Nakanishi, 2017, TRCA-SSVEP 参考实现)。该流程在 40 目标频率编码拼写器上的在线结果为约 33.3 字符/分钟、平均信息传输率 151.18 ± 20.34 bits/min (Chen et al., 2015, J Neural Eng)。

### 适用范式

适用范式是 SSVEP。在 40 个目标、8–15.8 Hz 频率编码的拼写任务上，FBCCA 的分类正确率与信息传输率均显著高于标准 CCA，增益来自把基频与谐波成分显式拆到不同子带分别利用 (Chen et al., 2015, J Neural Eng)。这类增益在高目标数、短刺激窗的场景最有价值：同期的高速拼写研究已把单次刺激压到 0.5 s、目标数推到 40 个，靠的是频率与相位的精细编码配合个体校准，而 FBCCA 提供的是同一目标数下不依赖校准的对照方案 (Chen et al., 2015, Proc Natl Acad Sci U S A)。因此它常被用作 SSVEP 免校准方法的下限基准，也是新方法报告增益时的默认比较对象 (Nakanishi et al., 2018, IEEE Trans Biomed Eng)。

### 已知局限与失效条件

子带数量、子带边界与权重公式都是经验设定，$w_n=n^{-1.25}+0.25$ 是在 8–15.8 Hz 刺激、特定采样率与滤波器阶数下确定的，换成高频 SSVEP 或改变采样率后不保证最优；滤波器组下限自 6 Hz 起，低于 6 Hz 的成分完全不参与判别。计算量随子带数线性增长，在线系统里子带一多就挤占延迟预算。与需要被试数据的 TRCA（task-related component analysis，任务相关成分分析）相比，FBCCA 在极短数据窗下仍有差距：同一 40 类数据集上 TRCA 显著优于扩展 CCA 方法，在线拼写的信息传输率达到 325.33 ± 38.17 bits/min (Nakanishi et al., 2018, IEEE Trans Biomed Eng)。按被试微调子带划分或权重虽有收益，但公开报道的幅度有限，且会牺牲免校准这一主要优势。

## 任务相关成分分析（TRCA）

### 算法原理与目标函数

任务相关成分分析（task-related component analysis, TRCA）把「任务相关」定义为跨试次可重复的成分：同类任务的各试次中与刺激锁时的成分彼此一致，背景脑电与环境噪声则不一致。据此求解空间滤波器 $w$，使投影信号 $y(t)=w^{T}x(t)$ 的试次间协方差之和最大、投影总方差归一，目标函数为 $\max_{w} \frac{w^{T}Sw}{w^{T}Qw}$，其中 $S$ 由同类全部试次对的互协方差累加而成，$Q$ 由该类试次拼接后的协方差给出；解为广义特征值问题 $Sw=\lambda Qw$，按特征值降序即得按试次间一致性排序的成分，特征值本身即一致性度量 (Tanaka et al., 2013, Neuroimage)。原文用生成模型说明其含义：观测信号是任务成分与非任务成分的线性混合，理想滤波器令前者系数和为 1、后者为 0，故一次 $Q^{-1}S$ 的特征分解即可给出全部 $C$ 个成分 (Nakanishi et al., 2018, IEEE Trans Biomed Eng)。

### 输入输出维度

输入是每个类别的一组校准试次，每类构成 $C\times N_{t}$ 的数据，$C$ 为电极数、$N_{t}$ 为时间点数，共 $N_{h}$ 个试次、$K$ 个类别。输出为每类一组空间滤波器（取前几个特征向量，构成 $C\times n$ 的投影矩阵），以及该类试次投影后逐点平均的模板（$n\times N_{t}$）。预测时每类各算一个相关系数并取最大者，维度由「电极×时间」压到「成分×时间」，再由 $K$ 个相关系数塌缩为一个类别标签；模板数与类别数相等 (Nakanishi et al., 2018, IEEE Trans Biomed Eng)。

### 训练与预测流程

带通滤波（SSVEP 常用 7–90 Hz 零相位滤波）、分段与降采样之后，把同类试次归入一个集合，由试次对构造 $S$、由拼接试次构造 $Q$，对 $Q^{-1}S$ 作特征分解取前若干特征向量作为滤波器，再把该类试次投影后逐点平均得到模板。预测时测试试次经同一滤波器投影，与该类模板逐点计算 Pearson 相关；SSVEP 的具体实现还对测试信号作多子带分解，重复投影与相关计算，再以保号平方与子带权重 $a(m)=m^{-1.25}+0.25$ 集成为判别量并取最大 (Nakanishi et al., 2018, IEEE Trans Biomed Eng)。各类别独立求解，不共享滤波器。

### 适用范式

典型范式是稳态视觉诱发电位（steady-state visual evoked potential, SSVEP）拼写器，尤其适合校准预算紧、每目标仅少量试次的场景：原文在 40 目标、12 名被试的离线数据与 20 人的在线拼写中验证，cue-guided 条件报告 325.33±38.17 bits/min，离线显著优于基于个体模板的扩展 CCA (Nakanishi et al., 2018, IEEE Trans Biomed Eng)。凡具重复试次结构的诱发范式原则上可套用同一形式，如 P300 与听觉稳态响应，前提是同类试次存在稳定的锁时成分，此点在现有检索范围内未见 EEG 原始验证。与滤波器组典型相关分析（filter bank canonical correlation analysis, FBCCA）相比，差别主要在校准：FBCCA 使用正弦参考信号、无需任何被试数据 (Chen et al., 2015, J Neural Eng)，而 TRCA 的增益以校准试次为前提；未见二者在统一数据长度下逐点对比的原始表格，故此处只作方向性判断。

### 已知局限与失效条件

首要限制是需要校准：每类至少若干试次才能估出稳定的 $S$，某类无试次则 $S$ 无从构造，方法退化为不使用个体模板的 CCA 类方法。其次，一致性假设对相位与潜伏期漂移敏感，SSVEP 相位受刺激呈现与屏幕刷新同步影响、P300 潜伏期受注意波动影响，漂移会同时削弱 $S$ 的非对角结构与模板匹配度。第三，模板绑定被试与记录条件（电极位置、阻抗、参考方式），跨时段或跨设备使用需重估。第四，多类别时逐类求解并保存模板，计算与存储随类别数线性增长。第五，$Q$ 的可逆性依赖试次数与采样点数之比，试次少而采样点多时病态，需正则化或先降维；且 TRCA 假定非任务成分在试次间不相关，这一假设强于 CCA 仅要求参考信号与观测信号相关的假设，背景噪声含共模成分时该假设不成立 (Tanaka et al., 2013, Neuroimage)。

## xDAWN 空间滤波

### 算法原理与目标函数

xDAWN 把诱发响应（event-related potential, ERP）的增强写成一个空间滤波器的优化问题。给定 $C$ 个电极的观测 $X$ 与已知的刺激时刻，先按锁时对齐求平均得到诱发响应模板 $\hat{P}$，再求投影方向 $w$ 使模板功率与全部信号功率之比最大，即 $\max_w \frac{w^T \hat{P} w}{w^T X X^T w}$，其中 $\hat{P}$ 为模板的协方差矩阵、$X X^T$ 为背景脑电的协方差。该比值问题的解是广义特征值问题 $\hat{P} w = \lambda X X^T w$ 的特征向量，按特征值降序取前若干个方向即得滤波器组；理论分析表明这组滤波器最大化的是信号与信号加噪声之比（signal-to-signal-plus-noise ratio, SSNR），并可据此写出闭式表达 (Rivet et al., 2011, Proc EUSIPCO)。就数学形式而言，它与共空间模式（common spatial pattern, CSP）同属广义特征值问题，区别在目标量：CSP 比较两类协方差之比，xDAWN 比较诱发成分与总功率之比，二者在单试次 ERP 检测中常被并列作为候选的预处理方案 (Cecotti et al., 2014, IEEE Trans Neural Netw Learn Syst)。

### 输入输出维度

输入是连续或已分段的多通道数据加刺激事件标记：连续形式为 $C\times T$ 的矩阵，分段形式为 $N_s$ 个试次、每试次 $C$ 通道 $N_t$ 个采样点的三阶张量，标记用于切出锁时分段，并在需要区分目标与非目标时给出类别。输出是若干组 $C\times K$ 的投影方向，$K$ 为保留的成分数，实现中默认取 4 (pyRiemann developers, 2026, pyRiemann Docs)，投影后维度由 $(N_s, C, N_t)$ 降为 $(N_s, K, N_t)$。这些虚拟电极上的增强 ERP 可沿时间轴拼接成特征向量，也可直接估计 $K\times K$ 的协方差送入黎曼分类器；公开实现里常见的取法是只保留 2 个滤波器，再在时间轴上做 4 倍降采样，得到 64 维特征 (Barachant & Congedo, 2014, arXiv)。

### 训练与预测流程

训练分四步：按刺激时刻切段，按类别对齐平均得到模板，用全部试次与采样点估计背景协方差，再解广义特征值问题取前 $K$ 个特征向量作为固定投影。投影之后才引入判别器，常用带收缩协方差估计的线性判别分析，也有把投影后的分段重新估计协方差、在流形上做最小距离分类的做法 (Barachant & Congedo, 2014, arXiv)。预测阶段不更新投影，只对新试次重复同样的分段与投影，因此在线开销集中在一个线性变换上。这一流程对事件标记的依赖是结构性的：模板完全由标记定义，标记错位会直接写进 $\hat{P}$；原始论文把滤波器估计本身定位为无监督步骤，只用锁时信息而不要求试次标签 (Rivet et al., 2009, IEEE Trans Biomed Eng)。

### 适用范式

最典型的用法是 P300 拼写器，xDAWN 正是在该范式中被提出并验证，配合贝叶斯线性判别分析在三名被试上取得可用精度 (Rivet et al., 2009, IEEE Trans Biomed Eng)。原则上任何有明确刺激锁时的 ERP 范式都可套用，例如工作记忆 Sternberg 任务的单试次 ERP 分类，保留 1 至 2 个虚拟电极即可显著改善心理负荷判别 (Roy et al., 2015, IEEE EMBS Conf Neural Eng)。更常见的角色是预处理而非终点：先用它把 $C$ 维压到少数几维并抑制背景活动，再在投影空间上做黎曼几何分类，这条组合被用于免校准的 P300 脑机接口 (Barachant & Congedo, 2014, arXiv)。传感器选择是其衍生用途，理论分析显示从 32 导联中挑出 8 个可把精度损失控制在 2% 以内 (Rivet et al., 2011, Proc EUSIPCO)。

### 已知局限与失效条件

首要限制是对刺激时刻精度的要求：模板靠锁时平均构造，触发延迟、屏幕刷新与时间戳偏差都会系统性地移动模板。其次是对潜伏期抖动敏感，被试间与试次间的潜伏期差异会把平均模板摊薄；对测试数据人为加入 -55 至 55 ms 的固定延迟与 0 至 55 ms 的随机抖动后，性能对两者均出现明显下降 (Barachant & Congedo, 2014, arXiv)。模板质量随试次数增加而改善，少试次条件下 $\hat{P}$ 的估计噪声大。与 CSP 一样，协方差的维度是 $C\times C$，当通道数接近或超过每试次的时间采样点数时矩阵病态，需要降维或正则化 (Barachant & Congedo, 2014, arXiv)。此外该方法只对与刺激锁时的成分有效，对诱发振荡等非锁时成分不适用；多类别需按类逐个估计滤波器组再拼接，参数量随类别数线性增长 (pyRiemann developers, 2026, pyRiemann Docs)。

## 关键文献与资料

| 归属小节 | 正文引用 | 作者／机构、年份与题名 | 期刊／发布信息 | DOI／稳定链接 | 来源性质 | 主要支持与限制 |
| --- | --- | --- | --- | --- | --- | --- |
| 共空间模式（CSP） | (Blankertz et al., 2008, IEEE Signal Process Mag) | Blankertz B, Tomioka R, Lemm S, Kawanabe M, Müller KR. Optimizing spatial filters for robust EEG single-trial analysis. | IEEE Signal Process Mag. 2008;25(1):41-56. | https://doi.org/10.1109/MSP.2008.4408441 | 综述／方法论文 | 核验深度：题录（Crossref 记录，含 55 条参考文献，其中引 Fukunaga 1990、Koles 1991）。可支持：正则化与收缩用于稳健单试次空间滤波、CSP 在小样本下需正则化。不能支持：具体收缩系数与性能数字——未读全文，正文因此不引任何数值。 |
| 共空间模式（CSP） | (Fukunaga, 1990, Academic Press) | Fukunaga K. Introduction to Statistical Pattern Recognition. 2nd ed. | Academic Press; 1990. | https://doi.org/10.1016/b978-0-08-047865-4.50007-7 | 专著 | 核验深度：仅题录（Crossref 章级记录，Elsevier 1990，ISBN 9780080478654，对应第 2 版）。可支持：同时对角化／广义特征值方法在统计模式识别中的系统表述存在，可作数学出处。不能支持：CSP 在脑电上的任何具体结论；未核到原书页码，故正文不引章节号。 |
| 共空间模式（CSP） | (Grosse-Wentrup & Buss, 2008, IEEE Trans Biomed Eng) | Grosse-Wentrup M, Buss M. Multiclass common spatial patterns and information theoretic feature extraction. | IEEE Trans Biomed Eng. 2008;55(8):1991-2000. | https://doi.org/10.1109/TBME.2008.921154 | 原始研究 | 核验深度：摘要（PubMed 18632362 全记录）。可支持：两类情形下 CSP 最大化互信息近似、多类 CSP 的联合近似对角化与 ICA 等价、按互信息选分量、在 BCI Competition IIIa 上相对多类 CSP 提升 23.4%。不能支持：多类扩展在其它数据集上的稳定性、one-vs-rest 与联合对角化的定量对比——摘要未涉及。 |
| 共空间模式（CSP） | (Koles, 1991, Electroencephalogr Clin Neurophysiol) | Koles ZJ. The quantitative extraction and topographic mapping of the abnormal components in the clinical EEG. | Electroencephalogr Clin Neurophysiol. 1991;79(6):440-447. | https://doi.org/10.1016/0013-4694(91)90163-X | 原始研究 | 核验深度：摘要（PubMed 1721571 全记录）。可支持：共同空间模式用于从临床脑电提取异常成分、按最大方差比例分解、再重建与地形图定位。不能支持：癫痫检测的具体准确率、与运动想象 CSP 的算法等价性——该文未涉及 BCI，正文因此只说「思想源头」而非「同一算法」。 |
| 共空间模式（CSP） | (Lotte & Guan, 2011, IEEE Trans Biomed Eng) | Lotte F, Guan C. Regularizing common spatial patterns to improve BCI designs: unified theory and new algorithms. | IEEE Trans Biomed Eng. 2011;58(2):355-362. | https://doi.org/10.1109/TBME.2010.2082539 | 原始研究 | 核验深度：摘要（PubMed 20889426 全记录）。可支持：CSP 对噪声敏感且易过拟合、正则化 CSP 的统一框架、最佳正则化方法相对 CSP 提升近 10% 中位正确率、可支撑被试间迁移。不能支持：17 名被试与 BCI Competition 数据集的逐项数值、收缩公式推导——摘要未给出。 |
| 共空间模式（CSP） | (Ramoser et al., 2000, IEEE Trans Rehabil Eng) | Ramoser H, Müller-Gerking J, Pfurtscheller G. Optimal spatial filtering of single trial EEG during imagined hand movement. | IEEE Trans Rehabil Eng. 2000;8(4):441-446. | https://doi.org/10.1109/86.895946 | 原始研究 | 核验深度：摘要（PubMed 11204034 全记录含刊名、卷期页、DOI）。可支持：CSP 用于左右手运动想象单试次判别、三名被试 90.8%/92.7%/99.7% 正确率、空间滤波按电极重要性加权。不能支持：对数方差特征定义、正则化做法、多类扩展、跨被试迁移——摘要均未涉及。刊名为 IEEE Trans Rehabil Eng（该刊 2001 年更名 IEEE Trans Neural Syst Rehabil Eng），非 IEEE Trans Biomed Eng。 |
| 共空间模式（CSP） | (Samek et al., 2012, J Neural Eng) | Samek W, Vidaurre C, Müller KR, Kawanabe M. Stationary common spatial patterns for brain-computer interfacing. | J Neural Eng. 2012;9(2):026013. | https://doi.org/10.1088/1741-2560/9/2/026013 | 原始研究 | 核验深度：摘要（PubMed 22350439 全记录）。可支持：脑电本质非平稳、非平稳来源含电极伪迹／肌电／任务投入变化、CSP 特征对信号性质变化不具不变性因而随时间改变、向平稳子空间正则化（sCSP）可提升正确率尤其对难以控制 BCI 的被试。不能支持：具体提升幅度与数据集构成——摘要仅称结果「有竞争力」，正文不引数值。 |
| 滤波器组共空间模式（FBCSP） | (Ang, 2012, Front Neurosci) | Ang KK, Chin ZY, Wang C, Guan C, Zhang H. Filter bank common spatial pattern algorithm on BCI competition IV datasets 2a and 2b. | Frontiers in Neuroscience. 2012;6:39. | https://doi.org/10.3389/fnins.2012.00039 | 原始研究 | 核验深度：全文（Frontiers 正文页，抓取至第 724 行处截断，缺 Discussion 与 Conclusion）。支持：9 个相邻 4 Hz 子带覆盖 4–40 Hz、因果切比雪夫 II 型滤波器、逐子带广义特征分解与 2m 维对数方差、MIBIF 取 k=4、配对纳入后 d 落在 4–8、训练折内做特征选择、NBPW 分类器、提示后 0.5–2.5 s 时间窗、2a 与 2b 上 m=2 与 m=1 对应 36 维与 18 维候选池、交叉验证平均 kappa 0.663 对评估集 0.569。不能支持：任何关于子带重叠比例的表述（原文为相邻不重叠的 4 Hz 带宽），也不能支持低通道数、低采样率或 IAF 个体化子带的量化结论。 |
| 滤波器组共空间模式（FBCSP） | (Ang, 2012, Pattern Recognit) | Ang KK, Chin ZY, Zhang H, Guan C. Mutual information-based selection of optimal spatial-temporal patterns for single-trial EEG-based BCIs. | Pattern Recognition. 2012;45(6):2137-2144. | https://doi.org/10.1016/j.patcog.2011.04.018 | 原始研究 | 核验深度：仅题录（Crossref 记录确认作者序、2012 年、45 卷 6 期、2137-2144 页与 DOI；DOI 中的 2011 为在线录用年）。仅能支持「以互信息对空间—时间模式作排序与选择」这一方法归属及其出处；不能支持具体选择阈值、子带配置或精度数值，也不能支持互信息估计器的实现细节。 |
| 滤波器组共空间模式（FBCSP） | (Lawhern, 2018, J Neural Eng) | Lawhern VJ, Solon AJ, Waytowich NR, Gordon SM, Hung CP, Lance BJ. EEGNet: a compact convolutional neural network for EEG-based brain–computer interfaces. | Journal of Neural Engineering. 2018;15(5):056013. | https://doi.org/10.1088/1741-2552/aace8c | 原始研究 | 核验深度：仅题录（Crossref 全记录确认作者、卷期、页码与 DOI，并核到其参考文献表含 FBCSP 2012 一文）。仅能支持「EEGNet 原文引用了 FBCSP 的竞赛基线结果」；不能支持二者在同一协议下的逐项精度对比，也不能支持「FBCSP 是深度模型的通用对照基线」这一更强表述。 |
| 滤波器组共空间模式（FBCSP） | (Pfurtscheller, 1999, Clin Neurophysiol) | Pfurtscheller G, Lopes da Silva FH. Event-related EEG/MEG synchronization and desynchronization: basic principles. | Clinical Neurophysiology. 1999;110(11):1842-1857. | https://doi.org/10.1016/S1388-2457(99)00141-8 | 综述 | 核验深度：仅题录（Crossref 记录确认作者、卷期、页码与 DOI，未取全文）。仅能支持「ERD/ERS 是随运动意图变化、且与频带相关的节律调制」这一背景判断；不能支持具体子带划分方式、带宽或重叠比例的数值，也不能支持任何分类精度结论。 |
| 滤波器组共空间模式（FBCSP） | (Tangermann, 2012, Front Neurosci) | Tangermann M, et al. Review of the BCI competition IV. | Frontiers in Neuroscience. 2012;6:55. | https://doi.org/10.3389/fnins.2012.00055 | 综述（竞赛官方报告） | 核验深度：仅题录（Crossref 记录确认题名、首作者、2012 年、卷 6 与 DOI，未取全文，未逐位核对完整作者名单）。仅能支持「BCI Competition IV 的数据集 2a 与 2b 及其官方评测框架由该报告给出」；不能支持具体参赛方法的名次、得分或 FBCSP 在竞赛中的排名，本页未引用此类数值。 |
| 典型相关分析（CCA） | (Bartlett, 1941, Biometrika) | Bartlett MS. The statistical significance of canonical correlations. | Biometrika. 1941;32(1):29-37. | https://doi.org/10.1093/biomet/32.1.29 | 原始研究（统计方法） | 仅题录核验（Crossref 元数据，卷期页码一致）。能支持「典型相关的显著性检验存在 Bartlett 近似这一标准做法」；不能支持本页未展开的近似公式与适用条件，故正文明确写「不展开推导」。 |
| 典型相关分析（CCA） | (Bin et al., 2009, J Neural Eng) | Bin G, Gao X, Yan Z, Hong B, Gao S. An online multi-channel SSVEP-based brain-computer interface using a canonical correlation analysis method. | J Neural Eng. 2009;6(4):046002. | https://doi.org/10.1088/1741-2560/6/4/046002 | 原始研究 | 摘要核验（PubMed PMID 19494422 全文摘要）。能支持在线多通道 CCA 系统的导联位置、2 s 窗长、一阶谐波、12 名被试、95.3% 正确率与 58±9.6 bit/min，以及「窗长与谐波数被作为关键参数离线扫描」；不能支持该扫描的具体曲线形状，也不能支持跨数据集泛化结论。 |
| 典型相关分析（CCA） | (Hotelling, 1936, Biometrika) | Hotelling H. Relations between two sets of variates. | Biometrika. 1936;28(3-4):321-377. | https://doi.org/10.1093/biomet/28.3-4.321 | 原始研究（方法奠基） | 仅题录核验（Crossref 元数据 + 页码卷期一致）。能支持 CCA 的方法归属与年份卷期；不能支持其推导细节，也不能支持任何 SSVEP 相关论断。 |
| 典型相关分析（CCA） | (Lee et al., 2022, J Clin Med) | Lee PL, Lee TM, Lee WK, Chu NN, Shelepin YE, Hsu HT, Chang HH. The Full Informational Spectral Analysis for Auditory Steady-State Responses in Human Brain Using the Combination of Canonical Correlation Analysis and Holo-Hilbert Spectral Analysis. | J Clin Med. 2022;11(13):3868. | https://doi.org/10.3390/jcm11133868 | 原始研究 | 摘要核验（PubMed PMID 35807153 全文摘要）。能支持「用 CCA 提取 37 Hz 听觉稳态反应成分并进一步做幅度/频率调制分解、25 名健康被试」；不能支持 CCA 在该场景下的检测精度，该文不以分类为目标。 |
| 典型相关分析（CCA） | (Lin et al., 2006, IEEE Trans Biomed Eng) | Lin Z, Zhang C, Wu W, Gao X. Frequency recognition based on canonical correlation analysis for SSVEP-based BCIs. | IEEE Trans Biomed Eng. 2006;53(12 Pt 2):2610-2614. | https://doi.org/10.1109/tbme.2006.886577 | 原始研究 | 摘要核验（PubMed PMID 17152442 全文摘要）。能支持「将 CCA 用于 SSVEP 频率成分提取并以之做识别、效果优于 FFT 频谱估计」；不能支持具体谐波数、窗长、正确率数值，本页未引用其数值。另核到同题同作者条目 IEEE Trans Biomed Eng. 2007;54(6 Pt 2):1172-1176 (DOI 10.1109/tbme.2006.889197, PMID 17549911)，Crossref 未标注二者为勘误/更正关系，属待核验。 |
| 典型相关分析（CCA） | (Nakanishi et al., 2015, PLoS One) | Nakanishi M, Wang Y, Wang YT, Jung TP. A Comparison Study of Canonical Correlation Analysis Based Methods for Detecting Steady-State Visual Evoked Potentials. | PLoS One. 2015;10(10):e0140703. | https://doi.org/10.1371/journal.pone.0140703 | 原始研究（方法比较） | 摘要核验（PubMed PMID 26479067 全文摘要）。能支持「标准 CCA 用正弦参考、无需校准即可检测」「自发脑电干扰会恶化检测」「引入个体校准数据的模板型 CCA 显著更优、标准 CCA 与 IT-CCA 组合最优」；不能支持各方法的具体精度数值（本页未引用），也不能支持其 12 类数据集之外的泛化。 |
| 典型相关分析（CCA） | (Pirenne et al., 2025, Int J Neural Syst) | Pirenne T, Hnazaee MF, Santens P, Moorkens A, Van Hulle MM. Subthalamic Nucleus Deep Brain Stimulation Modulates Auditory Steady State Responses in Parkinson's Disease. | Int J Neural Syst. 2025;35(13):2550082. | https://doi.org/10.1142/S0129065725500820 | 原始研究 | 摘要核验（PubMed PMID 41397881 全文摘要）。能支持「以基于 CCA 的新方法估计 ASSR 强度并比较 DBS 开/关条件、样本为 5 名帕金森病患者」；不能支持该 CCA 变体的具体实现细节，也不能支持临床结论的推广。 |
| 滤波器组典型相关分析（FBCCA）；任务相关成分分析（TRCA） | (Chen et al., 2015, J Neural Eng) | Chen X, Wang Y, Gao S, Jung TP, Gao X. Filter bank canonical correlation analysis for implementing a high-speed SSVEP-based brain–computer interface. | J Neural Eng. 2015;12(4):046008. | https://doi.org/10.1088/1741-2560/12/4/046008 | 原始研究 | 核验深度：摘要级（PubMed PMID 26035476 全文摘要 + Crossref 元数据 + IOP 题录页），正文未逐字核对。能支持：三种滤波器组设计（等带宽／单谐波频带／多谐波频带）的比较、M3 最优、FBCCA 显著优于标准 CCA、40 目标 8–15.8 Hz／0.2 Hz 间隔、12 名被试离线 + 10 名被试在线、约 33.3 字符/分钟与 151.18 ± 20.34 bits/min。不能支持：权重公式与子带边界在原文中的确切写法、滤波器阶数、逐被试数字。 |
| 滤波器组典型相关分析（FBCCA） | (Chen et al., 2015, Proc Natl Acad Sci U S A) | Chen X, Wang Y, Nakanishi M, Gao X, Jung TP, Gao S. High-speed spelling with a noninvasive brain–computer interface. | Proc Natl Acad Sci U S A. 2015;112(44):E6058–E6067. | https://doi.org/10.1073/pnas.1508080112 | 原始研究 | 核验深度：摘要级（PubMed PMID 26483479 全文摘要 + Crossref 元数据）。能支持：0.5 s 刺激标记 40 字符、频率-相位联合调制、个体校准、ITR 上限 5.32 bits/s。不能支持：该文并未使用 FBCCA（其解码为个体校准的目标识别算法），故只作为「高目标数短窗场景」的旁证，不能作为 FBCCA 性能证据。 |
| 滤波器组典型相关分析（FBCCA）；任务相关成分分析（TRCA） | (Nakanishi et al., 2018, IEEE Trans Biomed Eng) | Nakanishi M, Wang Y, Chen X, Wang YT, Gao X, Jung TP. Enhancing detection of SSVEPs for a high-speed brain speller using task-related component analysis. | IEEE Trans Biomed Eng. 2018;65(1):104–112. | https://doi.org/10.1109/TBME.2017.2694818 | 原始研究 | 核验深度：Crossref 与 PubMed（PMID 28436836）题录，并读 PMC5783827 正文的方法与结果段落。可支持：目标函数 $w^{T}Sw/w^{T}Qw$ 及 $Q$ 由全部试次拼接构成、子带权重 $a(m)=m^{-1.25}+0.25$、9 电极/40 目标/12 被试离线设置、在线 cue-guided 325.33±38.17 bits/min、离线显著优于扩展 CCA。不能支持：TRCA 与 FBCCA 在各数据长度下的逐点准确率对比（原文未做该对比，结果小节的具体准确率表在抓取中不可得）；也不能支持 P300/ASSR 上的性能结论。 |
| 滤波器组典型相关分析（FBCCA） | (Nakanishi, 2017, TRCA-SSVEP 参考实现) | Nakanishi M. test\_fbcca.m / filterbank.m（TRCA-SSVEP 工具箱）. | GitHub 仓库 mnakanishi/TRCA-SSVEP，2017. | https://github.com/mnakanishi/TRCA-SSVEP/blob/master/src/test\_fbcca.m | 软件文档 | 核验深度：逐行阅读源码。能支持：`fb_coefs = [1:num_fbs].^(-1.25)+0.25`、`rho = fb_coefs*r`（线性加权而非平方加权）、滤波器组通带下限 \[6,14,22,…,78] Hz 且上限固定 90 Hz、切比雪夫 I 型零相位滤波、默认 5 子带 3 谐波。不能支持：论文原文的公式形式；该实现与原文在平方／不平方上的差异未在文献中核对，故正文以「两种写法排序接近但不等价」表述。 |
| 任务相关成分分析（TRCA） | (Tanaka et al., 2013, Neuroimage) | Tanaka H, Katura T, Sato H. Task-related component analysis for functional neuroimaging and application to near-infrared spectroscopy data. | Neuroimage. 2013;64:308-327. | https://doi.org/10.1016/j.neuroimage.2012.08.044 | 原始研究 | 核验深度：Crossref 与 PubMed（PMID 22922468）双源比对题录，未读全文。可支持：TRCA 的原始提出、试次间协方差最大化加总方差约束的目标函数形式、解为广义特征值问题、成分按试次间一致性排序。不能支持：EEG/SSVEP 场景的任何数值结论；「非任务成分试次间不相关」在此文语境为 fNIRS/功能成像，不能据此断言其在 EEG 中成立。 |
| xDAWN 空间滤波 | (Barachant & Congedo, 2014, arXiv) | Barachant A, Congedo M. A Plug\&Play P300 BCI Using Information Geometry. | arXiv:1409.0107 \[cs.LG], 2014. | https://doi.org/10.48550/arXiv.1409.0107 | 预印本 | 核验深度：全文（arXiv HTML 版正文含方法、实验与讨论）。能支持：xDAWN 加正则化 LDA 作为对比基线、只取 2 个空间滤波器并 4 倍降采样得到 64 维特征、对测试数据施加 -55 至 55 ms 固定延迟与 0 至 55 ms 随机抖动的敏感性实验设计、通道数超过每试次采样点数时协方差病态的讨论。不能支持：经同行评议的期刊版本（本次检索未找到）、延迟与抖动曲线的具体数值。 |
| xDAWN 空间滤波 | (Cecotti et al., 2014, IEEE Trans Neural Netw Learn Syst) | Cecotti H, Eckstein MP, Giesbrecht B. Single-trial classification of event-related potentials in rapid serial visual presentation tasks using supervised spatial filtering. | IEEE Trans Neural Netw Learn Syst. 2014;25(11):2030-2042. | https://doi.org/10.1109/TNNLS.2014.2302898 | 原始研究 | 核验深度：摘要（PubMed 摘要全文 25330426）。能支持：xDAWN 被明确描述为最大化信号与信号加噪声之比的空间滤波，并与 CSP 并列作为两种可选的预处理，在快速序列视觉呈现任务的单试次 ERP 检测中比较。不能支持：任何「xDAWN 与 CSP 数学同源」的表述——原文只做并列比较，未声称同源；也不支持具体精度。 |
| xDAWN 空间滤波 | (Rivet et al., 2009, IEEE Trans Biomed Eng) | Rivet B, Souloumiac A, Attina V, Gibert G. xDAWN algorithm to enhance evoked potentials: application to brain–computer interface. | IEEE Trans Biomed Eng. 2009;56(8):2035-2043. | https://doi.org/10.1109/TBME.2009.2012869 | 原始研究 | 核验深度：摘要（PubMed 摘要全文 19174332，Crossref 题录与卷期页码、Semantic Scholar 题录、HAL 摘要四处一致）。能支持：该文提出用空间滤波增强 P300 诱发响应，估计步骤定位为无监督，数据为三名被试，分类器为贝叶斯线性判别分析，范式为 P300 拼写器。不能支持：目标函数的具体数学写法与广义特征值推导（未读全文，全文页被 HAL 反爬拦截）、任何具体精度数值。 |
| xDAWN 空间滤波 | (Rivet et al., 2011, Proc EUSIPCO) | Rivet B, Cecotti H, Souloumiac A, Maby E, Mattout J. Theoretical analysis of xDAWN algorithm: application to an efficient sensor selection in a P300 BCI. | EUSIPCO 2011 - 19th European Signal Processing Conference, Barcelona, 2011:1382-1386. | https://hal.science/hal-00619997v1 | 会议论文 | 核验深度：摘要与题录（HAL 记录含作者、会议名、页码、摘要）。能支持：该文推导出最大化信号与信号加噪声之比的滤波器的闭式理论表达，并将 32 导联压到 8 导联时精度损失小于 2%，排序耗时加速 4.6 倍。不能支持：正文推导与实验细节（HAL 全文 PDF 被 Anubis 人机验证拦截，未读）；该记录无 DOI，故只能给 HAL 稳定链接。 |
| xDAWN 空间滤波 | (Roy et al., 2015, IEEE EMBS Conf Neural Eng) | Roy R, Bonnet S, Charbonnier S, Campagne A. Enhancing single-trial mental workload estimation through xDAWN spatial filtering. | 2015 7th International IEEE/EMBS Conference on Neural Engineering (NER), 2015. | https://doi.org/10.1109/NER.2015.7146634 | 会议论文 | 核验深度：摘要（HAL 摘要全文与 Crossref 题录一致，DOI 取自 Crossref）。能支持：在 Sternberg 工作记忆任务的单试次 ERP 上，保留 1 或 2 个 xDAWN 虚拟电极显著改善心理负荷分类，20 名被试，最高约 98% 正确率。不能支持：与 P300 拼写器结果的直接可比性；页码未在检索记录中给出，故未填。 |
| xDAWN 空间滤波 | (pyRiemann developers, 2026, pyRiemann Docs) | pyRiemann contributors. pyriemann.spatialfilters.Xdawn（API 文档与源码）。 | pyRiemann 0.13.dev 文档，访问于 2026-12-07。 | https://pyriemann.readthedocs.io/en/latest/generated/pyriemann.spatialfilters.Xdawn.html | 软件文档 | 核验深度：文档页与源码页（_modules/pyriemann/spatialfilters.html 中 fit 实现）。能支持：nfilter 默认 4、filters_ 形状为 (n\_classes×min(n\_channels,n\_filters), n\_channels)、transform 输出形状、fit 内用 scipy.linalg.eigh(C, Cx) 解广义特征值问题、CSP 侧对应 eigh(C\[1], C\[0]+C\[1])，以及对每个类别各估一组滤波器。不能支持：任何性能结论或神经生理解释；引用年份取访问年而非发布年。 |

## 相关节点

- [[TBF-BCI/ZH/知识节点/方法与技术/特征提取与表征/M-052 谱估计与时频表征（FFT-Welch STFT 小波 频带功率）|M-052 谱估计与时频表征（FFT-Welch STFT 小波 频带功率）]]：FBCSP 与 FBCCA 的频带划分直接来自那里的谱估计口径。
- [[TBF-BCI/ZH/知识节点/方法与技术/传统解码与连续估计/M-069 经典分类器族（LDA 逻辑回归 SVM 朴素贝叶斯 随机森林）|M-069 经典分类器族（LDA 逻辑回归 SVM 朴素贝叶斯 随机森林）]]：CSP 与 FBCSP 的输出通常是 LDA 或 SVM 的输入，两页的分工是「投影」与「决策」。
- [[TBF-BCI/ZH/知识节点/方法与技术/深度学习与序列解码/M-081 深度解码模型族（EEGNet RNN-TCN Transformer 自监督 基础模型）|M-081 深度解码模型族（EEGNet RNN-TCN Transformer 自监督 基础模型）]]：深度模型在端到端学习空间滤波，本页是它的线性对照与可解释替代。
- [[TBF-BCI/ZH/知识节点/概念与原理/评价指标与证据概念/C-096 分类与检测指标（准确率、灵敏度、AUC）|C-096 分类与检测指标（准确率、灵敏度、AUC）]]：CSP 的分量数、FBCCA 的子带数都会改变指标，比较时必须固定这些超参数。
- [[TBF-BCI/ZH/知识节点/方法与技术/实验、基准与临床评价/M-142 离线评估、在线闭环评估与复现|M-142 离线评估、在线闭环评估与复现]]：这类方法极易因交叉验证泄漏（在全部数据上拟合 CSP）而高估，泄漏的判定标准在那里。
- [[TBF-BCI/ZH/知识节点/神经信号/节律与频带/G-009 神经振荡频带（δ θ α μ β γ 高γ）|G-009 神经振荡频带（δ θ α μ β γ 高γ）]]：CSP 依赖 μ/β 的 ERD 差异，频带边界改变会直接改变可分性。
- [[TBF-BCI/ZH/知识节点/神经信号/事件相关与诱发信号/G-017 其他诱发电位与运动相关电位（VEP ASSR SEP MRCP BP N200 MMN）|G-017 其他诱发电位与运动相关电位（VEP ASSR SEP MRCP BP N200 MMN）]]：xDAWN 与 TRCA 的目标就是增强这类诱发成分的信噪比。
- [[TBF-BCI/ZH/知识节点/方法与技术/校准、泛化与适应/个体化解码器校准|个体化解码器校准]]：跨被试迁移时，本页所有方法都需要重估投影或做对齐。
