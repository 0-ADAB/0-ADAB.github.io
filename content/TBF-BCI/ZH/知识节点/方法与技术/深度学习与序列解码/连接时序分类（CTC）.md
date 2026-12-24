---
publish: true
type: method
title: 连接时序分类（CTC）
description: 一种对单调离散标签序列的未知对齐进行边缘化的训练目标与解码框架，适用于神经言语解码。
aliases:
- 连接主义时序分类
- 连接时序分类
- Connectionist Temporal Classification
- CTC
review_status: needs_review
agent: GPT-6.2
---

# 连接时序分类（CTC）

> **一句话介绍：** 连接时序分类（Connectionist Temporal Classification，CTC）通过对所有合法的输入—标签对齐路径求和，训练无需逐帧标签的序列识别模型(Graves et al., 2006, ICML)。

## 快速理解

在尝试言语脑机接口（Brain–Computer Interface，BCI）中，研究者可能知道受试者尝试说出的句子，却不知道每个音素发生的精确时刻。CTC 利用整段神经特征和按顺序排列的音素标签训练模型。模型逐时间步给出各标签与空白符的概率，训练时计算所有能产生目标音素序列的路径总概率，而不是指定某一条时间对齐路径。推断时将概率序列转换为音素、字符或其他离散序列（Graves et al., 2006, ICML；Metzger et al., 2023, Nature）。

## 方法目标与适用条件

- **输入：** 变长时间序列，如分窗后的神经活动特征，以及训练阶段对应的有序目标标签序列。
- **输出：** 时间步标签分布及最终离散标签序列；不直接输出连续声波。
- **前提：** 目标顺序与输入时间推进方向相容；编码器输出时间步数足够；标签表有限且不含空白符本身。
- **边界：** CTC 是序列概率模型及损失函数，不是特定的神经网络结构、语言模型或电极记录技术。它不要求逐帧监督，但仍依赖可靠的序列级训练标签（Graves et al., 2006, ICML；Hannun, 2017, Distill）。

## 基本原理

### 标签路径与折叠映射

设编码器输出长度为 $T$（时间步），目标为 $y=(y_1,\ldots,y_U)$，标签集合为 $\mathcal A$，另设空白符 $\varnothing$。在第 $t$ 步，网络给出归一化概率 $q_t(k\mid X)$，其中 $k\in\mathcal A\cup\{\varnothing\}$。$X$ 表示输入神经特征序列，编码器可以包含时序上下文。

路径 $\pi$ 是长度为 $T$ 的扩展标签序列，其概率为

$$
P(\pi\mid X)=\prod_{t=1}^{T}q_t(\pi_t\mid X).
$$

定义折叠映射 $B$：先合并相邻重复符号，再删除空白符。以下为规则演示，并非实验数据。

| 路径 | 折叠输出 |
| --- | --- |
| A A B 空白 | AB |
| A 空白 A B | AAB |
| 空白 A A 空白 | A |

空白符表示该步不产生新输出标签，并不等同于真实静音或无神经活动。合法路径必须按目标次序前进。若目标长度为 $U$，相邻相同标签的对数为 $r$，由折叠规则可得最小输出步数 $T\ge U+r$（Graves et al., 2006, ICML，§3；Hannun, 2017, Distill）。

### 序列概率和训练目标

$$
P(y\mid X)=\sum_{\pi:B(\pi)=y}P(\pi\mid X),
\qquad
\mathcal L_{\mathrm{CTC}}=-\log P(y\mid X).
$$

这里的概率与损失均无量纲。最小化负对数似然使正确序列的总概率增加。不同路径的概率可以共同贡献于同一个标签序列。不能简单把最高概率路径当作最高概率序列（Graves et al., 2006, ICML，式2–4）。

### 前向—后向计算

对非空目标，在首尾和标签间插入空白，构成长度 $S=2U+1$ 的扩展序列 $z$。令 $\alpha_t(s)$ 表示第 $t$ 步到达扩展序列位置 $s$ 的累计合法路径概率。递推形式为：

$$
\alpha_t(s)=q_t(z_s\mid X)
\left[\alpha_{t-1}(s)+\alpha_{t-1}(s-1)+c_s\alpha_{t-1}(s-2)\right],
$$

其中当 $s>2$、$z_s\ne\varnothing$ 且 $z_s\ne z_{s-2}$ 时 $c_s=1$，其余为 0；越界项为 0。初始化 $\alpha_1(1)=q_1(\varnothing\mid X)$、$\alpha_1(2)=q_1(y_1\mid X)$，其他为 0。

$$
P(y\mid X)=\alpha_T(S)+\alpha_T(S-1).
$$

递推允许停留、前进一格和符合条件的跨空白转移，计算量随 $T$ 与 $U$ 的乘积增长，而无需枚举全部路径。后向变量可进一步用于求梯度。实际实现通常在对数域累计概率，避免长序列连乘下溢（Graves et al., 2006, ICML，§4.1；Hannun, 2017, Distill）。

### 推断与条件独立假设

贪心解码先逐步取最大概率标签，再应用 $B$；前缀束搜索（prefix beam search）保留多个前缀，分别累积以空白和非空白结尾的概率。有限束宽会产生搜索近似。语言模型可以在前缀扩展时加入序列评分，但并非 CTC 的必要组成(Hannun, 2017, Distill)。

CTC 的路径因子分解假定给定输入后各输出时间步条件独立。编码器仍可利用过去或未来的输入上下文；该假设不是神经活动在时间上独立，也不是模型没有上下文（Graves et al., 2006, ICML；Hannun, 2017, Distill）。

### 后向递推、状态后验及梯度

下面采用与原始论文等价、但不重复计入当前时刻发射概率的后向变量定义。令 $\mathcal D(s)$ 为状态 $s$ 在下一时刻允许到达的位置集合：包含 $s$、合法的 $s+1$，以及目标位置不是空白且不与当前符号相同的合法 $s+2$。定义 $b_t(s)$ 为已经处于位置 $s$ 时、从 $t+1$ 到 $T$ 完成目标的条件概率。则：

$$
b_T(s)=
\begin{cases}
1,&s\in\{S-1,S\}\\
0,&\text{其他}
\end{cases},
\qquad
b_t(s)=\sum_{j\in\mathcal D(s)}q_{t+1}(z_j\mid X)b_{t+1}(j).
$$

因此 $\alpha_t(s)b_t(s)$ 已恰好包含每个时间步一次发射概率；对于任意 $t$，$\sum_s\alpha_t(s)b_t(s)=P(y\mid X)$。原文的后向变量 $\beta_t(s)$ 含第 $t$ 步发射概率，因此其乘积需要除以该概率。本处明确区别两种定义，避免照搬递推后又重复除法（Graves et al., 2006, ICML，§4.1–4.2，式5–15）。

在 $P(y\mid X)>0$ 时，标签 $k$ 的对齐后验为：

$$
\gamma_t(k)=\frac{\sum_{s:z_s=k}\alpha_t(s)b_t(s)}
{P(y\mid X)}.
$$

这是以正确目标序列为条件、对未知对齐边缘化后得到的软监督分布，满足 $\sum_k\gamma_t(k)=1$。若 $v_{tk}$ 是 softmax 之前的输出分数，应用链式法则可得单样本未归约损失梯度：

$$
\frac{\partial\mathcal L_{\mathrm{CTC}}}{\partial v_{tk}}
=q_t(k\mid X)-\gamma_t(k).
$$

这一结果说明 CTC 不需要外部逐帧真值：网络根据整句标签和当前参数产生软对齐监督；训练继续改变这些后验。$\gamma_t(k)$ 不是某时刻真实神经活动产生标签的独立生理证据。（Graves et al., 2006, ICML，§4.2；此处将原论文梯度改写为后验形式。）

### 完整的数值算例：为什么贪心路径不等于最大概率序列

以下为按公式构造并可穷举核验的数学示例，不是人体研究数据。词表只含 A，两个时间步的 A 概率均为0.4，空白概率均为0.6。

| 路径 | 计算 | 概率 | 折叠输出 |
| --- | --- | ---: | --- |
| 空白、空白 | 0.6×0.6 | 0.36 | 空序列 |
| A、空白 | 0.4×0.6 | 0.24 | A |
| 空白、A | 0.6×0.4 | 0.24 | A |
| A、A | 0.4×0.4 | 0.16 | A |

全部路径概率之和为1。贪心输出为空，正确的最大序列概率对应 A，$P(A\mid X)=0.64$，损失 $-\ln(0.64)\approx0.4463$。给定目标 A，在任一时刻 $\gamma_t(A)=(0.24+0.16)/0.64=0.625$，相应 A 的 logit 梯度为 $0.4-0.625=-0.225$。负梯度意味着单独考虑该 logit 时，梯度下降会提高它。

若目标是 AA，则两个输出步无法产生 AA；至少需要三个时间步，且最短合法路径必须是 A、空白、A。空目标的概率则是所有时间步均为空白的概率乘积，无需访问不存在的第二个状态。该例由原论文概率定义直接计算（Graves et al., 2006, ICML，§3–4；Hannun, 2017, Distill）。

### 前缀束搜索的状态更新

设前缀为 $\ell$，$p_b(\ell)$ 和 $p_n(\ell)$ 是上一时间步分别以空白和非空白结束、折叠后得到该前缀的累计概率。初始化空前缀 $p_b(\emptyset)=1$、$p_n(\emptyset)=0$。每个新时间步，先把所有新状态清零，使用累加而不是覆盖更新：

| 当前输出 | 新前缀 | 增加的概率 |
| --- | --- | --- |
| 空白 | $\ell$（空白结尾） | $(p_b+p_n)q_t(\varnothing)$ |
| $c\ne\mathrm{last}(\ell)$ | $\ell+c$（非空白结尾） | $(p_b+p_n)q_t(c)$ |
| $c=\mathrm{last}(\ell)$ | $\ell$（非空白结尾） | $p_nq_t(c)$ |
| $c=\mathrm{last}(\ell)$ | $\ell+c$（非空白结尾） | $p_bq_t(c)$ |

空前缀没有最后字符，所有非空白符均可直接扩展。对同一前缀合并全部贡献后，按 $p_b+p_n$ 排序剪枝。添加语言模型时应只在相应语言单位实际扩展时计算一次增量评分，而不能对同一重复标签的每帧反复加分。此递推是 Hannun 教程 Inference 的数学整理；不剪枝时得到精确分布，有限束宽则是近似(Hannun, 2017, Distill)。

### 与其他序列训练方法的机制区别

| 训练方式 | 对齐监督 | 输出依赖及长度 |
| --- | --- | --- |
| 帧级交叉熵 | 每个有效时间步需要标签 | 输出标签直接对应帧；额外方法处理变长序列。 |
| CTC | 给定目标序列，无需逐帧标签 | 给定输入后路径概率按时间步分解；标准折叠后输出长度受输入步数约束。 |
| 循环神经网络转导器（RNN-T） | 目标序列，边缘化合法对齐 | 预测网络使用输出历史；可在一个输入时刻发出多个标签。 |

区别依据 Graves 的原始 CTC 和转导器论文（Graves et al., 2006, ICML；Graves, 2012, arXiv）。不能将转导器的二维对齐网格、预测网络或联合网络误记为标准 CTC 的必要部件。

## 实现流程与关键参数

1. 按试次或句子整理神经时间序列与目标标签，确保标签规范一致。
2. 在训练集上拟合预处理；编码器可使用循环神经网络（Recurrent Neural Network，RNN）或其他产生逐步分布的结构。
3. 将编码器输出映射到 $|\mathcal A|+1$ 个类别并计算对数软最大值（log-softmax）。
4. 依据实际编码器输出长度与目标长度计算 CTC 损失，反向传播更新参数。
5. 对独立验证数据选择搜索参数；测试时报告不使用语言模型和使用语言模型的结果（适用时）。

上述为基于原始算法与软件接口整理的通用流程（Graves et al., 2006, ICML；PyTorch, 2.15, CTCLoss；Hannun, 2017, Distill）。

| 参数 | 含义及设置依据 |
| --- | --- |
| 标签词表与空白索引 | 必须与训练标签、输出层及推断实现一致；PyTorch 默认空白索引为0，但可配置。 |
| 输出步长（ms） | 由输入分窗和编码器下采样确定；不得造成目标无法合法对齐。 |
| 输入／目标长度（步／标签） | 批处理填充后仍须传入真实长度；不能把填充时间步计入有效路径。 |
| 损失归约 | `none`、`mean`、`sum` 的尺度不同；PyTorch 的 `mean` 先按目标长度归一化再取批均值。 |
| `zero_infinity` | 可将无穷损失及对应梯度清零；需另行统计非法样本，不能视为修复了对齐。 |
| 束宽与语言模型权重 | 影响搜索成本、错误率及输出偏好；在验证集上选择。 |

（PyTorch, 2.15, CTCLoss；Hannun, 2017, Distill）

### 张量接口、可变长批次与数值实现

PyTorch 的 `CTCLoss` 输入为已经取对数的概率，常见形状 `(T, N, C)`，其中 $N$ 是批次样本数、$C$ 是包括空白符在内的类别数。目标可以用 `(N, S_max)` 的填充矩阵或拼接为一维标签数组表示。实际长度数组必须对应每个样本的有效输出步数和目标符号数（PyTorch, 2.15, CTCLoss，Shape、Parameters）。

对于一维卷积输出长度，若输入有效长度为 $L$，核宽 $K$、步幅 $s$、膨胀系数 $d$、两侧各填充 $p$，常规无 ceil 模式下的整数长度为：

$$
T=\left\lfloor\frac{L+2p-d(K-1)-1}{s}+1\right\rfloor .
$$

多级下采样要逐层更新有效长度。此处是卷积索引范围直接推得的长度规则，而非任何 BCI 研究的默认网络。每个样本均应检查 $T-U-r$；统计其最小值、负值样本及与语速/目标长度的关系。改变时间步长时必须重新评估可对齐性，而不能仅根据原始采样率判断。

对数域前向递推将乘法改成加法、普通加法改成 `logsumexp`：

$$
\operatorname{LSE}(a_1,\ldots,a_n)=m+
\ln\sum_i e^{a_i-m},\quad m=\max_i a_i .
$$

不可达状态为负无穷；当全部输入为负无穷时结果仍为负无穷。训练过程应分别检查模型输出中的 NaN、合法路径数为零、输出长度错误和过高的空白占比。不能只依靠 `zero_infinity` 掩盖数据与模型不匹配。（Graves et al., 2006, ICML，§4.1；PyTorch, 2.15, CTCLoss）

### 建议的独立算法验证

可使用上面的两时间步算例及以下测试集验证自写实现，再与官方库逐样本比较。固定随机种子、类别索引、精度和损失归约；以未归约损失比较而非批均值。

| 测试输入 | 应检验的性质 |
| --- | --- |
| $T=2$、目标 A，概率如算例 | 前向结果0.64，损失约0.4463，两时间步的 A 梯度均为 −0.225。 |
| $T=2$、目标 AA | 不存在合法路径；关闭无穷损失清零时应报无穷损失或显式拒绝。 |
| $T=3$、目标 AA | 唯一合法路径 A、空白、A，概率为三项乘积。 |
| 目标为空 | 仅全空白路径；核验所用软件支持空目标的条件。 |
| 批次中存在填充 | 有效长度不变且仅改填充位置时，同一有效样本的损失应不变。 |
| 小词表、短序列 | 穷举所有路径与动态规划结果一致；不开剪枝的前缀搜索与穷举一致。 |

这组测试直接来自概率定义和官方输入约定，不属于临床验证。真实神经解码模型还须单独验证任务泛化、跨日变化以及端到端延迟。

## 性能评价与质量控制

标签错误率（Label Error Rate，LER）以最小编辑距离度量：

$$
\mathrm{LER}=\frac{S_e+D_e+I_e}{N}\times100\%.
$$

$S_e,D_e,I_e$ 分别为替换、删除、插入数，$N$ 为参考标签总数；标签为音素时对应音素错误率（PER），为单词时对应词错误率（WER）。聚合时注明按全部参考标签计数还是按句平均；插入较多时错误率可能超过 100%（Graves et al., 2006, ICML，§2.1；Card et al., 2024, N Engl J Med，Evaluation）。

建议质量控制：

- 对目标含重复标签、空白占优、极短序列和不同填充长度的样本进行单元测试。
- 对比贪心和束搜索；区分纯神经序列错误率与语言模型处理后的词错误率。
- 先按句子、试次或会话划分数据，再拟合归一化和模型，防止相邻重叠时间窗进入不同集合。
- 对于在线任务同时报告输出延迟和编码器是否使用未来时间窗；CTC 损失本身不能保证流式低延迟。

这些是根据路径约束、实现接口及临床研究评价口径形成的工程检查建议，不代表特定研究已经实施全部检查。

## 与脑机接口的关系

尝试言语与实际音素边界之间可能缺少可测量的时间对应。CTC 使研究者能使用提示句及其音素序列训练解码器。Willett 等的皮层内言语系统使用音素级序列解码；Metzger 等还将 CTC 用于离散声学单位预测，并将结果送入声码器（Willett et al., 2023, Nature；Metzger et al., 2023, Nature）。

CTC 的标签也可选择字符或其他有序符号，但不能直接替代连续声学回归。CTC 输出时刻属于模型对齐结果，不应直接作为真实发音运动的精确时刻。

## 代表性研究与复现信息

### Graves 等：原始方法验证（2006）

- 任务：TIMIT 有声英语语音的音素识别，而非脑信号解码。
- 方法：用 CTC 训练循环神经网络，与隐马尔可夫模型及混合模型比较。
- 证据：原文 §3–4 给出概率、搜索及训练算法；原始语音实验说明方法可用，但不构成临床 BCI 验证。
- 实现入口：[PyTorch CTCLoss](https://docs.pytorch.org/docs/2.15/generated/torch.nn.CTCLoss.html)。（Graves et al., 2006, ICML；PyTorch, 2.15, CTCLoss）

### Metzger 等：离散声学单位序列（2023）

- 对象：一名严重言语及肢体瘫痪的临床试验参与者，高密度皮层表面记录。
- 方法：循环网络以 CTC 预测从参考语音经 HuBERT 提取的离散单位，之后合成波形；参考单位采样率为50 Hz，模型输出单位概率的间隔为5 ms。
- 限制：参考音频来自其他说话者或文本转语音，非参与者实际语音；不能把输出概率间隔当成端到端语音延迟。
- [研究代码](https://github.com/UCSF-Chang-Lab-BRAVO/multimodal-decoding)；受试者级数据需依协议申请。（Metzger et al., 2023, Nature，Methods: Training and inference procedure；Data/Code availability）

## 适用限制与失败条件

- 对齐不可行：目标过长或相邻重复标签过多时，没有合法路径，损失可为无穷。
- 输出依赖受限：复杂的标签间依赖不能由 CTC 路径概率显式建模；外部语言模型可能改善错误率，但也会改变输出。
- 非单调任务：要求大范围重排的输入与输出通常不适合标准 CTC 的对齐规则。
- 生理解释限制：高概率标签尖峰不是精确的神经事件时间标记；错误监督或跨日信号变化仍会导致错误。
- 实时性限制：双向编码器、长输入窗口和搜索均可能增加延迟。

（Graves et al., 2006, ICML；Hannun, 2017, Distill；PyTorch, 2.15, CTCLoss）

## 关键文献与资料

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| (Graves et al., 2006, ICML) | Alex Graves, Santiago Fernández, Faustino Gomez & Jürgen Schmidhuber. Connectionist Temporal Classification: Labelling Unsegmented Sequence Data with Recurrent Neural Networks | ICML 2006:369–376 | [DOI](https://doi.org/10.1145/1143844.1143891)；[作者公开稿](https://www.cs.toronto.edu/~graves/icml_2006.pdf) | 原始方法论文 | 已核验 §2–4 与摘要；原始验证为语音识别，不是BCI。 |
| (Hannun, 2017, Distill) | Awni Hannun. Sequence Modeling With CTC | Distill, 2017 | [DOI](https://doi.org/10.23915/distill.00008) | 技术教程 | 对齐、搜索、语言模型与独立性；非临床证据。 |
| (PyTorch, 2.15, CTCLoss) | PyTorch. CTCLoss | 2.15 文档，核验于2026-12-09 | [官方文档](https://docs.pytorch.org/docs/2.15/generated/torch.nn.CTCLoss.html) | 官方技术文档 | 张量形状、长度、空白、损失归约；固定版本入口。 |
| (Willett et al., 2023, Nature) | Francis R. Willett et al. A high-performance speech neuroprosthesis | Nature 620:1031–1036 | [DOI](https://doi.org/10.1038/s41586-023-06377-x) | 原始人体研究 | 摘要及解码、代码说明；单例，不能证明所有受试者的性能。 |
| (Metzger et al., 2023, Nature) | Sean L. Metzger et al. A high-performance neuroprosthesis for speech decoding and avatar control | Nature, 2023 | [DOI](https://doi.org/10.1038/s41586-023-06443-4)；[全文](https://pmc.ncbi.nlm.nih.gov/articles/PMC10826467/) | 原始人体研究 | 摘要、语音合成训练与推断方法、数据与代码可用性；单例。 |
| (Card et al., 2024, N Engl J Med) | Nicholas S. Card et al. An Accurate and Rapidly Calibrating Speech Neuroprosthesis | N Engl J Med 391:609–618 | [DOI](https://doi.org/10.1056/NEJMoa2314132) | 原始人体研究 | Evaluation 节支持 PER/WER 口径；非 CTC 原始方法论文。 |
| (Graves, 2012, arXiv) | Alex Graves. Sequence Transduction with Recurrent Neural Networks | arXiv:1211.3711, 2012 | [作者稿](https://www.cs.toronto.edu/~graves/icml_2012.pdf)；[arXiv](https://arxiv.org/abs/1211.3711) | 原始方法预印本 | 摘要及§2；用于区分CTC与转导器，不是人体BCI验证。 |
