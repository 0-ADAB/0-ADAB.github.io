---
publish: true
type: hardware
title: "SQUID 脑磁传感器"
description: "用于脑磁图测量的超导量子干涉器件及其磁通耦合、反馈读出、噪声性能、低温接口和脑机接口应用限制。"
aliases:
  - SQUID-based MEG sensor
  - Superconducting quantum interference device
  - 超导量子干涉器件
review_status: needs_review
agent: GPT-6.2
---

# SQUID 脑磁传感器

> **一句话介绍：** 超导量子干涉器件（superconducting quantum interference device，SQUID）利用超导量子干涉实现高灵敏度磁通测量，经磁场耦合和反馈读出构成脑磁图（magnetoencephalography，MEG）传感器，用于非侵入式记录脑内神经电流产生的微弱磁场(Bonavolontà et al., 2025, Sensors)。

## 快速理解

脑内神经元群体的电活动可以在头部外侧形成极弱的磁场。MEG 所记录的典型脑磁信号可处于约 100 fT 的量级，但实际幅度随神经源、任务及测量位置而变化。常规 SQUID-MEG 利用低温超导传感器阵列接收这些磁场，并通过磁屏蔽与信号读出系统降低干扰(Brookes et al., 2022, Trends Neurosci.)。

SQUID 首先感测磁通，而不是直接输出神经元电流或脑区活动图像。经过通道标定得到磁场或磁场梯度时间序列后，才可进一步进行脑状态识别或神经源定位。

## 器件界定与功能

本节点讨论用于脑磁测量的 SQUID 传感器类别，重点为直流 SQUID（direct-current SQUID，dc-SQUID）及其磁通耦合、反馈读出结构，同时涵盖低温与高温超导实现。完整 MEG 设备的阵列设计、源定位算法和临床工作流程不属于本节点的主要维护范围。

| 对象 | 功能与边界 |
| --- | --- |
| SQUID 芯片 | 感测与超导环耦合的磁通，并产生相应电压变化。 |
| 磁通拾取线圈（pickup coil） | 耦合测量区域的磁场；可通过超导磁通变换器将信号传递至 SQUID。 |
| SQUID 磁强计（magnetometer） | 测量由拾取结构所定义的磁场分量。 |
| SQUID 梯度计（gradiometer） | 测量空间上不同位置的磁场差异，可经标定表示为磁场梯度。 |
| SQUID-MEG 系统 | 包含传感器、低温容器、读出与采集电子学、头位记录及环境降噪等模块。 |

来源：（Bonavolontà et al., 2025, Sensors，第 2、4 节）。

与光泵磁强计（optically pumped magnetometer，OPM）不同，SQUID 的核心感测机制依赖超导环与约瑟夫森结；OPM 则利用原子磁矩与磁场的相互作用。两者均可用于 MEG，但低温要求、传感器位置及环境条件不同(Brookes et al., 2022, Trends Neurosci.)。

## 物理结构与工作原理

### 超导环与约瑟夫森结

典型 dc-SQUID 由超导环及两个约瑟夫森结（Josephson junction）组成。结允许超导电流通过弱连接，环内两条路径的超导相位关系受到磁通影响。施加适当偏置电流后，器件平均输出电压随耦合磁通周期性变化（Bonavolontà et al., 2025, Sensors，第 2 节、图 1–2）。

其基本周期为磁通量子（flux quantum）：

$$
\Phi_0=\frac{h}{2e}\approx 2.068\times10^{-15}\ \mathrm{Wb}
$$

其中 $h$ 为普朗克常数（J·s），$e$ 为元电荷（C），$\Phi_0$ 为磁通量子（Wb）。这一周期并不意味着 SQUID 只能测量整数倍磁通量子；通过适当偏置和低噪声读出，可以分辨远小于一个磁通量子的变化。

### 磁场耦合与磁通变换器

常见磁通变换器（flux transformer）将拾取线圈与输入线圈连接成超导回路，输入线圈再与 SQUID 环形成电感耦合。其作用是在不单纯增大 SQUID 环电感的条件下提高外部磁场向 SQUID 磁通的转换效率。也存在拾取结构与芯片直接集成的实现。

对于经均匀磁场标定、在线性工作区内的磁强计，可定义有效面积：

$$
A_{\mathrm{eff}}=\frac{\partial\Phi_{\mathrm{SQUID}}}{\partial B}
$$

并将输入等效磁通噪声转换为输入等效磁场噪声：

$$
S_B^{1/2}(f)=\frac{S_\Phi^{1/2}(f)}{|A_{\mathrm{eff}}|}
$$

其中 $A_{\mathrm{eff}}$ 的单位为 m²，$B$ 为所测磁场分量（T），$\Phi_{\mathrm{SQUID}}$ 为耦合至 SQUID 的磁通（Wb），$S_\Phi^{1/2}$ 与 $S_B^{1/2}$ 分别为磁通和磁场噪声幅度谱密度，单位为 Wb/√Hz 和 T/√Hz。该换算使用相应标定条件下的有效面积，而非直接使用拾取线圈的几何面积。对于非均匀脑磁场，还需考虑拾取线圈空间响应；梯度计则需使用对应的梯度标定系数（Bonavolontà et al., 2025, Sensors，第 2.2 节）。

### 磁通锁定环与读出电子学

磁通锁定环（flux-locked loop，FLL）通过反馈线圈产生补偿磁通，使 SQUID 保持在选定工作点附近。反馈量经标定可作为输入磁通变化的测量结果。这种负反馈能够扩展线性读出范围，但其带宽、最大反馈量和最大磁通变化率仍受具体电路限制（Bonavolontà et al., 2025, Sensors，图 3；Rombetto et al., 2014, Sensors，第 2.1 节）。

典型信息传递顺序为：脑磁场 → 拾取结构 → SQUID 磁通 → 电压变化及 FLL 反馈 → 标定与数字采集。后续模数转换（ADC）、滤波和解码不是超导量子干涉机制本身。

### 磁强计与梯度计

| 结构 | 测量方式与工程意义 |
| --- | --- |
| 磁强计 | 对拾取结构所覆盖区域的磁场分量敏感。 |
| 轴向梯度计（axial gradiometer） | 利用沿线圈轴向分隔的拾取位置进行差分。 |
| 平面梯度计（planar gradiometer） | 利用近似共面的相邻拾取位置进行差分。 |

一阶梯度计在场变化相对于基线距离足够平缓时，可将差分磁场除以基线距离，近似表示相应方向的磁场梯度。差分结构可以抑制部分空间上共同出现的环境磁场，但不能消除全部外部干扰；实际效果依赖线圈平衡、空间布局和标定（Bonavolontà et al., 2025, Sensors，第 2.2 节）。

### 低温超导与高温超导实现

常规低临界温度超导（low-$T_c$）MEG 使用液氦低温系统维持传感器工作，并以真空绝热结构隔离人体与低温器件。高临界温度超导（high-$T_c$）方案则可使用钇钡铜氧（YBCO）等超导材料及液氮制冷，使部分研究实现能够将传感器布置于更接近头皮的位置。高温超导仍然需要低温条件，不能等同于常温传感器（Brookes et al., 2022, Trends Neurosci.；Pfeiffer et al., 2020, IEEE Trans. Biomed. Eng.）。

## 关键技术规格与性能

### 主要评价指标

| 指标 | 单位或表达方式 | 核对条件及意义 |
| --- | --- | --- |
| 磁通噪声幅度谱密度 | Wb/√Hz 或 $\mu\Phi_0/\sqrt{\mathrm{Hz}}$ | 需注明频率、工作温度及是否包含读出噪声。 |
| 磁场噪声幅度谱密度 | fT/√Hz | 需注明磁场标定方式、频带及测试环境。 |
| 磁场梯度噪声幅度谱密度 | fT/(cm·√Hz) 或 T/(m·√Hz) | 不可直接与磁强计噪声数值比较。 |
| 有效面积 | m² | 反映均匀场至 SQUID 磁通的转换关系。 |
| 低频噪声及转折频率 | 噪声谱、Hz | 用于描述低频噪声相对于白噪声的增加。 |
| 动态范围及最大磁通变化率（slew rate） | Wb、$\Phi_0$、Wb/s 或 $\Phi_0$/s | 需结合反馈电路、带宽及过载条件。 |
| 通道间串扰（crosstalk） | % 或 dB | 需注明是反馈磁通、电气耦合还是其他测量口径。 |
| 工作温度 | K | 需区分实际运行温度与材料临界温度。 |
| 拾取结构距头皮距离 | mm | 影响脑磁场采样幅度及空间响应。 |
| 采集带宽、采样率 | Hz | 属于传感器及其读出采集系统的联合配置，不等于芯片固有响应速度。 |

来源：（Bonavolontà et al., 2025, Sensors，第 2、4 节；Rombetto et al., 2014, Sensors，第 2 节；Pfeiffer et al., 2020, IEEE Trans. Biomed. Eng.）。

噪声幅度谱密度不是固定的最小可测信号幅度。实际信噪比与信号频谱、测量带宽、源与传感器距离、环境噪声及数据处理有关，不能只凭单个白噪声指标确定系统解码能力。

### 低温 SQUID 研究实现：CNR 163 通道系统

下表来自 Rombetto 等人 2014 年发表的意大利国家研究委员会（CNR）研发系统。该论文未提供可用于识别独立商品型号的版本号。

| 参数或指标 | 数值／范围及单位 | 型号与测试条件 | 数值性质 | 来源 |
| --- | --- | --- | --- | --- |
| 工作温度 | 4.2 K | 液氦浸没式 SQUID | 研究运行条件 | (Rombetto et al., 2014, Sensors)，2.1 |
| 单传感器白噪声 | 低至 5 fT/√Hz | FLL 读出，频率高于 10 Hz，图 2 所述测量 | 研究实测 | 同上，2.1、图 2 |
| 低频噪声转折频率 | 低于 3 Hz | 图 2 对应单传感器；作者主要归因于放大器低频噪声 | 研究实测及作者解释 | 同上，2.1、图 2 |
| 系统磁场噪声 | 约 5 fT/√Hz | 低温容器及磁屏蔽环境内的阵列测量 | 系统实测 | 同上，图 4、第 3 节 |
| 传感器组成 | 154 个测量单元、9 个参考单元 | 共 163 个集成 SQUID 磁强计 | 研究配置 | 同上，2.1、图 3 |
| 连续采集带宽 | DC–400 Hz | 163 通道采集系统 | 论文报告的系统能力 | 同上，2.2 |
| 同步采样率 | 1025 Hz | 数字处理后的同步通道采样 | 论文报告的采集配置 | 同上，2.2 |

噪声数据采用论文第 2.1 节及图 2、图 4 的表述。论文第 3 节另述单个 SQUID 平均本征噪声约 2 fT/√Hz，但没有在上述图 2 的文字说明中清晰统一这一口径。因此不将该数字作为同一单传感器测量的确定结果，也不据此计算系统噪声增量。

### 高温 SQUID 研究实现：7 通道贴头式原型

下表独立记录 Pfeiffer 等人研发的液氮冷却 YBCO 磁强计阵列，论文于 2019 年在线发表，2020 年正式刊载。数值来自论文摘要及研究机构书目记录。

| 参数或指标 | 数值／范围及单位 | 型号与测试条件 | 数值性质 | 来源 |
| --- | --- | --- | --- | --- |
| 磁强计数量 | 7 | YBCO SQUID 研究原型 | 研究配置 | (Pfeiffer et al., 2020, IEEE Trans. Biomed. Eng.) |
| 低温容器最低温度 | 70 K | 液氮冷却原型 | 研究实测 | 同上 |
| 相邻传感器中心间距 | 12.0、13.4 mm | 密集贴头阵列 | 研究结构参数 | 同上 |
| 距头表面距离 | 1–3 mm | 该原型各 SQUID 的布置 | 研究报告的距离 | 同上 |
| 磁场噪声 | 50–130 fT/√Hz | 10 Hz，各磁强计 | 研究实测 | 同上 |
| 反馈磁通串扰 | 低于 0.6% | 传感器之间的反馈磁通耦合 | 研究实测 | 同上 |
| 低温维持时间 | 超过 16 h | 单次填充 0.9 L 液氮 | 研究实测 | 同上 |

上述两项研究的传感器材料、布局、读出条件与噪声测试环境不同。不能把噪声差异全部归因于超导材料，也不能从两组数字直接推断人体记录的总体信噪比或 BCI 性能。

## 接口与使用条件

- **人体与机械接口：** 常规低温阵列位于绝热头盔内部，不需要电极与皮肤形成导电接触。绝热间隔及头部尺寸会影响实际传感距离，固定阵列还需控制或监测头部相对运动(Brookes et al., 2022, Trends Neurosci.)。
- **低温接口：** 需要维持对应超导器件的工作温度。液氦、液氮及其他制冷设计的供给、维护和振动管理要求应分别依据具体实现确定，不应套用某一型号的维护周期（Rombetto et al., 2014, Sensors；Pfeiffer et al., 2020, IEEE Trans. Biomed. Eng.）。
- **电气接口：** 传感器需要兼容的偏置、放大及反馈读出。引脚、供电、反馈耦合系数和标定常数由具体器件及配套电子学决定（Bonavolontà et al., 2025, Sensors，第 2 节）。
- **磁环境接口：** 常规 MEG 使用磁屏蔽室（magnetically shielded room，MSR）及相应降噪配置，必要时使用参考传感器估计残余环境磁场；刺激、记录和反馈附件需要考虑磁噪声（Rombetto et al., 2014, Sensors，第 3–4 节）。
- **空间与数据接口：** 为开展源定位或比较不同记录条件，应保存通道位置、方向、类型、标定单位与头位信息。磁强计和梯度计的数据单位不同，不能未经处理便将原始数值解释为同一种物理量（Bonavolontà et al., 2025, Sensors，第 4 节）。

## 与脑机接口的关系

SQUID 脑磁传感器承担 MEG 脑机接口（brain–computer interface，BCI）的神经信号采集前端职责。其测量对象是脑内电流产生的外部磁场，后续算法可利用任务相关磁场时序特征进行脑状态分类和在线反馈。

Lal 等人（2005）研究了基于 MEG 的运动想象在线 BCI，在 10 名健康受试者的数据中使用特征消除与正则化支持向量机方法，报告其中 4 名受试者能够借助训练后的分类器拼写一个简短名字。作者同时指出，该想象任务向多类别接口扩展时存在不足(Lal et al., 2005, ICML)。

该研究支持 MEG 在线控制的早期概念验证，而非对特定 SQUID 芯片的独立性能测试。本节点仅核验其研究机构公开摘要，未据此填写未经确认的传感器型号、通道数量、分类准确率及端到端延迟。

SQUID 记录反映电生理过程产生的磁场，不依赖血氧变化作为主要测量机制。然而，传感器噪声、采样率与完整 BCI 的反馈时延、控制效果属于不同评价层级；实际应用仍需考虑固定阵列、低温维护和屏蔽环境的限制（Brookes et al., 2022, Trends Neurosci.；Lal et al., 2005, ICML）。

## 性能验证与研究证据

### 低温集成磁强计及阵列验证

Rombetto 等（2014）在 163 通道系统中分别开展单传感器电压–磁通响应测量、阵列噪声谱测试及磁屏蔽测试，并在健康志愿者中进行了睁眼与闭眼状态的初步记录。其论文第 4 节报告通过参考通道进行环境降噪后分析脑磁信号。

该研究将传感器响应、系统噪声与人体记录分别评价，支持特定集成磁强计及配套硬件的工作可行性。论文中的初步人体结果不能代替临床诊断准确率、长期可靠性或 BCI 在线控制验证（Rombetto et al., 2014, Sensors，第 2–4 节）。

### 高温超导贴头式阵列验证

Pfeiffer 等（2020）对 7 通道阵列的低温保持、传感间距、磁场噪声与反馈串扰进行测量，并报告听觉诱发磁场和视觉皮层 α 活动调制的记录结果。

该研究表明这一具体高温超导原型具有贴头式脑磁记录的技术可行性，但不能据此判断其适用于所有脑区、所有受试者或全头覆盖任务。由于本节点核验范围为摘要及研究机构书目，未补填完整受试者数量、详细试验序列和统计分析(Pfeiffer et al., 2020, IEEE Trans. Biomed. Eng.)。

上述研究均由相应设备研发团队实施，不应表述为独立第三方认证。

## 安全性、可靠性与适用限制

| 风险或限制 | 机制及适用边界 |
| --- | --- |
| 低温制冷剂 | 液氦与液氮具有低温接触伤害风险，气化后可能降低密闭环境中的氧浓度。制冷剂操作需符合设备和设施的低温安全规范（NIH MEG Core, 2026查阅, Safety；University of Pennsylvania EHRS, 2026查阅, Cryogens and Dry Ice）。 |
| 绝热与传感距离 | 常规液氦 SQUID 阵列需要人体与低温部件之间的绝热间隔，影响磁场采集幅度和不同头型的覆盖(Brookes et al., 2022, Trends Neurosci.)。 |
| 环境磁噪声与振动 | 电源、移动磁性物体、设备振动等可影响记录；屏蔽后仍可能存在残余干扰（Rombetto et al., 2014, Sensors，第 3–4 节）。 |
| 反馈过载及非线性 | 超出 FLL 的反馈范围或最大跟踪速率时，线性标定关系可能失效，需要按具体读出系统检查异常数据（Bonavolontà et al., 2025, Sensors，第 2.1 节）。 |
| 低频噪声 | 超导结构内磁通涡旋运动及读出放大器等可贡献低频噪声，影响慢变化信号测量（Bonavolontà et al., 2025, Sensors；Rombetto et al., 2014, Sensors）。 |
| 头部运动 | 固定阵列与脑源之间的相对位置变化会改变信号幅度及空间分布，限制自由运动场景(Brookes et al., 2022, Trends Neurosci.)。 |
| 神经源解释 | 头外磁场与脑内电流源不是一一对应关系；源定位需要模型和约束，不能仅凭单个 SQUID 通道确定神经活动的解剖来源（Bonavolontà et al., 2025, Sensors，第 4 节）。 |

常规 SQUID-MEG 属于非侵入式磁场记录，不需要 MRI 式强静磁场或射频激发来获得脑磁信号。但这一测量特点不能证明任意低温系统、头位线圈、刺激装置或植入电子器件组合均具有安全兼容性。

NIH MEG Core 的公开安全规范支持对液氦使用人员培训、环境通风及氧浓度监测等条件的关注。该规范属于具体设施的安全管理文件，不是所有 SQUID-MEG 设备的通用产品认证标准。本节点未核验具体商业型号的现行安全认证、故障率及维护寿命，因此不提供通用数值限值或安全保证。

## 关键文献与资料

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| (Bonavolontà et al., 2025, Sensors) | Carmela Bonavolontà, Antonio Vettoliere, Pierpaolo Sorrentino, Carmine Granata. Superconducting Quantum Magnetometers for Brain Investigations | Sensors, 25(15), 4625 | [DOI](https://doi.org/10.3390/s25154625) | 专业综述；核验出版商正文 | 第 2、4 节；SQUID 原理、反馈、磁通变换、系统结构与限制；不作为具体产品规格证据。 |
| (Brookes et al., 2022, Trends Neurosci.) | Matthew J. Brookes et al. Magnetoencephalography with optically pumped magnetometers (OPM-MEG): the next generation of functional neuroimaging | Trends in Neurosciences, 45(8), 621–634 | [DOI](https://doi.org/10.1016/j.tins.2022.05.008) · [全文](https://pmc.ncbi.nlm.nih.gov/articles/PMC10465236/) | 专业综述；核验正文 | 引言及技术优势章节；常规低温 SQUID 的信号、绝热与运动限制；不将 OPM 的发展预期当作已普遍实现的结果。 |
| (Rombetto et al., 2014, Sensors) | Sara Rombetto, Carmine Granata, Antonio Vettoliere, Maurizio Russo. Multichannel System Based on a High Sensitivity Superconductive Sensor for Magnetoencephalography | Sensors, 14(7), 12114–12126 | [DOI](https://doi.org/10.3390/s140712114) | 原始硬件研究；核验出版商正文 | 第 2–4 节、图 2–4；低温磁强计与 163 通道系统；第 2、3 节对单传感器噪声的表述存在口径不清，已在正文说明。 |
| (Pfeiffer et al., 2020, IEEE Trans. Biomed. Eng.) | Christoph Pfeiffer et al. A 7-Channel High-Tc SQUID-Based On-Scalp MEG System | IEEE Transactions on Biomedical Engineering, 67(5), 1483–1489；2019-08-30 在线发表 | [DOI](https://doi.org/10.1109/TBME.2019.2938688) · [研究机构记录](https://research.chalmers.se/en/publication/517809) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/31484107/) | 原始硬件研究；核验摘要及机构书目 | 摘要 Methods、Results；7 通道原型的实测指标和人体记录可行性；未核验全文测试细节。 |
| (Lal et al., 2005, ICML) | Thomas N. Lal et al. A Brain Computer Interface with Online Feedback Based on Magnetoencephalography | Proceedings of the 22nd International Conference on Machine Learning, 2005 | [DOI](https://doi.org/10.1145/1102351.1102410) · [研究机构摘要](https://www.neurotechcenter.org/publications/2005/brain-computer-interface-online-feedback-based-magnetoencephalography) | 原始 BCI 研究；核验摘要 | 支持运动想象在线 MEG-BCI 概念验证；不支持具体 SQUID 型号或普遍临床效果。 |
| (NIH MEG Core, 2026查阅, Safety) | National Institutes of Health MEG Core. Safety | 官方实验设施安全网页；2026-12-08 查阅 | [官方网页](https://megcore.nih.gov/index.php/Safety) | 实验设施安全规范；公开资料 | 液氦使用、人员培训及通风／氧监测条件；不是产品安全认证标准。 |
| (University of Pennsylvania EHRS, 2026查阅, Cryogens and Dry Ice) | University of Pennsylvania Environmental Health & Radiation Safety. SOP: Cryogens and Dry Ice | 实验室安全操作规范；2026-12-08 查阅 | [官方网页](https://ehrs.upenn.edu/health-safety/lab-safety/chemical-hygiene-plan/standard-operating-procedures/sop-cryogens-and-dry) | 机构安全规范；公开资料 | 液氦与液氮的低温伤害、缺氧风险；不提供 MEG 专用认证条件。 |
