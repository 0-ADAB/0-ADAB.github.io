---
publish: true
type: method
title: 伪迹子空间重建（ASR）
description: 基于稳健校准、方向性阈值、滑动窗口主成分分解及协方差约束重建的 EEG 瞬态伪迹校正方法。
aliases:
- Artifact subspace reconstruction
- ASR
- 伪迹子空间重构
review_status: needs_review
agent: GPT-6.2
---

# 伪迹子空间重建（ASR）

> **一句话介绍：** 伪迹子空间重建（Artifact subspace reconstruction，ASR）是一种基于参考 EEG 的稳健空间统计量、逐窗口检测异常主成分并估计重建污染数据的方法，可用于离线或具备相应缓冲机制的在线脑电处理（Mullen et al., 2015, IEEE Trans Biomed Eng；Miyakoshi, 2023, Sleep）。

## 快速理解

ASR 首先从相对干净的多通道脑电建立参考空间统计模型。随后在连续记录中计算局部协方差，识别方差相对于参考模型异常增大的空间方向，再利用保留方向与参考空间关系重建通道信号。其核心不是固定阈值删除高幅度样本，也不是将某个 ICA 成分从整段记录中移除。

与简单主成分删除不同，ASR 在重建时使用校准数据的协方差结构；与坏道球面插值不同，它不以电极几何位置作为核心插值依据。它输出的是受约束的估计信号，而不是污染前神经波形的直接测量(Miyakoshi, 2023, Sleep)。

## 方法目标与适用条件

### 输入与输出

- 输入：连续多通道 EEG、采样率、通道身份及顺序、参考方式、代表性校准数据；在线处理还需初始化状态及相邻数据块的时间连续性。
- 输出：估计重建后的数据、算法状态，以及用于质量控制的受修正区间或窗口指标。若通过 `clean_rawdata` 执行附加通道/窗口剔除，还需要保存删除掩码与原始时间映射。
- 目标：减少短时、高幅度、相对参考统计模型异常的污染，例如部分眨眼、肌电或电极运动，并保留对当前任务有意义的活动。
- ASR 不直接输出伪迹的生理分类；异常方向可能由污染、真实神经活动或二者混合形成。检测到异常方差并不足以确定其来源。

### 核心假设

| 前提 | 具体含义 | 不满足时的后果 |
| --- | --- | --- |
| 参考具有代表性 | 校准数据与待处理数据的通道空间及目标生理状态兼容 | 正常状态变化被误判，或污染进入参考而未被发现 |
| 存在可用空间信息 | 污染期间仍有相对可靠的观测方向 | 大部分维度污染时重建不稳定或失真 |
| 局部统计可估计 | 窗口内具有足够数据支持协方差估计 | 过短窗口或高维低秩数据导致特征方向不稳 |
| 校准与处理一致 | 通道数、顺序、参考、采样率和必要预滤波匹配 | 阈值矩阵和混合矩阵不能正确用于新数据 |

SCCN 的参考校准函数建议使用同一受试者、同一会话及相同电极布局下的相对干净数据，通常约 1 min 或更长。该时间是实现指导，不是普遍理论最小值；代码注释同时说明校准污染过多会影响稳健估计（SCCN, 在线代码, ASR Calibration）。

### 与相邻方法的区别

- ICA：学习一个或多个近似固定的统计解混模型，随后辨认与排除成分；ASR 的异常方向逐窗口改变，主要基于参考方差统计。
- PCA 删除：将异常主成分投影置零；ASR 进一步利用参考混合矩阵估计完整通道空间。
- 坏道插值：以空间位置及其余通道为基础修复指定传感器；ASR 在局部主成分空间识别异常，不要求给定电极坐标。
- 试次剔除：删除不可靠数据。ASR 核心重建和软件附加窗口剔除应分别记录。
- 单通道数据：标准多通道 ASR 的空间冗余假设不可直接套用；单通道时序嵌入属于扩展方法，而非本节点核心算法。

## 基本原理

### 1. 参考实现的数学范围

以下以 SCCN `clean_rawdata` 仓库中欧氏 ASR（Euclidean ASR）的 `asr_calibrate.m` 和 `asr_process.m` 为主要实现依据，并以 Miyakoshi（2023）对重建矩阵的说明辅助理解。公式对源代码进行数学转写；并非要求所有 ASR 移植版本完全相同。

定义：

- $C$：通道数，$N_0$：校准样本数，$f_s$：采样率（Hz）。
- $X_0\in\mathbb R^{C\times N_0}$：零均值近似的校准 EEG；$X$：待处理记录，二者电压单位一致。
- $X'_0$、$X'$：用于估计统计量的频率加权数据。
- $M$：参考混合矩阵，$T$：方向性阈值矩阵；二者为 $C\times C$ 矩阵。
- $V=[\boldsymbol v_1,\ldots,\boldsymbol v_C]$：局部协方差正交特征向量；$\lambda_i$ 为对应特征值。

为便于说明，以下假设参考二阶矩阵为实对称半正定且数值上可稳定处理。秩不足时应单独处理有效子空间及数值容差。

### 2. 校准：稳健参考空间结构

参考实现使用无限冲激响应滤波器（IIR）对用于统计计算的数据进行频率加权，以调整对不同频率污染的检测敏感性。这一步的频率加权不是将同一滤波器直接应用于最终输出的必然过程。

将 $X'_0$ 划分为多个样本块，计算各块二阶矩：

$$
U_b=\frac1{n_b}X'_{0,b}X_{0,b}^{\prime\top}.
$$

参考代码对各块矩阵向量化后取几何中位数。用理想化形式表示：

$$
C_{\rm ref}=\arg\min_{Q}\sum_b\|Q-U_b\|_F,\qquad
M=C_{\rm ref}^{1/2}.
$$

$C_{\rm ref}$ 是稳健参考二阶矩阵，单位为 V²（数据以 V 记录时）；$M$ 的单位为 V。几何中位数不同于逐元素中位数，也不同于对所有数据直接求均值协方差。实际代码的分块、边界及内存参数会影响具体计算（SCCN, 在线代码, ASR Calibration；源文件 `get the mixing matrix M` 段）。

### 3. 校准：拟合分量阈值

对 $M$ 进行特征分解，记其特征向量为 $V_0$。在参考分量空间中计算多个重叠窗口的均方根（RMS）幅值：

$$
r_{i,w}=\sqrt{\frac1{n_w}\sum_{t\in w}
(\boldsymbol v_{0,i}^{\top}\boldsymbol x'_0(t))^2}.
$$

参考实现使用稳健分布拟合估计相对干净幅值分布的均值 $\mu_i$ 与尺度 $\sigma_i$。定义截止参数 $k$：

$$
\tau_i=\mu_i+k\sigma_i,\qquad
T=\operatorname{diag}(\tau_1,\ldots,\tau_C)V_0^\top.
$$

$\tau_i$ 与参考数据单位一致，$k$ 无量纲。这里的标准差指校准分量窗口 RMS 分布的估计尺度，**不是原始单个 EEG 样本的普通 z 分数，也不是简单的协方差特征值倍数**。因此不能将 $k=20$ 解释为原始电压超出均值 20 个标准差才被删除。

参考代码通过 `fit_eeg_distribution` 处理混合污染窗口；校准窗口长度、重叠、允许掉线比例和干净数据占比会影响拟合。具体分布拟合细节应以所用代码版本为准（SCCN, 在线代码, ASR Calibration；`get the threshold matrix T` 段）。

### 4. 处理：局部协方差与方向判据

对待处理数据的统计加权副本 $X'$ 计算滑动窗口二阶矩 $C_w$，进行特征分解：

$$
C_w=V\Lambda V^\top,\quad
\Lambda=\operatorname{diag}(\lambda_1,\ldots,\lambda_C).
$$

局部主成分方向 $\boldsymbol v_i$ 的允许方差由校准阈值矩阵给出：

$$
d_i=\|T\boldsymbol v_i\|_2^2.
$$

在不考虑强制保留维度约束时，参考代码保留满足 $\lambda_i<d_i$ 的方向，标记其他方向为候选污染方向。二者单位同为 V²。代码还按特征值排序及 `maxdims` 约束可丢弃的维数，以免无条件删除全部空间信息（SCCN, 在线代码, ASR Processing；`determine which components to keep` 段）。

该判据对不同方向使用不同阈值，因此不同于仅以每个窗口最大的特征值进行检测。异常方向是局部统计结果，并不具有跨窗口固定的生理身份。

### 5. 处理：利用校准混合矩阵重建

令 $V_G$ 为保留局部主成分的特征向量矩阵，列数为 $q$。对一个原始未加权样本 $\boldsymbol x$，保留方向的投影为 $\boldsymbol y_G=V_G^\top\boldsymbol x$。

假设参考模型可表示 $\boldsymbol x\approx M\boldsymbol z$，其中 $\boldsymbol z$ 为潜在参考坐标，则希望找到与保留观测相容的估计：

$$
\hat{\boldsymbol z}=(V_G^\top M)^+\boldsymbol y_G,\qquad
\hat{\boldsymbol x}=M\hat{\boldsymbol z}.
$$

因此窗口重建矩阵为

$$
R=M(V_G^\top M)^+V_G^\top,\qquad
\hat X=RX.
$$

$+$ 表示 Moore–Penrose 广义逆。若 $M$ 的单位为 V，则 $R$ 无量纲；$\hat X$ 与输入电压单位一致。此式对应当前可取得参考代码只对保留方向求伪逆的实现。所有方向均保留时，代码直接使用单位矩阵。若保留方向过少、矩阵病态或参考不代表当前神经活动，重建可能产生较大误差。

与直接 PCA 投影 $V_GV_G^\top$ 相比，$R$ 还使用了参考混合矩阵 $M$，因此可能恢复污染方向上根据参考关系可推断的部分信号，但不能恢复与现有观测不相容的真实细节（Miyakoshi, 2023, Sleep；SCCN, 在线代码, ASR Processing）。

### 6. 时间更新、过渡平滑与状态

参考处理函数并非必须每个样本计算一次特征分解，而是按更新步长计算重建矩阵，并在旧、新矩阵之间使用余弦形状权重平滑过渡。可表示为

$$
\hat{\boldsymbol x}(t)=
[(1-\alpha_t)R_{\rm prev}+\alpha_tR_{\rm new}]\boldsymbol x(t),
\quad
\alpha_t=\tfrac12[1-\cos(\pi u_t)],
$$

其中 $u_t$ 是更新间隔内的归一化时间进度。实际端点及窗口关系以参考实现为准。平滑过渡可减少矩阵突然变化造成的跳变，但也意味着处理影响并不局限于单一检测时刻。

`asr_process` 保存上一段数据、滤波状态、协方差和前次重建矩阵；其 `lookahead` 配置通过缓冲未来样本实现相应输出延迟。分块连续性、状态初始化和时间戳对齐是在线复现的必要内容（SCCN, 在线代码, ASR Processing）。

### 7. 黎曼 ASR（rASR）

rASR（Riemannian artifact subspace reconstruction）引入黎曼几何处理协方差矩阵。对称正定协方差矩阵构成非平坦空间，欧氏平均与考虑矩阵几何的平均或分解不完全相同。Blum 等以黎曼处理改进 ASR，并在移动 EEG 条件中比较污染衰减、视觉诱发电位及计算效率(Blum et al., 2019, Front Hum Neurosci)。

rASR 是相关改进算法，而不是仅改变原始 ASR 的截止参数。其不同计算路径、参数与适用性必须单独验证；不能将两个版本的 $k$ 数值直接当作相同的处理强度。

## 实现流程与关键参数

### 1. 实际工作流程

1. 保存原始数据及通道、采样率、参考和事件信息。识别严重坏道、持续断线、平直及饱和区间。
2. 按任务选择校准数据。可以使用独立静息段或从连续记录筛选代表性相对干净片段；在状态变化显著的任务中检验校准分布是否匹配。
3. 记录校准及处理数据一致的预滤波方式。估计稳健参考混合矩阵、阈值矩阵及初始状态。
4. 按窗口更新局部统计，检测异常方向并执行受约束重建。
5. 保存受修正数据和重建指标。若额外应用通道删除或窗口剔除，单独保存各自掩码。
6. 检查波形与目标特征保真、参数敏感性、处理延迟及异常情况。使用在线模式时正确传递数据块状态。

### 2. 核心函数、插件与研究参数的区别

下表的核心函数值来自本轮查阅的 SCCN `master` 源文件，不表示所有历史发布版本或第三方移植的默认设置。

| 参数 | 含义及单位 | 核心参考函数所示值／依据 |
| --- | --- | --- |
| 校准数据长度 | s | 注释通常约 60 s 或更长；不能视为最小数学保证 |
| `cutoff` | RMS 分布尺度的倍数，无量纲 | `asr_calibrate` 的缺省值 5；不等于插件推荐配置 |
| `blocksize` | 二阶矩统计块样本数 | 缺省 10；实现可能按内存调整 |
| `window_len`（校准） | s | 缺省 0.5 |
| `window_overlap`（校准） | 比例 | 缺省 0.66 |
| `max_dropout_fraction` | 校准分布拟合允许掉线窗口比例 | 缺省 0.1 |
| `min_clean_fraction` | 校准分布拟合假定的最低干净比例 | 缺省 0.25 |
| `windowlen`（处理） | s | 缺省 0.5；代码下限为 $1.5C/f_s$ |
| `lookahead` | s | 缺省实际处理窗长的 1/2；对应缓冲延迟 |
| `stepsize` | 样本数 | 缺省 32 |
| `maxdims` | 数量或比例 | 缺省 0.66；约束可去除的空间维数 |
| `maxmem` | MB | 影响分块与内存消耗；建议锁定并记录 |

依据：SCCN 的 ASR Calibration 和 ASR Processing 原始代码注释与默认参数分支（核验日期 2026-12-08）。该仓库为动态 `master`，本轮未取得可固定的提交哈希；实际复现需保存所用提交。

`clean_rawdata` GUI 文档中的 burst criterion 使用较保守的设置（20），而原始核心函数仍显示缺省 5。两者不矛盾：核心函数缺省值、上层插件传入值、实验参数是不同层面的配置。调用者应检查实际调用链及软件版本，而非只记录“使用默认 ASR”（EEGLAB, 在线文档, clean\_rawdata）。

### 3. 截止参数与任务匹配

$k$ 较小时，允许阈值通常降低，更多窗口或方向进入重建；但目标神经活动也可能受到处理。$k$ 较大时更保守，可能留下污染。

Chang 等的模拟驾驶数据支持 20–30 的折中范围；Anders 等对不同运动强度任务的研究显示，匹配人工剔除比例的 $k$ 可随任务改变。睡眠慢波还需要不同的窗口及校准处理（Chang et al., 2020, IEEE Trans Biomed Eng；Anders et al., 2020, Med Biol Eng Comput；Somervail et al., 2023, Sleep）。

参数选择建议：

- 先根据目标生理信号时间尺度设置候选窗口与校准区间。
- 比较多个 $k$ 的污染残留、波形保真、受修正比例及任务性能，不单独以最干净的视觉结果或最低方差为准。
- 对不同人群、设备、任务与 ASR 版本重新验证。不要把任一论文的最优值当作统一默认值。
- 若用于预测任务，阈值选择及校准规则纳入训练/验证设计；最终测试集不用于选择最佳参数。

## 性能评价与质量控制

### 1. 污染降低与神经保真应分开

| 层次 | 建议指标 | 局限 |
| --- | --- | --- |
| 参考校准 | 参考时长、覆盖状态、通道一致性、协方差秩 | 相对干净不等于真实无污染 |
| 伪迹残留 | 受控眨眼/运动事件、辅助 EOG/EMG、异常幅值、频谱 | 异常减弱可能同时来自神经信号损失 |
| 波形保真 | 目标 ERP、VEP、慢波幅度、频带功率、ERD | 不同任务的目标波形不同 |
| 数据改变量 | 被修正窗口比例、修正维数分布、归一化改变量 | 大改变量不能直接解释为去除了等量污染 |
| 空间结构 | 协方差变化、有效秩、ICA 分半稳定性及近偶极性 | 代理指标并不提供真实源真值 |
| BCI 性能 | 独立测试集的准确率或回归指标、有效输出率 | 须防止测试信息泄漏及伪迹依赖 |
| 在线运行 | 延迟、计算耗时、峰值内存、异常状态 | 离线处理耗时不是端到端实时延迟 |

若 $X$ 与 $\hat X$ 保持相同通道、参考、采样点及单位，可定义全记录相对修改量：

$$
d_{\rm change}=\frac{\|\hat X-X\|_F}{\|X\|_F}.
$$

若有外部已知参考 $X_{\rm true}$，则

$$
d_{\rm err}=\frac{\|\hat X-X_{\rm true}\|_F}{\|X_{\rm true}\|_F}.
$$

两者含义不同，分母须非零。$d_{\rm change}$ 仅描述改变程度，不能视为真实恢复误差。存在窗口删除时先确定共同有效时间点，另行报告覆盖率；不能以缩短数据后方差变小证明恢复。

### 2. 区分重建、删除及残余

应保存：

- 原始通道与原始时间索引；连续数据的可用区间。
- 校准来源、阈值与频率加权参数。
- 原始算法输出、重建位置及修正维数。
- 上层插件的坏道删除、窗口拒绝及其后续插值。
- 处理前后相同目标条件的 ERP/频谱/任务表现。

对于 ASR 后再进行 ICA 的流程，ICA 质量改善可作为一个中间指标，但不能替代对目标波形的验证。Chang 等与 Anders 等采用独立成分分类、稳定性及近偶极性评价 ASR；这些指标依赖后续分解及分类模型。

### 3. 验证设计

受控人工污染注入可以提供参考真值，但未必再现实际运动相关污染与神经活动的统计依赖。真实任务数据应结合独立传感器、任务事件及预先定义的目标信号进行验证。睡眠、运动和静息数据需要不同的保真指标。

参数敏感性评价应同时考虑 $k$、窗口时长及校准状态，而非仅调节 $k$。对在线系统，应实测校准启动时间、缓冲延迟、时间戳偏移与连续分块状态一致性。

## 与脑机接口的关系

ASR 源于可用于实时 EEG 的预处理需求。Mullen 等（2015）的高密度可穿戴干电极 EEG 系统研究展示了实时源空间连接及认知状态分类的可行性，ASR 是其处理链中的技术环节。这里不能将整个系统的可行性或分类表现全部归因于 ASR。

在运动想象、可移动 EEG 与认知状态 BCI 中，ASR 可用于异常瞬态预处理；若下游依赖空间协方差（如共空间模式、黎曼分类），需特别检查重建矩阵导致的协方差结构变化及校准一致性。ASR 可在线实现，但有前瞻缓冲、计算开销及状态更新约束；实际解码器须验证重建、拒绝及异常状态下的控制行为。

## 代表性研究与复现信息

### Mullen 等（2015）：实时可穿戴 EEG

高密度干电极 EEG 的实时神经成像与认知监测系统研究。ASR 通过参考数据和滑动窗口空间统计校正短时高幅污染，作为实时处理的一部分。该论文支持技术整合可行性，不提供跨任务统一最优阈值。核验范围：PubMed 摘要、开放论文正文索引与机构仓储。

### Chang 等（2020）：截止参数的系统评估

20 份模拟驾驶 EEG 记录，使用 ICA 及独立成分分类器评价不同 ASR 参数。结果显示眼动及肌电成分相对于脑相关成分更多被去除；保留的部分伪迹成分功率也下降，且后续 ICA 分解质量改善。作者在该评价中提出 20–30 的折中区间。核验范围：PubMed 完整摘要。结论取决于驾驶任务及成分分类代理指标，不是已知逐样本神经真值。

### Blum 等（2019）：黎曼 ASR

27 名参与者，24 通道移动 EEG，在室内外站立/行走条件下记录；各数据块开始时有约 1 min 静息校准。比较指标为眨眼衰减、视觉诱发电位及计算效率。论文在其所选配置下报告 rASR 在三方面均有优势。

原文第 3 节和图 5：使用 MATLAB 2016a、Intel i7 四核及 16 GB 内存处理 158 个数据块，完整处理平均约 5.6 s（rASR）和 10 s（ASR）；核心函数平均约 1.4 s 和 7.7 s。该计算时间是特定离线数据块与硬件配置下的处理耗时，不等于实时输出延迟；两算法参数也经分别设置。核验范围：Frontiers 开放全文相关章节。

### Anders 等（2020）：任务依赖性

研究比较 n-back、单腿站立和快走任务，采用 10 个 $k$ 值并与人工清理比较。原文图 1 及结果第 3.1 节报告，在排除一个 n-back 异常记录后，与人工移除比例相交的 $k$ 范围为：快走 7–14、单腿站立 5–40、n-back 10–45。这是**数据改变量匹配**，不是神经真值最优范围。

RELICA 成分质量指标在 $k\ge10$ 左右达到平台；极低参数下可能出现近偶极但不稳定的成分。作者因此认为不同运动任务间未必存在统一参数建议。核验范围：Springer 开放全文摘要、图 1、图 2 和讨论。

### Somervail 等（2023）：睡眠慢波的反例及改进

研究指出，将清醒 EEG 推荐的 ASR 设置直接用于整夜睡眠记录，可严重削弱慢波；针对睡眠调整处理流程并提供 Dusk2Dawn 插件。其意义是正常的高幅度、长时间尺度生理活动可以被异常检测误处理。Miyakoshi（2023）的评论进一步讨论了按目标慢波尺度调整窗口的必要性。核验范围：论文摘要、出版商正文索引及评论开放正文；详细睡眠各阶段效果和最终参数需结合原文补充材料。

### 复现入口

- [EEGLAB clean\_rawdata 文档](https://eeglab.org/plugins/clean_rawdata/) 与 [详细说明](https://eeglab.org/plugins/clean_rawdata/Documentation.html)。
- [asr\_calibrate.m](https://github.com/sccn/clean_rawdata/blob/master/asr_calibrate.m)：校准与阈值。
- [asr\_process.m](https://github.com/sccn/clean_rawdata/blob/master/asr_process.m)：异常判据、重建与状态。
- [Dusk2Dawn 插件](https://github.com/rsomervail/dusk2dawn)：睡眠 EEG 专用流程，入口来自原论文。

复现时应锁定 EEGLAB、插件、MATLAB/移植版本、提交哈希及运行参数，保留参考数据和掩码。SCCN 文档说明核心源代码存在商业使用许可限制；商业部署应另行核验许可证。本轮仅核查原始代码与文献，未执行 MATLAB 实验。

## 适用限制与失败条件

1. 校准污染严重或跨生理状态不匹配可能使参考估计偏差，导致污染漏检或正常活动误修正。
2. 异常高方差不是生理来源判据。真实睡眠慢波、运动相关活动及任务特异性瞬态可能受到抑制。
3. 大量空间维度同时污染时，剩余观测不足；伪逆可能数值不稳定。限制修正维数也可能保留部分污染。
4. 持续坏道、前端饱和或真实缺测不能因重建输出存在而视为恢复成功。
5. 窗口长度、采样率、通道数、统计滤波、处理分块与参考实现共同影响结果；不同版本的参数名称和缺省值不完全等价。
6. rASR、标准 ASR 与睡眠专用流程的研究条件不同，不能依据一个截止倍数或某次计算时间进行总体排序。
7. ASR 后的协方差变化可能影响后续空间滤波、源定位和连接估计；需要针对任务的验证。
8. 现有研究支持任务相关参数选择，但尚不能由所核验文献建立跨所有设备、人群、任务的统一最优配置。

本轮已核对核心欧氏 ASR 的公开校准、检测和重建代码；部分经典研究及睡眠改进论文仅获得摘要或正文索引，未运行复现实验或锁定动态仓库提交。

## 关键文献与资料

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| (Mullen et al., 2015, IEEE Trans Biomed Eng) | Mullen TR et al. 2015. Real-Time Neuroimaging and Cognitive Monitoring Using Wearable Dry EEG | IEEE Trans Biomed Eng 62(11) | [10.1109/TBME.2015.2481482](https://doi.org/10.1109/TBME.2015.2481482)；[开放仓储](https://escholarship.org/uc/item/24h701z6) | 原始系统研究 | 摘要及正文索引；实时处理链与系统可行性 |
| (Chang et al., 2020, IEEE Trans Biomed Eng) | Chang CY, Hsu SH, Pion-Tonachini L, Jung TP. 2020. Evaluation of Artifact Subspace Reconstruction for Automatic Artifact Components Removal in Multi-Channel EEG Recordings | 67(4):1114–1121 | [10.1109/TBME.2019.2930186](https://doi.org/10.1109/TBME.2019.2930186) | 原始评价研究 | 完整摘要；20 份驾驶 EEG、成分指标及 20–30 参数范围 |
| (Miyakoshi, 2023, Sleep) | Miyakoshi M. 2023. Artifact subspace reconstruction: a candidate for a dream solution for EEG studies, sleep or awake | 46(12):zsad241 | [10.1093/sleep/zsad241](https://doi.org/10.1093/sleep/zsad241) | 方法评论 | 开放正文；矩阵重建原理、阈值和目标时间尺度 |
| (Blum et al., 2019, Front Hum Neurosci) | Blum S et al. 2019. A Riemannian Modification of Artifact Subspace Reconstruction for EEG Artifact Handling | 13:141 | [10.3389/fnhum.2019.00141](https://doi.org/10.3389/fnhum.2019.00141) | 开放原始研究 | 全文相关章节及图 5；rASR、27 人移动 EEG、运行耗时 |
| (Anders et al., 2020, Med Biol Eng Comput) | Anders P, Müller H, Skjæret-Maroni N, Vereijken B, Baumeister J. 2020. The influence of motor tasks and cut-off parameter selection on artifact subspace reconstruction in EEG recordings | Medical & Biological Engineering & Computing | [10.1007/s11517-020-02252-3](https://doi.org/10.1007/s11517-020-02252-3) | 开放原始研究 | 全文相关章节、图 1–3；运动任务依赖性、成分稳定性 |
| (Somervail et al., 2023, Sleep) | Somervail R et al. 2023. Dusk2Dawn: an EEGLAB plugin for automatic cleaning of whole-night sleep electroencephalogram using Artifact Subspace Reconstruction | 46(12):zsad208 | [10.1093/sleep/zsad208](https://doi.org/10.1093/sleep/zsad208)；[PubMed](https://pubmed.ncbi.nlm.nih.gov/37542730/) | 原始方法研究 | 摘要与出版商正文索引；默认清醒参数损失慢波、睡眠专用改进 |
| (EEGLAB, 在线文档, clean\_rawdata) | EEGLAB. Clean\_rawdata EEGLAB plug-in | 官方在线文档；核验 2026-12-08 | [插件说明](https://eeglab.org/plugins/clean_rawdata/)；[详细说明](https://eeglab.org/plugins/clean_rawdata/Documentation.html) | 官方文档 | 上层配置、预处理和版本区别；动态文档 |
| (SCCN, 在线代码, ASR Calibration) | SCCN / Christian Kothe. asr\_calibrate.m | clean\_rawdata master；核验 2026-12-08 | [源代码](https://raw.githubusercontent.com/sccn/clean_rawdata/master/asr_calibrate.m) | 原始实现 | 代码参数分支及参考矩阵/阈值估计段；未锁定提交、未运行 |
| (SCCN, 在线代码, ASR Processing) | SCCN / Christian Kothe. asr\_process.m | clean\_rawdata master；核验 2026-12-08 | [源代码](https://raw.githubusercontent.com/sccn/clean_rawdata/master/asr_process.m) | 原始实现 | 代码参数分支、keep 判据、伪逆、平滑过渡和状态；未锁定提交、未运行 |
