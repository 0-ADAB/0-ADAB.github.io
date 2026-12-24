---
publish: true
type: signal
title: 单单元放电（SUA）
description: 描述单神经单元放电的细胞外形成过程、分选与质量指标、事件表征及侵入式脑机接口的证据边界。
aliases:
- SUA
- Single-unit activity
- 单单位活动
- 单单元活动
- 单单位放电
review_status: needs_review
agent: GPT-6.2
---

# 单单元放电（SUA）

> **一句话定义：** 单单元放电（single-unit activity，SUA）是归属于一个可分离神经单元的动作电位事件序列，常由细胞外微电极记录到的尖峰波形经检测、分选和质量评估获得；其中的单元身份是基于记录证据的归属，而不是仅凭一个电极或一次阈值越过即可确认的单神经元身份。(Buzsáki et al., 2012, Nat Rev Neurosci; Hill et al., 2011, J Neurosci)

## 快速理解

神经元产生动作电位时，跨膜及周围组织中的电流造成细胞外电势短暂改变。靠近神经元的微电极可记录这些变化，但一个电极可能同时接收到多个神经元的波形。同一神经元在一定记录条件下通常具有较稳定的波形及多通道空间分布，研究者据此识别属于同一单元的放电，并以时间戳、放电间隔和放电率等形式表示活动。单单元分离的可靠性需要通过专门指标检验。(Rey et al., 2015, Brain Res Bull; Hill et al., 2011, J Neurosci)

本节点主要讨论 BCI 中的细胞外 SUA。细胞内、细胞贴附等方法可提供更直接的单细胞归属证据，但其记录模式与常规慢性细胞外阵列不同，不混用各自的幅值和性能参数。

## 信号来源与形成机制

### 动作电位与细胞外尖峰

[[TBF-BCI/ZH/知识节点/概念与原理/神经细胞与电生理/动作电位|动作电位]]（action potential，AP）是神经细胞膜电位的快速再生性变化，伴随跨膜离子电流及膜电容电流。细胞外尖峰（extracellular spike）是电极位置上由相关电流形成的电势变化。波形由电流源的空间配置、细胞形态、轴突与树突活动、组织电导率以及电极位置决定；其极性、宽度及峰峰值不是细胞内动作电位形态的直接复制。(Buzsáki et al., 2012, Nat Rev Neurosci; Hill et al., 2011, J Neurosci)

在均匀、无限、各向同性导体的准静态点电流源近似下，单个电流源对距离 $r$ 处的细胞外电势贡献可表示为：

$$
\phi(r,t)=\frac{I(t)}{4\pi\sigma r}
$$

$I$ 为电流（A），$\sigma$ 为电导率（S/m），$r$ 为距离（m），$\phi$ 为电势（V），相对于远处参考。实际神经元存在多个电流源和汇，实际细胞外电势需考虑其叠加、组织边界与记录参考，不能利用此单源式从尖峰幅度唯一求神经元距离或动作电位幅度。(Buzsáki et al., 2012, Nat Rev Neurosci)

### 单元分离与信号归属

可将经过适当带宽限制的第 $k$ 个通道信号近似表示为：

$$
v_k(t)=\sum_{j=1}^{J}\sum_i w_{kj}(t-t_{ji})+\eta_k(t)
$$

$J$ 是模型中的单元数；$t_{ji}$ 为单元 $j$ 的第 $i$ 次放电时刻（s）；$w_{kj}$ 为该单元在通道 $k$ 上的尖峰波形模板（V）；$\eta_k$ 为噪声、未建模单元及其他残留成分（V）。模型假定模板在所分析时段相对稳定，重叠放电近似线性相加。漂移、放电历史依赖的波形变化和低信噪比会破坏这些近似。

尖峰分选（spike sorting）尝试从混合电压信号估计事件时刻和单元归属。多个通道可同时记录同一单元；单一通道也可能记录多个单元。独立的波形簇只有在具有足够的分离质量与生理一致性时才宜作为 SUA 使用。(Hill et al., 2011, J Neurosci; Rey et al., 2015, Brain Res Bull; Magland et al., 2020, eLife)

### 与相邻电生理表征的区别

| 数据对象 | 定义与边界 |
| --- | --- |
| 细胞内动作电位 | 细胞内外电势差的快速变化；非细胞外尖峰的等幅对应物。 |
| 原始细胞外电压 | 电极与参考之间的电势差，包含多种电流源的贡献。 |
| 阈值越过事件（threshold crossing） | 满足检测阈值的候选事件；可能来自一个或多个细胞，也可能来自噪声。 |
| SUA | 经分离与质量评价后归属于一个推定单元的尖峰序列。 |
| 多单元活动（multi-unit activity，MUA） | 多个未充分分离的神经元的汇总活动；具体可指事件数或高频信号的聚合表征，须注明定义。 |
| [[TBF-BS/ZH/03_方法与模型轴/神经活动测量/局部场电位\|局部场电位]]（local field potential，LFP） | 通常经低频处理的细胞外电压，包含多种跨膜电流贡献；与尖峰频带的划分并非绝对生理分界。 |

(Buzsáki et al., 2012, Nat Rev Neurosci; Rey et al., 2015, Brain Res Bull; Chestek et al., 2011, J Neural Eng)

## 信号特征与表征

### 幅值、时程与采样

细胞外尖峰的电压幅值通常以 μV 表示，应明确峰值、谷值或峰峰值以及滤波和参考条件。单元活动的时间戳则以 s 或 ms 表示；二者分别属于波形与事件层级，不可混用。

Nicolelis 等在清醒行为猕猴慢性多电极记录中报告，植入后 3–4 周获得 421 个单神经元记录，平均峰峰值为 $115\pm3$ μV，信噪比优于 5:1。这里沿用原摘要的误差表示，不另行认定其为标准差或标准误。该值属于特定动物、阵列和筛选条件，并非 SUA 的普遍幅值或验收阈值。(Nicolelis et al., 2003, PNAS)

尖峰波形通常是毫秒量级变化。研究采样需要足够的模拟带宽和数字采样率以保留波形信息；时间戳精度还受检测方法、时钟及噪声影响。细胞外高频记录中常见的 20–30 kHz 采样属于设备及方法条件，不是神经元的放电频率。(Rey et al., 2015, Brain Res Bull; Harris et al., 2016, Nat Neurosci)

### 点过程、放电率及间隔

对已分离单元，事件时刻 $\{t_i\}$ 可写成点过程表示：

$$
s(t)=\sum_i\delta(t-t_i)
$$

$\delta$ 为狄拉克 δ 函数，按此表示 $s(t)$ 的量纲为 $\mathrm{s}^{-1}$。对时间窗 $[t,t+\Delta)$，尖峰计数及平均放电率分别为

$$
N(t,\Delta)=\int_t^{t+\Delta}s(u)\,du,\qquad
\hat r(t,\Delta)=\frac{N(t,\Delta)}{\Delta}
$$

$N$ 是无量纲非负整数，$\Delta$ 以 s 计，$\hat r$ 以 spikes/s 或 Hz 表示。尖峰计数可直接作为 BCI 特征，放电率估计也可通过归一化核平滑获得。窗长或核宽决定时间分辨率与估计方差；平滑结果不是额外记录到的神经事件。

相邻事件间的放电间隔（interspike interval，ISI）为

$$
ISI_i=t_{i+1}-t_i
$$

ISI 分布、自相关、条件放电率与事件对齐的放电直方图（peri-event time histogram，PETH）可用于描述节律、爆发和任务调制。PETH 跨试次平均的峰不代表每次试次均出现相同放电。短 ISI 可用于检查单元污染，但阈值必须依据细胞类型、采集方法及检测死区设置。(Hill et al., 2011, J Neurosci; Carmena et al., 2003, PLoS Biol)

### 空间来源和记录规模

尖峰检测范围取决于电极位置、组织、电流源、噪声与波形识别方法；不存在可直接套用到所有探针的固定记录半径。多接触点阵列有助于利用空间波形分离单元，但通道数、检出的尖峰数和合格单元数之间不是一一对应关系。

记录单元的位置估计依赖探针几何及细胞外波形传播模型。单元标签并不自动提供细胞类型、精确胞体坐标或跨日身份。(Buzsáki et al., 2012, Nat Rev Neurosci; Rey et al., 2015, Brain Res Bull)

## 观测条件与干扰因素

### 记录与质量评估

细胞外 SUA 常通过微丝、四极电极（tetrode）、硅探针或皮层内阵列获得。需明确电极结构、记录参考、采样率、滤波、增益、尖峰检测及分选方法、记录时长和纳入标准。

单元质量应综合评估，而不是依赖某个固定信噪比或不应期阈值：

| 评价指标 | 主要用途及限制 |
| --- | --- |
| 波形一致性及峰峰值 | 检查尖峰形态和幅值漂移；一致波形不必然来自同一神经元。 |
| 信噪比 | 描述波形相对噪声的尺度；不同定义（峰值/RMS 等）不可直接比较。 |
| 簇分离与重叠 | 评价其他单元事件被误归入或本单元事件漏分的风险。 |
| ISI 不应期违规 | 短间隔事件可提示污染；低放电率、检测死区可能使违规比例偏低。 |
| 检测阈值附近的幅值分布 | 提示低幅尖峰漏检风险；真实未检出数量仍需模型或配对参照估计。 |
| 跨时段波形及事件率 | 检查记录漂移、簇变化及生理状态变化；稳定率不能单独证明身份稳定。 |

(Hill et al., 2011, J Neurosci; Rey et al., 2015, Brain Res Bull)

Hill 等对不应期污染估计明确引入真实事件与污染事件独立等假设。例如以违规数 $r$、总事件数 $N$、记录时长 $T$、假定不应期 $\tau_R$ 和检测屏蔽期 $\tau_C$ 表示，其模型给出的期望违规数为

$$
r \approx \frac{2(\tau_R-\tau_C)N^2(1-f)f}{T}
$$

$f$ 为污染事件比例，时间量单位须统一为秒；要求 $\tau_R>\tau_C$。该式是特定假设下的污染估计，不应把观测违规比例直接解释为真实假阳性率。相关源放电、检测死区及不应期选择均影响估计。(Hill et al., 2011, J Neurosci)

### 主要干扰与失真

| 来源 | 可能后果 |
| --- | --- |
| 背景神经活动与电子噪声 | 弱尖峰漏检或噪声误检。 |
| 电极微动、组织反应与长期界面变化 | 波形幅度及空间分布变化，单元丢失或错误关联。 |
| 同时或相近放电 | 波形叠加，分选错误或双事件漏检。 |
| 不同单元波形相似 | 错误合并；同一单元波形随状态变化也可能被错误拆分。 |
| 电刺激、运动或外部电气干扰 | 产生大幅伪迹、饱和及恢复期数据缺失。 |
| 滤波和检测策略 | 改变波形及事件计数；不当在线滤波可能产生延迟或边缘失真。 |

(Hill et al., 2011, J Neurosci; Rey et al., 2015, Brain Res Bull; Chestek et al., 2011, J Neural Eng)

配对细胞内或细胞贴附记录能够提供单元真实放电的参照。SpikeForest 等基准项目通过真实配对记录和模拟数据检验分选算法，但某一基准上的表现不能保证其他脑区、探针及慢性漂移条件下同样可靠。(Harris et al., 2000, J Neurophysiol; Magland et al., 2020, eLife)

## 与脑机接口的关系

### 群体放电作为控制输入

SUA 可作为侵入式脑机接口的输入：对多个单元在固定时间窗内计算尖峰计数或放电率，构建群体特征向量 $\mathbf r(t)$，根据校准数据估计运动方向、速度、握力或其他预定义变量。模型输出是对行为或控制意图的估计，不是尖峰波形天然携带的物理速度或力值。(Carmena et al., 2003, PLoS Biol)

Carmena 等在灵长类闭环机械臂任务中使用 100 ms 放电率窗及此前 10 个窗的信息进行运动参数预测，说明 SUA 的毫秒级事件记录能力与解码器的时间窗及输出延迟不是同一指标。该研究同时比较单单元与多单元的解码贡献：在其记录和线性模型条件下，单单元特征的部分预测表现较好，而增加多单元数量可补偿部分差异，不能据此推定任意 BCI 都必须采用 SUA。(Carmena et al., 2003, PLoS Biol)

Hochberg 等于 2006 年报告一名四肢瘫痪者利用皮层内神经群体记录控制外部设备，包括假手开合和机械臂的初步操作。这是人体侵入式神经群体控制的概念验证，不是单个神经元独立控制所有动作的证据。(Hochberg et al., 2006, Nature)

### SUA 与未分选输入的工程权衡

严格分选有助于研究具体神经单元的编码及群体动力学，但实时 BCI 还关心控制稳定性、延迟、自动化和重校准负担。阈值越过计数无需为每个事件确定单元身份，可能减少分选维护；然而它不是 SUA。Chestek 等的长期猕猴记录表明，使用阈值越过事件的解码可以在多年记录条件下保持表现。该结果支持未分选输入的实用性，不证明同一批单神经元多年身份不变，也不证明所有任务中未分选输入均优于 SUA。(Chestek et al., 2011, J Neural Eng)

跨日验证应分别评价记录信号、单元身份、特征分布及控制任务性能。即使解码表现稳定，也不能据此确认单元组成稳定；反之，部分单元变化也不必然导致控制完全失效。

## 关键研究与证据

| 研究 | 对象及条件 | 主要结果及限制 |
| --- | --- | --- |
| (Harris et al., 2000, J Neurophysiol) | 同一神经元的细胞内记录及四极电极细胞外记录 | 直接比较尖峰分选与参照放电，量化误分风险；不代表所有现代探针的分选误差。 |
| (Nicolelis et al., 2003, PNAS) | 清醒猕猴慢性多电极记录，植入后 3–4 周 | 报告 421 个单神经元及平均峰峰值 115±3 μV；记录尺度依赖具体阵列和筛选。 |
| (Carmena et al., 2003, PLoS Biol) | 灵长类额顶神经群体活动，机械臂闭环伸手与抓握任务 | 证明群体放电可用于多个运动参数的控制，并比较 SUA/MUA。不是人体临床研究。 |
| (Hochberg et al., 2006, Nature) | 四肢瘫痪者皮层内记录，外部设备控制 | 人体神经群体控制概念验证，不证明长期独立生活获益。 |
| (Chestek et al., 2011, J Neural Eng) | 猕猴运动皮层硅阵列的长期记录 | 阈值越过输入可支持长期解码；不作为严格 SUA 身份稳定性的证据。 |
| (Magland et al., 2020, eLife) | 多种探针、脑区及真实／模拟参照数据的自动分选基准 | 支持可复核的算法比较；不能消除所有在体单元归属不确定性。 |

## 适用限制与解释边界

- **单元身份：** 一个分选簇是推定神经单元，而非无条件确认的生物学单神经元。单电极、通道编号、阈值事件数不等于单元数量。
- **生理含义：** SUA 反映可检出的放电，不直接记录亚阈值膜电位或所有突触输入。尖峰极性或宽度不能单独确定兴奋／抑制细胞身份。
- **抽样偏差：** 未检出尖峰可能是低幅值、遮蔽或分选错误；记录到的单元不代表局部全部神经元。
- **[[TBF-BCI/ZH/知识节点/概念与原理/信号与统计基础/相关与因果|相关与因果]]：** 单元对行为变量的调制或解码贡献不证明其是该行为的必要原因。
- **稳定与应用：** 跨日同单元身份、长期信号质量和闭环性能应分别验证。动物或人体概念验证不等同于长期临床有效性。

(Buzsáki et al., 2012, Nat Rev Neurosci; Hill et al., 2011, J Neurosci; Magland et al., 2020, eLife; Carmena et al., 2003, PLoS Biol; Chestek et al., 2011, J Neural Eng)

## 关键文献与资料

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| Buzsáki et al., 2012, Nat Rev Neurosci | Buzsáki、Anastassiou、Koch（2012）. The origin of extracellular fields and currents — EEG, ECoG, LFP and spikes. | Nat Rev Neurosci 13:407–420 | https://doi.org/10.1038/nrn3241 | 综述 | 细胞外电流、电势与尖峰来源；公开正文相关摘录，点源式为简化模型。 |
| Hill et al., 2011, J Neurosci | Hill、Mehta、Kleinfeld（2011）. Quality metrics to accompany spike sorting of extracellular signals. | J Neurosci | https://pmc.ncbi.nlm.nih.gov/articles/PMC3123734/ | 方法研究 | 波形检查、不应期及污染估计，Quality metrics 段落；公开正文。 |
| Rey et al., 2015, Brain Res Bull | Rey、Pedreira、Quian Quiroga（2015）. Past, present and future of spike sorting techniques. | Brain Res Bull | https://pmc.ncbi.nlm.nih.gov/articles/PMC4674014/ | 综述 | 单元分选、记录与误差来源；公开正文相关摘录。 |
| Harris et al., 2016, Nat Neurosci | Harris 等（2016）. Improving data quality in neuronal population recordings. | Nat Neurosci | https://pmc.ncbi.nlm.nih.gov/articles/PMC5244825/ | 综述 | 20–30 kHz 采样、毫秒尖峰及分选；正文相关摘录。 |
| Harris et al., 2000, J Neurophysiol | Harris 等（2000）. Accuracy of tetrode spike separation as determined by simultaneous intracellular and extracellular measurements. | J Neurophysiol 84:401–414 | https://doi.org/10.1152/jn.2000.84.1.401 | 原始研究 | 同细胞配对记录及分选误差；摘要及正文相关摘录。 |
| Nicolelis et al., 2003, PNAS | Nicolelis 等（2003）. Chronic, multisite, multielectrode recordings in macaque monkeys. | PNAS 100:11041–11046 | https://doi.org/10.1073/pnas.1934665100 | 原始研究 | 植入后 3–4 周记录数及峰峰值；摘要及公开正文相关摘录。 |
| Magland et al., 2020, eLife | Magland 等（2020）. SpikeForest, reproducible web-facing ground-truth validation of automated neural spike sorters. | eLife 9:e55167 | https://doi.org/10.7554/eLife.55167 | 基准研究 | 配对和模拟参照、算法评估；出版正文相关摘录。 |
| Carmena et al., 2003, PLoS Biol | Carmena 等（2003）. Learning to control a brain–machine interface for reaching and grasping by primates. | PLoS Biol 1:e42 | https://doi.org/10.1371/journal.pbio.0000042 | 原始研究 | Fig. 2、Materials and Methods 中 SUA/MUA 与 100 ms 计数窗；公开正文。 |
| Hochberg et al., 2006, Nature | Hochberg 等（2006）. Neuronal ensemble control of prosthetic devices by a human with tetraplegia. | Nature 442:164–171 | https://doi.org/10.1038/nature04970 | 原始研究 | 人体外部设备控制；摘要，不补写未取得的单元级参数。 |
| Chestek et al., 2011, J Neural Eng | Chestek 等（2011）. Long-term stability of neural prosthetic control signals from silicon cortical arrays in rhesus macaque motor cortex. | J Neural Eng 8:045005 | https://doi.org/10.1088/1741-2560/8/4/045005 | 原始研究 | 长期记录、阈值越过输入与解码；摘要及正文相关摘录。 |
