---
publish: true
type: signal
title: 多单元活动（MUA）
description: 区分多单元尖峰计数与连续高频电压表征，说明神经群体来源、定量口径、运动解码及长期稳定性边界。
aliases:
- MUA
- Multi-unit activity
- Multiunit activity
- 多单位活动
review_status: needs_review
agent: GPT-6.2
---

# 多单元活动（MUA）

> **一句话定义：** 多单元活动（multi-unit activity，MUA）是微电极所观测的多个神经元放电相关细胞外电活动的聚合表征，常以未分选尖峰事件或高频电压的整流、均方根等形式表示；不同研究对 MUA 的操作性定义并不完全相同。(Stark & Abeles, 2007, J Neurosci; Perel et al., 2015, J Neurophysiol)

## 快速理解

一个皮层内微电极可以同时记录多个神经元产生的电压变化。若研究目的在于估计局部神经群体的活动而不是识别每个神经元，可以统计达到检测阈值的尖峰事件，或直接计算高频电压的幅度包络。两种表征都可能携带运动、感觉刺激等相关信息，但其数值的单位、噪声敏感性与生理含义不同。MUA 不提供每个神经元的独立放电时间序列，也不是局部所有神经元放电率的无偏平均。(Stark & Abeles, 2007, J Neurosci; Perel et al., 2015, J Neurophysiol)

## 信号来源与形成机制

### 细胞外尖峰及群体混合

神经元动作电位伴随跨膜电流，多个细胞的电流在导电组织中共同形成细胞外电势。微电极与参考电极之间的电位差经适当频带处理后，可突出快速的尖峰相关电压。电极对各细胞的敏感性随距离、形态、方向、导电介质和接触点结构而变。因此，观测的群体不是按解剖区域均匀抽样的总体；较大幅度或较近的源可能占据较大权重。(Buzsáki et al., 2012, Nat Rev Neurosci)

对于高频滤波后的通道 $k$，在短时波形稳定且近似线性叠加的条件下，可表示为：

$$
x_k(t)=\sum_j\sum_i w_{kj}(t-t_{ji})+\eta_k(t)
$$

$t_{ji}$ 是第 $j$ 个神经元的第 $i$ 次放电时刻（s），$w_{kj}$ 是其在该通道上的尖峰波形（V），$\eta_k$ 为其他电流贡献及噪声。MUA 的操作通常不求每个 $j$ 的身份。高频成分仍可能混入非尖峰电活动、伪迹和仪器噪声；频率选择不能证明信号纯由动作电位构成。(Buzsáki et al., 2012, Nat Rev Neurosci; Perel et al., 2015, J Neurophysiol)

### 不同操作性定义

| 表征 | 实际计算对象 | 单位与限制 |
| --- | --- | --- |
| 多单元尖峰（multiunit spikes，MSP）／阈值越过事件（threshold crossing，TC） | 高频滤波信号越过规定阈值后登记的候选事件，不为每个事件识别单元身份 | 事件数、events/s；含漏检、重叠和误检，不是精确的总动作电位数 |
| RMS 型 MUA | 高频电压平方平均后开根号 | μV 等电压单位；与尖峰幅度、波形、放电活动及噪声有关 |
| 整流型 MUA（rectified MUA，rMUA） | 高频电压取绝对值后按指定时间窗平滑 | μV 等电压单位；不同于 RMS 和事件计数 |
| 高频功率表征 | 带限电压的平均平方或功率谱积分 | μV²；与 RMS 平方相关，具体取决于估计及归一化方式 |

(Stark & Abeles, 2007, J Neurosci; Mineault et al., 2013, Front Comput Neurosci; Perel et al., 2015, J Neurophysiol)

本文采用广义 MUA 节点收录以上相关群体表征，但每项研究按其原始定义命名。不能将使用 RMS 的研究写为“未分选放电计数”，也不将 ECoG 高频宽带功率自动视为皮层内 MUA。

## 信号特征与表征

### 事件计数及速率

对负阈值检测，设 $\theta_k<0$ 为通道电压阈值，在满足规定越过方向、检测屏蔽期等条件时登记事件 $t_m$。定义半开时间窗 $[t,t+T)$ 内的事件计数为

$$
N_k(t,T)=\sum_m\mathbf{1}_{[t,t+T)}(t_m),\qquad
r_k(t,T)=\frac{N_k(t,T)}{T}
$$

$T$ 为窗长（s），$N_k$ 为无量纲整数，$r_k$ 的单位为 events/s。若采用 $\theta_k=-a\hat\sigma_k$，$\hat\sigma_k$ 是明确估计方法下的噪声尺度（μV），$a$ 为无量纲阈值倍数。RMS 与稳健噪声估计不是同一尺度，必须注明阈值依据。阈值降低可能增加低幅源和噪声的纳入；阈值升高可能丢失真实尖峰。检测屏蔽期还可能使近邻事件合并或漏检。(Perel et al., 2015, J Neurophysiol; Chestek et al., 2011, J Neural Eng)

### 连续高频幅值

对于窗内 $N$ 个已带通滤波样本 $x_k[n]$，一种简化 RMS 定义为

$$
A_k(t)=\sqrt{\frac{1}{N}\sum_{n=1}^{N}x_k[n]^2}
$$

$A_k$ 与 $x_k$ 单位一致；其平方是相同计算条件下的平均平方电压。整流平均则为 $N^{-1}\sum_n|x_k[n]|$。若不同源的高频波形在统计意义上近似不相关，平均平方可近似分解为各源功率与噪声功率的和；相关或重叠波形会产生交叉项。即使在不相关近似下，功率仍按各源波形能量加权，不能直接换算为 spikes/s。

Stark 与 Abeles 的实验将 300–6000 Hz 电压限幅后进行平方、100 Hz 低通、降采样至 500 Hz，再开平方获得连续 MUA。Mineault 等采用 750–3500 Hz 带通后全波整流的表征进行部分分析。上述参数说明 MUA 的高频选择及包络定义取决于研究设计，而不是统一的生理频带界线。(Stark & Abeles, 2007, J Neurosci; Mineault et al., 2013, Front Comput Neurosci)

### 时间及空间特征

原始尖峰相关电压变化为毫秒量级，Stark 与 Abeles 图 1 的示意给出约 1 ms、约 100 μV 的较大尖峰实例。连续 MUA 的更新速度则依赖滤波和平滑窗口；事件型 MUA 的时间分辨能力取决于检测、分箱及分析。不能将高频载波频率视为群体放电率或实时指令更新率。(Stark & Abeles, 2007, J Neurosci)

MUA 通常比低频场电位更依赖电极附近可检测的高频源，但不存在跨探针、阈值及脑区通用的记录半径。相邻通道可能包含相同神经元的贡献；未经去重的跨通道事件总数不等于独立细胞总放电数。(Buzsáki et al., 2012, Nat Rev Neurosci; Perel et al., 2015, J Neurophysiol)

## 观测条件与干扰因素

应记录电极位置与接触点、参考方式、模拟及数字带宽、采样率、增益、阈值估计、事件屏蔽期、限幅、平滑及特征更新口径。直接对高频电压计算 RMS 需要适当的抗混叠条件；先在设备端形成包络再低速输出，与先低速采样原始尖峰并不等价。(Stark & Abeles, 2007, J Neurosci)

| 因素 | 对事件型／连续型 MUA 的影响 |
| --- | --- |
| 电极漂移、界面变化 | 尖峰幅度或源权重改变；固定阈值的计数变化可能不代表真实放电改变 |
| 电子噪声与背景活动 | 提升误检率及高频功率基线，掩盖弱源 |
| 同时放电 | 多个事件可合并为一个越阈事件；连续功率也可能受波形交叉项影响 |
| 工频及谐波、运动、电刺激 | 可产生假尖峰、功率升高、放大器饱和或缺失数据 |
| 阈值自适应及归一化 | 可改善幅度漂移下的可用性，但改变跨会话特征定义 |
| 时间窗及限幅 | 影响估计方差、延迟、极端幅值贡献；不能忽略离线与在线实现差异 |

(Buzsáki et al., 2012, Nat Rev Neurosci; Stark & Abeles, 2007, J Neurosci; Chestek et al., 2011, J Neural Eng; Perel et al., 2015, J Neurophysiol)

## 与脑机接口的关系

### 解码输入

在运动脑机接口中，多个皮层内通道的 MUA 可组成群体特征向量，用于估计离散抓握类别、运动方向或连续运动变量。相较于单单元分选，直接采用阈值越过计数或高频包络可减少单元身份维护需求，但依然需要通道质量控制、校准和跨时段性能评价。(Stark & Abeles, 2007, J Neurosci; Chestek et al., 2011, J Neural Eng)

Stark 与 Abeles 在猴抓握和连续轨迹任务中比较多种皮层内信号，其 RMS 型 MUA 的运动预测表现优于该实验中比较的尖峰及 LFP 特征。这属于相同实验条件下的预测证据，不应推导为 MUA 在任何任务、数据集或在线系统中都最优。

Perel 等进一步发现，TC 在其运动皮层数据中不等同于 SUA，单通道的 TC 与 100–300 Hz LFP 的运动编码特征更相近；不同信号的空间聚合及运动变量表征存在差异。其结果说明未分选群体信号可能提供有用信息，同时也不能以 TC 替代细胞特异性编码分析。(Perel et al., 2015, J Neurophysiol)

### 长期闭环与稳定性

Chestek 等研究猕猴长期植入阵列，发现采用阈值越过事件可在多年尺度维持解码表现的可能性；三个动物的不同长期记录段中，动作电位幅度仍有下降。Flint 等则在猴实时光标任务中使用固定解码器比较 LFP 与 MSP，两种输入均支持跨月的稳定或改善控制。(Chestek et al., 2011, J Neural Eng; Flint et al., 2013, J Neural Eng)

长期解码稳定、通道波形稳定、细胞身份稳定和临床功能获益必须分别评价。未分选输入降低身份追踪要求，不意味着不需重新校准，也不证明植入物长期安全性。

## 关键研究与证据

| 研究 | 对象、条件与测量 | 结果及边界 |
| --- | --- | --- |
| (Stark & Abeles, 2007, J Neurosci) | 猴运动皮层微电极，抓握或轨迹任务；300–6000 Hz RMS 表征 | 多通道 MUA 能预测运动参数；原始预测比较，不是人体临床验证。 |
| (Mineault et al., 2013, Front Comput Neurosci) | 灵长类 V4，视觉刺激；部分分析采用 750–3500 Hz 整流 MUA | MUA 与 LFP 的局部及广域成分具有不同关系；空间尺度不外推至所有脑区。 |
| (Chestek et al., 2011, J Neural Eng) | 3 只猕猴、4 个皮层内阵列，不同植入时间段 | 阈值越过解码可长期保持表现，即使尖峰幅度下降；非单元身份长期追踪。 |
| (Flint et al., 2013, J Neural Eng) | 猴在线光标控制；固定解码器分别使用 MSP 或 LFP | 多月控制表现稳定或改善；动物闭环，非患者功能恢复证据。 |
| (Perel et al., 2015, J Neurophysiol) | 运动皮层 SUA、TC、LFP 与伸手运动学的同实验比较 | TC 不是 SUA 的等价代理；不同频带与输入具有不同编码特性。 |

## 适用限制与解释边界

- **定义依赖：** 未分选事件、整流幅度、RMS 和高频功率不得混用单位或直接比较数值。
- **抽样与混合：** MUA 不能给出每个细胞的放电，也不能直接估计固定组织体积内神经元数量。
- **幅度与生理量：** MUA 增强可能与放电活动增加有关，但也可源于波形变化、源组成改变、噪声或处理条件变化。
- **因果性：** 运动相关预测和闭环控制不证明被记录群体对该行为的必要性。
- **长期应用：** 跨月或多年动物数据不能直接证明所有人体 BCI 的长期可靠性；本节点不据此给出统一的植入寿命或临床疗效结论。

(Buzsáki et al., 2012, Nat Rev Neurosci; Perel et al., 2015, J Neurophysiol; Chestek et al., 2011, J Neural Eng; Flint et al., 2013, J Neural Eng)

## 关键文献与资料

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| Buzsáki et al., 2012, Nat Rev Neurosci | Buzsáki、Anastassiou、Koch（2012）. The origin of extracellular fields and currents — EEG, ECoG, LFP and spikes. | Nat Rev Neurosci 13:407–420 | https://doi.org/10.1038/nrn3241 | 综述 | 期刊页面摘要及正文摘录；细胞外电流的多重来源、体积传导与不同记录尺度。 |
| Stark & Abeles, 2007, J Neurosci | Stark & Abeles（2007）. Predicting movement from multiunit activity. | J Neurosci 27:8387–8394 | https://doi.org/10.1523/JNEUROSCI.1321-07.2007 | 原始研究 | PubMed 摘要、图 1–2 图注及 PMC 方法摘录；RMS 型 MUA、动物运动预测。 |
| Mineault et al., 2013, Front Comput Neurosci | Mineault、Zanos、Pack（2013）. Local field potentials reflect multiple spatial scales in V4. | Front Comput Neurosci 7:21 | https://doi.org/10.3389/fncom.2013.00021 | 原始研究 | 摘要及期刊方法摘录；整流 MUA 与多尺度 LFP 的比较。 |
| Chestek et al., 2011, J Neural Eng | Chestek 等（2011）. Long-term stability of neural prosthetic control signals from silicon cortical arrays in rhesus macaque motor cortex. | J Neural Eng 8:045005 | https://pubmed.ncbi.nlm.nih.gov/21775782/ | 原始研究 | PubMed 摘要与 PMC 正文摘录；阈值越过事件及长期记录，非单元身份追踪。 |
| Perel et al., 2015, J Neurophysiol | Perel 等（2015）. Single-unit activity, threshold crossings, and local field potentials in motor cortex differentially encode reach kinematics. | J Neurophysiol 114 | https://doi.org/10.1152/jn.00293.2014 | 原始研究 | 摘要及期刊正文相关摘录；SUA、TC 与 LFP 的运动信息差异。 |
| Flint et al., 2013, J Neural Eng | Flint、Wright、Scheid、Slutzky（2013）. Long term, stable brain machine interface performance using local field potentials and multiunit spikes. | J Neural Eng 10:056005 | https://doi.org/10.1088/1741-2560/10/5/056005 | 原始研究 | 摘要及 PMC 正文摘录；猴静态解码器、在线控制与跨月稳定性。 |
