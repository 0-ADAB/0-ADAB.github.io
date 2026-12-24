---
publish: true
type: method
title: 独立成分分析去伪迹（ICA）
description: 脑电独立成分分析的混合模型、辨识假设、分解与成分判定、选择性重建、稳定性及神经信号保真验证。
aliases:
- ICA 去伪迹
- ICA-based artifact removal
- Independent component analysis-based artifact correction
review_status: needs_review
agent: GPT-6.2
---

# 独立成分分析去伪迹（ICA）

> **一句话介绍：** 独立成分分析去伪迹（Independent component analysis-based artifact removal）通过统计盲源分离估计多通道脑电中的成分活动及其空间投影，识别非目标成分并选择性重建传感器信号(Jung et al., 2000, Psychophysiology)。

## 快速理解

脑电（EEG）电极记录的是多个电生理源经过空间混合形成的电压差，而不是每个电极下方单一神经源的直接读数。眼动、眨眼、肌电和心电等非目标活动也可能投影到多个电极。ICA 利用各成分的统计独立性估计空间解混矩阵。分解后仍需判断哪些成分是伪迹；排除相应成分，再将其余成分投影回原通道空间。

ICA 的三个环节需要分别验证：**分解是否稳定、成分分类是否正确、重建是否保留目标神经信息**。较好的分解指标不等价于准确的伪迹分类，更不等价于无失真的脑电（Delorme et al., 2012, PLoS One；Pion-Tonachini et al., 2019, NeuroImage）。

## 方法目标与适用条件

### 输入、输出与知识边界

- 输入：多通道连续或分段 EEG、通道顺序与参考、采样率、有效数据区间。成分判读通常还需电极位置；辅助眼电（EOG）、心电（ECG）和肌电（EMG）可提供外部信息。
- 输出：成分时间序列、混合与解混矩阵、空间投影、成分标签、剔除集合以及重建后的 EEG。若采用降维，应保存实际有效秩及残余子空间处理方式。
- 适用范围：主要讨论头皮 EEG 的瞬时线性 ICA 及其去伪迹应用。在线递归 ICA 为相关扩展。ICA 不要求一定具备每种伪迹的专用参考传感器，但外部参考有助于独立验证。
- 方法边界：独立成分分析是分解方法，成分分类与删除属于后续操作；不同于直接时域试次剔除、[[TBF-BCI/ZH/知识节点/方法与技术/特征提取与表征/主成分分析（PCA）|主成分分析（PCA）]]、基于参考信号的回归和伪迹子空间重建（ASR）。

### 主要假设

| 假设 | 含义 | 违反时的影响 |
| --- | --- | --- |
| 瞬时线性混合 | 传感器电压为潜在源的线性组合 | 非线性削顶、复杂动态耦合不能用固定线性解混完整表达 |
| 相对稳定的混合矩阵 | 拟合范围内电极位置及源投影近似不变 | 电极移动或跨会话变化可形成多个不同的混合关系 |
| 源具有可分辨的统计结构 | 经典 ICA 利用非高斯性或独立性；时序 BSS 可利用自相关差异 | 相关、近高斯或相似源可能难以区分 |
| 充足有效秩与样本 | 可估计成分数受观测维度及秩限制 | 秩不足、样本不足或噪声过强可造成不稳定分解 |

经典瞬时 ICA 的可辨识条件来自统计模型，而不是 EEG 生理来源已知这一前提。真实脑电往往仅近似满足这些条件（Hyvärinen & Oja, 2000, Neural Networks；EEGLAB, 在线文档, ICA Background）。

## 基本原理

### 1. 混合模型与可辨识性

令 $X\in\mathbb R^{C\times T}$ 为 $C$ 个通道、$T$ 个样本的电压矩阵，去除每通道均值 $\boldsymbol\mu$ 后：

$$
X_0=X-\boldsymbol\mu\mathbf 1^\top=AS+E.
$$

$A\in\mathbb R^{C\times K}$ 为混合矩阵，$S\in\mathbb R^{K\times T}$ 为潜在源活动，$E$ 表示未建模噪声。解混矩阵 $W\in\mathbb R^{K\times C}$ 产生估计 $\hat S=WX_0$。在无噪声、方阵可逆情形下，理想目标为 $WA$ 等于排列与尺度变换。

ICA 不能唯一确定源的排列与幅值尺度：对任意非零对角尺度矩阵 $D$ 和排列矩阵 $P$，可同时变换 $A$ 与 $S$ 而不改变 $X_0$。因此不同拟合中的成分编号、正负号和原始激活幅值不一定可直接比较。经典独立非高斯源的 ICA 模型通常要求至多一个源为高斯分布；否则高斯源子空间的旋转无法由独立性唯一决定(Hyvärinen & Oja, 2000, Neural Networks)。

成分活动的单位取决于矩阵归一化约定；真正以 V 或 μV 表示的成分贡献为 $\boldsymbol a_i\hat{\boldsymbol s}_i$，即成分空间投影与其时间序列的乘积。

### 2. 独立性、互信息及白化

统计独立意味着联合分布可分解为各边缘分布的乘积。对于连续随机变量，互信息（Mutual information）可写为

$$
I(\boldsymbol y)=\sum_{i=1}^K H(y_i)-H(\boldsymbol y),
$$

其中 $H$ 为微分熵，在对数使用自然底时以 nat 为单位。理想独立性对应互信息为零。实际 ICA 利用有限样本及非高斯对比函数近似优化，而不是直接证明真实生理源独立。

白化（Whitening）先消除二阶相关。设中心化协方差的特征分解为 $C_x=U\Lambda U^\top$，取正特征值对应的 $r$ 个有效方向：

$$
Z=\Lambda_r^{-1/2}U_r^\top X_0,\qquad
\frac{ZZ^\top}{T-1}=I_r .
$$

白化后仍需旋转以获得高阶统计独立性。PCA 使成分二阶不相关，通常按方差排序；ICA 则依据独立性或其他源辨识准则确定解。方差大的主成分并不因此必然是伪迹(Hyvärinen & Oja, 2000, Neural Networks)。

### 3. 常见分解算法

| 方法 | 原理与实现要点 | 边界 |
| --- | --- | --- |
| 信息最大化（Infomax） | 使用非线性变换和信息论目标估计解混矩阵 | 固定非线性对应特定源分布假设 |
| 扩展信息最大化（Extended Infomax） | 扩展非线性处理亚高斯和超高斯源 | 仍依赖相对稳定的混合与充分数据 |
| 快速 ICA（FastICA） | 白化后通过固定点迭代优化非高斯对比函数 | 随机初值、非线性函数和收敛准则影响结果 |
| 二阶盲辨识（SOBI/TDSEP） | 利用不同时间延迟下协方差的联合结构 | 属于相关 BSS 方法，利用时序结构，不等同于高阶 ICA |
| 在线递归 ICA（ORICA） | 增量更新白化与解混，适应新数据 | 需要稳定的在线成分识别和状态管理 |

依据： (Hyvärinen & Oja, 2000, Neural Networks)；(Lee et al., 1999, Neural Comput)；(Frølich & Dowding, 2018, Brain Inform)；(Hsu et al., 2016, IEEE Trans Neural Syst Rehabil Eng)。

以一单位向量 $\boldsymbol w$ 的 FastICA 为例，白化后固定点更新可写为

$$
\boldsymbol w_{\rm new}=
E[Zg(\boldsymbol w^\top Z)]-
E[g'(\boldsymbol w^\top Z)]\boldsymbol w,\quad
\boldsymbol w\leftarrow
\frac{\boldsymbol w_{\rm new}}{\|\boldsymbol w_{\rm new}\|_2}.
$$

$Z$ 在期望中表示一个白化样本，$g$ 是所选对比函数的导数，例如 $\tanh$；多成分估计还需去相关或正交化步骤。这一标准形式用于解释 FastICA 更新，不是所有 ICA 软件的实现(Hyvärinen & Oja, 2000, Neural Networks)。

### 4. 选择性重建及秩

设 $D_{\rm keep}$ 是对角矩阵，保留成分取 1、删除成分取 0。若在完整有效秩空间上估计 $\hat S$，令 $\hat A=W^+$，则可表示：

$$
\hat X_{\rm clean}=\boldsymbol\mu\mathbf1^\top+\hat A D_{\rm keep}\hat S .
$$

等价地，在相同重建子空间中可从原数据减去已排除成分的传感器投影。若 $W$ 只作用于部分 PCA 方向，是否恢复其余 PCA 残差属于实现选择；例如 MNE 的默认重建保留未送入 ICA 的 PCA 残差，故 `n_components` 不等同于最终重建秩（MNE-Python, 1.8, ICA Tutorial）。

平均参考变换 $R=I_C-\mathbf1\mathbf1^\top/C$ 的秩为 $C-1$。固定线性坏道插值也不能增加独立维度；已经存在其他秩损失时，各项损失未必可简单相加，宜用有效奇异值及已知处理历史共同确定秩。成分剔除后，重建矩阵还可能产生额外秩损失。协方差逆、白化、空间滤波和源定位均需考虑这一变化。

### 5. 成分识别：从统计分解到生理判读

| 类型 | 常用判读线索 | 容易混淆的情形 |
| --- | --- | --- |
| 眼动与眨眼 | 额部投影、缓慢大幅波形、与 EOG 事件一致 | 额部神经活动、眼动任务相关脑电 |
| 肌电 | 外周或局部投影、不规则宽频高频活动 | 神经 β/γ 活动；肌电也可污染低频 |
| 心电 | 周期性波形、与 ECG 的 R 峰对齐 | 真实心搏诱发电位 |
| 工频 | 窄频谱峰与电网频率相符 | 目标频带靠近工频或非平稳污染 |
| 通道噪声 | 局部空间投影、突跳或异常波形 | 局灶脑活动、坏电极造成的多成分异常 |

这些是辅助判据，不是充分条件。尤其肌电与神经源可能混合于同一成分；频率或空间位置单独不足以证明来源（Jung et al., 2000, Psychophysiology；Frølich & Dowding, 2018, Brain Inform；McMenamin et al., 2010, NeuroImage）。

ICLabel 提供七类成分的组成式分类输出：脑、肌肉、眼、心脏、工频、通道噪声、其他。MARA（Multiple Artifact Rejection Algorithm）属于自动成分判定方法，其训练依赖人工标注。SASICA（Semi-Automated Selection of Independent Components of the electroencephalogram for Artifact correction）提供成分评价指标及人机辅助判断。上述方法的标签预测均不是独立生理真值（Winkler et al., 2011, Behav Brain Funct；Pion-Tonachini et al., 2019, NeuroImage；Chaumon et al., 2015, J Neurosci Methods）。

## 实现流程与关键参数

### 1. 数据准备与秩检查

- 检查平直、削顶、无效采样、严重电极运动和持续坏道。优先剔除不适合参与稳定解混模型拟合的数据，同时保留能够代表欲分离污染类型的有效样本。
- 记录参考方式及有效通道；若已平均参考、插值或应用空间投影，明确对应秩变化。不要在秩不足时强制估计等于原通道数的成分。
- 确保参与拟合的各通道有一致的时间基准。辅助 EOG/ECG 是否参加 ICA 拟合应依据参考及混合条件决定；不适合混合建模的传感器可仅用于识别。

### 2. 滤波、数据长度与拟合

低频漂移、非常缓慢的非平稳趋势会影响 ICA 分解。Winkler 等在听觉 oddball ERP 数据上发现，拟合前采用 1–2 Hz 高通获得较好的信噪比、单试次分类与近偶极成分指标。这不是 ERP 最终分析必须使用 1–2 Hz 高通的依据(Winkler et al., 2015, EMBC)。

对于需要保留慢波或低频 ERP 的任务，可在同一记录的较高高通截止频率副本上拟合，随后将空间解混作用于与之通道、参考、有效秩及混合关系兼容的较低高通数据。原理是固定的空间线性变换可以在不同时间滤波版本上复用；仍需验证低频目标信息保留。禁止直接将不同会话、不同电极布局或不同参考下的矩阵视作可互换（EEGLAB, 在线文档, RunICA；MNE-Python, 1.8, ICA Tutorial）。

EEGLAB 的经验规则以每通道 $kC^2$ 个样本衡量数据量，$k$ 需要随维数及数据性质调整。这不是数学保证。报告时还应考虑有效数据长度、采样间的自相关及所包含状态。单纯提高采样率不能保证提供同等增加的独立统计信息（EEGLAB, 在线文档, ICA Background）。

### 3. 成分筛选与重建

1. 保存 ICA 算法、初始化、种子、收敛参数、白化及降维配置，执行分解。
2. 检查有效成分的时间序列、空间图、频谱、异常数值与收敛状态；必要时复跑并比较成分稳定性。
3. 用 EOG/ECG、事件时标、自动分类和专家判读共同形成排除依据。对混合或低置信度成分保留人工复核。
4. 在排除列表确定后执行重建，并对比处理前后波形、目标事件相关特征及参考污染量。
5. 保存拟合对象或矩阵、实际保留/删除成分编号、模型标签及概率、排除理由与软件版本。

### 关键参数表

| 参数 | 类型或单位 | 设置及验证 |
| --- | --- | --- |
| 拟合通道、参考 | 名称、矩阵 | 与最终应用数据兼容 |
| 有效秩及 ICA 维数 | 整数 | 根据奇异值及实际预处理历史确定 |
| 拟合时长、数据采样 | s、Hz、点数 | 覆盖目标活动与伪迹状态；记录有效数据量 |
| 高通/低通、工频处理 | Hz、滤波器与相位 | 分别记录拟合副本和最终分析数据 |
| 拟合算法 | 方法、实现版本 | 不同目标及数据维度下独立验证 |
| 迭代、容差、随机状态 | 数值 | 检查收敛和重复稳定性 |
| 分类器、成分阈值 | 版本、0–1 | 与目标人群、任务及错误代价相适应 |
| PCA 残差重建 | 维数、模式 | 明确最终维度，避免无意降秩 |
| 排除成分 | 编号、类别及理由 | 保留逐成分审计记录 |

在 MNE-Python 1.8 中，`ICA.fit()` 与 `ICA.apply()` 分别承担拟合与重建；`n_components` 和 `n_pca_components` 应区分。EEGLAB 的 `runica`/`pop_runica` 提供 ICA 分解及相关参数。具体 API 的参数和默认行为须以锁定的软件版本为准。

## 性能评价与质量控制

### 分解质量与稳定性

- 互信息降低量：评估统计依赖是否下降，但估计方法和数据量影响数值。
- 近偶极性（Dipolarity）：以等效电流偶极拟合空间图的残差方差衡量空间解释程度。近偶极成分不必然是目标神经源，且不保证所有神经成分近偶极。
- 分半或重复拟合：根据空间图、成分时序或其他匹配指标对齐两个解，考虑排列与符号不定性，检查关键成分是否复现（Delorme et al., 2012, PLoS One；Groppe et al., 2009, NeuroImage）。

### 分类质量

在有独立人工标签或受控真值的条件下，报告各类混淆矩阵、精确率、召回率与平衡准确率：

$$
BA=\frac1L\sum_{\ell=1}^L\frac{TP_\ell}{TP_\ell+FN_\ell}.
$$

$L$ 为类别数，要求各类分母非零。ICLabel 原文附录 A 采用此类评价指标。人工标签也可能存在专家间分歧；不能将模型给出的 0.9 类别分数直接理解为某个成分真实生理来源已被证明(Pion-Tonachini et al., 2019, NeuroImage)。

### 神经信号保真与下游任务

- 以 EOG/ECG 对齐后的平均波形、辅助传感器关联、受控肌肉动作等验证污染减少。不能仅用相同判据训练并验证。
- 检查事件相关电位（ERP）幅值及潜伏期、事件相关去同步（ERD）、目标频带功率和空间分布，防止与污染同步的真实活动被删除。
- 若有参考数据，计算 $NRMSE=\|\hat X-X_{\rm ref}\|_F/\|X_{\rm ref}\|_F$；需相同采样点、参考、通道和单位，分母非零。真实脑电常缺乏精确无污染真值。
- 报告排除成分数、被删除的实际传感器贡献、有效秩变化及被剔除记录长度。由于 ICA 成分投影在传感器空间未必相互正交，不应将各成分投影方差机械解释为可直接相加的独立贡献。
- 对 BCI 解码采用独立训练/验证/测试划分。若拟合 ICA、自动分类阈值或选择成分时使用了测试集，需明确为相应的离线或转导设定，不得冒充严格独立预测。

以上为依据分解与验证原理给出的质量控制建议。肌电校正研究显示，头皮空间改善并不保证源空间估计准确(McMenamin et al., 2010, NeuroImage)。

## 与脑机接口的关系

在 EEG BCI 中，眼动及肌电可能污染运动意图、ERP 或稳态视觉诱发响应等特征；当污染与类别标签关联时，还可能导致解码器利用非目标信号。ICA 可用于离线清理或预先拟合的固定空间变换，但是否提升目标解码必须在任务中验证。

Hsu 等提出在线递归 ICA（ORICA），通过递归最小二乘白化和增量更新进行实时高密度 EEG 源分离。ICLabel 原文也讨论了近实时 REST 工具链中的成分判定（Hsu et al., 2016, IEEE Trans Neural Syst Rehabil Eng；Pion-Tonachini et al., 2019, NeuroImage）。在线分解还需处理成分顺序变化、标签更新、模型适应阶段及延迟，不能直接将离线完整记录上的 ICA 结果视为在线系统性能。

## 代表性研究与复现信息

### Jung 等（2000）：经典去伪迹方法

提出以 ICA 分离 EEG 中多类污染，解决传统回归缺乏相应独立参考通道及可能减去神经贡献的问题。同期视觉 ERP 研究进一步报告，在其研究条件下，即使缺乏完整无伪迹单试次，也可通过成分处理保留各通道与试次的 ERP 贡献(Jung et al., 2000, Clin Neurophysiol)。这不意味着任意严重污染均能无损恢复。核验范围：两篇论文的 PubMed/出版商摘要。

### Delorme 等（2012）：分解算法比较

13 份 71 通道头皮 EEG 数据，比较 22 种 ICA/BSS 算法，评价互信息降低、成分间残余依赖及近偶极性。结果为 ICA 算法选择提供分解层面的依据；它不是带有已知神经真值的完整去伪迹评价。来源：PubMed 摘要与机构开放仓储正文片段。

### Winkler 等（2015）：拟合前高通条件

21 名参与者听觉 oddball ERP，使用 MARA 识别伪迹成分。1–2 Hz 高通条件在该研究中获得较好的 SNR、单试次分类及近偶极指标；相对于不去伪迹，ICA 提高了 SNR 和分类准确率，而所比较的眼电回归未显示同样改善。该结果依赖任务及所使用的分类器，不作为所有 EEG 分析滤波默认值。核验范围：PubMed 完整摘要。

### McMenamin 等（2010）：肌电校正的限制

17 名参与者，分别改变神经活动与肌肉活动以评价校正有效性。不同成分排除方案移除 EEG 方差约三分之一至四分之三；部分方案在头皮空间表现适当，但研究发现颅内源空间估计有效性较低，可能与神经和肌电源未充分分离有关。该结果说明大量污染方差减少并不能独立证明神经源恢复（PubMed 完整摘要）。

### Frølich & Dowding（2018）：运动相关肌电

18 名参与者执行自定时足部运动；利用运动相关 ERD 与肌电功率增加的相反变化评价校正。研究比较扩展 Infomax、FastICA、TDSEP 及 Fourier-ICA、SSD，发现五种方法均明显降低污染，拟合前高通的重要性大于所比较方法间的差异，扩展 Infomax 在该数据上表现最好。来源：开放全文第 1–4 节及摘要。其 ERD 是生理代理评价而不是已知逐采样神经真值。

### MARA 与 ICLabel：自动分类

Winkler 等（2011）的 MARA 为自动伪迹判定提供训练数据及实现。Pion-Tonachini 等（2019）的 ICLabel 数据库包含来自 6000 余份 EEG 记录的 20 万余成分特征，其中 6000 余成分具有相应标签；独立专家测试集包含另外 10 份记录中的 130 个成分，由 6 名专家标注。分类器用七类组成式输出表示判定。独立成分测试不能被解释为逐采样神经真值或下游 BCI 准确率。复现入口：原论文及其数据、分类器项目；本轮未重新运行训练或测试。

### 复现入口与记录要求

- [EEGLAB ICA 实现教程](https://eeglab.org/tutorials/06_RejectArtifacts/RunICA.html)：分解、秩检查、成分检查。
- [MNE-Python 1.8 ICA 教程](https://mne.tools/1.8/auto_tutorials/preprocessing/40_artifact_correction_ica.html)：拟合、PCA 残差与选择性重建。
- 分半稳定性评价可参照 Groppe 等（2009）的分解匹配方法。复现实验需锁定版本、通道、数据区间、初始化、滤波、秩、分类器与排除阈值，保存完整重建记录。

## 适用限制与失败条件

- ICA 成分不是经解剖验证的独立神经元或脑区活动；模型只根据数据估计可分辨统计成分。
- 神经与非神经活动同步或空间混合相似时，成分可能同时包含两者。删除混合成分会导致目标信息损失。
- 电极/导线运动、非平稳空间投影、瞬态高幅污染及严重饱和不适合仅依赖固定 ICA。
- 拟合维数大于有效秩、样本不足或过度降维会影响稳定性与可分离性。成分剔除还可能改变空间协方差结构。
- 自动分类受训练数据、人群、参考与成分质量影响。SASICA 研究提示自动判据应作为辅助而非无监督保证(Chaumon et al., 2015, J Neurosci Methods)。
- 对肌电校正，头皮波形或高频功率改善不能单独证明源空间信号无污染。
- 分解质量与最终任务结果应分别评价；不存在由这些研究证明的统一最佳 ICA 算法或删除阈值。

本轮核验了经典研究摘要、多项对照验证、开放论文相关章节及正式软件文档；部分经典论文全文和自动分类器完整测试数值尚未逐项核验，未进行软件运行复现。

## 关键文献与资料

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| (Hyvärinen & Oja, 2000, Neural Networks) | Hyvärinen A, Oja E. 2000. Independent component analysis: algorithms and applications | 13(4–5):411–430 | [PMID 10946390](https://pubmed.ncbi.nlm.nih.gov/10946390/)；[作者方法入口](https://www.cs.helsinki.fi/u/ahyvarin/papers/fastica.shtml) | 方法综述 | 出版商正文片段、作者书目；ICA 可辨识、白化、FastICA 标准模型 |
| (Lee et al., 1999, Neural Comput) | Lee TW, Girolami M, Sejnowski TJ. 1999. Independent component analysis using an extended infomax algorithm for mixed subgaussian and supergaussian sources | Neural Computation | [PMID 9950738](https://pubmed.ncbi.nlm.nih.gov/9950738/) | 原始方法 | 摘要；扩展 Infomax 对源分布的处理 |
| (Jung et al., 2000, Psychophysiology) | Jung TP, Makeig S, Humphries C, Lee TW, McKeown MJ, Iragui V, Sejnowski TJ. 2000. Removing electroencephalographic artifacts by blind source separation | 37:163–178 | [10.1111/1469-8986.3720163](https://doi.org/10.1111/1469-8986.3720163) | 原始研究 | 摘要及出版商记录；多类 EEG 去伪迹 |
| (Jung et al., 2000, Clin Neurophysiol) | Jung TP et al. 2000. Removal of eye activity artifacts from visual event-related potentials in normal and clinical subjects | Clinical Neurophysiology | [PMID 11018488](https://pubmed.ncbi.nlm.nih.gov/11018488/) | 原始研究 | 摘要；视觉 ERP 及试次保留，非普遍保证 |
| (Delorme et al., 2012, PLoS One) | Delorme A, Palmer J, Onton J, Oostenveld R, Makeig S. 2012. Independent EEG sources are dipolar | 7(2):e30135 | [10.1371/journal.pone.0030135](https://doi.org/10.1371/journal.pone.0030135)；[开放仓储](https://escholarship.org/uc/item/2sq5459r) | 原始比较研究 | 摘要与正文片段；22 种算法、13 份 71 通道记录、分解指标 |
| (Winkler et al., 2015, EMBC) | Winkler I, Debener S, Müller KR, Tangermann M. 2015. On the influence of high-pass filtering on ICA-based artifact reduction in EEG-ERP | IEEE EMBC:4101–4105 | [10.1109/EMBC.2015.7319296](https://doi.org/10.1109/EMBC.2015.7319296) | 会议原始研究 | 完整摘要；21 名参与者、oddball、1–2 Hz 拟合高通 |
| (McMenamin et al., 2010, NeuroImage) | McMenamin BW et al. 2010. Validation of ICA-based myogenic artifact correction for scalp and source-localized EEG | 49(3):2416–2432 | [10.1016/j.neuroimage.2009.10.010](https://doi.org/10.1016/j.neuroimage.2009.10.010) | 原始验证研究 | 完整摘要；17 人、肌电校正的头皮/源空间限制 |
| (Frølich & Dowding, 2018, Brain Inform) | Frølich L, Dowding I. 2018. Removal of muscular artifacts in EEG signals: a comparison of linear decomposition methods | 5:13–22 | [10.1007/s40708-017-0074-6](https://doi.org/10.1007/s40708-017-0074-6) | 开放原始研究 | 摘要与正文第 1–4 节相关片段；18 人足部运动及分解比较 |
| (Winkler et al., 2011, Behav Brain Funct) | Winkler I, Haufe S, Tangermann M. 2011. Automatic classification of artifactual ICA-components for artifact removal in EEG signals | 7:30 | [10.1186/1744-9081-7-30](https://doi.org/10.1186/1744-9081-7-30) | 原始方法 | 开放正文片段；MARA、训练及标注资料 |
| (Pion-Tonachini et al., 2019, NeuroImage) | Pion-Tonachini L, Kreutz-Delgado K, Makeig S. 2019. ICLabel: An automated electroencephalographic independent component classifier, dataset, and website | NeuroImage | [10.1016/j.neuroimage.2019.05.026](https://doi.org/10.1016/j.neuroimage.2019.05.026)；[开放仓储](https://escholarship.org/uc/item/3zq17537) | 原始方法 | 摘要、正文第 3.2 节及附录 A 的可取得片段；分类类别、数据规模、专家测试 |
| (Chaumon et al., 2015, J Neurosci Methods) | Chaumon M et al. 2015. A practical guide to the selection of independent components of the electroencephalogram for artifact correction | Journal of Neuroscience Methods | [PMID 25791012](https://pubmed.ncbi.nlm.nih.gov/25791012/) | 方法与验证 | 摘要；SASICA 辅助成分选择及监督限制 |
| (Groppe et al., 2009, NeuroImage) | Groppe DM, Makeig S, Kutas M. 2009. Identifying reliable independent components via split-half comparisons | 45(4):1199–1211 | [10.1016/j.neuroimage.2008.12.038](https://doi.org/10.1016/j.neuroimage.2008.12.038) | 原始验证方法 | 摘要及正文索引；分半稳定性 |
| (Hsu et al., 2016, IEEE Trans Neural Syst Rehabil Eng) | Hsu SH et al. 2016. Real-Time Adaptive EEG Source Separation Using Online Recursive Independent Component Analysis | 24(3) | [10.1109/TNSRE.2015.2508759](https://doi.org/10.1109/TNSRE.2015.2508759) | 原始方法 | 摘要及开放仓储；递归白化与增量分解 |
| (EEGLAB, 在线文档, ICA Background) | EEGLAB. Independent Component Analysis: background and theory | 在线文档，核验 2026-12-08 | [ICA Background](https://eeglab.org/tutorials/ConceptsGuide/ICA_background.html) | 官方文档 | 样本量经验规则、源混合与算法实践；未锁定版本 |
| (EEGLAB, 在线文档, RunICA) | EEGLAB. Independent Component Analysis | 在线文档，核验 2026-12-08 | [RunICA](https://eeglab.org/tutorials/06_RejectArtifacts/RunICA.html) | 官方文档 | 预处理、秩及拟合，未锁定版本 |
| (MNE-Python, 1.8, ICA Tutorial) | MNE-Python. Repairing artifacts with ICA | 1.8.0 文档 | [ICA Tutorial](https://mne.tools/1.8/auto_tutorials/preprocessing/40_artifact_correction_ica.html) | 版本化官方文档 | 拟合、白化、选择性重建、PCA 残差；未运行 |
