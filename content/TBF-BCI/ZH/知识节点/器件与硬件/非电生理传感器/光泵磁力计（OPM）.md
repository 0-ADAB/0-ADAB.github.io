---
publish: true
type: hardware
title: 光泵磁力计（OPM）
description: 用于脑磁图的光泵原子磁力计、光学极化、磁场读出、噪声和动态范围、磁环境接口及脑机接口研究。
aliases:
- Optically pumped magnetometer
- OPM
- 光泵磁强计
- 光学泵浦磁力计
review_status: needs_review
agent: GPT-6.2
---

# 光泵磁力计（OPM）

> **一句话介绍：** 光泵磁力计（optically pumped magnetometer，OPM）利用光学泵浦建立原子自旋极化，并通过原子自旋对磁场的响应及光学读出测量磁场，可用于非侵入式脑磁图（magnetoencephalography，MEG）记录(Tierney et al., 2019, NeuroImage)。

## 快速理解

OPM 将磁场变化转换为原子系综的自旋状态变化，再利用透射光强或偏振变化产生电信号。用于 MEG 的部分高灵敏度 OPM 在近零磁场条件下工作，无需维持 SQUID 所需的超导低温，因此可以布置在较靠近头皮的位置。但是，环境磁场、传感器热管理、运动和动态范围仍会影响记录质量（Tierney et al., 2019, NeuroImage；Seymour et al., 2022, NeuroImage）。

## 器件界定与功能

本节点重点为脑磁测量常用的碱金属蒸气、近零场光泵磁力计，不将全部原子磁力计都限定为同一工作模式或原子种类。

| 对象 | 功能与边界 |
| --- | --- |
| 原子蒸气室（vapor cell） | 提供可被光学极化、对磁场产生响应的原子系综。 |
| 泵浦及探测光学 | 建立极化并读取其变化，可能共用一束光或使用独立光路。 |
| 光电探测器 | 将透射光或偏振相关光强转换为电信号。 |
| 场控制线圈与读出电路 | 调制、补偿磁场并产生可标定输出。 |
| OPM-MEG 阵列 | 多个传感头及配套定位、场控制、采集和分析系统。 |

来源：（Tierney et al., 2019, NeuroImage；Schofield et al., 2024, Imaging Neurosci.）。

OPM 不以人体作为被照射的光学探测介质；其光学作用主要发生在传感器蒸气室内部。因此与 fNIRS 的组织光吸收测量不同。与 SQUID 脑磁传感器相比，OPM 不通过超导环的磁通干涉读取磁场。

## 物理结构与工作原理

### 光学泵浦与原子极化

碱金属 OPM 常使用铷等原子蒸气。具有适当频率和偏振的光与原子能级相互作用，使原子占据状态的分布发生变化并形成净自旋极化。外部磁场对该极化产生进动作用，而碰撞及其他弛豫过程会降低极化。光学泵浦不断补充极化，形成可测的稳态或动态响应(Tierney et al., 2019, NeuroImage)。

理想自旋在磁场中的拉莫尔角频率为：

$$
\omega_L=|\gamma|B
$$

其中 $\omega_L$ 为角频率（rad/s），$\gamma$ 为相应原子自旋体系的旋磁比（rad·s⁻¹·T⁻¹），$B$ 为磁场强度（T）。实际碱金属蒸气响应需考虑超精细结构、碰撞和有效旋磁比；不能直接将自由电子旋磁比应用于所有传感器标定。

近零场 OPM 常用的是场引起的极化分量变化，而非必须直接计数拉莫尔进动周期。

### 自旋交换弛豫自由工作区

自旋交换弛豫自由（spin-exchange relaxation-free，SERF）工作区利用高原子密度及足够低的磁场条件降低自旋交换碰撞所造成的有效弛豫。高灵敏度并非仅由提高温度实现；蒸气密度、其他弛豫机制、泵浦功率和光学读出噪声均影响性能(Tierney et al., 2019, NeuroImage)。

SERF 不是所有 OPM 的共同属性。近零场型传感器对背景磁场的限制不能直接推广到有限磁场工作型原子磁力计。

### 典型传感头结构

| 模块 | 工程作用 |
| --- | --- |
| 蒸气室与加热组件 | 建立所需原子蒸气密度；具体气体成分及工作温度依设计而异。 |
| 激光及偏振光学 | 提供原子跃迁所需的光学条件。 |
| 光电二极管或偏振检测 | 将原子响应造成的光学变化转换为电信号。 |
| 局部补偿及调制线圈 | 调整蒸气室处的磁场，支持读出和场控制。 |
| 热隔离及外壳 | 控制传感头外表面温度，固定光学和机械几何。 |
| 驱动及解调电子学 | 控制激光、加热及线圈，并输出磁场相关数据。 |

来源：（Tierney et al., 2019, NeuroImage；Schofield et al., 2024, Imaging Neurosci.）。后者描述的 64 个三轴传感头采用铷-87 蒸气室、泵浦激光、场控制线圈及两个光电二极管，但这不代表所有 OPM 的内部构造。

### 光学读出、标定与场反馈

原子极化会改变光与蒸气的相互作用。根据实现方式，可利用透射强度变化或偏振旋转读取自旋响应，经光电检测和解调形成电压。

在选定工作点附近，若单轴输出与目标磁场分量近似线性：

$$
\delta V(f)=G(f)\delta B(f)
$$

其中 $\delta V$ 为输出变化（V），$\delta B$ 为磁场变化（T），$G(f)$ 为该频率下的复数传递函数（V/T）。相应输入等效磁场噪声为：

$$
S_B^{1/2}(f)=\frac{S_V^{1/2}(f)}{|G(f)|}
$$

$S_V^{1/2}$ 的单位为 V/√Hz，$S_B^{1/2}$ 为 T/√Hz。上述关系仅适用于标定有效、未饱和的线性条件；多轴耦合明显时需考虑完整响应矩阵。

局部反馈或闭环场控制可以改善线性工作范围，但不意味着任意背景场条件下均保持同样灵敏度（Tierney et al., 2019, NeuroImage；Schofield et al., 2024, Imaging Neurosci.）。

### 单轴、多轴与阵列采样

传感器可以测量一个或多个磁场分量。对于多轴 OPM，应分别标定各轴增益、方向和交叉响应。多个物理传感头的测量通道数可能超过传感头数量。例如 64 个三轴传感头可提供 192 个测量通道；这不等于具有 192 个独立空间位置(Schofield et al., 2024, Imaging Neurosci.)。

## 关键技术规格与性能

### 指标体系

| 参数或指标 | 单位或表达 | 核对条件 |
| --- | --- | --- |
| 磁场噪声幅度谱密度 | fT/√Hz | 频带、轴向、屏蔽环境、读出及滤波条件。 |
| 测量动态范围 | nT | 线性工作区与最大可跟踪变化，应区分零场补偿能力。 |
| 允许背景场及梯度 | nT、nT/m | 是否零场校准、局部补偿及运动条件。 |
| 频率响应与带宽 | Hz | 幅度及相位响应、截止频率定义。 |
| 灵敏轴与交叉轴响应 | 方向、比值 | 各轴标定及残余背景场条件。 |
| 蒸气室尺寸与敏感体积 | mm、mm³ | 影响空间平均及原子数。 |
| 敏感体积至头皮距离 | mm | 不等同于外壳至头皮距离。 |
| 功耗与表面温度 | W、°C | 各运行模式、稳定时间与散热条件。 |
| 通道间串扰 | %、dB | 需区分调制场、反馈场及电子串扰。 |

来源：（Tierney et al., 2019, NeuroImage；Seymour et al., 2022, NeuroImage；Iivanainen et al., 2024, Opt. Express）。

噪声幅度谱密度不能直接解释为任意测量带宽下的最小磁场幅度。比较传感器时还需考虑频率响应、外部干扰、测量轴及空间几何。

### 商用器件在研究中的配置

以下为 2023 年癫痫样脑磁记录研究中使用的 QuSpin QZFM Gen2.0 双轴传感器；数据属于论文报告的设备规格，不是本节点独立核验的最新厂商数据手册。

| 参数或指标 | 数值／范围及单位 | 型号与测试条件 | 数值性质 | 来源 |
| --- | --- | --- | --- | --- |
| 传感器数量 | 6 | Gen2.0 双轴 OPM | 研究配置 | (Hillebrand et al., 2023, Sci. Rep.) |
| 磁场灵敏度 | 7–13 fT/√Hz | 论文报告值；片段未明确完整噪声测试条件 | 论文转述器件规格 | 同上 |
| 动态范围 | ±5 nT | 同型号 | 论文转述器件规格 | 同上 |
| 带宽 | 0 至约 130 Hz | 同型号 | 论文转述器件规格 | 同上 |
| 记录轴 | 径向与一个切向 | 研究同时双轴测量 | 研究配置 | 同上 |
| 控制软件 | QZFM UI 6.5.10 | 研究使用三轴场归零 | 研究配置 | 同上 |

### 多通道研究原型实测

2024 年四通道 OPM 研究在 18 个模块、共 72 个测量通道中报告如下结果：

| 参数或指标 | 数值／范围及单位 | 型号与测试条件 | 数值性质 | 来源 |
| --- | --- | --- | --- | --- |
| 磁场噪声 | 平均 12.3 fT/√Hz；SD 1.4；范围 9.6–16.1 | 72 通道，10–44 Hz 平均 | 研究实测 | (Iivanainen et al., 2024, Opt. Express) |
| 梯度差分推得的等效灵敏度 | 平均 6.0 fT/√Hz；SD 1.5；范围 3.8–12.3 | 同一研究的差分推算指标 | 研究推算 | 同上 |

该研究还报告平均 3 dB 带宽为 100 Hz（Iivanainen et al., 2024, Opt. Express，摘要）。第二行是原研究所述 gradiometrically inferred sensitivity，单位仍是 fT/√Hz，不应改写为直接测得的磁场梯度噪声（fT/(cm·√Hz)），也不意味着每个通道在任意环境中均能达到 6 fT/√Hz。

## 接口与使用条件

- **人体及机械接口：** 传感头可安装于适应头型的头戴结构。应记录敏感体积位置、测量轴及头部坐标关系；固定外壳位置不等于已完成磁场测量方向标定(Tierney et al., 2019, NeuroImage)。
- **磁环境接口：** 近零场 OPM 通常配合磁屏蔽室及场补偿装置。局部归零与整个运动空间内的残余场控制是不同任务(Seymour et al., 2022, NeuroImage)。
- **电气及热接口：** 使用适配的激光、加热和场控制电子学；应依据实际设备的额定条件、散热和表面温度使用要求确定佩戴方式(Schofield et al., 2024, Imaging Neurosci.)。
- **阵列接口：** 多传感器调制与补偿线圈可能产生相互耦合，应评估阵列校准以及同步运行时的响应(Iivanainen et al., 2024, Opt. Express)。
- **数据接口：** 保留各轴磁场时间序列、增益、方向、采样和事件同步信息，并区分原始信号与环境降噪后的数据（Tierney et al., 2019, NeuroImage；Seymour et al., 2022, NeuroImage）。

## 与脑机接口的关系

OPM 可作为 MEG 脑机接口（brain–computer interface，BCI）的磁场采集前端。其记录反映神经电流形成的外部磁场，不以血氧变化作为主要测量机制。

2021 年《Practical real-time MEG-based neural interfacing with optically pumped magnetometers》研究探索了两种视觉 BCI 范式中的 OPM-MEG 实时神经接口应用，支持在研究环境中利用神经磁响应进行接口控制的技术可行性(Wittevrongel et al., 2021, BMC Biol.)。

与固定低温阵列相比，头戴 OPM 允许改变传感器布局及头部运动条件；但残余磁场、姿态变化和磁场梯度可能造成显著运动伪迹。因此，佩戴自由度与可在无屏蔽环境中可靠解码不是同一结论。传感器噪声及带宽也不能直接转换为 BCI 准确率或反馈延迟(Seymour et al., 2022, NeuroImage)。

## 性能验证与研究证据

### 多轴脑磁测量研究

2023 年癫痫样活动研究使用 6 个双轴 Gen2.0 OPM，同时记录径向和切向磁场。该研究说明实际脑磁测量可以利用多轴传感器结构，但其临床研究目标不同于 BCI 控制；不能由该设备配置推断诊断敏感度或普遍 BCI 表现(Hillebrand et al., 2023, Sci. Rep.)。

### 多通道原型与系统验证

2024 年四通道模块研究报告 72 个通道的噪声统计，并区分直接磁场灵敏度和差分推算灵敏度。另一个 2024 年便携式 OPM-MEG 研究描述了使用 64 个三轴传感头、192 个测量通道的系统结构。两项研究属于不同实现，不合并其噪声、尺寸或读出参数（Iivanainen et al., 2024, Opt. Express；Schofield et al., 2024, Imaging Neurosci.）。

### 在线神经接口证据

Wittevrongel 等（2021）的实时拼写实验包含 3 名参与者，每人拼写 5 个预定单词，采用 2 s 视觉刺激窗口。个体选择准确率为 40/43（93.02%）、38/38（100%）和 38/38（100%），摘要报告平均准确率 97.7%。事后模拟中 750 ms 的刺激窗口不能解释为实际在线实验已实现的反馈延迟。小样本及预定视觉任务限制结果外推，该实验不是患者长期使用的临床证据(Wittevrongel et al., 2021, BMC Biol.)。

## 安全性、可靠性与适用限制

| 风险或限制 | 机制及适用边界 |
| --- | --- |
| 背景场与饱和 | 残余磁场及运动引起的变化可能超出线性范围，导致失真或无效数据。 |
| 运动伪迹 | 传感器在磁场梯度中移动或旋转可产生非神经源信号；屏蔽不能保证消除。 |
| 轴向误差 | 背景场及传感器响应可能造成有效灵敏轴偏离名义方向，影响空间解释。 |
| 热管理 | 蒸气室加热不等于外壳温度；贴头使用需核验实际设备的表面温度及散热条件。 |
| 光电及场控制故障 | 激光、光电检测、加热及反馈电路异常可能影响增益或稳定性。 |
| 系统电磁兼容 | 刺激装置、线圈、线缆及周围设备可能产生磁噪声。 |
| 脑源解释 | 磁场测量不直接给出唯一脑内电流源，仍需空间模型和约束。 |

来源：（Tierney et al., 2019, NeuroImage；Seymour et al., 2022, NeuroImage；Schofield et al., 2024, Imaging Neurosci.）。

OPM 无需 SQUID 式超导低温制冷，但这不等于无热风险、无磁环境要求或任意附件均兼容。蒸气室工作温度、人体接触面安全限值、激光等级、长期失效率及商业产品认证应按具体型号核验。本节点未取得完整产品安全测试文件，不提供跨型号安全保证。

## 关键文献与资料

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| (Tierney et al., 2019, NeuroImage) | Tim M. Tierney et al. Optically pumped magnetometers: From quantum origins to multi-channel magnetoencephalography | NeuroImage 199, 598–608 | [DOI](https://doi.org/10.1016/j.neuroimage.2019.05.063) | 专业综述；原文检索片段 | 光泵、光学读出、灵敏度与带宽及阵列条件；未完整重开全文。 |
| (Seymour et al., 2022, NeuroImage) | Robert A. Seymour et al. Interference suppression techniques for OPM-based MEG: Opportunities and challenges | NeuroImage 247, 118834 | [DOI](https://doi.org/10.1016/j.neuroimage.2021.118834) · [PMC8803550](https://pmc.ncbi.nlm.nih.gov/articles/PMC8803550/) | 专业综述；原文检索片段 | 环境场、运动及动态范围。 |
| (Hillebrand et al., 2023, Sci. Rep.) | Arjan Hillebrand et al. Non-invasive measurements of ictal and interictal epileptiform activity using optically pumped magnetometers | Scientific Reports 13, 4623 | [DOI](https://doi.org/10.1038/s41598-023-31111-y) | 原始研究；方法片段 | Gen2.0 双轴设备规格及实际配置；非厂商独立数据手册。 |
| (Iivanainen et al., 2024, Opt. Express) | Joonas Iivanainen et al. Four-channel optically pumped magnetometer for a magnetoencephalography sensor array | Optics Express 32, 18334–18351 | [DOI](https://doi.org/10.1364/OE.517961) · [PMC11239169](https://pmc.ncbi.nlm.nih.gov/articles/PMC11239169/) | 原始硬件研究；结果片段 | 72 通道噪声及差分推算指标；不推广至其他模块。 |
| (Schofield et al., 2024, Imaging Neurosci.) | Holly Schofield et al. A novel, robust, and portable platform for magnetoencephalography using optically-pumped magnetometers | Imaging Neuroscience 2, 1–22 | [DOI](https://doi.org/10.1162/imag_a_00283) · [PMC11533384](https://pmc.ncbi.nlm.nih.gov/articles/PMC11533384/) | 原始研究；方法片段 | 三轴传感头结构、64 头／192 通道配置。 |
| (Wittevrongel et al., 2021, BMC Biol.) | Benjamin Wittevrongel et al. Practical real-time MEG-based neural interfacing with optically pumped magnetometers | BMC Biology 19, 158 | [DOI](https://doi.org/10.1186/s12915-021-01073-6) · [PMC8356471](https://pmc.ncbi.nlm.nih.gov/articles/PMC8356471/) | 原始 BCI 研究；核验摘要及出版商 Results 相关正文 | 两种视觉 BCI 范式、三人拼写实验及结果；非临床有效性证据。 |
