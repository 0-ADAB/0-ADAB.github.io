---
publish: true
type: signal
title: 细胞外局部场电位（LFP）
description: 描述组织内连续细胞外电位的多源形成、体积传导、时频表征、CSD 估计及运动脑机接口证据。
aliases:
- LFP
- Local field potential
- 局部场电位
review_status: needs_review
agent: GPT-6.2
---

# 细胞外局部场电位（LFP）

> **一句话定义：** 细胞外局部场电位（local field potential，LFP）是置于神经组织内的电极相对于参考端测得的细胞外电位的较低频成分，由多种神经跨膜电流及其在组织中的体积传导共同形成，表征依赖记录位置、参考和空间尺度的群体电活动。(Buzsáki et al., 2012, Nat Rev Neurosci; Einevoll et al., 2013, Nat Rev Neurosci)

## 快速理解

细胞外微电极不仅能记录快速尖峰，也能记录随突触活动、膜电流和群体振荡变化的连续电压。LFP 通常通过低通或带通处理获得，可以分析刺激响应、振荡功率、相位及区域间时序关系。名称中的“局部”描述记录位置及常见研究目的，并不保证所有电压贡献都来自电极周围固定半径内的神经元。(Einevoll et al., 2013, Nat Rev Neurosci; Kajikawa & Schroeder, 2011, Neuron)

## 信号来源与形成机制

### 跨膜电流与体积传导

突触后电流经膜和胞外组织形成电流源与汇；树突和胞体的几何分布、细胞排列及时间协调程度决定其产生的群体场电势。主动膜电流、动作电位及其后电位、钙事件等也可贡献细胞外电位。因此，LFP 不应定义为突触后电位的直接平均，也不应定义为完全排除放电贡献的纯突触输入量。(Buzsáki et al., 2012, Nat Rev Neurosci; Einevoll et al., 2013, Nat Rev Neurosci)

在准静态、欧姆导体模型中，定义 $C(\mathbf r,t)$ 为单位体积向胞外介质注入的电流（A/m³），则电位 $\phi$（V）满足

$$
\nabla\cdot[\boldsymbol\sigma(\mathbf r)\nabla\phi(\mathbf r,t)]=-C(\mathbf r,t)
$$

$\boldsymbol\sigma$ 为电导率张量（S/m）。对均匀各向同性无限介质，可由点源格林函数写成：

$$
\phi(\mathbf r,t)=\frac{1}{4\pi\sigma}\int
\frac{C(\mathbf r',t)}{|\mathbf r-\mathbf r'|}\,d^3\mathbf r'
$$

积分的源、汇须符合电流守恒；实际组织有限边界、电导率不均匀及电极几何需另行处理。通道电压为 $\phi(\mathbf r_k,t)-\phi(\mathbf r_{\mathrm{ref}},t)$，再经记录系统频率响应及滤波。该前向模型解释了非局部源混合以及参考依赖，不提供唯一的神经源逆解。(Buzsáki et al., 2012, Nat Rev Neurosci; Einevoll et al., 2013, Nat Rev Neurosci)

### 与相邻信号的关系

| 信号 | 直接观测或派生对象 | 解释边界 |
| --- | --- | --- |
| LFP | 神经组织内相对参考的连续细胞外电位，经定义带宽处理 | 多尺度场电流混合 |
| SUA | 经分离及质量评价的单元事件序列 | 特定可分离单元的放电 |
| MUA | 未分选尖峰事件或高频电压包络等 | 多单元放电相关聚合表征，定义依赖研究 |
| ECoG | 皮层表面附近测得的电位差 | 场电位的表面观测，源及空间尺度与组织内电极不同 |
| EEG | 头皮电极测得的电位差 | 受头部体积传导及参考影响的宏观群体信号 |

(Buzsáki et al., 2012, Nat Rev Neurosci; Perel et al., 2015, J Neurophysiol)

## 信号特征与表征

### 幅值、频率与时间

原始 LFP 电压通常用 μV 或 mV 表示；应注明振幅是峰值、峰峰值、均方根还是指定响应成分。Einevoll 等综述采用最高约 500 Hz 的广义 LFP 范围，其他研究可能将分界设在约 100 Hz 或数百 Hz；这属于操作性频带定义，不是突触电流与尖峰的绝对生理分界。

低频振荡与较快成分的功率、相位及任务相关变化可以分别提供信息。分析常涉及 δ、θ、α、β、γ 和高频宽带成分，但具体频带取值应附研究对象与分析口径。即使采样具有毫秒级时间精度，频谱估计仍须时间窗，低频相位与功率通常需要更长观测时间。(Einevoll et al., 2013, Nat Rev Neurosci; Pesaran et al., 2018, Nat Neurosci)

对于单边功率谱密度 $S_{vv}(f)$（V²/Hz），指定频带 $[f_1,f_2]$ 的功率为

$$
P_{[f_1,f_2]}=\int_{f_1}^{f_2}S_{vv}(f)\,df
$$

单位为 V² 或 μV²。具体估计受窗函数、频谱分辨率、去均值和归一化影响。可以计算相对参考的功率变化 $100(P-P_0)/P_0$，也可用 $10\log_{10}(P/P_0)$ 表示 dB，二者不可混用。谱峰与宽带背景变化应分别描述，某一高频带能量升高未必意味着窄带振荡增强。(Pesaran et al., 2018, Nat Neurosci; Perel et al., 2015, J Neurophysiol)

### 空间范围：局部与非局部贡献

Kajikawa 与 Schroeder 在猕猴听觉皮层比较 LFP、电流源密度（current source density，CSD）及 MUA，发现 LFP 含局部电势及远处体积传导成分；其自然量级刺激条件下报告侧向体积传导可延伸至少 6 mm。这不是 LFP 的统一记录半径。

Mineault 等在灵长类 V4 的模型分析中分离出电极附近约 350 μm 尺度的视网膜拓扑相关成分以及跨 V4 共享的成分。这表明不同实验和同一信号内部都可能存在多种空间尺度。不能把某项实验的局部尺度推广为所有频率、脑区及任务的普遍属性。(Kajikawa & Schroeder, 2011, Neuron; Mineault et al., 2013, Front Comput Neurosci)

### 电流源密度与多通道表征

对均匀各向同性电导率，前向方程可写为 $C=-\sigma\nabla^2\phi$。在层状结构且横向电位变化可忽略、等距层内采样等近似下：

$$
\hat C(z_i)\approx-\sigma
\frac{\phi(z_{i+1})-2\phi(z_i)+\phi(z_{i-1})}{(\Delta z)^2}
$$

$\Delta z$ 为接触点间距（m），$\hat C$ 的单位为 A/m³。CSD 是依据空间电位梯度及模型推断的净电流源汇分布，不是电极直接测得的电流密度。边缘、噪声、组织电导差异、有限横向源及非等距布置可使估计偏差。CSD 中的源或汇不能仅凭符号鉴定兴奋或抑制性突触。(Einevoll et al., 2013, Nat Rev Neurosci; Kajikawa & Schroeder, 2011, Neuron)

## 观测条件与干扰因素

LFP 记录通常使用组织内微电极、层状探针或慢性阵列。应明确接触点位置、阻抗与参考、模拟采样带宽、抗混叠滤波、采样率及重参考方案。实际参考并非总是电学静止的远端；公共参考活动可被混入多个通道。(Pesaran et al., 2018, Nat Neurosci)

| 因素 | 影响及边界 |
| --- | --- |
| 体积传导与共享参考 | 造成不同通道的共同活动，可能产生零时滞相关或相干 |
| 尖峰污染 | 高频场电位中可含动作电位相关波形；简单低通并不保证完全去除 |
| 电极界面、漂移及噪声 | 改变低频基线及频率响应 |
| 工频、刺激和饱和恢复 | 产生窄带或宽带假活动，影响特征窗 |
| 觉醒状态及行为差异 | 改变真实神经振荡及任务响应，非所有波动均属噪声 |
| 滤波、重参考及空间导数 | 改变相位、波形、空间权重及有效时间信息；可能抑制真实广域源 |

(Buzsáki et al., 2012, Nat Rev Neurosci; Einevoll et al., 2013, Nat Rev Neurosci; Pesaran et al., 2018, Nat Neurosci)

双极参考或 CSD 可减少部分空间共同成分，但同时改变原始信号的空间敏感性。不能把去除共同成分视为验证剩余信号全部局部化。跨频耦合及相干等结果也须考虑波形非正弦性、共享源与滤波偏差。(Pesaran et al., 2018, Nat Neurosci)

## 与脑机接口的关系

### 可用于控制的信号特征

运动皮层 LFP 的慢电位、频带功率及多通道模式可用于预测运动方向、速度、肌肉活动等任务变量。LFP 解码不要求先识别每个单元，可能降低尖峰分选维护负担；但仍需电极与参考稳定、任务校准及在线质量评价。

Perel 等在伸手运动数据中发现，10–40 Hz 的 β 范围功率适于提示运动开始，却未表现为逐时刻运动学编码的等价指标。因此，运动状态检测与连续速度估计应使用与目标变量匹配的验证，而非仅选择任意与运动相关的频带。(Perel et al., 2015, J Neurophysiol)

### 缺乏可检测尖峰时的解码与长期控制

Flint 等 2012 年研究比较尖峰与场电位的伸手运动解码，并展示在缺乏可检测尖峰的电极上仍可使用 LFP 获得运动信息。这不意味着相应组织没有神经元放电，而是观测层面未提取到可用尖峰。

2013 年 Flint 等进一步在猴在线光标任务中，以固定解码器分别使用 LFP 或未分选 MSP 控制光标，两类输入均支持持续多月的控制表现。证据来自特定动物、任务与解码器，不证明任意 LFP 特征均更稳定，也不证明患者中的植入寿命和临床疗效。(Flint et al., 2012, J Neural Eng; Flint et al., 2013, J Neural Eng)

## 关键研究与证据

| 研究 | 对象与条件 | 主要结果与限制 |
| --- | --- | --- |
| (Kajikawa & Schroeder, 2011, Neuron) | 猕猴听觉皮层，比较 LFP、CSD、MUA | 局部及非局部体积传导成分混合，侧向传播至少 6 mm 的实例；不能推定固定半径。 |
| (Mineault et al., 2013, Front Comput Neurosci) | 灵长类 V4，视觉刺激及模型分解 | 约 350 μm 的局部相关成分与跨 V4 共享成分并存；模型尺度依赖条件。 |
| (Flint et al., 2012, J Neural Eng) | 猴伸手运动，皮层内阵列场电位与尖峰 | 缺乏可检测尖峰时仍可获得运动预测信息；不是神经元无放电的证据。 |
| (Flint et al., 2013, J Neural Eng) | 猴在线光标控制，固定 LFP 或 MSP 解码器 | 跨月控制表现稳定或改善；非人体长期功能验证。 |
| (Perel et al., 2015, J Neurophysiol) | 同实验比较运动皮层 SUA、TC 和 LFP | 频带与信号类别包含不同运动信息；不支持用单一频带替代全部运动学变量。 |

## 适用限制与解释边界

- **源不唯一：** LFP 包含多种跨膜电流，不等于突触输入、平均膜电位或放电率。
- **空间依赖：** “局部”不是固定半径定义；相关性可能受共同参考、体积传导和共享输入影响。
- **频谱依赖：** 高低频边界由方法设定；频带功率变化不唯一确定对应生理过程。
- **连接与因果：** 相位同步、跨频耦合及预测关系不直接证明神经连接或因果方向。
- **BCI 证据：** 离线预测、动物闭环及人体临床应用是不同验证层次。本节点未将动物结果推为人体临床有效性。

(Buzsáki et al., 2012, Nat Rev Neurosci; Einevoll et al., 2013, Nat Rev Neurosci; Pesaran et al., 2018, Nat Neurosci; Flint et al., 2013, J Neural Eng)

## 关键文献与资料

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| Buzsáki et al., 2012, Nat Rev Neurosci | Buzsáki、Anastassiou、Koch（2012）. The origin of extracellular fields and currents — EEG, ECoG, LFP and spikes. | Nat Rev Neurosci 13:407–420 | https://doi.org/10.1038/nrn3241 | 综述 | 期刊页面摘要及正文摘录；细胞外电流的多重来源、体积传导与不同记录尺度。 |
| Einevoll et al., 2013, Nat Rev Neurosci | Einevoll、Kayser、Logothetis、Panzeri（2013）. Modelling and analysis of local field potentials for studying the function of cortical circuits. | Nat Rev Neurosci 14:770–785 | https://doi.org/10.1038/nrn3599 | 综述 | 期刊摘要及正文摘录；LFP 频率范围、来源、前向与逆问题。 |
| Pesaran et al., 2018, Nat Neurosci | Pesaran 等（2018）. Investigating large-scale brain dynamics using field potential recordings: analysis and interpretation. | Nat Neurosci 21:903–919 | https://doi.org/10.1038/s41593-018-0171-8 | 方法学综述 | 期刊摘要及正文摘录；场电位分析和推断边界。 |
| Kajikawa & Schroeder, 2011, Neuron | Kajikawa & Schroeder（2011）. How local is the local field potential? | Neuron 72:847–858 | https://pubmed.ncbi.nlm.nih.gov/22153379/ | 原始研究 | PubMed 摘要、PMC 正文摘录；猕猴听觉皮层、体积传导及至少 6 mm 的条件化实例。 |
| Mineault et al., 2013, Front Comput Neurosci | Mineault、Zanos、Pack（2013）. Local field potentials reflect multiple spatial scales in V4. | Front Comput Neurosci 7:21 | https://doi.org/10.3389/fncom.2013.00021 | 原始研究 | 摘要及期刊方法摘录；整流 MUA 与多尺度 LFP 的比较。 |
| Perel et al., 2015, J Neurophysiol | Perel 等（2015）. Single-unit activity, threshold crossings, and local field potentials in motor cortex differentially encode reach kinematics. | J Neurophysiol 114 | https://doi.org/10.1152/jn.00293.2014 | 原始研究 | 摘要及期刊正文相关摘录；SUA、TC 与 LFP 的运动信息差异。 |
| Flint et al., 2012, J Neural Eng | Flint 等（2012）. Accurate decoding of reaching movements from field potentials in the absence of spikes. | J Neural Eng 9:046006 | https://pubmed.ncbi.nlm.nih.gov/22733013/ | 原始研究 | PubMed 摘要与 PMC 结果摘录；无可检测尖峰条件下的运动解码。 |
| Flint et al., 2013, J Neural Eng | Flint、Wright、Scheid、Slutzky（2013）. Long term, stable brain machine interface performance using local field potentials and multiunit spikes. | J Neural Eng 10:056005 | https://doi.org/10.1088/1741-2560/10/5/056005 | 原始研究 | 摘要及 PMC 正文摘录；猴静态解码器、在线控制与跨月稳定性。 |
