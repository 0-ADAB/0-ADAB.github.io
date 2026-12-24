---
publish: true
type: method
title: MOABB 基准评估
description: 使用 Mother of All BCI Benchmarks 开放框架组织 EEG 数据集、范式、解码流水线与评估协议，开展可复现的会话内、跨会话及跨受试者算法比较，并正确处理数据泄漏、统计推断与部署外推边界。
aliases:
- MOABB
- Mother of All BCI Benchmarks
- MOABB benchmark evaluation
- 脑机接口开放基准评估
review_status: needs_review
agent: GPT-6.2
---

# MOABB 基准评估

> **一句话介绍：** MOABB（Mother of All BCI Benchmarks）是面向脑机接口的开放算法基准框架，通过统一数据访问、范式定义、解码流水线及评估协议，使多个 EEG 数据集上的算法比较具有较清晰的复现条件 (Jayaram & Barachant, 2018, J Neural Eng; Chevallier et al., 2024, arXiv)。

## 快速理解

MOABB 的作用不是提供一个名为 MOABB 的单独脑电数据集，也不是给出在所有脑机接口上通用的准确率排行榜。它将多个来源、采样条件和任务不同的 EEG 数据集映射为可供共同接口读取的数据，通过统一的范式和评估规则比较算法。

一次有科学意义的基准结果必须回答：使用哪些数据集、哪些受试者和会话、什么任务与预处理、如何划分训练和测试、怎样选择超参数、最终用哪个指标评价，以及结果在什么统计单位上汇总。

**数据集（Dataset）→ 范式（Paradigm）→ 流水线（Pipeline）→ 评估协议（Evaluation）→ 结果与统计分析。**

例如，同一个 CSP+LDA 分类器在同一会话随机分折、在同一人不同日期间迁移、在从未见过的人上迁移，是三个不同的科学问题。即使都输出 0–1 范围的分数，也不能将它们视为同一种算法能力。MOABB 的主要价值在于比较条件的明确性，而不是算法名称本身。

## 方法目标与适用条件

本节点以 MOABB 的公开 EEG 数据集与离线解码基准为主，涵盖运动想象（MI）、P300/ERP、SSVEP 等代表性范式。软件目录随版本变化，不将原始论文的收录规模当作当前软件的固定规模。其他扩展范式或数据需要以具体版本及数据文档核实。MOABB 不能直接替代侵入式神经接口、实际在线控制及临床疗效研究。

| 对象 | 研究问题 | 主要边界 |
| --- | --- | --- |
| 会话内评估 | 已知受试者、同一会话内的独立试次泛化 | 未检验未来日期的漂移 |
| 跨会话评估 | 同一受试者不同会话的泛化 | 不是未见受试者迁移 |
| 跨受试者评估 | 利用其他人的数据预测目标受试者 | 是否允许目标数据参与训练须明确 |
| 学习曲线 | 训练量与性能的关系 | 采样方式与测试集需要固定 |
| 跨数据集研究 | 不同设备、人群或协议间的泛化 | 不等于简单地对多个数据集分别做交叉验证 |

跨数据集比较通常指在多个数据集上重复评估后汇总结果；跨数据集迁移则指训练集和测试集来自不同数据集。两者不能混淆。当前软件对不同迁移模式的实现与支持应查阅所用版本的 API。

## 基本原理

### 1. 五层抽象及数据身份

| 层 | 含义 | 需固定的内容 |
| --- | --- | --- |
| Dataset | 数据下载、读入及其元信息 | 数据集类、来源、版本、许可、受试者、会话 |
| Paradigm | 将原始记录转换为规定的任务样本 | 事件、类别、窗、通道、频带、重采样、评分 |
| Pipeline | 从试次输入至预测的算法组合 | 特征、估计器、超参数、训练及预处理 |
| Evaluation | 将样本划分并反复拟合、评分 | 分割单位、种子、目标校准、内部调参 |
| Analysis | 汇总结果及算法比较 | 配对、统计单位、效应量、多重比较 |

官方 API 将评估定义为从受试者、会话和试次生成泛化统计量的过程；指标可随任务及范式变化 (MOABB Docs, API)。原始数据集具有各自的研究设计和许可；通过 MOABB 读入并不会改变数据使用条件，也不证明所有数据都具有相同通道、参考或事件定义。

对于固定窗、固定通道的 EEG 试次，一般可写作

$$
X\in\mathbb R^{N\times C\times T}
$$

其中 $N$ 为试次数，$C$ 为 EEG 通道数，$T$ 为每试次采样点数；另有标签 $y$ 与元信息 $M$，例如 subject、session、run。实际软件还可返回 MNE Epochs 等结构，形状随接口和范式而定。数据的通道顺序、单位、时间窗、类别及采样率都必须纳入特征契约。不能因输入维度相同而将不同电极顺序的矩阵当作同一空间坐标。

### 2. 范式与任务定义

| 范式 | 可观测信号 | 常见算法 | 比较注意事项 |
| --- | --- | --- | --- |
| MI | 与想象运动相关的节律及空间协方差变化 | CSP、FBCSP、黎曼协方差、深度网络 | 左右手与手足任务不同；类别数与窗不同 |
| P300/ERP | 事件锁定的诱发响应及相关电位 | xDAWN、时空特征、LDA、黎曼方法 | 目标/非目标比例；单刺激与完整选择不同 |
| SSVEP | 与视觉刺激频率及谐波相关的响应 | CCA、滤波器组 CCA、模板相关方法 | 频率数、窗长、模板训练及实际呈现条件 |

不同范式可能采用不同评分规则，不能把一个二分类 AUC 与一个四分类 accuracy 直接排序。官方基准结果页对 MI 场景明确说明二分类使用 ROC-AUC、超过两类使用 accuracy；这一规则属于相应范式及结果页设置，不是每个 MOABB 评估都只能使用这两种指标 (MOABB Docs, Paper Results; MOABB Docs, Paradigm Example)。

### 3. 典型流水线的数学含义

以 MI 的共空间模式（common spatial pattern，CSP）为例，在二分类的简化协方差模型中，寻找空间滤波器 $w$：

$$
\max_w\frac{w^\mathsf T C_1w}{w^\mathsf T(C_1+C_2)w}.
$$

$C_1,C_2$ 是训练集的类条件协方差估计。该优化可用广义特征值问题表达；实际实现需考虑迹归一化、正则化、秩、参考和所选空间滤波器数量。滤波后的时间方差或对数方差可输入分类器。CSP 必须只使用当前训练折估计，不能先使用全体标签求空间滤波器再进行交叉验证。

对协方差方法，若单试次数据 $X_i$ 已按时间去均值，可以定义样本协方差：

$$
\widehat C_i=\frac{1}{T-1}X_iX_i^\mathsf T.
$$

当 $T$ 不足或参考等操作造成降秩时，$\widehat C_i$ 可能仅为半正定。常见收缩形式是 $(1-\lambda)\widehat C_i+\lambda\mu I$，其中 $\mu$ 为适当的尺度；$\lambda$ 及估计规则须与流水线版本对应。对正定矩阵 $A,B$，仿射不变黎曼距离可写为

$$
d_R(A,B)=\|\log(A^{-1/2}BA^{-1/2})\|_F.
$$

这与直接对原始波形做欧氏距离不同。黎曼最小距离均值分类（MDM）比较测试协方差与由训练数据估计的类中心；切空间方法将协方差映射至参考点的切空间后分类。中心、参考点、跨样本标准化或目标域校准是否利用测试数据，决定实际评估属于归纳学习还是允许目标信息的迁移协议。

P300 的 xDAWN 类算法利用训练期事件及信号估计增强诱发响应的空间表示；SSVEP 的 CCA 在 EEG 与预定参考信号之间评价相关关系。采用个体训练模板的 CCA 变体与不需要个体标签的标准参考 CCA 不同。深度网络还需保存数据形状、优化、早停、训练轮数、初始化、随机种子、硬件及失败试次。上述为一般算法原理，不表示 MOABB 每一条对应名称的流水线都采用相同实现；具体配置应锁定版本及参数。

### 4. 训练—测试划分及泛化层级

| 协议 | 训练来源 | 测试来源 | 解释 |
| --- | --- | --- | --- |
| WithinSession | 同一受试者、同一会话的部分试次 | 该会话中未用于拟合的试次 | 会话内泛化 |
| CrossSession | 同一受试者的其他会话 | 保留的完整会话 | 跨会话泛化 |
| CrossSubject | 其他受试者 | 保留的受试者 | 跨人泛化 |
| Target calibration | 来源数据加明确允许的目标校准数据 | 目标剩余独立测试样本 | 目标校准条件下的迁移 |
| Chronological | 过去会话或较早时间段 | 未来时间段 | 更接近实际时间顺序的部署问题 |

官方文档中的 `WithinSessionSplitter` 默认五折、分层 K 折且可打乱；支持配置分组。`CrossSessionSplitter` 的默认分组是 session，采用 LeaveOneGroupOut；文档指出 CrossSessionEvaluation 逐个受试者读取数据。`CrossSubjectEvaluation` 官方文档默认训练阶段仅使用来源受试者、不进行目标校准，另有目标数据模式及自定义分割配置 (MOABB Docs, WithinSessionSplitter; MOABB Docs, CrossSessionSplitter; MOABB Docs, CrossSubjectEvaluation)。

注意：留一会话法可能用到目标会话之后的会话，因此不等于仅由过去预测未来。若研究目标是长期部署，须另行制定时间顺序划分，不能把默认跨会话评价称为真实前瞻验证。目标无标签数据用于对齐或自适应亦属于不同协议，必须注明可获得目标数据的时点及范围。

### 5. 信息泄漏与嵌套验证

对于外层分割 $k$，训练集为 $\mathcal T_k$、测试集为 $\mathcal E_k$，应满足 $\mathcal T_k\cap\mathcal E_k=\varnothing$，且在科学问题要求的独立单位（例如受试者或会话）上保持隔离。仅试次索引不重叠不够：同一原始试次被切成重叠窗或增强样本后，仍可能跨越训练测试边界。

外层测试用于最终评价，内层训练/验证用于选择超参数 $\lambda$：

$$
\lambda_k^\ast=\arg\max_\lambda
\operatorname{CV}_{\rm inner}(\mathcal T_k;\lambda),
\qquad s_k=\operatorname{Score}(f_{\lambda_k^\ast,\mathcal T_k},\mathcal E_k).
$$

内层分割也要匹配相应泛化对象，避免跨受试者实验中仅使用随机试次划分来代表目标迁移问题。预处理若涉及跨试次拟合（例如空间滤波、归一化、特征选择、数据驱动伪迹模型）应置于训练流程或以经严格说明的协议处理。固定的、无跨样本拟合的滤波操作与使用全体数据估计统计参数不同；但离线滤波可能利用未来时间点，即使无标签泄漏，也不能因此直接证明在线因果性能。

典型失败包括：使用测试标签选择频带；在外层测试集反复优化网络后仍称其独立；把每位受试者的全部会话用于归一化却声称未见目标数据；分割之前进行重叠窗增强而导致同源片段跨折；只保留运行成功的算法—受试者组合。

### 6. 指标与统计单位

准确率为

$$
Acc=\frac{1}{N}\sum_{i=1}^N\mathbf1(\hat y_i=y_i).
$$

对类别不平衡的任务，可补充平衡准确率 $\frac1K\sum_{c=1}^{K}TP_c/N_c$、每类召回率、混淆矩阵等。二分类 ROC-AUC 可理解为随机抽取正类与负类时，正类得分高于负类的概率（相等时计半）：

$$
AUC=P(s^+>s^-)+\tfrac12P(s^+=s^-).
$$

AUC 衡量排序能力，不是固定阈值的正确率，也不提供实际误触发率。一个 AUC 为 0.85 的模型不能被写成准确率 85%。若任务需要异步控制、连续输出或语言模型协助，需使用任务特定指标，离线 AUC 不足以推断在线功能。

若在同一受试者—会话组合有 $K$ 折，按协议可先求会话内平均 $\bar s_{is}=K^{-1}\sum_k s_{isk}$。若折大小不同，该折均值可能不同于合并所有折预测后计算的指标，必须保留所采用聚合方式。MOABB 官方结果页说明会话内五折评分先平均后返回每受试者—会话得分，标准差由这些得分计算，不是全部折的标准差 (MOABB Docs, Paper Results)。

进一步汇总可以采用会话等权、受试者等权或数据集等权，不同方案回答不同问题。受试者会话数不同会改变权重；若要代表典型受试者，应先在受试者层面明确聚合。多个数据集的受试者可能不独立或来源重叠，数据集等权也不自动解决异质性。

### 7. 配对比较及元分析

对于相同受试者或匹配评价单位 $i$，比较算法 A、B 的得分差 $d_i=s_{Ai}-s_{Bi}$。在适当假设下，可报告平均差及标准化配对效应 $d_z=\bar d/s_d$，其中 $s_d$ 是差值标准差。若 $s_d=0$，该标准化量未定义。该公式是通用配对效应示例，不保证 MOABB 内部当前版本采用完全相同公式。

MOABB 的 `compute_dataset_statistics` 文档给出 `perm_cutoff=20`，用于选择置换或 Wilcoxon 检验的阈值；官方统计教程还展示数据集级标准化效应及跨数据集综合结果 (MOABB Docs, Dataset Statistics; MOABB Docs, Statistical Analysis)。具体配对聚合、单侧/双侧、p 值校正、效应量和合并权重应核对实际软件源码及版本，不能仅凭 API 名称假定其细节。

若使用 Stouffer 类型的 p 值合并，通常先将适当方向和尾部定义的 p 值转换成 $z_j$，再按已论证的权重合成 $Z=\sum_jw_jz_j/\sqrt{\sum_jw_j^2}$；其常见形式依赖独立性及零假设下分布。跨数据集重叠、效应异质及小样本均会影响解释。不能将合并显著性替代各数据集原始性能和临床相关性。多流水线两两比较应事先定义假设、校正方式和效应量，避免以最小 p 值事后决定“冠军”。

## 实现流程与关键参数

### 1. 明确版本与基准范围

原始 2018 年论文报告 12 个公开数据集、超过 250 名受试者；2024 年基准预印本报告 36 个数据集和 30 条流水线。当前官方更新记录列出 MOABB 1.8.0（2026-10-06），软件目录已扩展，不能用旧论文的 36 作为当前数据集数量 (Jayaram & Barachant, 2018, J Neural Eng; Chevallier et al., 2024, arXiv; MOABB Docs, Changelog)。本轮未安装软件；版本记录是官方变更日志中已核验的发布信息，并非证明所有分发渠道最新版本一致。复现实验需锁定实际可安装的发布产物与依赖。

### 2. 数据集例子

| 类 | 官方目录记录 | 适用问题 |
| --- | --- | --- |
| BNCI2014\_001 | 9 人、2 会话、25 通道（22 EEG）、250 Hz、4 类 | 会话内/跨会话、多类或选定二类 MI |
| BNCI2014\_004 | 9 人、5 会话、6 通道（3 EEG）、250 Hz、2 类 | 二类 MI、多会话迁移 |

来源：(MOABB Docs, BNCI2014\_001; MOABB Docs, BNCI2014\_004)。通道总数包含非 EEG 通道；实际范式选择的 EEG 通道、标签及有效试次需从加载数据核实。官方数据页列有许可，使用及共享遵循原始数据许可；本轮未下载数据或核对原始赛事文件。

### 3. 最小示意脚本

以下示例根据官方 Quickstart 与评估 API 整理，旨在定义可复核的二类 MI 会话内 CSP+LDA 基线，不声称已运行或产生分数。应在锁定且与 API 相容的软件环境中执行；如版本不同，先检查构造函数和返回字段。

```python
from moabb.datasets import BNCI2014_001
from moabb.paradigms import LeftRightImagery
from moabb.evaluations import WithinSessionEvaluation
from mne.decoding import CSP
from sklearn.discriminant_analysis import LinearDiscriminantAnalysis
from sklearn.pipeline import make_pipeline

dataset = BNCI2014_001()
dataset.subject_list = [1, 2]  # 教学子集，不是全量基准
paradigm = LeftRightImagery(fmin=8, fmax=30)

pipelines = {
    "CSP+LDA": make_pipeline(
        CSP(n_components=4, reg="ledoit_wolf", log=True),
        LinearDiscriminantAnalysis(solver="lsqr", shrinkage="auto")
    )
}
evaluation = WithinSessionEvaluation(
    paradigm=paradigm,
    datasets=[dataset],
    random_state=42,
    overwrite=True,
    n_jobs=1,
)
results = evaluation.process(pipelines)
print(results)
results.to_csv("moabb_example_results.csv", index=False)
```

本例选择左/右手二类、两名受试者、8–30 Hz 与一个固定参数流水线。它不复现 2024 年多数据集基准；参数是教学选择，不是最优配置。`overwrite=True` 意在避免误复用已有评分，实际缓存目录及旧结果处理需依据版本文档。CSP 放在 scikit-learn Pipeline 中由训练折拟合；若进行调参，需额外建立适合任务的内层分割。不得在示例没有执行时填报准确率、时间或置信区间。

### 4. 实验记录清单

| 项目 | 记录内容 |
| --- | --- |
| 软件 | MOABB、MNE、scikit-learn、pyRiemann 等版本、提交及依赖清单 |
| 数据 | 数据集名、原始来源、版本或摘要、许可、受试者与会话范围 |
| 范式 | 类别、事件、tmin/tmax、频带、通道、重采样、评分规则 |
| 划分 | 训练/测试索引、受试者、会话、run、种子、目标校准 |
| 算法 | 完整 pipeline、超参数、内层搜索空间、训练与随机状态 |
| 执行 | 硬件、线程、GPU、缓存、运行时间、错误及失败 |
| 结果 | 每评价单位得分、统计协议、效应、区间、完整分母 |
| 复现 | 原始数据访问方式、代码、输出版本及环境限制 |

官方 Quickstart 和 API 可支持搭建基本框架 (MOABB Docs, Quickstart; MOABB Docs, API)。完整复现还需核对实际加载数据及软件差异；只保存结果 CSV 或论文表格不够。对缓存键是否完整覆盖参数、版本及输入数据变化，需要独立验证，避免旧结果与新设置混用。

## 性能评价与质量控制

### 1. 公平比较

相同研究问题下应使用匹配数据、相同划分和同等可用标签；任务允许算法采用不同的合理内部预处理时，也要明确这些差异属于算法的一部分。不能强行使所有范式使用相同频段或固定通道集，也不能让某一算法在测试集反复搜索而其他算法使用固定参数。

对算法失败、缺数据、内存不足、无法收敛及数据秩不足，应保留对应记录并说明纳入规则。若两算法仅在共同成功的数据子集上比较，应报告该子集及与全量的差异，避免存活者偏差。

### 2. 统计与复现质控矩阵

| 检查项 | 验收问题 |
| --- | --- |
| 数据与标签 | 类别、事件及样本来源是否正确 |
| 独立性 | 是否以实际泛化对象分割，派生样本是否跨界 |
| 预处理 | 训练拟合参数、因果性及参考是否明确 |
| 得分 | 指标、机会水平、分母及聚合方式是否匹配 |
| 统计 | 受试者配对、异质性、效应及多重比较是否清楚 |
| 资源 | 硬件、运行时及缓存是否可比较 |
| 失败 | 完整保留无法评价的数据、算法或试次 |
| 复现 | 版本、代码、配置、数据及原始输出是否足以重复 |

独立、均衡、固定概率的二分类试次可以用二项分布描述机会正确数，实际交叉验证预测可能因共享训练数据、同一受试者及重叠样本而相关。显著性分析应根据评价单位和分割结构选择适合方法，不能默认每折或每试次是独立临床样本。报告效应大小和区间，不仅看 p 值。

### 3. 运行时间及在线性能

基准计算时间需说明包含哪些阶段：下载、加载、预处理、训练、超参数搜索、推理和缓存。CPU/GPU、线程数、数据规模和版本会影响结果。批量离线推理时间不同于连续因果处理下实际反馈延迟。MOABB 评分也通常不涉及真实用户适应、反馈设备、运行时故障及人体安全。对部署必须另行开展实时回放、闭环在线测试及硬件在环验证。

## 与脑机接口的关系

MOABB 支持以统一协议筛选 EEG 解码算法、检验跨受试者/跨会话泛化和研究复现性。它不能将离线性能直接转换成通信速率、功能改善、临床获益或安全性。运动想象的 AUC 不代表实际用户在无提示时误触发的概率；P300 单刺激分类分数不等于完整拼写正确率；SSVEP 固定窗分类准确率也不等于具有反馈和等待成本的实际控制效率。

因此基准结果应作为方法选择和科学比较的证据之一。真实设备上的时序、实际使用、重新校准负担及风险相关功能，仍需要独立验证。

## 代表性研究与复现信息

### 1. 2018 年原始 MOABB 论文

(Jayaram & Barachant, 2018, J Neural Eng) 正式发表于 2018 年，报告在 12 个公开数据集、超过 250 名受试者上比较解码算法，针对 BCI 小样本及缺乏可复现性的问题提出统一开放框架。正式 DOI 为 10.1088/1741-2552/aadea0。本轮核验 PubMed 摘要与官方引用页面，未逐图复算算法间差异。论文规模描述其当时实验，并非软件此后的收录上限。

### 2. 2024 年大规模基准

(Chevallier et al., 2024, arXiv) 的公开预印本在 36 个公开 EEG 数据集上评价 30 条流水线，构成为 MI 14、P300 15、SSVEP 7 个数据集；算法类别为原始信号相关方法 11、黎曼方法 13、深度学习 6。作者报告协方差相关黎曼方法在所测条件下表现较好，并讨论深度模型需要足够训练数据等问题。这是该研究任务、算法和训练配置下的观察，不能断言任何黎曼方法必然优于任何深度学习算法。

本轮核验 arXiv HTML 文本的作者、摘要及正文检索段落，官方结果页公开表格与聚合说明；未确认另有正式同行评议期刊版本，故按预印本引用，不将其描述为已证实的期刊论文。未重新运行 36×30 的基准，也未以当前版本软件代替论文环境后声称复现原始结果。

### 3. 软件及文档复现边界

官方仓库为 <https://github.com/NeuroTechX/moabb>，软件引用入口见官方文档。本轮已核验 1.8.0 变更日志日期、评估分割文档及结果页，未下载代码、数据或安装依赖。API 文档链接为滚动更新网页，需在正式复现中保存版本及归档。本文脚本为最小教学示例，不提供未经运行的分数。

## 适用限制与失败条件

- MOABB 是评估框架，不是单一数据集或统一临床指标。
- 默认分割未必满足前瞻时间顺序；目标数据是否可用必须明确。
- 试次级、会话级、受试者级和数据集级统计量不可混用。
- 不同范式及类别的 AUC、accuracy、通信及功能指标不可直接比较。
- 公开数据集的人群、设备及任务异质性限制外推；软件升级可能改变数据读入与评估行为。
- 离线基准不证明实时、稳定、长期可用或临床安全。

待补充：固定环境中的实际脚本运行、全量数据及许可核验、原始预印本实验配置和结果复算、版本锁定的统计源码检查、独立前瞻及在线评价。本轮未生成任何模拟成真实基准的结果。

## 相关节点

[[TBF-BCI/ZH/知识节点/方法与技术/实时集成与安全/闭环在线调试|闭环在线调试]]；[[TBF-BCI/ZH/知识节点/方法与技术/实时集成与安全/实时处理与缓冲调度|实时处理与缓冲调度]]；[[TBF-BCI/ZH/知识节点/方法与技术/实时集成与安全/软件版本与模型可追溯|软件版本与模型可追溯]]；[[TBF-BCI/ZH/知识节点/方法与技术/实时集成与安全/神经数据加密与访问控制|神经数据加密与访问控制]]；[[TBF-BCI/ZH/知识节点/方法与技术/脑信号采集与定位/功能近红外光谱（fNIRS）|功能近红外光谱（fNIRS）]]；[[TBF-BCI/ZH/知识节点/方法与技术/脑信号采集与定位/皮层脑电记录技术（ECoG）|皮层脑电记录技术（ECoG）]]。后两者用于方法边界对照，不代表 MOABB 已覆盖其全部数据。归档及双链待核。

## 参考资料

| 正文引用 | 作者／机构、年份与题名 | 期刊／发布信息 | DOI／稳定链接 | 来源性质 | 主要支持与限制 |
| --- | --- | --- | --- | --- | --- |
| (Jayaram & Barachant, 2018, J Neural Eng)|Jayaram V, Barachant A. MOABB: trustworthy algorithm benchmarking for BCIs|15:066011|<https://doi.org/10.1088/1741-2552/aadea0>；<https://pubmed.ncbi.nlm.nih.gov/30177583/>|原始方法论文|摘要；12数据集、超过250人，未复算 |
| (Chevallier et al., 2024, arXiv)|Chevallier S, Carrara I, Aristimunha B et al. The largest EEG-based BCI reproducibility study for open science: the MOABB benchmark|arXiv:2404.15319，2024-04-03|<https://arxiv.org/abs/2404.15319>|公开预印本|HTML正文、摘要及官方结果；36数据集、30流水线，未确认期刊版本 |
| (MOABB Docs, API)|MOABB contributors. API and Main Concepts|官方滚动文档，2026-12-08检索|<https://moabb.neurotechx.com/docs/api.html>|软件文档|评估、范式、数据抽象 |
| (MOABB Docs, Quickstart)|MOABB contributors. Quickstart|官方滚动文档|<https://moabb.neurotechx.com/docs/README.html>|软件文档|示例及软件引用入口；本文未运行代码 |
| (MOABB Docs, Changelog)|MOABB contributors. What's new|记录1.8.0，2026-10-06|<https://moabb.neurotechx.com/docs/whats_new.html>|软件版本记录|官方变更日志，非实际安装环境 |
| (MOABB Docs, Paper Results)|MOABB contributors. The largest EEG-based Benchmark for Open Science|官方结果页|<https://moabb.neurotechx.com/docs/paper_results.html>|研究结果与文档|会话内五折、评分与聚合统计单位 |
| (MOABB Docs, WithinSessionSplitter)|MOABB contributors. WithinSessionSplitter|官方API文档|<https://moabb.neurotechx.com/docs/generated/moabb.evaluations.WithinSessionSplitter.html>|软件文档|默认分层五折、分组配置 |
| (MOABB Docs, CrossSessionSplitter)|MOABB contributors. CrossSessionSplitter|官方API文档|<https://moabb.neurotechx.com/docs/generated/moabb.evaluations.CrossSessionSplitter.html>|软件文档|会话分组与留组验证 |
| (MOABB Docs, CrossSubjectEvaluation)|MOABB contributors. CrossSubjectEvaluation|官方API文档|<https://moabb.neurotechx.com/docs/generated/moabb.evaluations.CrossSubjectEvaluation.html>|软件文档|训练/目标校准模式及分割，未执行 |
| (MOABB Docs, Paradigm Example)|MOABB contributors. Explore Paradigm Object|官方示例|<https://moabb.neurotechx.com/docs/auto_examples/data_management_and_configuration/plot_explore_paradigm.html>|软件文档|评分及范式示例 |
| (MOABB Docs, Dataset Statistics)|MOABB contributors. compute\_dataset\_statistics|官方API文档|<https://moabb.neurotechx.com/docs/generated/moabb.analysis.meta_analysis.compute_dataset_statistics.html>|软件文档|perm\_cutoff默认20，未逐行检查源码 |
| (MOABB Docs, Statistical Analysis)|MOABB contributors. Statistical Analysis and Chance Level Assessment|官方教程|<https://moabb.neurotechx.com/docs/auto_examples/advanced_examples/plot_statistical_analysis.html>|软件教程|效应及跨数据集汇总示例；未执行 |
| (MOABB Docs, BNCI2014\_001)|MOABB contributors. BNCI2014\_001|官方数据集文档|<https://moabb.neurotechx.com/docs/generated/moabb.datasets.BNCI2014_001.html>|数据集说明|9人、2会话、22 EEG、250 Hz、4类；未下载 |
| (MOABB Docs, BNCI2014\_004)|MOABB contributors. BNCI2014\_004|官方数据集文档|<https://moabb.neurotechx.com/docs/generated/moabb.datasets.BNCI2014_004.html>|数据集说明|9人、5会话、3 EEG、250 Hz、2类；未下载 |
