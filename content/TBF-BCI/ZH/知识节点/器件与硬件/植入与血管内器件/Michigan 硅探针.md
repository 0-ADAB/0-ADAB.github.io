---
publish: true
type: hardware
title: Michigan 硅探针
description: 源自密歇根大学硅微加工技术谱系的平面多位点穿透式神经电极，涵盖探针杆、薄膜互连、电极界面、机械尺度、型号规格及慢性记录证据。
aliases:
- Michigan probe
- Michigan-style silicon probe
- Michigan-style microelectrode
- Planar silicon neural probe
- 密歇根型硅微电极
- Michigan 型硅探针
review_status: needs_review
agent: GPT-6.2
---

# Michigan 硅探针

> **一句话介绍：** Michigan 硅探针（Michigan-style silicon probe）是由密歇根大学相关硅微加工研究发展形成的平面穿透式多位点神经微电极技术类别，利用硅探针杆承载沿深度或横向排列的微电极及薄膜互连，支持细胞外神经活动的多通道记录（Najafi et al., 1985, IEEE Trans. Electron Devices；Jorfi et al., 2015, J. Neural Eng.）。

## 快速理解

传统单根微丝电极通常在其暴露部位采集附近细胞外电位。Michigan 型硅探针利用微加工技术在一根细长硅探针杆上布置多个独立记录位点，也可以将多根探针杆集成为一个阵列。不同位点可从不同组织深度或位置获得电位信号，支持脑区层间活动及神经元群体记录。

Michigan 探针的核心特点是平面微加工结构及可设计的位点几何，而不是某一固定通道数或材料配方。传统无源硅探针主要将各位点信号经独立薄膜线路引出至外部放大器；后续硅探针还可与有源电子学结合。高密度CMOS探针Neuropixels延续了硅微加工和多位点记录的部分技术思想，但具有专门的可编程通道及集成电子学架构，不应与经典无源Michigan探针共用一套规格（Najafi et al., 1985, IEEE Trans. Electron Devices；Jun et al., 2017, Nature）。

## 器件界定与功能

“Michigan probe”通常描述一类历史技术谱系及平面硅微电极构型，不是单一在售型号。本节点以经典及后续无源Michigan型硅探针为主要对象，兼顾其与有源探针的技术联系，不展开所有硅基微电极产品。

| 对象 | 功能与边界 |
| --- | --- |
| 探针杆（shank） | 细长硅支撑结构，承载位点和互连；一根杆可以包含多个记录位点。 |
| 记录位点（recording site） | 与组织形成电化学界面的局部暴露导电区域。 |
| Michigan型单杆探针 | 多个位点沿单根平面硅杆布置，可用于跨深度记录。 |
| Michigan型多杆阵列 | 多根平面硅杆构成横向与深度采样结构；每杆可包含一个或多个位点。 |
| 无源硅探针 | 探针本体主要承担电极与互连，记录信号经外部前端处理。 |
| 有源硅探针 | 在探针或邻近基座上集成有源电子学；具体位置及通道架构依设计。 |
| Utah电极阵列 | 经典结构为三维穿透针阵列，通常在针端设置记录位点；与Michigan型平面多位点结构不同。 |
| Neuropixels | 具名高密度CMOS探针系列，集成位点选择、放大、复用及数字化功能；应独立维护代际规格。 |
| 微丝或四极微丝电极 | 由独立细导体及相应排列实现记录，区别于平面硅衬底薄膜工艺。 |

来源：（Jorfi et al., 2015, J. Neural Eng.；Najafi et al., 1985, IEEE Trans. Electron Devices；Kipke et al., 2003, IEEE TNSRE；Jun et al., 2017, Nature）。

记录位点数、引出信号线路数、同步采集通道数和最终识别的神经元数量不能直接等同。Michigan型探针与广义平面微电极、硅探针和深部记录电极有交集，但这些术语并非完全同义。

### 技术演进与历史身份

| 年份 | 代表性工作 | 技术意义 |
| --- | --- | --- |
| 1970 | Wise、Angell与Starr的集成电路方法微电极研究 | 以半导体加工思想发展细胞外微电极。 |
| 1975 | Wise与Angell的低电容多电极探针研究 | 将互连与寄生电容作为重要记录设计问题。 |
| 1985 | Najafi、Wise与Mochizuki的高良率多通道阵列 | 展示平面硅杆、多层绝缘薄膜线路及集成电子学兼容性。 |
| 1988 | Drake等的平面多位点皮层内单单位记录研究 | 评价该结构的实际细胞外记录性能。 |
| 1990 | Najafi、Ji与Wise的硅探针尺度研究 | 研究微加工几何、机械强度及通道串扰的尺度约束。 |
| 2003–2004 | Kipke、Vetter等的慢性植入记录 | 提供多杆及平面硅探针在啮齿动物长期记录中的定量证据。 |

来源：（Wise et al., 1970, IEEE Trans. Biomed. Eng.；Wise & Angell, 1975, IEEE Trans. Biomed. Eng.；Najafi et al., 1985, IEEE Trans. Electron Devices；Drake et al., 1988, IEEE Trans. Biomed. Eng.；Najafi et al., 1990, IEEE Trans. Biomed. Eng.；Kipke et al., 2003, IEEE TNSRE；Vetter et al., 2004, IEEE Trans. Biomed. Eng.）。

上述为实际核验的代表性文献节点，不是排他性的完整发明史，也不主张所有后来的平面硅探针都由同一个产品直接演变而来。

## 物理结构与工作原理

### 平面硅微加工结构

| 组件 | 结构功能及限制 |
| --- | --- |
| 硅支撑杆 | 提供几何形状、机械支撑和位点定位。硅衬底不一定承担记录电极导电功能。 |
| 记录位点 | 局部暴露导电区域，以电极—组织界面耦合细胞外电位。 |
| 薄膜导体 | 在探针杆平面内将各位点连接到基座或相关电路。 |
| 绝缘层 | 隔离互连与周围介质及其他线路，并保留功能位点开口。 |
| 探针基座及焊盘 | 扩展连接面积，支持与外部连接器或柔性互连连接。 |
| 柔性或其他连接线（按设计） | 在记录端和基座之间传递信号，影响机械应力及记录链路。 |
| 支架、连接头及参考路径 | 支持相应装配和电位参考；结构随急性或慢性使用方案而异。 |

Najafi 等（1985）的经典结构采用深硼扩散及各向异性蚀刻停止技术形成硅支撑体，薄膜线路材料包括多晶硅或钽，上下以氮化硅和二氧化硅绝缘。该描述属于论文器件，不是现代商业Michigan型探针的统一制造配方。其他硅微加工路线及绝缘、金属体系也可以实现平面探针（Najafi et al., 1985, IEEE Trans. Electron Devices；Jorfi et al., 2015, J. Neural Eng.）。

### 记录位点与几何排列

| 布局 | 空间采样特征 |
| --- | --- |
| 单列线性位点 | 沿杆长方向采样多个深度，适合层间电位及群体活动分析。 |
| 双列或错列位点 | 相邻位点可获得同一局部放电的不同空间波形，有利于多通道识别。 |
| 聚簇位点（polytrode等） | 在局部区域配置多个相邻位点，兼顾空间波形与单单位分离。 |
| 多杆阵列 | 扩展横向覆盖；实际几何取决于杆间距、杆长及各杆的位点分布。 |

位点节距（pitch）通常描述相邻位点中心的几何距离，但复杂错列布局可具有不同方向的节距。对于理想单列均匀排列的 $N$ 个位点，若相邻中心距离为 $d$，首末中心之间的跨度为 $(N-1)d$。这一数学关系不包含位点自身的尺寸，因此与厂商按位点外缘定义的总覆盖长度可能不同。

探针杆长度、可用位点纵向跨度和实际记录到的脑区深度也不同。实际记录位置需要结合组织解剖和探针位置证据，不能直接把标称杆长解释为有效神经记录覆盖深度（NeuroNexus, 2026查阅, A1x16-3mm-100-177；Jorfi et al., 2015, J. Neural Eng.）。

### 细胞外电位及测量边界

在低频准静态、均匀无限、各向同性欧姆导电介质的理想近似下，点电流源引起的电势可写为：

$$
\phi(r)=\frac{I}{4\pi\sigma r}
$$

$I$ 为点源电流（A），$\sigma$ 为介质电导率（S/m），$r$ 为距离（m），$\phi$ 为相对于远处参考的电势（V）。该式只是理解距离、组织导电和细胞外电位关系的基础模型；真实神经元存在分布式跨膜电流、源汇、边界及各向异性，不应将神经元近似为单个孤立点源来精确预测记录范围。

细胞外记录的直接观测量是相对参考电位的电压，而不是神经细胞的膜内电位。动作电位相关尖峰和局部场电位（local field potential，LFP）可以从适当频带的记录数据中表征；其来源、空间叠加和处理口径不同。记录位点的几何间距不能直接解释为生理空间分辨率或可单独识别神经元之间的最小距离。

### 电极—组织阻抗及噪声

电极位点与体液之间形成频率相关的电化学界面。可用接入电阻、界面电容及电荷转移相关项构成简化等效模型；真实阻抗可能需要常相位元件等非理想模型。测得的阻抗包含材料、几何面积、有效表面积、介质、测量参考及频率条件。

对理想平衡热噪声，在指定频带且阻抗近似恒定的纯电阻条件下，均方根电压噪声为：

$$
v_{\mathrm{n,rms}}=\sqrt{4k_BT R\Delta f}
$$

$k_B$ 为Boltzmann常数（J/K），$T$ 为绝对温度（K），$R$ 为电阻（Ω），$\Delta f$ 为测量带宽（Hz）。对真实复阻抗，热噪声评价需要考虑阻抗实部及频率积分；不能将1 kHz阻抗模值直接代入这一公式预测完整电极噪声。界面电化学噪声、放大器噪声及外部干扰也可能贡献记录噪声。

缩小位点几何面积可能提高阻抗，但表面形貌与涂层等因素会改变实际界面。较小位点不自动保证更高信噪比，较低阻抗也不自动保证可以辨识更多单神经元。应将位点面积、材料、1 kHz阻抗、全频带噪声、尖峰幅度和可分离单位数分别记录（Jorfi et al., 2015, J. Neural Eng.；NeuroNexus, 2026查阅, A1x16-3mm-100-177）。

### 机械尺度、刚度及穿透结构

对于均匀矩形截面梁，若讨论沿厚度方向弯曲，截面二次矩为：

$$
I_b=\frac{wt^3}{12}
$$

其中 $w$ 为宽度（m），$t$ 为沿弯曲方向的厚度（m），$I_b$ 单位 m⁴。线弹性小变形梁模型中，弯曲刚度为 $EI_b$，其中 $E$ 为相应方向的Young模量（Pa）。

该关系说明厚度改变对弯曲刚度有显著影响，但硅材料具有晶向相关机械性质，实际探针还有锥形几何、薄膜残余应力、连接约束及断裂缺陷。对理想细长柱、线弹性和指定端部条件，Euler屈曲载荷满足：

$$
F_{\mathrm{cr}}=\frac{\pi^2 EI_b}{(KL)^2}
$$

$L$ 为有效几何长度，$K$ 为无量纲端部条件系数，$F_{\mathrm{cr}}$ 单位N。该式仅用于解释结构尺度及边界条件的影响，不能用作临床植入工具的承载限值、插入控制或人体操作依据。

Najafi 等（1990）研究硅探针尺度对强度、刚度和电气串扰的影响。减小杆截面有助于缩小结构足迹，并会改变柔顺性；同时可能增加机械失效和互连布线的约束。细而可弯曲的硅杆也不等同于低模量柔性聚合物探针（Najafi et al., 1990, IEEE Trans. Biomed. Eng.；Jorfi et al., 2015, J. Neural Eng.）。

### 无源记录及互连链路

经典无源探针将各位点的电压经薄膜导体及外部连接件传递至放大器，之后由采集电子学进行滤波和数字化。长而细的薄膜互连可产生电阻、电容及相邻通道耦合，高阻抗电极也更容易受到输入负载和外界电场影响。不同位点使用共同参考或其他配置时，参考状态会影响所见信号。

靠近电极的有源缓冲、复用和数字化可改变信号链路，但也引入功耗、热和封装要求。1985年原研究已提出与片上MOS电路兼容，不能因此将该论文中的所有探针均称为具有完整片上ADC的现代有源探针（Najafi et al., 1985, IEEE Trans. Electron Devices；Jun et al., 2017, Nature）。

## 关键技术规格与性能

### 指标体系

| 参数或指标 | 单位／表达 | 核对条件与意义 |
| --- | --- | --- |
| 探针杆数及布局 | 个、几何图 | 区分单杆、多杆、平面及三维组合。 |
| 杆长、宽、厚及锥形几何 | mm、µm | 明确尺寸参考位置及具体版本。 |
| 位点数及几何面积 | 个、µm² | 区分物理位点与有效记录通道。 |
| 位点节距及跨度 | µm、mm | 明确方向、中心距或外缘口径。 |
| 位点材料及表面处理 | 材料、型号 | 不由裸基材推断涂层或电化学能力。 |
| 阻抗与相位 | Ω、角度、频率 | 指明介质、激励及参考。 |
| 输入参考噪声 | µV RMS | 明确整条记录链、频带及输入状态。 |
| 互连串扰 | %、dB | 指明频率、测试信号及相邻路径。 |
| 机械强度与柔顺性 | Pa、N、刚度等 | 指明几何、晶向及测试边界。 |
| 记录单位数及SNR | 个、比例、dB | 依分类算法、质量判据、脑区及记录条件。 |
| 长期功能持续性 | 天、周、比例 | 区分器件功能、位点功能和同一神经元追踪。 |

来源：（Najafi et al., 1990, IEEE Trans. Biomed. Eng.；Vetter et al., 2004, IEEE Trans. Biomed. Eng.；Jorfi et al., 2015, J. Neural Eng.）。

### 经典研究器件：1985年高良率阵列

| 参数或指标 | 数值／范围及单位 | 型号与测试条件 | 数值性质 | 来源 |
| --- | --- | --- | --- | --- |
| 典型杆长 | 3 mm | 论文典型结构 | 研究设计 | (Najafi et al., 1985, IEEE Trans. Electron Devices) |
| 典型杆宽 | 50 µm | 同一结构 | 研究设计 | 同上 |
| 典型厚度 | 15 µm | 同一结构 | 研究设计 | 同上 |
| 制造良率 | 超过80% | 作者所述微加工过程 | 研究报告值 | 同上 |
| 线路及绝缘 | 多晶硅或钽；氮化硅及二氧化硅 | 论文所述材料体系 | 研究结构 | 同上 |

论文提到开发10通道信号处理器，这属于当时所述开发工作，不能从中推断所有已制成探针都集成该处理器或只有10个物理记录位点。制造良率也不等于长期植入有效率。

### 尺度研究：1990年硅微电极

| 参数或指标 | 数值／范围及单位 | 型号与测试条件 | 数值性质 | 来源 |
| --- | --- | --- | --- | --- |
| 缩小后的硅衬底厚度 | 8 µm | 论文硼蚀刻停止技术 | 研究报告几何 | (Najafi et al., 1990, IEEE Trans. Biomed. Eng.) |
| 缩小后的硅衬底宽度 | 16 µm | 同一尺度研究 | 研究报告几何 | 同上 |
| 特征尺寸 | 1 µm | 论文讨论的线路／阵列微加工尺度 | 研究结论 | 同上 |
| 通道间电气串扰 | 低于1% | 论文所述特征尺度结论 | 研究报告值 | 同上 |

本文依据正式摘要，未取得完整试验频率、样品数量和逐种探针几何的测量表。1 µm是微加工特征尺寸，不是神经记录位点节距、记录神经元空间分辨率或实际组织损伤范围。

### 商业研究器件：NeuroNexus A系列

NeuroNexus的研究用平面硅探针体现了Michigan型设计的可配置几何。以下两个具体型号在官方页面列出的杆长、位点间距相同，但位点面积不同；本节点不合并为一个型号。

| 参数或指标 | 数值／范围及单位 | 型号与测试条件 | 数值性质 | 来源 |
| --- | --- | --- | --- | --- |
| 杆数及通道数 | 1杆、16通道 | A1x16-3mm-100-177 | 厂商标称 | (NeuroNexus, 2026查阅, A1x16-3mm-100-177) |
| 杆长 | 3 mm | 同型号 | 厂商标称 | 同上 |
| 位点面积 | 177 µm² | 同型号 | 厂商标称 | 同上 |
| 位点节距 | 100 µm | 同型号 | 厂商标称 | 同上 |
| 位点材料 | 铱 | 同型号 | 厂商标称 | 同上 |
| 衬底厚度选项 | 15或50 µm | 同型号可选配置 | 厂商标称 | 同上 |
| 杆数及通道数 | 1杆、16通道 | A1x16-3mm-100-703 | 厂商标称 | (NeuroNexus, 2026查阅, A1x16-3mm-100-703) |
| 位点面积 | 703 µm² | 同型号 | 厂商标称 | 同上 |
| 位点节距及杆长 | 100 µm、3 mm | 同型号 | 厂商标称 | 同上 |
| 位点材料 | 铱 | 同型号 | 厂商标称 | 同上 |
| 衬底厚度选项 | 15或50 µm | 同型号可选配置 | 厂商标称 | 同上 |

官方表另列两种型号的vertical span为1515及1530 µm，与16位点、100 µm中心节距计算得到的1500 µm首末中心跨度不是相同数值。网页未完整说明跨度算法，本文保留其可能的测量边界差异，不将其中一项认定为错误。两个型号的具体阻抗分布、装配版本、机械疲劳和刺激能力需对应资料支持；均为研究用途，不构成人体植入许可。

## 接口与使用条件

- **神经组织接口：** 核对探针几何、位点材料、预期记录范围及组织条件。探针与组织的相对位置可能随时间变化；本文不提供植入或取出操作步骤。
- **记录电子学接口：** 对无源探针核对外部头端输入阻抗、噪声、通道数、参考及滤波。位点数量不必等于外部设备可同时采集通道数。
- **机械与连接接口：** 保存基座、柔性互连、连接器及固定结构身份；连接状态和相对运动影响实际记录。
- **位点和通道映射：** 保存探针几何、每个电极对应通道、参考位置、坏道和记录配置，避免混淆位点排序与解剖深度。
- **组织与信号定位：** 解剖位置依相应组织定位证据确定，不能仅凭探针长度或记录通道序号推定脑区。
- **数据及维护：** 保留型号、批次、封装、表面处理、阻抗测试条件、采集系统和长期记录状态；不同实验或器件的统计量需独立保存。

来源：（Kipke et al., 2003, IEEE TNSRE；Vetter et al., 2004, IEEE Trans. Biomed. Eng.；Jorfi et al., 2015, J. Neural Eng.；NeuroNexus, 2026查阅, A1x16-3mm-100-177）。

## 与脑机接口的关系

Michigan型硅探针主要承担侵入式脑机接口（brain–computer interface，BCI）的神经信号读出职责。沿杆布置的多个位点支持同时观察多个深度的活动，可为神经编码、群体动力学及皮层内控制信号的研究提供数据。

| BCI相关用途 | 探针提供的信息 | 需要独立验证 |
| --- | --- | --- |
| 皮层内尖峰记录 | 位点附近细胞外放电相关波形 | 单单位分离、记录稳定性、信号来源。 |
| LFP记录 | 多个位置的场电位数据 | 参考、频带、体积传导及组织位置。 |
| 运动相关神经解码研究 | 群体放电及场电位特征 | 任务设计、数据划分、在线控制表现。 |
| 慢性神经接口 | 跨时间的电极及神经活动记录 | 组织反应、坏道、连接状态及功能持续性。 |

来源：（Drake et al., 1988, IEEE Trans. Biomed. Eng.；Kipke et al., 2003, IEEE TNSRE；Vetter et al., 2004, IEEE Trans. Biomed. Eng.）。

探针直接测量细胞外电压；神经元身份及放电事件通常由相应信号处理及分类得到。跨日或跨周记录到尖峰不能直接证明同一神经元一直被识别，亦不能将慢性动物记录直接解释为临床运动BCI有效性。

若特定硅探针还支持电刺激，应由型号、位点材料、电化学条件和系统安全证据单独确认；记录性能不能替代允许刺激输出及组织安全评价。

## 性能验证与研究证据

### 平面多位点记录的早期研究

Drake 等（1988）发表平面多位点微探针在细胞外皮层内单单位活动记录中的性能研究。这是Michigan型探针从微加工结构向实际神经记录验证的重要文献。当前可核验的PubMed记录包括题名、作者、期刊及DOI，但未取得支持具体样本数量、信噪比或空间选择性的摘要及全文。因此本节点只将其作为历史研究入口，不给出未经核验的定量实验结果(Drake et al., 1988, IEEE Trans. Biomed. Eng.)。

### 2003年慢性四杆阵列研究

Kipke 等（2003）研究具有4根穿透杆、每杆4个记录位点的16通道平面硅阵列，慢性组件包含集成硅带状线和经皮连接器。

| 参数或指标 | 数值／范围及单位 | 型号与测试条件 | 数值性质 | 来源 |
| --- | --- | --- | --- | --- |
| 研究样本 | 6只大鼠 | 连续纳入的动物系列 | 研究样本 | (Kipke et al., 2003, IEEE TNSRE) |
| 探针结构 | 4杆、每杆4位点、16通道 | 同一慢性研究阵列 | 研究配置 | 同上 |
| 记录尖峰超过6周 | 5/6（83%） | 该研究植入阵列 | 研究观察 | 同上 |
| 仍有功能超过28周 | 4/6（66%，按作者原表述） | 同一研究 | 研究观察 | 同上 |
| 连续记录中获得尖峰的位点 | 每只动物超过80% | 摘要所述多个记录时段 | 研究报告值 | 同上 |

该结果提供特定平面硅阵列的慢性记录证据。功能持续时间与单神经元身份保持并不等同；4/6属于截至对应时间仍具功能的样本比例，不是平均器件寿命，也不是所有Michigan型探针的通用存活率。

### 2004年长期可靠性研究

Vetter 等（2004）在10只啮齿动物中评价14支硅衬底微加工探针的长期功能和信号质量。

| 参数或指标 | 数值／范围及单位 | 型号与测试条件 | 数值性质 | 来源 |
| --- | --- | --- | --- | --- |
| 动物数及探针数 | 10只、14支 | 连续研究系列 | 研究样本 | (Vetter et al., 2004, IEEE Trans. Biomed. Eng.) |
| 最长报告记录时间 | 127 d | 论文摘要所述研究 | 研究观察 | 同上 |
| 评价期间保持功能的探针 | 13/14（93%） | 对应评估期 | 研究观察 | 同上 |
| 能持续记录可判别尖峰的位点 | 超过90% | 论文摘要描述的幅值及波形区分条件 | 研究结果 | 同上 |

原研究的组织学观察支持在该实验条件下维持电接触的可行性，但不能证明所有组织均无炎症或无慢性退化。两项慢性研究分别记录，不相加为单一独立临床样本或统一失效率；当前未复核是否有共享动物、重复使用的装置或更详细的逐探针删失信息。

### 记录与可靠性评价层级

| 验证层级 | 可支持的结论 | 不可直接替代 |
| --- | --- | --- |
| 微加工及显微表征 | 结构尺寸、制造一致性 | 活体记录效果。 |
| 电气台架及盐水测试 | 阻抗、串扰、前端噪声 | 真实神经元信号或长期组织反应。 |
| 机械表征 | 特定条件下的刚度及强度 | 个体组织中的安全性。 |
| 急性动物记录 | 特定脑区及条件下的信号 | 长期记录稳定性。 |
| 慢性动物研究 | 记录功能持续性和相应组织证据 | 长期人体有效性。 |
| 在线BCI评价 | 特定任务中的神经控制效果 | 单独探针性能或医疗许可。 |

来源：（Najafi et al., 1990, IEEE Trans. Biomed. Eng.；Kipke et al., 2003, IEEE TNSRE；Vetter et al., 2004, IEEE Trans. Biomed. Eng.；Jorfi et al., 2015, J. Neural Eng.）。

## 安全性、可靠性与适用限制

| 风险或限制 | 机制及证据边界 |
| --- | --- |
| 穿透组织相关损伤 | 与几何、组织及植入过程有关；减小杆截面不能保证无损伤。 |
| 硅杆断裂或机械失效 | 硅的脆性、几何及机械负载可影响可靠性。 |
| 微运动及相对位移 | 可改变电极与神经元的空间关系、机械负荷及记录质量。 |
| 异物反应及组织变化 | 神经炎症、胶质反应和其他组织变化可能影响长期电极界面。 |
| 位点和绝缘层退化 | 可能出现材料改变、漏电、串扰或信号衰减。 |
| 连接与固定故障 | 导线、焊盘及连接件状态可能影响通道功能。 |
| 信号质量解释 | 单位数、幅值或阻抗变化不一定具有唯一失效原因。 |
| 临床适用性 | 动物慢性结果及研究用商业规格不等于人体批准或治疗效果。 |

来源：（Jorfi et al., 2015, J. Neural Eng.；Najafi et al., 1990, IEEE Trans. Biomed. Eng.；Kipke et al., 2003, IEEE TNSRE；Vetter et al., 2004, IEEE Trans. Biomed. Eng.）。

传统平面硅探针的长期记录受到材料、几何、封装、连接、组织及神经信号多重因素影响。本文未取得所列商业器件完整人体生物相容性、灭菌、长期机械及监管报告，不宣称其获准临床使用，也不提供植入、取出、器件改造或人体电刺激方案。

## 关键文献与资料

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| (Wise et al., 1970, IEEE Trans. Biomed. Eng.) | K. D. Wise, J. B. Angell, A. Starr. An integrated-circuit approach to extracellular microelectrodes | IEEE Transactions on Biomedical Engineering 17(3), 238–247 | [DOI](https://doi.org/10.1109/TBME.1970.4502738) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/5431636/) | 奠基研究；书目记录 | 硅微加工电极研究历史入口；未据此提取具体参数。 |
| (Wise & Angell, 1975, IEEE Trans. Biomed. Eng.) | K. D. Wise, J. B. Angell. A low-capacitance multielectrode probe for use in extracellular neurophysiology | IEEE Transactions on Biomedical Engineering 22(3), 212–219 | [DOI](https://doi.org/10.1109/TBME.1975.324562) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/1116854/) | 原始硬件研究；书目记录 | 低电容多电极探针技术历史；未核验全文参数。 |
| (Najafi et al., 1985, IEEE Trans. Electron Devices) | K. Najafi, K. D. Wise, T. Mochizuki. A high-yield IC-compatible multichannel recording array | IEEE Transactions on Electron Devices 32(7), 1206–1211 | [DOI](https://doi.org/10.1109/T-ED.1985.22102) · [IEEE](https://ieeexplore.ieee.org/document/1484848/) | 原始器件研究；出版商摘要 | 硅杆、材料、典型尺寸、制造良率及集成电路兼容性。 |
| (Drake et al., 1988, IEEE Trans. Biomed. Eng.) | K. L. Drake, K. D. Wise, J. Farraye, D. J. Anderson, S. L. BeMent. Performance of planar multisite microprobes in recording extracellular single-unit intracortical activity | IEEE Transactions on Biomedical Engineering 35(9), 719–732 | [DOI](https://doi.org/10.1109/10.7273) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/3169824/) | 原始记录研究；书目记录 | 历史上的平面多位点单单位研究；未取得定量结果。 |
| (Najafi et al., 1990, IEEE Trans. Biomed. Eng.) | K. Najafi, J. Ji, K. D. Wise. Scaling limitations of silicon multichannel recording probes | IEEE Transactions on Biomedical Engineering 37(1), 1–11 | [DOI](https://doi.org/10.1109/10.43605) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/2303265/) | 原始硬件研究；摘要 | 硅尺度、特征尺寸、刚度与串扰结论。 |
| (Kipke et al., 2003, IEEE TNSRE) | Daryl R. Kipke, Rio J. Vetter, Justin C. Williams, Jamille F. Hetke. Silicon-substrate intracortical microelectrode arrays for long-term recording of neuronal spike activity in cerebral cortex | IEEE Transactions on Neural Systems and Rehabilitation Engineering 11(2), 151–155 | [DOI](https://doi.org/10.1109/TNSRE.2003.814443) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/12899260/) | 慢性动物研究；摘要 | 6只大鼠、四杆结构及6周、28周持续功能。 |
| (Vetter et al., 2004, IEEE Trans. Biomed. Eng.) | Rio J. Vetter, Justin C. Williams, Jamille F. Hetke, Elizabeth A. Nunamaker, Daryl R. Kipke. Chronic neural recording using silicon-substrate microelectrode arrays implanted in cerebral cortex | IEEE Transactions on Biomedical Engineering 51(6), 896–904 | [DOI](https://doi.org/10.1109/TBME.2004.826680) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/15188856/) | 慢性动物研究；摘要 | 10只动物、14支探针、127天、13/14及位点记录表现。 |
| (Jorfi et al., 2015, J. Neural Eng.) | Mehdi Jorfi, John L. Skousen, Christoph Weder, Jeffrey R. Capadona. Progress towards biocompatible intracortical microelectrodes for neural interfacing applications | Journal of Neural Engineering 12(1), 011001 | [DOI](https://doi.org/10.1088/1741-2560/12/1/011001) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC4428498/) | 技术综述；摘要及Michigan型章节 | 技术分类、机械与神经炎症相关失效问题。 |
| (NeuroNexus, 2026查阅, A1x16-3mm-100-177) | NeuroNexus. Linear Single-Shank 16-Channel Probe, 3 mm; A1x16-3mm-100-177 | 官方型号规格网页，2026-12-08查阅 | [官网](https://www.neuronexus.com/products/electrodes/probe/prb_acl--a1x16_3mm_100_177) | 厂商资料 | 具体型号位点、杆几何、材料、厚度选项与研究用途。 |
| (NeuroNexus, 2026查阅, A1x16-3mm-100-703) | NeuroNexus. Linear Single-Shank 16-Channel Probe, 3 mm; A1x16-3mm-100-703 | 官方型号规格网页，2026-12-08查阅 | [官网](https://www.neuronexus.com/products/electrodes/probe/prb_acl--a1x16_3mm_100_703) | 厂商资料 | 另一独立面积配置，非177 µm²型号的混合规格。 |
| (Jun et al., 2017, Nature) | James J. Jun et al. Fully integrated silicon probes for high-density recording of neural activity | Nature 551, 232–236 | [DOI](https://doi.org/10.1038/nature24636) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC5955206/) | 原始有源探针研究；摘要 | 集成有源硅探针的结构边界；非经典Michigan规格。 |
