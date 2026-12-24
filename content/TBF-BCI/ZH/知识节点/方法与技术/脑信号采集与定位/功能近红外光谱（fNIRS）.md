---
publish: true
type: method
title: 功能近红外光谱（fNIRS）
description: 利用组织内近红外光传播及血红蛋白吸收差异估计脑功能相关血流动力学变化，支持非侵入式脑功能测量及解码。
aliases:
- Functional near-infrared spectroscopy
- fNIRS
- 功能性近红外光谱
review_status: needs_review
agent: GPT-6.2
---

# 功能近红外光谱（fNIRS）

> **一句话介绍：** 功能近红外光谱通过头表光学测量估计氧合和脱氧血红蛋白的变化，为脑功能研究与血流动力学脑机接口提供间接观测 (Scholkmann et al., 2014, Neuroimage; Naseer & Hong, 2015, Front Hum Neurosci)。

## 快速理解

功能近红外光谱（functional near-infrared spectroscopy，fNIRS）利用血红蛋白不同氧合状态的吸收光谱差异，将组织光强变化转换为血红蛋白浓度变化估计。神经活动可通过神经血管耦合引发血流动力学响应，但头皮血流及全身循环也可产生相似变化，因此光学信号不能直接等同于神经放电 (Tachtsidis & Scholkmann, 2016, Neurophotonics)。

信息链为：**多波长光学观测 → 光密度变化 → 血红蛋白浓度估计 → 功能响应推断 → BCI 特征及控制命令**。各级输出的物理含义不同。

## 方法目标与适用条件

本节点重点讨论非侵入式头表反射式记录，尤其是连续波（CW）多通道 fNIRS，同时介绍频域、时域及断层成像路线。漫射相关光谱（DCS）、脉搏血氧测量、侵入式光学成像不属于本节点主体。

| 环节 | 输入或前提 | 输出 |
| --- | --- | --- |
| 光学采集 | 多波长光源、探测器、探头几何、稳定接触 | 光强等仪器观测量 |
| 浓度换算 | 光谱系数、光程参数、基线 | HbO、HbR 相对浓度变化 |
| 功能定位 | 探头空间坐标、敏感性模型、解剖信息 | 通道级响应或重建图 |
| BCI | 校准任务、同步记录、在线算法与反馈 | 类别、连续控制量或反馈 |

常规通道记录并不要求个体 MRI；但若要得到个体解剖定位或三维重建，必须说明光学正向模型及坐标信息。不同设备路线对光程及绝对浓度的估计能力不同 (Scholkmann et al., 2014, Neuroimage; Yücel et al., 2021, Neurophotonics)。

## 基本原理

### 1. 神经血管耦合与实际测量对象

脑活动改变代谢需求并可引发局部血流调节。常见功能响应为氧合血红蛋白（oxygenated hemoglobin，HbO）增加、脱氧血红蛋白（deoxygenated hemoglobin，HbR）降低，但响应极性及幅值并不恒定。血压、呼吸、二氧化碳及头皮血管反应均可能影响信号 (Tachtsidis & Scholkmann, 2016, Neurophotonics)。

总血红蛋白变化为：

$$
\Delta c_{\mathrm{HbT}}=\Delta c_{\mathrm{HbO}}+\Delta c_{\mathrm{HbR}}.
$$

在适当假设下，HbT 可作为局部血容量相关指标；普通 CW 的相对浓度不能直接给出绝对组织氧饱和度、脑血流量或氧代谢率。HbR 与 fMRI BOLD 存在生理联系，但两者并非相同物理观测量。

### 2. 组织光学与设备路线

近红外光在头皮、颅骨、脑脊液及脑组织中发生吸收和散射。探测器采集多条传播路径的光子贡献，而非一条直线穿过脑组织。散射使平均光程不同于源探间直线距离。

| 路线 | 英文及缩写 | 实际观测 | 参数辨识及限制 |
| --- | --- | --- | --- |
| 连续波 | Continuous-wave, CW | 光强 | 普通单距离测量无法独立辨识绝对吸收与散射，光程通常外部估计 |
| 频域 | Frequency-domain, FD | 调制光振幅和相位 | 可在适当模型下估计吸收、散射及光程 |
| 时域 | Time-domain, TD | 脉冲光子到达时间分布 | 利用传播时间信息；时间门及拟合影响深度敏感性与噪声 |
| 高密度漫射光学断层成像 | High-density diffuse optical tomography, HD-DOT | 重叠多距离光学通道 | 通过空间敏感性正向模型与逆解重建，通道数本身不保证空间精度 |

依据 (Scholkmann et al., 2014, Neuroimage) 的仪器方法综述及 (Yücel et al., 2021, Neurophotonics, §3.3) 的技术报告要求。HD-DOT 属于采样与重建策略，并不是与 CW/FD/TD 互斥的光源调制类型。

### 3. 修正 Beer–Lambert 定律（mBLL）

采用自然对数定义光密度变化：

$$
\Delta A_\lambda(t)=-\ln\frac{I_\lambda(t)}{I_{\lambda,0}}.
$$

$I_\lambda$ 是探测光强，$I_{\lambda,0}$ 为明确规定的基线；$\Delta A_\lambda$ 无量纲。在散射近似稳定且吸收扰动适合线性近似时：

$$
\Delta A_\lambda=d\,DPF_\lambda
(\varepsilon_{\lambda,O}\Delta c_O+
\varepsilon_{\lambda,R}\Delta c_R).
$$

$d$ 为源探间距（cm）；$DPF_\lambda$ 为差分路径长度因子（无量纲）；$\varepsilon$ 为与对数定义一致的摩尔吸收系数（L·mol$^{-1}$·cm$^{-1}$）；$\Delta c$ 为浓度变化（mol/L，可转换为 μM）。采用十进制摩尔消光系数时，应使用十进吸光度或乘以 $\ln10$ 进行系数换算，不得混用。

设有 $k$ 个波长，定义

$$
\mathbf a=[\Delta A_{\lambda_1},\ldots,\Delta A_{\lambda_k}]^\mathsf T,\quad
\mathbf c=[\Delta c_O,\Delta c_R]^\mathsf T
$$

以及矩阵 $H$ 的第 $\lambda$ 行为 $d\,DPF_\lambda[\varepsilon_{\lambda,O},\varepsilon_{\lambda,R}]$，则

$$
\mathbf a=H\mathbf c,\qquad
\hat{\mathbf c}=H^\dagger\mathbf a.
$$

这是 mBLL 的矩阵化写法，要求至少两个光谱响应线性独立的波长；多于两个波长时可根据噪声使用加权最小二乘。矩阵条件数较差、错误光谱或光程参数会导致组分串扰或幅度偏差。

DPF 表征有效光程修正，不是脑组织内部专属光程。未校正光程时，浓度与路径长度的乘积（例如 μM·mm）不可直接当作 μM。假设路径长度为 $30\times6=180$ mm，40 μM·mm 对应约 0.222 μM。该示例说明单位换算，不代表正常脑响应幅值。公式及参数口径依据 (Yücel et al., 2021, Neurophotonics, §3.4.3)。

### 4. 深度敏感性与空间采样

源探对具有分布式三维敏感性，通道中点只是常用的几何代表位置，并非精确脑源。Strangman 等在 Colin27 成人模板中执行 3555 次 Monte Carlo 光传播模拟，发现 NIRS 观测明显偏向颅内最外层 10–15 mm；该距离以颅内深度为基准，不是从头皮量起的绝对穿透极限 (Strangman et al., 2013, PLoS One)。

增大间距通常提高深层相对敏感性，却降低到达探测器的光子数量。成人常用长通道约 30–40 mm 属于设计经验，不能作为固定深度或适用于所有年龄的标准。

Brigadoi 与 Cooper 使用多层头部光学模拟，在短通道脑敏感性相对标准通道不超过 5% 的设定下，估计典型成人和足月新生儿的最优短间距分别为 8.4 mm、2.15 mm，且不同头部区域存在差异 (Brigadoi & Cooper, 2015, Neurophotonics)。这是模型条件下的结果，不是对所有真实个体的通用设置。

### 5. 生理混杂及任务统计模型

简化一般线性模型（general linear model，GLM）：

$$
y(t)=\sum_k\beta_k x_k(t)+\sum_m\gamma_m s_m(t)+D(t)\alpha+e(t).
$$

$y$ 为通道血红蛋白时间序列；$x_k$ 为任务回归量（例如事件时序与假设的血流动力学响应函数 HRF 卷积）；$s_m$ 为短距离或同步生理协变量；$D$ 为漂移项；$e$ 为残差。任务效应由模型系数 $\beta_k$ 表达。

短距离回归旨在减少浅层成分，而非精确分离所有脑与非脑信号。短通道和长通道空间不匹配可残留干扰，回归量也可能含与任务相关的脑信号。统计推断需处理时间相关性及多重比较 (Yücel et al., 2021, Neurophotonics, §§3.4–3.5; Tachtsidis & Scholkmann, 2016, Neurophotonics)。

## 实现流程与关键参数

### 采集设计

1. 定义目标脑区、任务/休息时序、对照条件、混杂监测及是否在线反馈。
2. 配置光源、探测器及多距离通道，记录各探头位置、几何与波长；需要空间解释时进行个体坐标登记。
3. 检查光学接触、遮光、毛发干扰、仪器饱和与动态范围。
4. 同步任务、行为及适用的心率、呼吸等生理信息，保存原始光学数据。

### 数据处理与参数记录

| 环节 | 操作与参数 |
| --- | --- |
| 光学配置 | 设备型号、工作模式、光源波长（nm）、功率或辐照度、通道几何（mm）、采样率（Hz） |
| 质量检查 | 弱光、饱和、波长缺失、耦合稳定性；保存实际阈值、剔除理由和有效通道比例 |
| 运动处理 | 区分瞬态尖峰与基线移位；说明检测阈值、校正算法或试次排除条件 |
| 光学换算 | 基线、对数定义、消光系数与 DPF、单位 |
| 生理去混杂 | 浅层回归量、同步生理变量、滤波频带及时间相关性处理 |
| 功能分析 | HRF 模型、GLM 对比、区块平均时窗及多重比较方法 |
| 单试次 BCI | 窗长、更新率、标准化、特征选择、训练/测试划分、决策及反馈规则 |

流程依据 (Yücel et al., 2021, Neurophotonics) 与 (Naseer & Hong, 2015, Front Hum Neurosci)。选择滤波和运动校正方法时需验证目标响应不会被过度抑制。不存在适用于所有任务的统一频带、采样率或决策窗。

### 数据交换与维护

SNIRF（Shared Near Infrared Spectroscopy Format）是 fNIRS 社区定义的数据格式，支持多种 NIRS 仪器路线。应保存测量列表、时间、探头位置、波长和事件，并记录实际格式版本，不只保存处理后的浓度或分类特征 (SfNIRS, SNIRF Specification)。

## 性能评价与质量控制

应分别评价仪器、空间敏感性、生理解释和控制效果，避免用某个层级的性能替代另一个层级。

| 层级 | 建议评价 | 不足以证明 |
| --- | --- | --- |
| 光学采集 | 噪声、饱和率、有效通道比例、接触稳定性 | 光信号来自脑组织 |
| 空间敏感性 | 光传播模型、探头登记误差、浅深层贡献 | 通道间距即空间分辨率 |
| 生理响应 | 对照任务、短距离及全身协变量、响应重复性 | 显著响应必然源于神经活动 |
| BCI | 独立测试、混淆矩阵、拒识、误触发、延迟 | 患者临床功能改善 |

全身生理变化可使不存在的脑响应表现为激活，或掩盖真实的响应。要同时防范假阳性与假阴性，而非仅寻找统计显著的 HbO 增加 (Tachtsidis & Scholkmann, 2016, Neurophotonics)。

BCI 的通道/特征筛选、回归拟合、标准化和模型选择均应在校准或训练集完成。交叉验证时数据驱动步骤置于训练折内；相邻重叠窗应随所属试次或会话划分，在线处理不能使用未来样本 (Yücel et al., 2021, Neurophotonics, BCI reporting)。

建议报告入组、实际采集、质控后及最终解码的样本数量；同时给出含全部记录和预定排除条件下的结果，以发现信号质量导致的选择偏差。Kothe 等的快速运动想象研究提供了这一问题的直接例证 (Kothe et al., 2024, Front Neuroergon)。

## 与脑机接口的关系

### 单模态及混合解码

fNIRS 可使用心算、运动想象等任务调制血流动力学特征。常用输入包括时间窗均值、斜率和多通道空间模式。血流动力学响应存在生理延迟，仪器采样率不等于有效控制速度 (Naseer & Hong, 2015, Front Hum Neurosci)。

EEG-fNIRS 混合 BCI 可在特征级或决策级融合两类观测，但需处理不同时间尺度、同步及共变的生理混杂；应在相同任务及测试数据上分别比较 EEG、fNIRS 和融合基线 (Shin et al., 2017, IEEE TNSRE)。

### 控制指标

端到端延迟包含生理响应、特征累计、处理、决策及反馈。对于异步 BCI，需报告无控制状态下误触发频率；平衡二分类准确率不能独立反映连续控制可用性。

可按任务定义单试次正确率 $N_{\mathrm{correct}}/N_{\mathrm{test}}$，并报告拒识/超时处理口径。若计算信息传输率，需明确每次决策总时长和类别/错误概率假设，不应将光学采样间隔作为决策间隔。

## 代表性研究与复现信息

### 1. 前额叶在线心算控制

(Schudlo & Chau, 2014, J Neural Eng)：10 名无运动障碍参与者，双波长 FD-NIRS，前额叶九个测量位置，以心算及休息状态控制扫描式屏幕键盘选择字母。总体在线分类正确率为 77.4% ± 10.5%（原摘要口径）。它是状态分类表现，不是字母选择正确率或患者临床效果。

核验范围：出版商与 PubMed 摘要；尚未取得可完整逐项核查的正文，决策窗、模型超参数、离散度定义与代码待补充。

### 2. EEG-NIRS 混合 BCI 开放数据

(Shin et al., 2017, IEEE TNSRE) 提供左/右手运动想象、心算/休息数据，以及运动干扰和生理记录。研究组数据入口：<https://doc.ml.tu-berlin.de/hBCI/>。

实验 A 的 NEMAR 数据目录记录 29 名参与者，NIRScout 设备、14 光源与 16 探测器形成 36 个 NIRS 通道，采样率 12.5 Hz（目录 v1.0.1）。实验 B 目录也记录 29 名参与者；不将两实验简单合并为 58 名独立个体。数据目录：

- A：<https://nemar.org/dataset/nm000267?v=v1.0.1>
- B：<https://nemar.org/dataset/nm000268?v=v1.0.1>

复现时需核对事件定义、模态同步、会话划分及数据版本；先独立验证单模态，再比较融合。核验摘要、研究组官方说明及数据目录；未实际下载复跑，未填报未经逐项核验的分类结果。

### 3. 高密度 fNIRS 快速运动想象的限制性证据

(Kothe et al., 2024, Front Neuroergon) 采用超过 3000 通道的设备研究 2 s 左/右手运动想象，评估多种解码方法。最佳方法排除运动皮层探头几乎无接触的参与者后为 59.1% ± 6.7%，纳入全部记录会话时为 54.7% ± 7.6%（摘要原有统计表达）。

两项结果的纳入条件不同，并非设备之间的对照。研究表明高通道数并不保证快速解码可靠，毛发和探头适配及样本排除可能影响总体成绩。2 s 是任务时长，不能直接当作端到端控制延迟。核验出版商摘要及可获取的结果/讨论片段；未逐表核验离散度定义和所有超参数。

## 适用限制与失败条件

- **生理非唯一性：** HbO/HbR 的变化可能由脑神经活动之外的生理过程产生。
- **空间覆盖：** 深部脑组织敏感性受限，个体几何和光学性质影响定位，不能承诺固定探测深度 (Strangman et al., 2013, PLoS One)。
- **时间尺度：** 不适于直接测量动作电位或快速电生理振荡；决策速度受生理响应限制。
- **记录可及性：** 毛发、探头压力、头动与接触不良可导致非随机数据缺失。
- **安全和转化：** 光源辐照度须按设备及适用标准核对；不以健康人分类实验代替临床有效性。

待补充：年龄及波长相关 DPF 经验模型的独立验证、FD/TD 反演的完整数值方法、目标患者长期闭环使用证据与具体光学安全标准。未核验的细节不填入默认参数。

## 相关节点

[[TBF-BCI/ZH/知识节点/方法与技术/脑信号采集与定位/电极定位与影像配准|电极定位与影像配准]]（空间登记思想相关，但光学探头与电极几何不同）；[[TBF-BCI/ZH/知识节点/方法与技术/脑信号采集与定位/脑电源定位|脑电源定位]]（光学与电生理融合需各自的观测模型）。归档名称未确认，不生成双链。

## 参考资料

| 正文引用 | 作者／机构、年份与题名 | 期刊／发布信息 | DOI／稳定链接 | 来源性质 | 主要支持与限制 |
| --- | --- | --- | --- | --- | --- |
| (Scholkmann et al., 2014, Neuroimage)|Scholkmann F et al. A review on continuous wave functional near-infrared spectroscopy and imaging instrumentation and methodology|85 Pt 1:6–27|<https://pubmed.ncbi.nlm.nih.gov/23684868/>|方法综述|摘要及出版商可获取内容；仪器与 CW 测量框架，未逐公式核验全文 |
| (Yücel et al., 2021, Neurophotonics)|Yücel MA et al. Best practices for fNIRS publications|8:012101|<https://doi.org/10.1117/1.NPh.8.1.012101>|学会报告建议|正文 §§3.3–3.5、BCI 分析建议；非强制标准，勘误未逐项核对 |
| (Tachtsidis & Scholkmann, 2016, Neurophotonics)|Tachtsidis I, Scholkmann F. False positives and false negatives in functional near-infrared spectroscopy: issues, challenges, and the way forward|2016|<https://pmc.ncbi.nlm.nih.gov/articles/PMC4791590/>|方法综述|摘要与正文可获取内容；系统生理混杂、假阳性及假阴性 |
| (Strangman et al., 2013, PLoS One)|Strangman GE, Li Z, Zhang Q. Depth Sensitivity and Source-Detector Separations for Near Infrared Spectroscopy Based on the Colin27 Brain Template|2013:e66319|<https://doi.org/10.1371/journal.pone.0066319>|模拟原始研究|摘要及正文可获取片段；单一成人模板深度敏感性 |
| (Brigadoi & Cooper, 2015, Neurophotonics)|Brigadoi S, Cooper RJ. How short is short? Optimum source–detector distance for short-separation channels in functional near-infrared spectroscopy|2015|<https://pmc.ncbi.nlm.nih.gov/articles/PMC4478880/>|模拟原始研究|摘要及模型片段；5% 条件与年龄差异 |
| (Naseer & Hong, 2015, Front Hum Neurosci)|Naseer N, Hong KS. fNIRS-based brain-computer interfaces: a review|9:3|<https://doi.org/10.3389/fnhum.2015.00003>|综述|摘要与可获取正文；任务、特征及延迟 |
| (Schudlo & Chau, 2014, J Neural Eng)|Schudlo LC, Chau T. Dynamic topographical pattern classification of multichannel prefrontal NIRS signals: II. Online differentiation of mental arithmetic and rest|11:016003|<https://doi.org/10.1088/1741-2560/11/1/016003>|在线原始研究|摘要；任务、人数、在线分类 |
| (Shin et al., 2017, IEEE TNSRE)|Shin J et al. Open Access Dataset for EEG+NIRS Single-Trial Classification|2017|<https://doi.org/10.1109/TNSRE.2016.2628057>|原始研究与数据集|摘要、项目主页及 NEMAR 目录 v1.0.1；未运行 |
| (Kothe et al., 2024, Front Neuroergon)|Kothe C, Hanada G, Mullen S, Mullen T. On decoding of rapid motor imagery in a diverse population using a high-density NIRS device|5:1355534|<https://doi.org/10.3389/fnrgo.2024.1355534>|原始研究|摘要及结果讨论片段；全样本与质控后成绩 |
| (SfNIRS, SNIRF Specification)|Society for functional Near Infrared Spectroscopy / community. Shared Near Infrared Spectroscopy Format Specification|在线规范，核验 2026-12-08|<https://fnirs.github.io/snirf/>|官方技术规范|格式用途与支持类型；未锁定具体版本 |
