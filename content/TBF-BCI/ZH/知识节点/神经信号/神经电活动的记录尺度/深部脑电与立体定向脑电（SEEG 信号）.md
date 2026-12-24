---
publish: true
type: signal
title: 深部脑电与立体定向脑电（SEEG 信号）
description: 解释深部宏电极场电位的形成、灰白质空间混合、重参考与时频特征，并整理 SEEG 运动与事件相关 BCI 的人体研究证据。
aliases:
- 深部脑电信号
- SEEG
- sEEG
- 立体定向脑电信号
- Depth EEG
- Stereoelectroencephalographic signal
review_status: needs_review
agent: GPT-6.2
---

# 深部脑电与立体定向脑电（SEEG 信号）

> **一句话定义：** 深部脑电信号（depth electroencephalographic signal）是植入脑组织的电极接触点相对于参考端记录的细胞外电位差；立体定向脑电（stereoelectroencephalography，SEEG／sEEG）信号特指采用立体定向植入的深部电极采样所得的颅内电生理信号，常规宏接触点主要记录神经群体场电位而非单细胞膜电位。(Buzsáki et al., 2012, Nat Rev Neurosci; Mercier et al., 2022, NeuroImage; Herff et al., 2020, Front Neurosci)

## 快速理解

SEEG 电极沿经过规划的空间轨迹布置多个记录接触点，可以采样脑沟内侧、脑叶深部及皮层下结构，也可以采样较浅的皮层。每个接触点记录的是周围及远处电流源在该处共同产生的电势，经参考、放大与采样形成连续电压时间序列。多条轨迹提供三维分布式采样，但只覆盖实际接触点及其敏感范围，不构成全脑连续体积成像。(Herff et al., 2020, Front Neurosci; McCarty et al., 2022, eNeuro)

SEEG 最常见的临床背景是药物难治性癫痫的术前评估。BCI 研究利用这些记录中的运动、语言及事件相关活动进行解码或反馈控制。记录到任务相关活动不意味着每个临床接触点均适于 BCI，也不意味着短期监测患者的控制结果可以直接外推至长期植入的瘫痪人群。(Mercier et al., 2022, NeuroImage; Jensen et al., 2025, J Neural Eng)

本节点以实际电位信号及其派生表征为中心。SEEG 的植入规划、临床诊断流程及具体设备不在此展开；深部脑刺激（deep brain stimulation，DBS）电极的场电位记录属于相关深部观测方式，但不能仅凭位于脑深部便归入 SEEG 临床方法。

## 信号来源与形成机制

### 神经跨膜电流与细胞外电场

突触相关跨膜电流、主动膜电流、动作电位及其后电位等在导电组织中形成电流源与汇。电极不直接测量这些电流本身，而是测量其建立的细胞外电势。源的空间排列、相对方向、时间协调性、组织电导及电极位置共同决定电位叠加；来自不同部位的电流源可以增强或抵消观测电压。(Buzsáki et al., 2012, Nat Rev Neurosci)

皮层灰质的层状结构、细胞树突排列与脑沟几何会影响电场；皮层下核团和白质具有不同的组织构成及电导特性。即使接触点位于白质，也可能记录远处灰质产生的场电位；不能把白质接触点视为天然零电势参考，也不能由白质电位的存在直接证明当地轴突群的特定编码活动。(Li et al., 2018, NeuroImage; McCarty et al., 2022, eNeuro)

### 前向观测模型

在神经电磁学常用的准静态导体近似下，令 $C(\mathbf r,t)$ 为单位体积向胞外介质注入的净电流（A/m³），$\boldsymbol\sigma(\mathbf r)$ 为组织电导率张量（S/m），$\phi$ 为细胞外电势（V），则

$$
\nabla\cdot[\boldsymbol\sigma(\mathbf r)\nabla\phi(\mathbf r,t)]=-C(\mathbf r,t).
$$

在无限、均匀、各向同性导体近似下，其积分形式为

$$
\phi(\mathbf r,t)=\frac{1}{4\pi\sigma}
\int\frac{C(\mathbf r',t)}{|\mathbf r-\mathbf r'|}\,d^3\mathbf r'.
$$

真实脑组织具有有限边界、灰白质电导差异及复杂源几何；上述式子用于解释空间混合，不是直接从实测电压反推出唯一源的公式。局部源的远场衰减还取决于源汇相互抵消，不能普遍按单个点源的 $1/r$ 规律解释实际 SEEG 振幅。(Buzsáki et al., 2012, Nat Rev Neurosci)

将接触点空间平均、参考电位和记录链纳入简化模型：

$$
v_k(t)=h_k*\left[
\int_{A_k} w_k(\mathbf r)\phi(\mathbf r,t)\,dA-
\phi_{\mathrm{ref}}(t)\right]+\eta_k(t).
$$

$A_k$ 是接触面（m²），$w_k$ 是归一化空间权重（m⁻²），$\phi_{\mathrm{ref}}$ 为参考端等效电势，$h_k$ 是线性近似下的记录链脉冲响应（若卷积对秒积分，其单位为 s⁻¹），$\eta_k$ 为噪声与未建模成分，$v_k$ 单位为 V。此式是基于场电位物理的示意观测模型，真实电极可能改变局部边界条件，且界面响应不一定稳定。接触点的尺寸、接触组织、频率及参考都会影响记录结果。(Buzsáki et al., 2012, Nat Rev Neurosci; Mercier et al., 2022, NeuroImage)

### 宏接触点、微电极与相邻信号的区别

| 观测形式 | 实际数据及含义 |
| --- | --- |
| 常规 SEEG 宏接触点 | 连续群体场电位；可提取慢电位、诱发电位、节律及高频宽带活动。 |
| 深部微电极 | 更小接触点配合适当低噪声、高带宽记录，可观测尖峰及 LFP；需具体条件支持。 |
| 宏–微混合深部电极 | 宏接触点与微丝可并行记录不同尺度的活动；只有微丝事件满足分离质量条件时才宜认定 SUA。 |
| ECoG | 皮层表面附近的场电位，覆盖通常沿皮层表面分布，而 SEEG 沿深部轨迹采样。 |
| 头皮 EEG | 跨头部组织体积传导的电位，空间采样与参考不同。 |

(Buzsáki et al., 2012, Nat Rev Neurosci; Herff et al., 2020, Front Neurosci; Mercier et al., 2022, NeuroImage)

SEEG 是采集方式及位置的命名，LFP 是按观测尺度和频率定义的场电位概念；二者不是互斥的生理信号。宏接触点中出现高频能量或快速尖波不构成单单元放电证据。混合电极记录到的 SUA 应按其微电极、检测及单元质量另行描述。

## 信号特征与表征

### 幅值与单位

直接记录量通常为 μV 或 mV，须注明电压参考、增益标定、频带和幅值统计口径。同一源在不同接触点和重参考方案下的幅度、极性均可能不同，不能为 SEEG 给出跨脑区、状态与设备通用的固定电压范围。场电位峰峰值、频带 RMS、平均诱发响应和 dB 功率是不同量。(Li et al., 2018, NeuroImage; Mercier et al., 2022, NeuroImage)

### 频谱与事件相关表征

| 表征 | 可利用的信息 | 解释边界 |
| --- | --- | --- |
| 慢电位、诱发电位及事件相关电位（ERP） | 事件前后时间锁定电压变化 | 极性和幅值受参考与源方向影响。 |
| 低频振荡及 μ／β 等节律 | 任务相关功率、相位、ERD/ERS | 不直接给出兴奋性或细胞间同步程度。 |
| 高频宽带（high-frequency broadband，HFB） | 局部任务活动相关的宽频功率改变，可用于运动反馈 | 与放电相关不等于绝对放电率，也不必是窄带同步振荡。 |
| 高频振荡（high-frequency oscillations，HFO） | 临床癫痫研究中关注的短暂高频事件 | 与一般任务相关 HFB 的定义不同；频率本身不能判断生理或病理。 |
| 多通道时空模式 | 网络级任务关联及解码特征 | 依赖采样、参考、空间混合和模型。 |

(Buzsáki et al., 2012, Nat Rev Neurosci; Mercier et al., 2022, NeuroImage; Herff et al., 2020, Front Neurosci)

若 $S_{kk}(t,f)$ 是通道 $k$ 在指定时间窗内的单边功率谱密度（μV²/Hz），则频带功率

$$
P_{k,B}(t)=\int_{f_1}^{f_2}S_{kk}(t,f)\,df,
\qquad
D_{k,B}(t)=10\log_{10}\frac{P_{k,B}(t)}{P_{k,B,0}}.
$$

$P$ 单位为 μV²，$D$ 为相对参考功率的 dB 变化，$P_{k,B,0}>0$ 为指定基线。不同研究也采用带通包络、对数功率或标准分数；其数值不可直接互换。报告应说明频带边界、谱估计、时间窗、基线、滤波和试次聚合。高频范围并非单一生理分类标准。(Mercier et al., 2022, NeuroImage; Li et al., 2018, NeuroImage)

### 时间特征

神经电场观测本身不经神经血管耦合，不具有血流动力学信号的秒级转换延迟。数字采样、滤波、功率估计窗、事件同步及在线计算进一步决定时间分辨能力。Li 等研究的临床 SEEG 采样率为 500–2000 Hz；这是其记录配置，不是所有 SEEG 的标准。按奈奎斯特条件，采样率 $f_s$ 对理想带限信号要求最高频率低于 $f_s/2$；实际还须保留模拟抗混叠滤波的过渡带，不能仅依据采样率宣称所有较高频成分均可靠。(Li et al., 2018, NeuroImage; Mercier et al., 2022, NeuroImage)

### 空间尺度与灰白质差异

SEEG 的接触点直径、轴向间距、轨迹之间距离、电场敏感范围和功能定位精度应分别描述。相邻接触点可观测共同源；深部结构之间的距离及电导差异可能造成复杂的场分布。

McCarty 等分析 71 名癫痫监测患者的 8752 个颅内记录位置，以信号相关性随距离衰减的半高全宽（full width at half maximum，FWHM）描述空间共享范围。他们报告白质 SEEG 接触点在 17–200 Hz 的功率较低，相关性空间衰减尺度较灰质更宽（分别为 11.3±3.2 mm 和 7.14±1.7 mm）。这些值属于该研究的相关性统计定义，而非电极记录半径、点扩散函数或定位误差；共同源、真实网络协同及参考方式均可影响该估计。(McCarty et al., 2022, eNeuro)

定位需记录接触点的影像坐标、灰白质归属、与目标结构的空间关系及定位不确定性。手术轨迹由临床需求决定；某个脑区未被采样与该脑区未参与任务是不同情况。(Mercier et al., 2022, NeuroImage)

## 观测条件与干扰因素

### 参考及重参考：对信号定义的改变

设接触点 $i$ 的原始电压为 $v_i=\phi_i-\phi_r$。相邻接触点间的双极重参考（bipolar reference）为

$$
v_{i,i+1}^{\mathrm{BP}}=v_i-v_{i+1}=\phi_i-\phi_{i+1}.
$$

在电位沿轴向平滑、间距 $\Delta s$ 足够小时，$v_{i,i+1}^{\mathrm{BP}}/\Delta s$ 近似轴向电位梯度的负值，其单位为 V/m。通常双极通道仍直接以 V 表示，并非已经测量完整三维电场。颠倒相减顺序会反转极性；双极通道属于接触点对，不能直接将其来源唯一归属于其中一个点。

对等间距轨迹内部接触点，一种局部 Laplacian 重参考为

$$
v_i^{\mathrm{Lap}}=v_i-\frac{v_{i-1}+v_{i+1}}{2}.
$$

它保留电压单位，并与轴向二阶差分成比例。没有横向采样及电导模型时，不能将这一量当作三维电流源密度（current source density，CSD）。

| 参考方式 | 主要作用及限制 |
| --- | --- |
| 单极／白质参考 | 保留相对该参考的电位，可能混入参考端真实活动。 |
| 公共平均参考（CAR） | 减少公共成分，但稀疏且不均匀的采样、坏通道及病理活动会改变均值。 |
| 同一电极轴参考（shaft reference） | 强调与同轴共同成分不同的活动；同轴真实广域活动也可能被去除。 |
| 双极 | 减弱相邻点共有成分，但可消除空间平缓的真实源，并混合两个接触点的信息。 |
| 局部 Laplacian | 强调局部空间曲率；依赖接触点布局及邻近点质量，非普遍最优。 |

(Li et al., 2018, NeuroImage)

Li 等在 15 名受试者的运动任务数据中比较五种重参考，采用三项质量指标，结果支持在该数据中使用 Laplacian 研究局部群体和低频振荡活动。该研究不等于证明 Laplacian 对任意脑区、ERP、功能连接或在线 BCI 都有最高准确率；参考选择必须与目标信号和验证任务一致。(Li et al., 2018, NeuroImage)

### 主要混杂及质量评价

| 因素 | 对信号的影响与应报告信息 |
| --- | --- |
| 病理尖波、发作及发作间期活动 | 真实病理信号可进入频带功率或触发检测；报告临床状态与排除依据。 |
| 电极界面与参考异常 | 增加漂移、噪声、通道相关性；记录接触点质量、参考及坏通道。 |
| 工频、谐波及其他设备 | 影响窄带与宽带功率，陷波及插值改变有效频谱。 |
| 眼动、心电、肌电及头部运动 | 即使是颅内电极也可能出现非目标生理或机械伪迹。 |
| 声音的机械耦合 | 发声或外部声音可通过记录链形成声学污染，需与真正神经活动区分。 |
| 电刺激及放大器饱和 | 可能出现高幅伪迹及恢复期缺失，不能在该段直接解释神经特征。 |
| 临床药物、睡眠及警觉 | 改变真实神经状态，非所有任务间差异均为目标活动。 |
| 采样布局与解剖配准 | 局部化误差和覆盖偏差限制跨人比较；不能仅靠标准空间标签对齐功能。 |

(Mercier et al., 2022, NeuroImage; McCarty et al., 2022, eNeuro)

应保留原始参考数据、接触点标签与派生通道映射，以及时间同步和预处理配置。BCI 特征筛选须在训练数据内实施，避免以测试数据选取最佳接触点或频带后又报告同一数据上的性能。涉及真实运动、发声或眼动的任务，宜有独立行为记录和控制条件用于排查非目标信息。

## 与脑机接口的关系

### 分布式运动控制

SEEG 可以采样手、足等皮层运动相关区域和其他参与运动的结构，利用电压及频谱变化估计运动状态。其优势是可沿轨迹访问皮层表面阵列难以直接覆盖的部分区域；相应限制是采样离散、覆盖依赖临床计划，不能简单用接触点数量表示有效控制通道数。(Herff et al., 2020, Front Neurosci)

Vadera 等 2013 年在癫痫监测背景下展示基于 SEEG 功率谱特征的连续二维光标控制，在线使用 28–32 个接触点。事后分析提示单根同时采样手足运动区的电极也可能支持控制，但这是后验结果，并非已经在线验证单根电极可获得相同表现。(Vadera et al., 2013, Neurosurg Focus)

Jensen 等 2025 年进一步报告 27 名成人及儿童受试者、共 31 个反馈实验。研究先筛选运动相关宽带功率升高的通道，再将其功率与光标运动关联。以准确率超过 80% 为成功标准，实际运动条件下 29/31 个反馈实验（26 名受试者）成功，而相同的 31 个条件中只有 12 个运动想象条件成功。该差异直接表明，实际运动能够提供可用特征并不保证仅凭想象即可稳定控制，也不应将实际运动结果替代瘫痪用户的尝试运动表现。(Jensen et al., 2025, J Neural Eng)

### 事件相关选择及语言

Huang 等 2021 年研究使用 SEEG 的 P300 相关响应实现 BCI，并分析接触点与脑区贡献。论文同时包含单接触点解码和模拟在线分析；后者不等同于实际单通道闭环系统。该研究支持 SEEG 事件相关电位可包含目标选择信息，不代表能从深部电极直接读取自由语言语义。(Huang et al., 2021, IEEE Trans Biomed Eng)

言语 BCI 的候选特征包括与发声、听觉反馈及言语运动有关的低频、高频宽带或多部位活动。使用真实发声数据训练的模型还可能利用听觉反馈或声学污染；只有针对尝试言语或目标人群的适当验证才能支持相应应用主张。(Herff et al., 2020, Front Neurosci; Mercier et al., 2022, NeuroImage)

### 临床记录向长期 BCI 的外推

常规 SEEG 的临床用途和研究记录通常不是专为终身 BCI 设计。临床研究的可行性不能替代慢性植入的生物相容性、电极及参考稳定性、感染及出血风险、外部连接维护和长期功能评估。短期信号的稳定性、实时闭环表现及患者实际生活中的功能获益是不同证据层次。

## 关键研究与证据

| 研究 | 对象、记录及任务 | 结果及边界 |
| --- | --- | --- |
| (Vadera et al., 2013, Neurosurg Focus) | 临床 SEEG，连续二维光标；在线使用 28–32 个接触点 | 展示实时控制可行性；单根电极的结果属于事后分析。 |
| (Li et al., 2018, NeuroImage) | 15 名受试者运动任务；白质参考下记录并比较五类重参考 | 局部 Laplacian 在所用质量指标中表现有利；并非任意任务最优证明。 |
| (Huang et al., 2021, IEEE Trans Biomed Eng) | SEEG P300 选择范式及脑机制分析 | 支持事件相关选择信息，单接触点模拟在线结果不能等同于真实闭环。 |
| (McCarty et al., 2022, eNeuro) | 71 名患者、8752 个颅内记录位置，相关性随距离变化 | 灰白质空间共享范围不同；相关性宽度不等于物理感受半径。 |
| (Jensen et al., 2025, J Neural Eng) | 27 名受试者，31 个反馈实验，实际运动与动觉想象 | 成功条件分别为 29/31、12/31（超过 80% 准确率）；短期临床记录，非长期瘫痪人群疗效。 |

## 适用限制与解释边界

- **记录位置不是唯一源：** 接触点位于某结构，仅确定采样位置及其附近敏感范围，不能排除远处体积传导；白质参考也不是电静默。
- **场电位与放电层级：** 宏接触点 HFB 或 HFO 不等同于 SUA／MUA；单细胞归属须有微电极与分离质量证据。
- **参考及极性：** 正负电位和通道功率依赖参考，重参考可消除真实公共活动；一维 Laplacian 不等于直接记录 CSD。
- **网络与因果：** 跨区相干、时序先后与行为解码不能直接确定单一神经连接、因果方向或目标结构的必要性。
- **应用证据：** 实际运动、想象、[[TBF-BCI/ZH/知识节点/概念与原理/神经表征与认知行为/尝试运动|尝试运动]]、发声及自由语言属于不同任务；不可混用性能。癫痫临床监测的闭环可行性不等于慢性辅助 BCI 的安全和有效。

(Buzsáki et al., 2012, Nat Rev Neurosci; Mercier et al., 2022, NeuroImage; McCarty et al., 2022, eNeuro; Jensen et al., 2025, J Neural Eng)

## 关键文献与资料

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| Buzsáki et al., 2012, Nat Rev Neurosci | Buzsáki、Anastassiou、Koch（2012）. The origin of extracellular fields and currents — EEG, ECoG, LFP and spikes. | Nat Rev Neurosci 13:407–420 | https://doi.org/10.1038/nrn3241 | 综述 | 出版商摘要、正文索引摘录（电流来源、记录形式及局部性）；未逐页审阅全文。 |
| Mercier et al., 2022, NeuroImage | Mercier 等（2022）. Advances in human intracranial electroencephalography research, guidelines and good practices. | NeuroImage 260:119438 | https://doi.org/10.1016/j.neuroimage.2022.119438 | 方法综述与实践建议 | 出版商摘要及 PMC 正文索引摘录；颅内电生理数据、术语、伪迹及解释。 |
| Herff et al., 2020, Front Neurosci | Herff、Krusienski、Kubben（2020）. The Potential of Stereotactic-EEG for Brain-Computer Interfaces: Current Progress and Future Directions. | Front Neurosci 14:123 | https://doi.org/10.3389/fnins.2020.00123 | 综述 | PubMed 摘要及出版信息；SEEG 观测特点与 BCI 研究背景。 |
| Li et al., 2018, NeuroImage | Li 等（2018）. Optimal referencing for stereo-electroencephalographic (SEEG) recordings. | NeuroImage 183:327–335 | https://doi.org/10.1016/j.neuroimage.2018.08.020 | 原始方法研究 | 出版商方法索引摘录（采样率）、PubMed 摘要及公开正文索引（五类参考、质量指标）；未核验逐人结果。 |
| McCarty et al., 2022, eNeuro | McCarty、Woolnough 等（2022）. The Listening Zone of Human Electrocorticographic Field Potential Recordings. | eNeuro 9(2) | https://doi.org/10.1523/ENEURO.0492-21.2022 | 原始研究 | PubMed 摘要与 PMC 正文索引摘录；样本规模、灰白质频带功率和相关性 FWHM。 |
| Vadera et al., 2013, Neurosurg Focus | Vadera 等（2013）. Stereoelectroencephalography for continuous two-dimensional cursor control in a brain-machine interface. | Neurosurg Focus 34(6):E3 | https://pubmed.ncbi.nlm.nih.gov/23724837/ | 原始研究 | PubMed 摘要；连续二维控制、在线接触点数及事后单电极分析；未补写未核实性能数值。 |
| Huang et al., 2021, IEEE Trans Biomed Eng | Huang、Zhang、Yu、Gu、Guo、Li（2021）. A P300-Based BCI System Using Stereoelectroencephalography and Its Application in a Brain Mechanistic Study. | IEEE Trans Biomed Eng 68(8) | https://doi.org/10.1109/TBME.2020.3047812 | 原始研究 | PubMed 摘要与书目信息；P300、单接触点及模拟在线分析。 |
| Jensen et al., 2025, J Neural Eng | Jensen 等（2025）. sEEG-based brain-computer interfacing in a large adult and pediatric cohort. | J Neural Eng 22(6):066041 | https://doi.org/10.1088/1741-2552/ae2955 | 原始研究 | WashU 正式机构出版记录全文摘要及 PubMed 摘要；采用正式期刊 27 人/31 反馈条件结果，不混入早期 18 人预印本。 |
