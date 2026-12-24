---
publish: true
type: method
title: "隐马尔可夫模型（HMM）"
description: "通过离散隐状态的马尔可夫转移与状态条件观测分布描述神经时间序列，实现状态概率估计、序列解码与脑机接口离散控制的方法。"
aliases:
  - Hidden Markov model
  - HMM
review_status: needs_review
agent: GPT-6.2
---

# 隐马尔可夫模型（HMM）

> **一句话介绍：** 隐马尔可夫模型（Hidden Markov model，HMM）通过不可直接观测的离散状态及其随机转移规律描述观测序列，可用于根据神经活动推断运动准备、离散控制意图或其他随时间变化的潜在状态。(Paninski, 2007, Columbia HMM Notes, §1; Kemere et al., 2008, J Neurophysiol)

## 快速理解

在运动脑机接口（Brain–computer interface，BCI）中，单个时间窗的放电活动可能不足以区分使用者正在等待、准备运动还是执行运动。HMM 不仅考虑各状态产生当前神经活动的可能性，还考虑此前状态与当前状态之间的转移概率。这样，解码器能够利用连续观测及任务的时间结构，而不必将各时间窗视为互不相关的分类问题。

例如，可以将等待和选择设为两个候选隐状态，通过校准获得它们的神经观测分布及转移概率。收到新神经数据时，先根据上一时刻的状态概率预测当前状态，再根据新观测修正预测。系统可以据此产生离散选择指令，同时使用另一个连续解码器估计光标速度。(Kao et al., 2017, IEEE TBME, 摘要)

隐状态也可以是拼写任务中的目标字符，或者由无监督学习发现的神经活动模式。不同应用的状态语义并不相同；模型发现的统计状态不能未经独立验证就解释为真实认知状态。

## 方法目标与适用条件

本节点主要讨论离散时间、有限离散隐状态、时间齐次的一阶 HMM，以及神经解码常用的离散、 Gaussian 和 Poisson 观测模型。不展开连续时间 HMM、隐半马尔可夫模型或切换线性动态系统的完整推断算法。

| 项目 | 内容 |
| --- | --- |
| 目标 | 估计隐状态概率、恢复状态路径、识别整段观测的类别或检测状态转换 |
| 原始输入 | EEG、皮层尖峰记录或其他神经时间序列；部分任务还可结合语言等先验信息 |
| 模型输入 | 按统一时间步组织的观测向量或离散符号序列 |
| 隐状态 | 有限个候选状态；可以有预定义任务语义，也可以是统计潜在状态 |
| 参数 | 初始状态分布、状态转移矩阵及各状态的观测分布参数 |
| 训练条件 | 带状态标签的校准数据、部分标注数据或仅含观测的序列，依训练方式而定 |
| 输出 | 滤波概率、平滑概率、最可能状态路径、序列似然或由其转换的控制指令 |
| 适用条件 | 状态表示、时间尺度及条件观测模型能够近似任务的统计结构 |

依据：Paninski (2007, Columbia HMM Notes, §§1–1.5)；Fraser (2008, SIAM, ch. 2)；Kemere et al. (2008, J Neurophysiol)。

HMM 不要求观测本身是离散量，也不要求所有状态具有高斯观测分布。标准模型的马尔可夫性是关于隐状态的条件独立假设，而不是假设所有神经观测独立同分布。状态转移概率固定也不意味着序列的边缘分布从初始时刻开始就平稳。

## 基本原理

### 隐状态与观测的概率结构

设 $s_t\in\{1,\ldots,K\}$ 为第 $t$ 个时间步的隐状态，$y_t$ 为对应观测，$T$ 为序列长度。采用以下模型参数：

$$
\theta=(\pi,A,\{\eta_j\}_{j=1}^K),
$$

$$
\pi_i=P(s_1=i),\qquad
A_{ij}=P(s_{t+1}=j\mid s_t=i).
$$

其中 $K$ 为状态数，$\pi$ 为初始概率向量，$A$ 为 $K\times K$ 行随机矩阵，$\eta_j$ 为第 $j$ 个状态的观测分布参数。定义观测似然 $b_j(y)=p(y\mid s_t=j;\eta_j)$。

$$
\pi_i\ge0,\quad \sum_i\pi_i=1,\qquad
A_{ij}\ge0,\quad\sum_j A_{ij}=1.
$$

标准 HMM 的一阶马尔可夫及条件观测假设为：

$$
P(s_t\mid s_{1:t-1},y_{1:t-1})
=P(s_t\mid s_{t-1}),
$$

$$
p(y_{1:T}\mid s_{1:T})=\prod_{t=1}^T b_{s_t}(y_t).
$$

因此，联合分布分解为

$$
p(s_{1:T},y_{1:T}\mid\theta)
=\pi_{s_1}b_{s_1}(y_1)
\prod_{t=2}^T A_{s_{t-1}s_t}b_{s_t}(y_t).
$$

公式依据：Paninski (2007, Columbia HMM Notes, §1, Eqs. 1–10)，按从 $t=1$ 开始的统一索引整理。

概率图结构如下（根据该讲义 Fig. 1a 重绘为文本）：

```text
s1  --->  s2  --->  s3  ---> ... ---> sT
|         |         |                 |
v         v         v                 v
y1        y2        y3                yT
```

状态之间的箭头表示模型设定的条件依赖关系，不是已经证实的神经生理因果连接。观测之间可以因共享隐状态而呈现边缘相关性。

### 常见观测模型

#### 离散观测

若 $y_t\in\{1,\ldots,M\}$ 为离散符号，则

$$
b_j(y_t=m)=E_{jm},\qquad
E_{jm}\ge0,\quad\sum_{m=1}^M E_{jm}=1.
$$

$E$ 为 $K\times M$ 的观测概率矩阵。若将连续神经特征量化为符号，量化规则必须在训练与部署中一致；量化可能丢失信息。

#### 多元高斯观测

若 $y_t\in\mathbb R^d$ 为连续特征，可采用状态条件高斯模型：

$$
b_j(y)=\mathcal N(y;\mu_j,\Sigma_j)
=\frac{\exp[-\frac12(y-\mu_j)^\top
\Sigma_j^{-1}(y-\mu_j)]}
{(2\pi)^{d/2}|\Sigma_j|^{1/2}}.
$$

$\mu_j$ 为 $d$ 维均值，$\Sigma_j$ 为 $d\times d$ 正定协方差。协方差元素的单位为对应特征单位的乘积。$b_j$ 是概率密度，不是某一连续特征值出现的概率；密度数值可以大于 1。

该形式是将多元高斯密度代入一般 HMM 观测模型。可用于连续频带特征等数值表示，但真实 EEG 特征不一定服从高斯分布。高维小样本时需检查协方差秩，考虑对角协方差、共享协方差或正则化。

#### 条件独立泊松观测

对于 $N$ 个神经单元，令 $y_{tn}$ 为长度 $\Delta$ 秒的时间窗内第 $n$ 个单元的尖峰计数，$\lambda_{jn}$ 为状态 $j$ 下该单元的放电率（spikes/s）。若假定窗内状态固定、速率恒定且给定状态后各单元计数独立，则

$$
b_j(y_t)=\prod_{n=1}^N
\frac{(\Delta\lambda_{jn})^{y_{tn}}}
{y_{tn}!}\exp(-\Delta\lambda_{jn}).
$$

$\Delta\lambda_{jn}$ 是无量纲的期望尖峰计数，$y_{tn}$ 为非负整数。若速率为零，零计数的概率为 1，正计数的概率为 0，须在实现中正确处理。

对数似然可写为

$$
\log b_j(y_t)=\sum_n
[y_{tn}\log(\Delta\lambda_{jn})
-\Delta\lambda_{jn}-\log(y_{tn}!)].
$$

在仅比较同一观测的不同候选状态时，阶乘项可以消去；报告完整数据似然时应保留相应归一化项。

依据：Paninski (2007, Columbia HMM Notes, §1.1)；Kemere et al. (2008, J Neurophysiol)。条件独立泊松模型不能直接刻画给定状态后的额外放电相关结构；Katahira et al. (2010, Neural Comput, 摘要) 研究了带相关项的多元泊松观测作为扩展。不能仅因使用泊松计数就断言模型精确描述了尖峰历史依赖。

### 状态持续时间与转移结构

对标准时间齐次 HMM，若进入状态 $i$ 后每步以概率 $A_{ii}$ 留在该状态，且 $A_{ii}<1$，则连续停留步数 $D_i$ 的分布为

$$
P(D_i=d)=A_{ii}^{d-1}(1-A_{ii}),\quad d=1,2,\ldots,
$$

$$
\mathbb E[D_i]=\frac{1}{1-A_{ii}}.
$$

若时间步长为 $\Delta$ 秒，期望停留时间为 $\Delta/(1-A_{ii})$ 秒。该式由马尔可夫转移假设直接推导；若 $A_{ii}=1$，该状态为吸收状态，停留时间不会按上述有限均值公式计算。

例如，在 20 ms 时间步下，$A_{ii}=0.98$ 对应平均停留 50 步，即 1 s。这只是数学演示，不是推荐的 BCI 转移参数。

可根据任务设定允许的转移，例如遍历式结构或从准备到执行的左至右结构。零转移意味着该路径在模型内不可能发生。过强的拓扑约束可能阻止真实但少见的状态变化。Kemere et al. (2008, J Neurophysiol, Fig. 2) 比较了不同的状态拓扑及运动阶段表示。

若实际状态具有明显非几何停留时间，可采用隐半马尔可夫模型（Hidden semi-Markov model，HSMM）显式建模持续时间，或使用多个子状态近似阶段结构。两种方式都会改变模型参数及推断方法，不能将其视为基础 HMM 的无条件等价实现。

### 前向算法与在线滤波

HMM 的三个经典计算任务是：计算观测序列似然、估计状态序列、学习模型参数。(Fraser, 2008, SIAM, ch. 2)

定义前向量：

$$
\alpha_t(j)=p(y_{1:t},s_t=j\mid\theta).
$$

初始化、递推与终止分别为

$$
\alpha_1(j)=\pi_j b_j(y_1),
$$

$$
\alpha_t(j)=b_j(y_t)\sum_i\alpha_{t-1}(i)A_{ij},
\quad t=2,\ldots,T,
$$

$$
p(y_{1:T}\mid\theta)=\sum_j\alpha_T(j).
$$

对于连续观测，以上联合量含概率密度。通过动态规划无需枚举 $K^T$ 条隐状态路径；稠密转移矩阵情况下，忽略观测似然计算成本，前向递推为 $O(TK^2)$。

在线实现常直接维护归一化滤波概率 $f_t(j)=P(s_t=j\mid y_{1:t})$：

$$
r_1(j)=\pi_j,\qquad
r_t(j)=\sum_i f_{t-1}(i)A_{ij},\quad t>1,
$$

$$
c_t=\sum_j r_t(j)b_j(y_t),\qquad
f_t(j)=\frac{r_t(j)b_j(y_t)}{c_t}.
$$

其中 $r_t$ 为预测分布，$c_t$ 为当步观测的条件概率或密度。只要各步似然为正，

$$
\log p(y_{1:T}\mid\theta)=\sum_t\log c_t.
$$

滤波概率仅依赖截至当前的观测，可以用于因果实时解码。若所有候选状态的观测似然均为零，归一化无定义，应记录模型或输入异常，而非任意输出正常控制指令。

公式依据：Paninski (2007, Columbia HMM Notes, §1.3)；Fraser (2008, SIAM, §2.1)。归一化形式为前向递推的直接代数整理。

### 后向算法与离线平滑

定义后向量：

$$
\beta_t(i)=p(y_{t+1:T}\mid s_t=i,\theta).
$$

递推为

$$
\beta_T(i)=1,\qquad
\beta_t(i)=\sum_j A_{ij}b_j(y_{t+1})\beta_{t+1}(j).
$$

单时刻状态的平滑后验为

$$
\gamma_t(i)=P(s_t=i\mid y_{1:T},\theta)
=\frac{\alpha_t(i)\beta_t(i)}
{\sum_j\alpha_t(j)\beta_t(j)}.
$$

它利用整段观测，包括相对时刻 $t$ 的未来数据。逐时刻取 $\arg\max_i\gamma_t(i)$ 可在逐点零一损失下最小化期望错误步数，但得到的路径未必满足模型允许的所有转移。

相邻状态联合后验为

$$
\xi_t(i,j)=
\frac{\alpha_t(i)A_{ij}b_j(y_{t+1})\beta_{t+1}(j)}
{p(y_{1:T}\mid\theta)},\quad t<T.
$$

有 $\sum_j\xi_t(i,j)=\gamma_t(i)$，以及 $\sum_i\xi_t(i,j)=\gamma_{t+1}(j)$。这些量是后续 EM 参数估计的期望计数依据。

依据：Paninski (2007, Columbia HMM Notes, §§1.3–1.5)；Fraser (2008, SIAM, §§2.2、2.4)。上述公式采用未经缩放的前向、后向变量；采用缩放算法时必须使用一致的缩放规则。平滑准确率不能直接当作实时滤波准确率。固定滞后平滑可以在允许延迟的应用中使用，但应明确延迟长度。

### Viterbi 最可能路径解码

Viterbi 算法求解整段状态路径的最大后验估计：

$$
\hat s_{1:T}=\arg\max_{s_{1:T}}
P(s_{1:T}\mid y_{1:T},\theta).
$$

固定观测和参数时，等价于最大化联合分布。采用对数域，定义 $v_t(j)$ 为截至 $t$ 且终止于状态 $j$ 的最优路径联合对数概率：

$$
v_1(j)=\log\pi_j+\log b_j(y_1),
$$

$$
v_t(j)=\log b_j(y_t)+
\max_i[v_{t-1}(i)+\log A_{ij}],
$$

$$
\psi_t(j)=\arg\max_i[v_{t-1}(i)+\log A_{ij}].
$$

终点取 $\hat s_T=\arg\max_j v_T(j)$，然后按

$$
\hat s_t=\psi_{t+1}(\hat s_{t+1})
$$

从末尾回溯到起点。零概率在对数域表示为负无穷；并列路径需定义确定的处理方式。若所有路径不可能，应显式报告失败。

Viterbi 以整条路径为优化对象，与逐点最大后验的优化损失不同。标准全序列回溯需要后续观测，不能把整条离线路径直接作为即时在线指令。在线前向状态概率与在线截断 Viterbi 也是不同决策方式。(Paninski, 2007, Columbia HMM Notes, §1.4; Fraser, 2008, SIAM, §2.3)

### Baum–Welch 参数估计

当隐状态未知时，Baum–Welch 算法是 HMM 最大似然估计的一种期望最大化（Expectation-maximization，EM）实现。给定当前参数 $\theta^{old}$，E 步通过前向–后向递推获得 $\gamma_t$ 和 $\xi_t$；M 步最大化完整数据对数似然的条件期望：

$$
Q(\theta\mid\theta^{old})=
\sum_i\gamma_1(i)\log\pi_i+
\sum_{t=1}^{T-1}\sum_{ij}\xi_t(i,j)\log A_{ij}
+\sum_{t=1}^T\sum_j\gamma_t(j)\log b_j(y_t).
$$

单条序列、无额外先验且分母非零时，更新为

$$
\pi_i^{new}=\gamma_1(i),\qquad
A_{ij}^{new}=
\frac{\sum_{t=1}^{T-1}\xi_t(i,j)}
{\sum_{t=1}^{T-1}\gamma_t(i)}.
$$

离散观测矩阵更新为

$$
E_{jm}^{new}=
\frac{\sum_t\gamma_t(j)\mathbf1[y_t=m]}
{\sum_t\gamma_t(j)}.
$$

对无约束高斯观测，各状态均值及协方差可更新为

$$
\mu_j^{new}=\frac{\sum_t\gamma_t(j)y_t}
{\sum_t\gamma_t(j)},
$$

$$
\Sigma_j^{new}=
\frac{\sum_t\gamma_t(j)(y_t-\mu_j^{new})
(y_t-\mu_j^{new})^\top}
{\sum_t\gamma_t(j)}.
$$

对于固定计数窗长、条件独立泊松观测，

$$
\lambda_{jn}^{new}=
\frac{\sum_t\gamma_t(j)y_{tn}}
{\Delta\sum_t\gamma_t(j)}.
$$

以上更新是对所示完整数据目标施加归一化约束或求导得到的标准最大似然表达。公式依据：Paninski (2007, Columbia HMM Notes, §§1.1、1.5)；Fraser (2008, SIAM, §2.4)。

若有多条独立序列，分别计算后验，再累加状态占用及转移的期望计数；初始概率采用各序列起点后验的平均。不得将一个试次结束与另一个试次开始人为视为连续转移。

精确 EM 在相应正则条件下使训练观测似然不下降，但不保证全局最优或测试性能提升。初始化、状态数及分布约束会影响结果。状态占用为零、协方差退化或概率参数落在边界时，可能需要重新初始化、先验或约束；加入先验后优化目标可能变为最大后验估计，而非原始最大似然。

### 有监督训练与类别序列识别

若校准阶段提供逐时刻状态标签，可直接按状态及转移计数估计初始分布、转移概率和观测参数，无需用 EM 推断全部标签。例如，设 $n_{ij}$ 为已观测的从状态 $i$ 到 $j$ 的转移次数，则在分母非零时

$$
\hat A_{ij}=\frac{n_{ij}}{\sum_k n_{ik}}.
$$

任务提示时间可用于构造状态标签，但提示时刻不必等于实际神经状态转换时刻。部分标签已知时可在 E 步约束允许状态；具体标签约束需与任务设计一致。

对于整试次分类，还可以为每一类别 $c$ 训练一个 HMM $\theta_c$，用类别先验 $P(c)$ 及序列似然进行最大后验判别：

$$
\hat c=\arg\max_c
[\log p(y_{1:T}\mid\theta_c)+\log P(c)].
$$

这是贝叶斯分类规则对 HMM 似然的直接应用。各模型应使用一致的观测定义与可比较的概率密度口径。对同一序列比较类别时长度相同；跨长度比较拒识阈值时，原始对数似然常受长度影响，可验证按步平均似然等评分方式，但不能任意替换概率判别规则。

Obermaier et al. (1999, Biomed Tech, 摘要) 与 Obermaier et al. (2001, Pattern Recognit Lett, 摘要) 提供运动想象 EEG 的 HMM 分类研究背景；本节公式不声称复现其全部模型配置。

## 实现流程与关键参数

### 典型流程

1. 确定输出是当前状态、完整路径、整段类别还是状态转换事件；明确状态语义及决策损失。
2. 同步神经数据和任务事件，按试次、区段或会话划分训练、验证和测试数据。
3. 构造统一时间步的特征，例如尖峰计数或连续 EEG 特征；固定通道顺序、预处理和单位。
4. 选择状态数、转移拓扑、观测分布及参数初始化方式。
5. 根据可用状态标签进行监督估计，或采用 EM 学习；检查似然变化、状态占用和数值稳定性。
6. 在验证数据上选择状态数、时间步、正则化与决策阈值；对无监督状态验证其外部语义。
7. 对独立观测序列执行前向滤波、平滑或 Viterbi 解码，并按照实际任务定义评价。
8. 在线部署时维护归一化状态概率，明确重置规则、指令触发、拒识、超时及异常处理；闭环评价另行开展。

依据：Paninski (2007, Columbia HMM Notes, §§1–1.5)；Kemere et al. (2008, J Neurophysiol)；Kao et al. (2017, IEEE TBME, 摘要)。数据划分、异常处理等为工程实施建议。

### 关键参数

| 参数 | 单位或形式 | 设置及影响 |
| --- | --- | --- |
| 时间步 $\Delta$ | ms、s | 决定状态转移概率对应的时间尺度及计数统计 |
| 特征窗与更新步长 | ms、s | 重叠窗可能引入给定状态后的额外时间依赖 |
| 状态数 $K$ | 个 | 依据任务语义与独立验证，不以训练似然单独决定 |
| 初始分布 $\pi$ | 无量纲概率 | 依据试次起始条件或持续运行策略 |
| 转移矩阵 $A$ | 无量纲概率 | 控制时间连续性、允许路径及持续时间 |
| 观测分布 | 离散、高斯、泊松等 | 按数据类型、残差与可用训练量选择 |
| 高斯协方差结构 | 全矩阵、对角等 | 权衡状态内相关结构、参数量及稳定性 |
| 泊松速率 $\lambda$ | spikes/s | 必须与计数窗长及计数定义一致 |
| 初始化及随机种子 | 参数、整数 | 检查多次拟合结果的可重复性 |
| 迭代上限、收敛阈值 | 次数、对数似然变化量 | 区分数值停止和统计泛化 |
| 先验及正则化 | 依所用模型定义 | 减少退化风险；明确优化目标变化 |
| 触发阈值、持续确认步数 | 概率、时间步 | 权衡误触发、漏检与转换检测延迟 |

不存在适用于所有神经解码任务的统一状态数、转移概率或触发阈值。

### Python 基础实现参考

以下 NumPy/SciPy 教学代码实现给定参数的对数域前向–后向推断、Viterbi 路径及离散观测 HMM 的 Baum–Welch 单序列训练。它不是所引 BCI 论文的原始代码，不包含实际 EEG 或尖峰预处理。

输入 `log_b` 为形状 `(T,K)` 的观测对数似然矩阵，`pi` 与 `A` 为初始和转移概率。零概率允许用负无穷表示。训练示例采用正概率初始化，不支持固定拓扑的额外约束；零占用状态直接报错，不静默替换参数。

```python
import numpy as np
from scipy.special import logsumexp

def log_prob(p):
    with np.errstate(divide="ignore"):
        return np.log(p)

def validate(pi, A, log_b):
    pi, A, log_b = map(
        lambda x: np.asarray(x, dtype=float), (pi, A, log_b))
    if pi.ndim != 1 or len(pi) == 0:
        raise ValueError("Invalid initial distribution")
    k = len(pi)
    if (A.shape != (k, k) or log_b.ndim != 2
            or log_b.shape[1] != k or len(log_b) == 0
            or not np.isfinite(pi).all()
            or not np.isfinite(A).all()
            or np.any(pi < 0) or np.any(A < 0)
            or not np.isclose(pi.sum(), 1)
            or not np.allclose(A.sum(axis=1), 1)
            or np.isnan(log_b).any()
            or np.isposinf(log_b).any()):
        raise ValueError("Invalid HMM parameters or emissions")
    return pi, A, log_b

def forward_backward(pi, A, log_b):
    pi, A, log_b = validate(pi, A, log_b)
    T, k = log_b.shape
    la = log_prob(A)
    f = np.empty((T, k))
    f[0] = log_prob(pi) + log_b[0]
    for t in range(1, T):
        f[t] = log_b[t] + logsumexp(
            f[t-1, :, None] + la, axis=0)
    ll = logsumexp(f[-1])
    if not np.isfinite(ll):
        raise ValueError("Observation sequence is impossible")
    g = np.zeros((T, k))
    for t in range(T-2, -1, -1):
        g[t] = logsumexp(
            la + log_b[t+1][None, :] + g[t+1][None, :],
            axis=1)
    filtered = np.exp(f - logsumexp(f, axis=1, keepdims=True))
    gamma = np.exp(f + g - ll)
    xi_sum = np.zeros_like(A)
    for t in range(T-1):
        xi_sum += np.exp(
            f[t, :, None] + la + log_b[t+1][None, :]
            + g[t+1][None, :] - ll)
    return ll, filtered, gamma, xi_sum

def viterbi(pi, A, log_b):
    pi, A, log_b = validate(pi, A, log_b)
    T, k = log_b.shape
    la = log_prob(A)
    score = log_prob(pi) + log_b[0]
    back = np.zeros((T, k), dtype=int)
    for t in range(1, T):
        candidates = score[:, None] + la
        back[t] = np.argmax(candidates, axis=0)
        score = log_b[t] + candidates.max(axis=0)
    if not np.isfinite(score.max()):
        raise ValueError("No feasible state path")
    path = np.empty(T, dtype=int)
    path[-1] = np.argmax(score)
    for t in range(T-2, -1, -1):
        path[t] = back[t+1, path[t+1]]
    return path

def fit_discrete(obs, k, m, max_iter=100, tol=1e-6, seed=0):
    obs = np.asarray(obs)
    if (obs.ndim != 1 or len(obs) < 2
            or not np.issubdtype(obs.dtype, np.integer)
            or k < 1 or m < 1 or np.any(obs < 0)
            or np.any(obs >= m) or max_iter < 1 or tol < 0):
        raise ValueError("Invalid categorical observations")
    rng = np.random.default_rng(seed)
    pi = rng.dirichlet(np.ones(k))
    A = rng.dirichlet(np.ones(k), size=k)
    E = rng.dirichlet(np.ones(m), size=k)
    history = []
    for _ in range(max_iter):
        ll, _, gamma, xi = forward_backward(
            pi, A, log_prob(E[:, obs].T))
        history.append(ll)
        if len(history) > 1:
            gain = history[-1] - history[-2]
            if gain < -1e-7:
                raise ArithmeticError("Unexpected likelihood decrease")
            if gain <= tol:
                break
        if np.any(xi.sum(axis=1) <= 0) or np.any(gamma.sum(axis=0) <= 0):
            raise ValueError("Unoccupied state")
        pi = gamma[0] / gamma[0].sum()
        A = xi / xi.sum(axis=1, keepdims=True)
        counts = np.stack([
            gamma[obs == symbol].sum(axis=0)
            for symbol in range(m)], axis=1)
        E = counts / counts.sum(axis=1, keepdims=True)
    # Record likelihood of returned parameters, including final M-step.
    ll = forward_backward(pi, A, log_prob(E[:, obs].T))[0]
    if ll != history[-1]:
        history.append(ll)
    return pi, A, E, np.asarray(history)
```

代码中 `filtered` 为因果滤波概率，`gamma` 为离线平滑概率；`viterbi` 返回从 0 开始编号的隐状态路径。虽然批处理函数一次接收整条序列，但 `filtered[t]` 的数学计算仅依赖截至该步的观测。实际在线实现可单独维护最新的对数前向向量，无需运行后向算法。

离散训练函数仅支持一条连续序列；多试次应用必须分别计算期望统计量。泊松和高斯模型可以构造相应 `log_b` 调用推断函数，但本示例不实现其参数训练。`max_iter`、`tol` 与种子均为演示配置。

本轮通过穷举短序列验证观测似然、滤波后验、平滑后验、转移期望计数和 Viterbi 路径；通过合成离散序列验证 EM 训练似然非下降及概率归一化，并测试不可能观测的异常处理。未复现原始 BCI 实验。

## 性能评价与质量控制

### 状态与事件识别

如果存在独立参考状态标签 $s_t^{ref}$，逐步准确率为

$$
\mathrm{Acc}=\frac1T\sum_{t=1}^T
\mathbf1[\hat s_t=s_t^{ref}].
$$

无监督 HMM 的状态编号可任意置换；若需要与有标签状态比较，应在训练或验证阶段确定映射，而不是在测试集上反复寻找最有利的映射。没有可靠参考状态时，不能将高后验概率或训练似然称为真实状态识别准确率。

| 评价对象 | 指标及口径 |
| --- | --- |
| 逐步识别 | 准确率、各状态召回率、平衡准确率、混淆矩阵 |
| 状态转换 | 事件检测灵敏度、误触发次数/分钟、漏检率、检测延迟 |
| 概率估计 | 独立数据对数损失、Brier 分数及校准曲线（需参考标签） |
| 序列模型 | 测试对数似然、每步平均对数似然；明确概率密度及观测口径 |
| 状态结构 | 状态占用、停留时间分布、转移频率及跨会话稳定性 |
| 闭环控制 | 选择成功率、任务完成时间、通信比特率及停止表现 |
| 资源与时效 | 单步运算时间、端到端延迟、内存及超时比例 |

若匹配的参考转换时刻为 $\tau_r$，检测时刻为 $\hat\tau_r$，时间误差可定义为

$$
d_r=(\hat\tau_r-\tau_r)\Delta_s,
$$

其中 $\tau$ 以时间步表示，$\Delta_s$ 为实际更新周期（s）。负值表示提前检测，正值表示延后。事件匹配容许窗、重复检测及未匹配事件的计数规则应预先规定；仅报告成功匹配事件的平均延迟可能掩盖漏检。

研究背景：Kemere et al. (2008, J Neurophysiol)；Kao et al. (2017, IEEE TBME, 摘要)；Speier et al. (2014, IEEE TNSRE, 摘要)。表内其余项目为质量控制建议。

### 概率质量与模型选择

对具有独立状态标签的测试序列，多类 Brier 分数的一种定义为

$$
\mathrm{BS}=\frac1T\sum_t\sum_{j=1}^K
(f_t(j)-\mathbf1[s_t^{ref}=j])^2.
$$

该定义不再除以状态数；比较时必须确认计算口径。较低分数表示概率预测在该平方损失下更好，但仍应结合校准曲线、类别不平衡与事件检测性能解释。

模型状态数增加通常会提高训练集可拟合程度，但并不保证测试似然或功能表现改善。可采用独立验证似然、任务指标与模型复杂度共同选择。AIC、BIC 等准则在部分 HMM 场景可作为辅助，但潜在状态模型可能存在不可识别性和边界问题，不能未经检查就将常规渐近解释视为严格成立。

### 数据独立性与实时性

- 按真实独立记录边界划分数据；避免重叠特征窗跨训练与测试，以及在全数据上拟合特征变换。
- 对相互独立试次分别初始化；持续控制任务则应模拟真实在线状态延续，不能利用未来试次重置当前状态。
- 分开报告因果滤波、固定滞后平滑及全序列平滑/Viterbi；明确任何未来信息及其引入的延迟。
- 在相同输入、观测分布及训练数据下比较有无转移模型的解码器，有助于区分时间先验与观测分类器的贡献。
- 检查训练与测试的状态占用、任务阶段分布、通道变化及异常值；概率阈值只在训练或验证阶段选择。
- 对不同参与者分别报告结果，不把同一参与者的大量时间窗视为独立个体证据。
- 闭环评价需要明确辅助控制、目标布局、选择规则、通信速率公式及失败判据。

### 计算复杂度

对于 $K$ 个状态及长度 $T$ 的序列，稠密转移矩阵的前向、后向、Viterbi 递推各需 $O(TK^2)$ 运算，不含观测概率计算。实时前向滤波可只保留 $O(K)$ 的状态向量及固定的 $O(K^2)$ 转移矩阵。全序列平滑或 Viterbi 回溯常需 $O(TK)$ 的中间存储；逐步累加期望转移计数可避免保留全部 $T\times K\times K$ 数组。

条件独立泊松观测每步通常需 $O(KN)$ 运算；全协方差高斯模型若预先分解协方差，每状态密度计算通常为 $O(d^2)$。这些是依据直接实现得到的数量级，不代表实际设备端到端耗时。

## 与脑机接口的关系

### 运动阶段检测与离散控制

HMM 可以将等待、准备、运动执行等任务阶段表示为离散隐状态，使用状态条件神经活动模型和转移概率估计阶段边界。Kemere et al. (2008, J Neurophysiol) 使用状态依赖泊松观测模型检测准备阶段出现，并在检测后估计目标方向。

对于选择、点击等离散控制，可以根据滤波后验触发指令，例如在预定条件下当选择状态概率超过阈值 $\rho$ 时触发。这里的阈值是控制决策的一部分，不是 HMM 数学定义的必需参数。确认步数、触发后锁定与返回等待状态等设计应在实际任务中验证，避免重复触发。

Kao et al. (2017, IEEE TBME) 将 HMM 离散选择与连续运动解码结合用于非人灵长类闭环通信神经假体。此类混合系统说明离散状态估计可与连续运动控制互补，但不表示基础离散 HMM 可以直接生成任意连续轨迹。

### EEG 运动想象分类

Obermaier et al. (1999, Biomed Tech) 使用左右手运动想象期间双极 EEG 计算的 Hjorth 参数进行单试次离线 HMM 分类；其后续研究报告在线分类应用 (Obermaier et al., 2001, Pattern Recognit Lett)。HMM 可利用试次内时间结构，而不是只在固定时间点比较特征。现有摘要并不足以确定该方法在不同数据集或现代 EEG 分类器对照中的总体优势。

### P300 拼写与语言先验

Speier et al. (2014, IEEE TNSRE) 将目标字符表示为隐状态、EEG 作为观测，结合语言信息及 Viterbi 算法进行字符序列推断。此处转移结构反映语言序列关系，不等于运动阶段的神经动态。

字符序列中的后续证据可能改变此前字符的估计，因此系统应区分暂定字符、已确认字符及允许回溯纠错的输出。语言先验可能帮助常见字符序列，也可能使少见词、人名或非典型文本更难被正确选择；需针对真实通信任务检验，不应将语言先验视为神经证据本身。

### 与相邻方法的边界

| 方法 | 关系及区别 |
| --- | --- |
| [[TBF-BCI/ZH/知识节点/方法与技术/传统解码与连续估计/卡尔曼滤波解码\|卡尔曼滤波解码]] | 标准线性高斯 KF 估计连续状态；离散 HMM 维护有限状态概率，两者均可采用预测—更新结构 |
| [[TBF-BCI/ZH/知识节点/方法与技术/传统解码与连续估计/点过程神经解码\|点过程神经解码]] | 泊松 HMM 可以建模离散状态下的尖峰计数；点过程方法还可直接使用事件时刻和历史依赖条件强度 |
| [[TBF-BCI/ZH/知识节点/方法与技术/传统解码与连续估计/线性回归与维纳滤波\|线性回归与维纳滤波]] | 通常直接预测连续目标；基础 HMM 显式描述潜在状态转移与概率观测 |
| [[TBF-BCI/ZH/知识节点/方法与技术/传统解码与连续估计/模板匹配与最小距离分类\|模板匹配与最小距离分类]] | 通常依据当前特征与原型比较；HMM 可将时间转移与状态观测模型结合 |
| 隐半马尔可夫模型（HSMM） | 显式描述状态持续时间，而基础齐次 HMM 的单状态停留时间为几何分布 |
| 切换线性动态系统 | 可联合离散模式与连续潜在状态，推断通常更复杂，不等于单独的离散 HMM |

前四项依据本节点公式及已提供相关 Foundation 节点的定义；状态持续时间关系为上述马尔可夫模型的数学推论。该表用于明确知识边界，而非性能排名。

## 代表性研究与复现信息

### Kemere et al. (2008, J Neurophysiol)：运动皮层状态转换检测

- 任务：中心向外到达运动中识别基线、准备和运动相关阶段。
- 方法：将阶段设为潜在状态，使用状态条件泊松放电模型；通过状态后验检测准备活动，再用检测到的准备期活动进行最大似然目标估计。
- 模型结构：原文 Fig. 2 包含较简单的每目标两状态结构及多子状态左至右扩展。
- 结果：作者报告，在不预先给出准备阶段边界时，目标识别仍可达到与已知准备期窗口的最大似然估计相近的表现；还报告了对训练未包含目标的阶段转换检测。
- 边界：检测到新目标相关阶段不等于能够准确识别任何训练外目标。该研究主要支持自动阶段检测及随后目标解码的可行性，不单凭这一结果建立人体闭环临床效果。

核验定位：摘要、可检索正文及 Fig. 2 图注。精确样本数、各实验参数及完整结果表尚未逐项核验，故不列入定量复现记录。

### Kao et al. (2017, IEEE TBME)：连续运动与离散选择的闭环结合

- 对象：植入多电极阵列的非人灵长类。
- 方法：在连续控制通路之外加入 HMM 离散状态选择，研究转移模型对系统表现的影响。
- 评价：闭环通信神经假体任务，以通信比特率评价表现。
- 结果：摘要报告两只猴的已实现比特率分别提高 13.9% 和 4.2%；三只猴 J、R、L 的峰值分别为 6.5、5.7、4.7 bit/s。
- 限制：上述改善比例与峰值比特率是不同统计量，不能据此自行计算每只猴的基线或平均比特率；峰值也不代表跨会话平均性能。

核验范围：PubMed 摘要及出版信息。论文于 2016 年在线发表、2017 年卷期出版，本节点统一使用 2017 年。完整任务配置、统计检验、状态分布及代码尚未取得核验。该证据不代表人体长期通信性能。

### Speier et al. (2014, IEEE TNSRE)：P300 拼写器融合语言信息

- 对象：离线数据涉及 15 名健康参与者，在线先导研究涉及 5 名健康参与者。
- 方法：HMM 将字符序列和 EEG 证据结合，使用 Viterbi 算法进行序列推断及纠错。
- 对照：标准分类加动态停止，以及此前的朴素贝叶斯方法。
- 结果：摘要报告离线比特率相对标准动态停止分类平均增加 32%；在线先导研究中 HMM 平均比特率显著高于两项对照。
- 限制：32% 是相对改善比例而非准确率增加 32 个百分点，也不应直接归为在线研究结果。改善涉及语言先验和序列推断的组合，不能归因于单纯神经观测模型性能提升。

来源定位：PubMed 及 UCLA 机构存档摘要。完整正文、在线具体比特率及复现代码未进一步核验。健康参与者研究不能直接建立目标患者群体的临床有效性。

### Obermaier et al. (1999, 2001)：运动想象 EEG 分类

1999 年研究使用双极 EEG 的 Hjorth 参数开展左右手运动想象的单试次离线分类，并与线性判别方法比较。2001 年研究报告 HMM 的在线应用及分类误差时间定位方面的改善。

核验范围为两篇论文的摘要及出版信息。未取得足够依据核实具体参与者数量、状态数、分类准确率及逐试次训练协议，因此不列出未经确认的数字。两项研究说明 HMM 已用于非侵入式 BCI 分类，但不能据此判定其优于所有线性或非线性分类方法。

## 适用限制与失败条件

| 条件 | 可能影响与边界 |
| --- | --- |
| 隐状态数过少或过多 | 可能合并不同模式或人为拆分单一模式，影响解释及泛化 |
| 状态语义不可识别 | 无监督编号可以置换，统计状态与认知状态未必一一对应 |
| 观测分布重叠 | 状态无法仅凭观测可靠区分，模型可能过度依赖先验 |
| 一阶马尔可夫假设失配 | 长程依赖、阶段历史或外部输入不能被简单转移矩阵充分描述 |
| 几何停留时间失配 | 可能产生不现实的短暂切换或错误的停留时间估计 |
| 转移先验过强 | 抑制短暂真实状态，增加转换检测延迟 |
| 条件观测独立性失配 | 重叠窗、神经相关及历史依赖可能使似然和后验过度自信 |
| 高斯协方差退化 | 小样本、高维及状态占用不足可能使密度计算不稳定 |
| EM 初始化敏感 | 不同初始值可能收敛至不同局部解或退化参数 |
| 神经信号跨时段漂移 | 固定观测与转移参数可能无法保持有效 |
| 使用未来信息 | 离线平滑或全序列路径不能直接作为因果在线性能 |
| 设备控制策略不完善 | 状态估计正确仍可能发生重复触发、延迟或不可用的设备输出 |

依据：Paninski (2007, Columbia HMM Notes, §§1–2)；Fraser (2008, SIAM, ch. 2)；Katahira et al. (2010, Neural Comput, 摘要)；Kemere et al. (2008, J Neurophysiol)。表中部分条目为模型数学性质及相应工程风险，并非各引文均已直接实验验证。

HMM 后验只是在所选模型和拟合参数下的条件概率，不能自动包含模型失配、参数不确定性或信号漂移的全部影响。对于实际控制系统，应独立评价概率校准、异常拒识及闭环表现。本节点不建立人体长期临床有效性结论。

## 相关节点

以下主题有已提供的相关节点正文，正式知识库文件路径尚未核验，因此暂使用纯文本关联：

- [[TBF-BCI/ZH/知识节点/方法与技术/传统解码与连续估计/卡尔曼滤波解码|卡尔曼滤波解码]]：连续状态的递归估计。
- [[TBF-BCI/ZH/知识节点/方法与技术/传统解码与连续估计/点过程神经解码|点过程神经解码]]：尖峰事件观测模型及贝叶斯推断。
- [[TBF-BCI/ZH/知识节点/方法与技术/传统解码与连续估计/线性回归与维纳滤波|线性回归与维纳滤波]]：直接连续预测与有限历史窗。
- [[TBF-BCI/ZH/知识节点/方法与技术/传统解码与连续估计/模板匹配与最小距离分类|模板匹配与最小距离分类]]：离散类别判别。

## 参考资料

| 正文引用 | 作者／机构、年份与题名 | 期刊／发布信息 | DOI／稳定链接 | 来源性质 | 主要支持与限制 |
| --- | --- | --- | --- | --- | --- |
| (Paninski, 2007, Columbia HMM Notes) | Paninski L. 2007. Statistical analysis of neural data: Hidden Markov models and applications to multi-state neural models | Columbia University, May 21, 2007, §§1–1.5、2 | [课程讲义](https://sites.stat.columbia.edu/liam/teaching/neurostat-spr07/hmm-notes.pdf) | 高校课程讲义 | 核验 PDF 可提取文本的模型定义、条件依赖、泊松模型及算法章节；截图访问失败，未完成逐页视觉核验 |
| (Fraser, 2008, SIAM, ch. 2) | Fraser AM. 2008. Hidden Markov Models and Dynamical Systems, Chapter 2: Basic Algorithms | SIAM, pp. 19–46 | [章节 DOI](https://doi.org/10.1137/1.9780898717747.ch2) | 专业学术著作 | 核验章节摘要，支持三类经典问题、前向、Viterbi 和 Baum–Welch 算法；详细公式以讲义及标准代数整理为主 |
| (Kemere et al., 2008, J Neurophysiol) | Kemere C, Santhanam G, Yu BM, Afshar A, Ryu SI, Meng TH, Shenoy KV. 2008. Detecting Neural-State Transitions Using Hidden Markov Models for Motor Cortical Prostheses | J Neurophysiol, 100(4), 2441–2452 | [DOI](https://doi.org/10.1152/jn.00924.2007)；[PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC2576226/) | 原始方法研究 | 核验摘要、可检索正文及 Fig. 2 图注；未逐项核验完整实验参数与结果 |
| (Kao et al., 2017, IEEE TBME) | Kao JC, Nuyujukian P, Ryu SI, Shenoy KV. 2017. A High-Performance Neural Prosthesis Incorporating Discrete State Selection With Hidden Markov Models | IEEE Trans Biomed Eng, 64(4), 935–945 | [DOI](https://doi.org/10.1109/TBME.2016.2582691)；[PubMed](https://pubmed.ncbi.nlm.nih.gov/27337709/) | 原始闭环研究 | 核验摘要及出版信息；支持非人灵长类闭环离散选择与报告比特率，未取得全文 |
| (Speier et al., 2014, IEEE TNSRE) | Speier W, Arnold C, Lu J, Deshpande A, Pouratian N. 2014. Integrating language information with a hidden Markov model to improve communication rate in the P300 speller | IEEE Trans Neural Syst Rehabil Eng, 22(3), 678–684 | [DOI](https://doi.org/10.1109/TNSRE.2014.2300091)；[UCLA 存档](https://escholarship.org/uc/item/1gb7953c) | 原始 BCI 研究 | 核验机构存档摘要及 PubMed 出版信息；支持离线及在线先导结果，全文细节未核验 |
| (Obermaier et al., 1999, Biomed Tech) | Obermaier B, Guger C, Pfurtscheller G. 1999. Hidden Markov models used for the offline classification of EEG data | Biomed Tech (Berl), 44(6), 158–162 | [DOI](https://doi.org/10.1515/bmte.1999.44.6.158)；[PubMed](https://pubmed.ncbi.nlm.nih.gov/10427911/) | 原始方法研究 | 核验摘要，支持 Hjorth 参数及左右手运动想象离线分类 |
| (Obermaier et al., 2001, Pattern Recognit Lett) | Obermaier B, Guger C, Neuper C, Pfurtscheller G. 2001. Hidden Markov models for online classification of single trial EEG data | Pattern Recognit Lett, 22(12), 1299–1309 | [DOI](https://doi.org/10.1016/S0167-8655\(01\)00075-7) | 原始在线研究 | 核验出版商摘要及出版信息；未核验具体分类准确率和模型参数 |
| (Katahira et al., 2010, Neural Comput) | Katahira K, Nishikawa J, Okanoya K, Okada M. 2010. Extracting state transition dynamics from multiple spike trains using hidden Markov models with correlated poisson distribution | Neural Comput, 22(9), 2369–2389 | [DOI](https://doi.org/10.1162/neco.2010.08-08-838)；[PubMed](https://pubmed.ncbi.nlm.nih.gov/20337539/) | 原始方法研究 | 核验摘要；支持独立泊松观测的相关结构限制及多元泊松扩展，不作为闭环 BCI 性能证据 |
