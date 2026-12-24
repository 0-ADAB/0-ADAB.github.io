---
publish: true
type: method
title: "黎曼最小距离分类（MDM）"
description: "将神经信号表示为对称正定矩阵，以类别黎曼均值为原型，根据仿射不变黎曼距离完成监督分类的方法。"
aliases:
  - 黎曼均值最小距离分类
  - Minimum Distance to Mean
  - Minimum Distance to Riemannian Mean
  - MDM
  - MDRM
review_status: needs_review
agent: GPT-6.2
---

# 黎曼最小距离分类（MDM）

> **一句话介绍：** 黎曼最小距离分类是将待分类的对称正定矩阵与各类别的黎曼均值进行距离比较，并选择最近类别的监督学习方法，可用于脑电运动想象等任务的单试次解码。(Barachant et al., 2012, IEEE TBME, §IV-A)

## 快速理解

在典型的运动想象脑机接口中，每段多通道脑电信号（Electroencephalography，EEG）被转换为一张空间协方差矩阵。训练时，根据已知类别分别计算各组矩阵的黎曼均值；预测时，只需计算新矩阵与这些类别均值的距离，选择距离最小者。基础实现无需训练共同空间模式滤波器，也无需将矩阵映射到切空间后再训练线性分类器。(Barachant et al., 2012, IEEE TBME, Algorithm 1)

MDM（Minimum Distance to Mean）本身是一般性的最小均值距离分类规则，不限定距离度量。原始 BCI 论文将同时采用黎曼距离和黎曼均值的实现称为 MDRM（Minimum Distance to Riemannian Mean）。本节点按 BCI 中常见用法，将 MDM 专指这一黎曼实现；其他度量的 MDM 属于其扩展配置，而非完全相同的算法。(Barachant et al., 2012, IEEE TBME, §IV-A; pyRiemann Contributors, v0.8, MDM)

## 方法目标与适用条件

| 项目 | 内容 |
| --- | --- |
| 目标 | 根据矩阵特征预测离散类别 |
| 原始输入 | 多通道神经时间序列，例如按试次截取的 EEG |
| 分类器输入 | 同维数、通道含义一致的对称正定矩阵（Symmetric positive-definite matrix，SPD matrix） |
| 训练条件 | 每个目标类别具有带标签的训练矩阵 |
| 模型参数 | 每个类别的黎曼均值及所选度量 |
| 输出 | 预测类别、到各类别原型的距离；可选距离评分 |
| 适用前提 | 所选矩阵特征能保留与任务类别相关的信息，且训练原型对目标数据具有代表性 |

依据：Barachant et al. (2012, IEEE TBME, §§II–IV)；pyRiemann Contributors (v0.8, MDM)。

本节点采用实数 SPD 矩阵上的仿射不变黎曼度量（Affine-invariant Riemannian metric，AIRM）。不要求 EEG 时间序列严格服从高斯分布，也不要求各类别具有相同协方差；这里的协方差是每个试次的特征，而不是分类器对全部类别共同估计的统计协方差。算法能否有效分类，取决于特征和类别分布，而非仅由矩阵正定性决定。

基础 MDM 每类只估计一个原型，不直接建模类内分布的形状、不同类别的先验概率或误分类成本，也不提供连续运动轨迹的状态估计。

## 基本原理

### 多通道信号的协方差表示

设一个试次的数据矩阵为 $X=[x_1,\ldots,x_T]\in\mathbb R^{n\times T}$，其中 $n$ 为通道数，$T$ 为时间采样点数，$x_t$ 为某采样点的通道向量。令

$$
\bar x=\frac{1}{T}\sum_{t=1}^T x_t,\qquad
X_c=X-\bar x\mathbf 1_T^\top.
$$

采用中心化、以 $T-1$ 为分母的样本协方差矩阵（Sample covariance matrix，SCM）：

$$
C=\frac{1}{T-1}X_cX_c^\top,\qquad T>1.
$$

$C$ 的维数为 $n\times n$。对角元素为各通道的样本方差，非对角元素为通道之间的样本协方差。若 EEG 各通道均以 $\mu\mathrm V$ 表示，则协方差元素的单位为 $\mu\mathrm V^2$。该式为中心化协方差的一种明确计算口径；其他实现可使用 $T$ 作为分母，或采用不同的中心化与归一化规则，复现时必须记录。

协方差能够表征给定时间窗及频带内的二阶空间统计关系，但并不直接表示解剖连接、因果连接或神经源定位结果。运动想象中的频带功率和空间分布变化是这一特征选择的依据之一。(Barachant et al., 2012, IEEE TBME, §II)

普通样本协方差只保证半正定：

$$
u^\top C u=\frac{\|X_c^\top u\|_2^2}{T-1}\geq 0.
$$

其秩不超过 $\min(n,T-1)$。只有 $X_c$ 具有满行秩时，$C$ 才是严格正定矩阵。因此 $T>n$ 是中心化 SCM 满秩的必要而非充分条件。平均参考、线性依赖通道、插值或降秩空间处理也可能造成奇异矩阵；不能因为采样点多于通道数就跳过正定性检查。

对于病态协方差，可以采用收缩估计（Shrinkage estimation）。一个常见形式为：

$$
C_\alpha=(1-\alpha)C+\alpha\frac{\operatorname{tr}(C)}{n}I_n,\qquad 0\leq\alpha\leq1.
$$

若 $\operatorname{tr}(C)>0$ 且 $\alpha>0$，该形式可使半正定 $C$ 变为严格正定。若全部信号能量为零，则这一目标矩阵仍然为零，应先检查输入质量。收缩改变矩阵的特征谱，也可能改变分类结果；不能将它视为完全无影响的数值修复。pyRiemann v0.8 提供 Ledoit–Wolf（`lwf`）和 Oracle Approximating Shrinkage（`oas`）等收缩估计选项。(pyRiemann Contributors, v0.8, covariances)

### 对称正定矩阵空间

定义

$$
\mathcal S_{++}^{n}=
\{C\in\mathbb R^{n\times n}: C=C^\top,\ 
u^\top Cu>0\ \forall u\ne0\}.
$$

该空间的自由度为 $n(n+1)/2$。每个矩阵都有正实特征值，因此可通过特征分解定义矩阵对数、平方根和逆平方根：

$$
C=U\operatorname{diag}(\lambda_i)U^\top,
\qquad
f(C)=U\operatorname{diag}(f(\lambda_i))U^\top.
$$

其中 $U$ 为正交矩阵。这里的矩阵对数不是对矩阵各元素分别取对数；协方差非对角元素可以为负，不影响 SPD 矩阵对数的定义。(Barachant et al., 2012, IEEE TBME, §III-A)

### 仿射不变黎曼距离

给定两个同维 SPD 矩阵 $A,B$，AIRM 在基点 $P$ 的切向量 $U,V$ 上定义内积：

$$
g_P(U,V)=\operatorname{tr}(P^{-1}UP^{-1}V).
$$

对应的测地距离（Geodesic distance）可写为

$$
d_R(A,B)=
\left\|\log(A^{-1/2}BA^{-1/2})\right\|_F
=\sqrt{\sum_{i=1}^n(\ln\lambda_i)^2}.
$$

$\|\cdot\|_F$ 为弗罗贝尼乌斯范数（Frobenius norm），$\lambda_i>0$ 为矩阵对 $(B,A)$ 的广义特征值，即满足 $Bv_i=\lambda_i Av_i$。若矩阵使用相同的特征定义和单位体系，特征值为相对尺度，距离无量纲。公式依据 Barachant et al. (2012, IEEE TBME, §III-B–C, Eq. 4) 及 pyRiemann Contributors (v0.8, distance\_riemann)。

重要性质包括对称性、非负性、三角不等式以及共同可逆合同变换下的不变性：

$$
d_R(WAW^\top,WBW^\top)=d_R(A,B),
\qquad W\in\mathrm{GL}(n).
$$

这里要求同一个可逆矩阵 $W$ 同时作用于两个矩阵。它不保证训练和测试分别经历不同的未知变换后仍然不变，也不保证删减通道、降秩参考变换或非线性变换下不变。因此不能将仿射不变性直接解释为跨被试、跨设备或跨日泛化保证。(Barachant et al., 2012, IEEE TBME, §III-C)

另外，距离不等于逐元素欧氏距离 $\|A-B\|_F$，也不等于对数欧氏距离 $\|\log A-\log B\|_F$。后两者对应不同度量；一般不应混用。

### 黎曼均值

令第 $k$ 类训练矩阵集合为 $\{C_i:y_i=k\}$，其中 $y_i$ 是试次标签。其黎曼均值（Riemannian mean），亦称弗雷歇均值（Fréchet mean），定义为

$$
M_k=\arg\min_{M\in\mathcal S_{++}^{n}}
\sum_{i:y_i=k}w_i d_R(M,C_i)^2,
$$

其中 $w_i>0$，且每类内 $\sum_{i:y_i=k}w_i=1$。等权训练时，$w_i=1/N_k$，$N_k$ 为该类训练试次数。

在 AIRM 下，有限 SPD 矩阵集合的上述均值存在且唯一。两个等权矩阵有显式表达：

$$
A\#B=A^{1/2}
(A^{-1/2}BA^{-1/2})^{1/2}A^{1/2}.
$$

一般多个矩阵的均值需要数值求解。对于正标量，黎曼均值退化为几何平均数。与算术均值不同，它最小化的是平方黎曼距离之和，而非平方欧氏距离之和。(Barachant et al., 2012, IEEE TBME, §III-D–E; pyRiemann Contributors, v0.8, mean\_riemann)

一种与上述目标相应的迭代形式如下，作为算法原理说明：

$$
J_j=\sum_i w_i
\log(M_j^{-1/2}C_iM_j^{-1/2}),
$$

$$
M_{j+1}=M_j^{1/2}
\exp(\eta_j J_j)M_j^{1/2}.
$$

$j$ 为迭代索引，$\eta_j>0$ 为步长；初始值可以采用加权算术均值。可结合 $\|J_j\|_F$、目标函数变化和迭代上限判断停止。该式依据原文的指数映射、对数映射及均值目标（Eqs. 5、6、10）整理，不代表任意固定步长都保证收敛。具体步长规则应遵循所用数值实现。

### 最小距离决策

对新试次协方差 $C_*$，计算

$$
d_k=d_R(C_*,M_k),\qquad
\hat y=\arg\min_{k\in\{1,\ldots,K\}}d_k.
$$

$K$ 为类别数。由于距离非负，最小化距离与最小化平方距离的类别结果一致。原型可在训练完成后缓存，在线阶段不必重复计算训练集的类别均值。若距离完全相同，需要由实现明确并列处理规则。(Barachant et al., 2012, IEEE TBME, Algorithm 1; pyRiemann Contributors, v0.8, MDM)

pyRiemann v0.8 的 `predict_proba` 将负平方距离进行 softmax 转换，即

$$
s_k=\frac{\exp(-d_k^2)}
{\sum_{\ell=1}^K\exp(-d_\ell^2)}.
$$

这种归一化评分不自动具备真实类别后验概率的校准性质。如需利用评分阈值进行拒识或风险控制，应独立验证概率校准及拒识性能。(pyRiemann Contributors, v0.8, MDM, predict\_proba)

## 实现流程与关键参数

### 训练与推断流程

1. 按任务事件或滑动时间窗组织神经记录；确定通道、参考方式、滤波频带、伪迹处理规则和标签。
2. 逐试次计算协方差；检查矩阵对称性、有限性、最小特征值及秩，必要时使用收缩估计或有依据的降维。
3. 按训练标签分组，在选定度量下估计各类别均值；检查迭代收敛。
4. 对未见试次采用一致的信号预处理和矩阵估计方法。
5. 计算该矩阵至各类别均值的距离，输出最小距离对应的类别。
6. 在独立数据中评价分类、泛化和运行耗时；闭环应用还需验证指令生成与反馈流程。

依据：Barachant et al. (2012, IEEE TBME, Algorithm 1)；pyRiemann Contributors (v0.8, Covariances; MDM)。数据质量检查和验证设计是工程实施建议，不是原始论文的全部实验协议。

### 关键参数与配置

| 参数 | 单位或类型 | 设置依据及影响 |
| --- | --- | --- |
| 通道数 $n$ | 个 | 确定矩阵维数；通道顺序与参考方式须一致 |
| 采样率 $f_s$ | Hz | 与窗口、频带和滤波实现一致 |
| 窗口长度与位置 | s、采样点 | 影响协方差估计稳定性、任务信息及在线延迟 |
| 滑动步长 | s、采样点 | 在线更新频率；重叠窗口并非独立试次 |
| 滤波频带 | Hz | 根据范式、训练数据及验证结果选择 |
| 协方差估计器 | SCM、LWF、OAS 等 | 检查秩、特征谱及分类泛化 |
| 归一化 | 无、迹归一化等 | 可能削弱整体幅值信息；不是 AIRM 的必需步骤 |
| 均值与距离度量 | 如 `riemann` | 本节点核心为两者均使用 AIRM |
| 样本权重 | 非负、无量纲 | 改变类内原型估计，不等同于分类先验 |
| 迭代容差、上限 | 数值阈值、次数 | 平衡均值求解精度与训练成本 |

pyRiemann v0.8 的 `MDM` 默认 `metric='riemann'`，允许分别指定均值和距离度量；`mean_riemann` 的函数签名给出 `tol=1e-8`、`maxiter=50`。这些是特定软件版本的默认配置，并非所有数据的推荐参数。(pyRiemann Contributors, v0.8, MDM; mean\_riemann)

### 软件实现参考

以下示例说明如何调用已核验的 pyRiemann v0.8 接口。输入 `X_train` 和 `X_test` 为已按独立试次划分、采用相同通道和预处理规则的三维数组，形状为 `(n_trials, n_channels, n_times)`；`y_train`、`y_test` 为对应的一维标签数组。收缩估计是示例配置，不是原始研究参数。示例未在本轮环境中实际执行，不作为实验复现结果。

```python
from pyriemann.estimation import Covariances
from pyriemann.classification import MDM
from sklearn.pipeline import Pipeline
from sklearn.metrics import accuracy_score, balanced_accuracy_score

# 可调整配置：pyRiemann 0.8 API
COV_ESTIMATOR = "lwf"
METRIC = "riemann"
N_JOBS = 1

def fit_and_evaluate(X_train, y_train, X_test, y_test):
    model = Pipeline([
        ("cov", Covariances(estimator=COV_ESTIMATOR)),
        ("mdm", MDM(metric=METRIC, n_jobs=N_JOBS)),
    ])
    model.fit(X_train, y_train)
    pred = model.predict(X_test)
    return model, {
        "accuracy": accuracy_score(y_test, pred),
        "balanced_accuracy": balanced_accuracy_score(y_test, pred),
    }
```

接口来源：pyRiemann Contributors (v0.8, Covariances; covariances; MDM)。复现时还应锁定 Python、NumPy、SciPy、scikit-learn 等依赖版本，记录数据版本和预处理参数；本示例不包括完整 EEG 预处理及交叉验证协议。

## 性能评价与质量控制

### 分类性能

设独立测试集有 $N$ 个试次，真实标签为 $y_i$，预测为 $\hat y_i$，分类准确率（Accuracy）为

$$
\mathrm{Acc}=\frac{1}{N}\sum_{i=1}^N
\mathbf 1(\hat y_i=y_i).
$$

不平衡任务可同时计算平衡准确率（Balanced accuracy）：

$$
\mathrm{BA}=\frac1K\sum_{k=1}^K
\frac{\sum_{i:y_i=k}\mathbf 1(\hat y_i=k)}{N_k^{test}}.
$$

其中 $N_k^{test}>0$ 为测试集中第 $k$ 类的样本数。混淆矩阵用于记录各真实类别与预测类别的对应计数；报告时应明确行列含义及归一化方向。

原始 MDRM 研究使用分类准确率及混淆矩阵报告多类运动想象结果（Barachant et al., 2012, IEEE TBME, §V-C, Tables I–V）。平衡准确率为本节点建议补充的评价口径，而非该研究报告的指标。

### 验证设计与数据泄漏

- 按试次、记录区段、会话或被试划分数据，依据目标应用选择评价层级；同一试次的重叠窗口不应同时进入训练和测试。
- 滤波参数选择、通道筛选、归一化中依赖全体样本的参数、类别原型及 ERP 模板均应在相应训练折内拟合。
- 使用内层验证选择频带、窗口、估计器等参数，外层测试评价固定选择过程；不要根据测试集准确率反复修改模型。
- 单被试同会话验证、跨会话验证及跨被试验证应分开报告。若使用目标域未标注数据进行对齐，应说明数据可用性及评价协议，不将其混称为完全独立的零校准测试。
- 比较算法时保持数据、标签、预处理和数据划分尽可能一致；报告逐被试结果和汇总方式。

以上为质量控制建议。原始研究的具体交叉验证设计见 Barachant et al. (2012, IEEE TBME, §V-A、§V-C)。

### 数值与实时质量

建议记录如下检查量：

| 检查项 | 解释 |
| --- | --- |
| 最小特征值、条件数 | 发现奇异或病态矩阵；阈值应结合尺度及浮点精度确定 |
| 对称误差 | 检查协方差构造或数值运算是否破坏对称性 |
| 均值迭代状态 | 检查停止原因、目标函数和收敛情况 |
| 类内离散与类间距离 | 辅助诊断单原型表示是否充分；不能替代独立分类评价 |
| 最近与次近距离差 | 可作为分类不确定性的诊断量，不能直接视为校准概率 |
| 处理耗时 | 分开测量窗口等待、预处理、矩阵计算、分类及设备反馈时间 |

标准的稠密矩阵特征分解随矩阵维数增加具有较高计算成本。固定类别原型后，典型预测需要 $K$ 次广义特征值计算；按常规稠密算法估算为 $O(Kn^3)$，另有协方差构造开销。这是基于算法步骤的复杂度估算，不是任何设备上的实测延迟。(Barachant et al., 2012, IEEE TBME, §IV-A)

## 与脑机接口的关系

### 运动想象解码

[[TBF-BCI/ZH/知识节点/概念与原理/神经表征与认知行为/运动想象|运动想象]]（Motor imagery，MI）可伴随感觉运动节律的频带功率与空间分布变化。MDM 通过协方差矩阵利用这些二阶统计特征，输出与预设想象任务对应的类别标签。原始研究在四类运动想象 EEG 数据上验证了这种方法。(Barachant et al., 2012, IEEE TBME, §§II、V)

与共同空间模式（Common spatial pattern，CSP）方法不同，基础 MDRM 不要求学习一组判别性空间滤波器；与切空间线性判别分析（Tangent space linear discriminant analysis，TSLDA）不同，它直接进行矩阵距离比较，不训练切空间中的判别超平面。两者都可能与不同信号预处理或特征增强方式结合，但不应将其性能直接归属于基础 MDM。

### 事件相关电位解码

[[TBF-BS/ZH/03_方法与模型轴/神经活动测量/事件相关电位|事件相关电位]]（Event-related potential，ERP）任务中的判别信息可能依赖刺激锁定的平均波形和时间关系。单纯使用逐试次空间协方差会丢失部分相关时间信息，因此不能直接假定适合所有 ERP 分类任务。

一种扩展特征构造方法是在训练数据中计算类别 ERP 模板 $P$，将其与每个试次 $X_i$ 沿通道维拼接后再估计协方差：

$$
\widetilde X_i=
\begin{bmatrix}P\\X_i\end{bmatrix}.
$$

这样可利用模板与试次之间的交叉协方差特征，再交由 MDM 分类。模板必须由训练数据估计，并固定用于独立测试；增加的特征维数也会影响矩阵的秩和计算成本。pyRiemann v0.8 的 `ERPCovariances` 提供这一构造的实现接口；该接口文档支持方法说明，不作为临床效果证据。(pyRiemann Contributors, v0.8, ERPCovariances)

### 系统输出边界

MDM 输出是针对预先定义类别的统计预测，可在 BCI 中用于选择离散控制命令。它并不直接识别任意未训练的思想，也不直接测量真实意图。基础算法没有时间状态转移模型或空闲状态拒识机制；异步连续控制需要额外处理无任务时段、决策阈值和指令时序。相关系统策略应单独验证。

## 代表性研究与复现信息

### Barachant et al. (2012, IEEE TBME)：四类运动想象的 MDRM 验证

- 数据：BCI Competition IV 数据集 IIa（官方亦称 2a），9 名被试，22 个 EEG 通道，采样率 250 Hz，任务为左手、右手、双脚和舌的运动想象。官方数据还包含 3 个 EOG 通道。
- 样本与划分：论文将每名被试原有训练集和测试集合并，共 576 个试次、每类 144 个，采用 30 折交叉验证；不是直接保留原竞赛训练—测试划分的评价。
- 预处理：8–30 Hz 五阶 Butterworth 带通滤波，分析提示出现后 0.5–2.5 s 的时间段。
- 对照：多类 CSP + LDA（8 个空间滤波器）；CSP\* + LDA（采用加权错误发现率准则选择滤波器数量）；TSLDA。
- 评价：分类准确率。

| 方法 | 平均准确率（均值 ± 标准差，%） |
| --- | ---: |
| CSP + LDA | 64.6 ± 16.6 |
| CSP\* + LDA | 65.1 ± 17.9 |
| MDRM | 63.2 ± 15.2 |
| TSLDA | 70.2 ± 17.1 |

来源：Barachant et al. (2012, IEEE TBME, §V-A、§V-C、Table I)；BCI Competition IV Organizers (2008, Data sets 2a)。

该实验中，基础 MDRM 的平均准确率略低于两种 CSP 对照，而 TSLDA 的平均值最高。不能将 TSLDA 的 70.2% 写作 MDM 的准确率，也不能仅依据这项研究断言黎曼分类在所有 EEG 任务中优于 CSP。表中的标准差反映被试间结果差异，不是均值的置信区间。由于交叉验证合并了原有数据集，本表不能作为严格独立跨会话性能的证明。

复现入口：

- [原始论文 DOI](https://doi.org/10.1109/TBME.2011.2172210)
- [HAL 作者存档 v1](https://hal.science/hal-00681328v1)
- [BCI Competition IV 官方数据入口](https://www.bbci.de/competition/iv/index.html)
- [pyRiemann v0.8 MDM 文档](https://pyriemann.readthedocs.io/en/v0.8/generated/pyriemann.classification.MDM.html)

已核验 HAL 存档正文文本中的算法、数据描述和 Table I；PDF 页面截图访问受限，未对表格版式进行视觉复核。原始研究的具体折分索引、完整原始代码和运行环境尚未核验。本节点未下载数据并重复运行研究实验。

## 适用限制与失败条件

| 条件 | 可能影响及应对 |
| --- | --- |
| 协方差不正定或接近奇异 | 矩阵对数、逆平方根或广义特征值计算可能失败；检查秩、参考方式、坏导联及估计器 |
| 时间窗过短或有效样本不足 | 协方差估计不稳定；根据时间相关性、通道数及任务要求验证窗口和收缩策略 |
| 伪迹或异常试次 | 眼动、肌电等可改变协方差并影响原型；检查伪迹、类内离群矩阵及预处理 |
| 类别分布多峰或离散程度不同 | 单个类别均值可能不能充分代表全部样本；需通过独立验证判断是否采用多原型或其他分类器 |
| 跨会话或跨被试分布变化 | 训练原型与目标域失配；不能仅依靠 AIRM 的数学不变性保证泛化 |
| 特征遗漏 | 普通空间协方差不保留完整时间顺序、相位或频谱信息；按范式选择适当矩阵表示 |
| 训练标签或评估协议偏差 | 分类结果可能反映任务提示、伪迹或数据泄漏，而非预期神经活动 |
| 未知类别或空闲状态 | 基础最小距离决策通常仍返回已训练类别；需另行建立并验证拒识机制 |
| 类别数或矩阵维数增大 | 增加存储、均值估计与距离计算成本；测量实际延迟 |

依据：Barachant et al. (2012, IEEE TBME, §§II–VI)；pyRiemann Contributors (v0.8, MDM; covariances; ERPCovariances)。表中从秩条件和最近原型规则导出的失败条件属于数学或工程适用性说明，非逐项经过该论文临床验证的结论。

本节点所纳入的证据支持特定 EEG 分类任务的技术可行性，不足以单独证明长期独立使用、临床功能改善或任意跨域场景下的稳定性能。

## 关键文献与资料

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| (Barachant et al., 2012, IEEE TBME) | Barachant A, Bonnet S, Congedo M, Jutten C. 2012. Multiclass Brain-Computer Interface Classification by Riemannian Geometry | IEEE Trans Biomed Eng, 59(4), 920–928；2011 年在线发表 | [DOI](https://doi.org/10.1109/TBME.2011.2172210)；[PubMed](https://pubmed.ncbi.nlm.nih.gov/22010143/)；[HAL v1](https://hal.science/hal-00681328v1/document#page=2) | 原始方法与实验研究 | 核验摘要、存档正文 §§II–VI、Algorithm 1、Table I 的文本；PDF 截图受限；支持 MDRM 原理及特定运动想象实验 |
| (BCI Competition IV Organizers, 2008, Data sets 2a) | BCI Competition IV Organizers. 2008. BCI Competition IV: Data sets 2a | 官方竞赛网页；Data sets 栏 | [官方入口](https://www.bbci.de/competition/iv/index.html) | 数据集官方资料 | 核验通道、采样率、任务、被试数及数据提供方；不支持分类算法的实测性能 |
| (pyRiemann Contributors, v0.8, MDM) | pyRiemann Contributors. v0.8. pyriemann.classification.MDM | 版本化 API 文档 | [MDM](https://pyriemann.readthedocs.io/en/v0.8/generated/pyriemann.classification.MDM.html) | 软件正式文档 | 核验训练、预测、度量配置、权重、距离评分接口；未执行代码 |
| (pyRiemann Contributors, v0.8, distance\_riemann) | pyRiemann Contributors. v0.8. pyriemann.utils.distance.distance\_riemann | 版本化 API 文档 | [distance\_riemann](https://pyriemann.readthedocs.io/en/v0.8/generated/pyriemann.utils.distance.distance_riemann.html) | 软件正式文档 | 核验 AIRM 广义特征值距离公式；非 BCI 性能研究 |
| (pyRiemann Contributors, v0.8, mean\_riemann) | pyRiemann Contributors. v0.8. pyriemann.utils.mean.mean\_riemann | 版本化 API 文档 | [mean\_riemann](https://pyriemann.readthedocs.io/en/v0.8/generated/pyriemann.utils.mean.mean_riemann.html) | 软件正式文档 | 核验加权均值目标、初始值和函数签名默认值 |
| (pyRiemann Contributors, v0.8, Covariances) | pyRiemann Contributors. v0.8. pyriemann.estimation.Covariances | 版本化 API 文档 | [Covariances](https://pyriemann.readthedocs.io/en/v0.8/generated/pyriemann.estimation.Covariances.html) | 软件正式文档 | 核验输入输出维数及协方差转换接口 |
| (pyRiemann Contributors, v0.8, covariances) | pyRiemann Contributors. v0.8. pyriemann.utils.covariance.covariances | 版本化 API 文档 | [covariances](https://pyriemann.readthedocs.io/en/v0.8/generated/pyriemann.utils.covariance.covariances.html) | 软件正式文档 | 核验 SCM、LWF、OAS 等估计器配置；不证明某估计器普遍最优 |
| (pyRiemann Contributors, v0.8, ERPCovariances) | pyRiemann Contributors. v0.8. pyriemann.estimation.ERPCovariances | 版本化 API 文档 | [ERPCovariances](https://pyriemann.readthedocs.io/en/v0.8/generated/pyriemann.estimation.ERPCovariances.html) | 软件正式文档 | 核验 ERP 模板增强协方差构造及拟合接口；不作为临床有效性来源 |
