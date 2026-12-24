---
publish: true
type: hardware
title: "MRI 磁体与射频线圈"
description: "磁共振成像的主磁体与射频发射、接收线圈的物理结构、测量原理、性能指标及脑机接口应用边界。"
aliases:
  - MRI magnets and radiofrequency coils
  - MRI 主磁体与 RF 线圈
review_status: needs_review
agent: GPT-6.2
---

# MRI 磁体与射频线圈

> **一句话介绍：** 磁共振成像（magnetic resonance imaging，MRI）的主磁体建立静磁场，射频线圈（radiofrequency coil，RF coil）负责激发核自旋磁化和／或接收磁共振信号，两者是磁共振信号产生与采集的核心硬件(Moser et al., 2009, Eur. J. Nucl. Med. Mol. Imaging)。

## 快速理解

在常规氢质子 MRI 中，人体进入主磁场后，氢核形成净磁化；射频发射线圈施加交变磁场，使净磁化偏离平衡方向。随后，进动的横向磁化在接收线圈中产生感应信号。梯度线圈另外提供空间编码所需的磁场变化，接收电子学与计算机负责采集和重建图像（Moser et al., 2009, Eur. J. Nucl. Med. Mol. Imaging；Gruber et al., 2018, J. Magn. Reson. Imaging）。

在功能磁共振成像（functional MRI，fMRI）中，这些硬件用于获取能够反映脑功能相关变化的磁共振图像，而非直接测量神经元电活动。

## 器件界定与功能

本节点讨论人体 MRI 的主磁体与射频线圈两类硬件，重点为脑成像应用，不限定具体商品型号，也不将整台扫描仪的性能归属于单个器件。

| 器件 | 主要功能 |
| --- | --- |
| 主磁体（main magnet） | 产生具有规定强度、空间均匀性及时间稳定性的静磁场 $B_0$。 |
| 射频发射线圈（transmit coil，Tx coil） | 产生用于核磁共振激发的射频磁场，其有效旋转分量记为 $B_1^+$。 |
| 射频接收线圈（receive coil，Rx coil） | 接收进动磁化产生的磁共振信号。 |
| 收发一体线圈（transmit/receive coil，Tx/Rx coil） | 同一线圈承担发射和接收功能，需相应的收发切换和保护设计。 |
| 梯度线圈（gradient coil） | 产生随时间变化、具有规定空间梯度的磁场，用于空间编码；不属于本节点讨论的射频线圈。 |
| 匀场装置（shim system） | 补偿静磁场空间不均匀性，可采用被动磁性材料或主动匀场线圈。 |

来源：（Moser et al., 2009, Eur. J. Nucl. Med. Mol. Imaging；Gruber et al., 2018, J. Magn. Reson. Imaging；Marques et al., 2019, J. Magn. Reson. Imaging）。

## 物理结构与工作原理

### 主磁体

MRI 主磁体按产生静磁场的方式可分为以下类别。实际几何结构、冷却方式和场强取决于具体设计(Marques et al., 2019, J. Magn. Reson. Imaging)。

| 类型 | 物理结构与工作方式 | 工程约束 |
| --- | --- | --- |
| 超导磁体（superconducting magnet） | 利用低温条件下的超导绕组承载电流；常规人体高场系统多采用圆筒形磁体。 | 需要低温维持与失超保护；制冷和氦管理要求因磁体设计而异。 |
| 永久磁体（permanent magnet） | 使用永久磁性材料及相应磁路产生静磁场。 | 不依赖持续励磁电流；需要处理磁体质量、温度稳定性及场均匀性问题。 |
| 电阻磁体（resistive magnet） | 由普通导电绕组中的持续电流产生磁场。 | 存在电阻损耗，需供电及散热。 |

超导磁体可以配有低温容器、制冷系统和用于限制边缘磁场的屏蔽结构；并非所有磁体均具有相同的液氦储量或排气结构。主磁体设计与匀场共同影响目标成像区域的磁场均匀性；患者进入后，组织磁化率差异还会引入额外的局部磁场变化（Marques et al., 2019, J. Magn. Reson. Imaging；Moser et al., 2009, Eur. J. Nucl. Med. Mol. Imaging）。

### 静磁场与共振频率

对于给定核种，拉莫尔频率（Larmor frequency）与局部静磁场强度相关：

$$
f_0=\frac{|\gamma|}{2\pi}B_0
$$

其中 $f_0$ 为共振频率（Hz），$\gamma$ 为旋磁比（gyromagnetic ratio，rad·s⁻¹·T⁻¹），$B_0$ 为静磁场强度（T）。该关系描述理想静磁场中的核自旋进动；实际共振频率还受局部磁场及化学环境影响。射频线圈的工作频率需与目标核种及实际场强相匹配(Gruber et al., 2018, J. Magn. Reson. Imaging)。

常规人体 MRI 主要针对氢质子；不同场强或核种所用的射频线圈不能仅凭外观或接口相似而互换。

### 射频线圈的结构与电磁耦合

常见接收单元包含导电环路、调谐电容、匹配电路和前置放大器接口。接收专用线圈通常还包含失谐电路，用于降低发射期间的耦合。实际线圈也可采用其他谐振器结构，并非均由简单环路构成。

射频发射时，电流产生交变磁场，激发净磁化；接收时，横向磁化变化引起感应电压。接收到的弱信号经前置放大、频率转换和数字采集后进入重建环节。调谐（tuning）确定适当谐振频率，匹配（matching）用于满足射频功率传输或接收噪声优化要求；两者不能混同(Gruber et al., 2018, J. Magn. Reson. Imaging)。

### 射频线圈的典型结构

| 结构 | 特征与用途 |
| --- | --- |
| 容积线圈（volume coil） | 包围目标区域；鸟笼线圈（birdcage coil）是典型结构，可用于较均匀的射频激发。 |
| 表面线圈（surface coil） | 靠近目标组织，局部接收灵敏度较高，但通常随距离增加而降低。 |
| 相控阵线圈（phased-array coil） | 多个接收单元覆盖目标区域，利用各单元的空间灵敏度分布进行信号组合和并行成像。 |
| 并行发射线圈（parallel transmit coil，pTx coil） | 多个发射通道提供可分别控制的射频激发，为改善激发分布提供额外自由度，同时增加安全评估与控制要求。 |

来源：（Gruber et al., 2018, J. Magn. Reson. Imaging；Moser et al., 2009, Eur. J. Nucl. Med. Mol. Imaging）。

头部接收阵列常采用适应头部形状的多单元结构。相邻单元间的电磁耦合可能影响噪声和灵敏度，设计中可通过几何重叠、前置放大器去耦等方式减弱其影响(Gruber et al., 2018, J. Magn. Reson. Imaging)。

## 关键技术规格与性能

### 主磁体与射频线圈的评价指标

| 器件 | 参数或指标 | 单位及解释 |
| --- | --- | --- |
| 主磁体 | 静磁场强度 | T；影响核磁化及工作频率，不等同于梯度场强度。 |
| 主磁体 | 磁场均匀性 | ppm；需注明规定球形体积直径（diameter spherical volume，DSV）、负载及峰峰值或均方根等统计定义。 |
| 主磁体 | 时间稳定性 | 例如 ppm/h；描述规定时间和环境下的磁场漂移。 |
| 主磁体 | 孔径、边缘磁场 | cm、T 或 mT；分别影响受试者空间与环境安全布局。 |
| 射频线圈 | 工作频率 | MHz；与核种和实际场强匹配。 |
| 射频线圈 | 发射效率、激发均匀性 | 可用单位输入功率平方根对应的 $B_1^+$（µT/√W）及其空间分布评价；需记录负载和功率参考位置。 |
| 射频线圈 | 接收灵敏度、信噪比（signal-to-noise ratio，SNR） | 需注明空间位置、负载、序列、带宽及计算方法。 |
| 射频线圈 | 品质因数（quality factor，Q） | 无量纲；反映谐振损耗，需区分有载与空载。 |
| 射频线圈 | 通道数、耦合 | 通道数为计数，耦合可用散射参数（S-parameters，dB）评价；阵列单元数不必然等于同时独立采集通道数。 |
| 射频线圈 | 几何因子（geometry factor，g-factor） | 无量纲；反映并行成像重建的额外噪声放大，依赖加速方向、倍数及阵列几何。 |

来源：（Moser et al., 2009, Eur. J. Nucl. Med. Mol. Imaging；Gruber et al., 2018, J. Magn. Reson. Imaging）。上述指标不是通用验收阈值。

### 代表性商业配置

以下参数来自 Siemens Healthineers 的 MAGNETOM Prisma 官方产品网页，仅用于说明实际设备的规格表达，不与后述研究原型合并为同一设备。公开页面未给出本节点所需的完整硬件修订号、测试协议及序列号。

| 参数或指标 | 数值／范围及单位 | 型号与测试条件 | 数值性质 | 来源 |
| --- | --- | --- | --- | --- |
| 主磁场强度 | 3 T | MAGNETOM Prisma | 厂商标称 | (Siemens Healthineers, 2026查阅, MAGNETOM Prisma) |
| 氦管理 | 零氦蒸发损耗（zero helium boil-off） | 同型号；公开网页未列明异常工况 | 厂商设计说明 | 同上 |
| 独立射频接收通道 | 48 或 64 | Tim 4G 接收架构，依配置 | 厂商标称 | 同上 |
| 头颈部线圈 | Head/Neck 64 | 官方页面展示的头颈部应用配置 | 厂商型号名称，非脑区实际启用通道数 | 同上 |

零氦蒸发损耗的设计说明不能解释为无液氦或不存在失超风险；产品网页的标称信息也不构成独立性能验证。

## 接口与使用条件

- **磁体及环境接口：** 磁体安装需考虑边缘磁场、周围设备、匀场和磁共振环境访问控制。超导系统还需满足其设计规定的制冷及异常工况处置要求（Marques et al., 2019, J. Magn. Reson. Imaging；FDA, 2026查阅, Benefits and Risks）。
- **机械与人体接口：** 头部线圈需适配目标部位及固定方式；接收阵列靠近目标组织可改善局部灵敏度，但应兼顾舒适性、受试者空间和安全隔离。不能仅为提高灵敏度而取消设备要求的衬垫（Gruber et al., 2018, J. Magn. Reson. Imaging；FDA, 2026查阅, Benefits and Risks）。
- **电气接口：** 发射端与射频功率放大、调谐及匹配网络配合；接收端与低噪声放大、失谐控制及接收电子学配合。具体连接器、偏置条件、保护电路和许可配置应以对应型号技术资料为准(Gruber et al., 2018, J. Magn. Reson. Imaging)。
- **电磁兼容与数据接口：** 需要控制射频干扰及阵列耦合。多通道接收信号由扫描仪采集并进行图像重建；线圈空间灵敏度是并行成像的重要信息。重建图像与原始接收数据属于不同处理阶段(Gruber et al., 2018, J. Magn. Reson. Imaging)。

## 与脑机接口的关系

实时功能磁共振成像（real-time fMRI，rtfMRI）能够在实验进行期间分析采集数据，并将血氧水平依赖（blood oxygen level dependent，BOLD）响应转换为反馈信息，用于脑机接口（brain–computer interface，BCI）和神经反馈（neurofeedback）研究(Weiskopf, 2012, NeuroImage)。

主磁体决定静磁场条件，头部射频线圈影响可测磁共振信号的灵敏度及空间覆盖。BOLD 成像仍依赖梯度编码、成像序列、图像重建及后续分析；磁体和线圈本身并不执行脑状态解码。

BOLD 属于与神经活动相关的血流动力学表征，而非直接电生理记录。提高静磁场强度、接收通道数或图像信噪比，并不单独证明实时解码准确率、反馈延迟或临床效果得到改善（Moser et al., 2009, Eur. J. Nucl. Med. Mol. Imaging；Weiskopf, 2012, NeuroImage）。MRI 兼容的刺激和响应装置还需满足磁共振环境的实际安全条件。

## 性能验证与研究证据

### 3 T、32 通道头部接收阵列原型

Wiggins 等（2006）开发了贴合头部的 32 通道接收专用相控阵线圈，采用相互重叠的圆形单元，并通过模体和人体成像评价信噪比及加速成像的噪声放大。

| 参数或指标 | 数值／范围及单位 | 型号与测试条件 | 数值性质 | 来源 |
| --- | --- | --- | --- | --- |
| 静磁场 | 3 T | 32 通道研究原型 | 研究配置 | (Wiggins et al., 2006, Magn. Reson. Med.) |
| 接收通道数 | 32 | 接收专用阵列 | 研究配置 | 同上 |
| 皮层 SNR 比值 | 最高 3.5 倍 | 相对于尺寸较大的商业 8 通道头部线圈 | 研究实测 | 同上 |
| 胼胝体 SNR 比值 | 1.4 倍 | 同一比较对象 | 研究实测 | 同上 |
| 峰值 g-factor 相对值 | 59% | 四倍加速，相对于 8 通道阵列 | 研究实测 | 同上 |
| 峰值 g-factor 相对值 | 26% | 五倍加速，相对于 8 通道阵列 | 研究实测 | 同上 |

证据边界：本节点核验了原始论文的 PubMed 摘要及书目信息。摘要未提供全部样本、序列、带宽、加速方向及完整测量细节，因此不补填这些参数。比较对象的尺寸不同，不能将增益全部归因于通道数，也不能将局部 SNR 比值推广至全脑、其他线圈或 BCI 分类性能。该研究属于研发团队对其原型的验证，不是独立产品认证。

## 安全性、可靠性与适用限制

| 风险或限制 | 机制及适用边界 |
| --- | --- |
| 静磁场吸引及转矩 | 铁磁性物体可能发生位移并造成伤害；植入物也可能受力。常规持续励磁的超导磁体不能因停止扫描而视为无磁场（FDA, 2026查阅, Benefits and Risks）。 |
| 低温系统与失超（quench） | 超导绕组失去超导状态涉及储存磁能释放；含液氦系统还需考虑制冷剂及异常排放风险。具体保护与处置取决于磁体结构(Marques et al., 2019, J. Magn. Reson. Imaging)。 |
| 射频加热与灼伤 | 射频电场可造成组织吸收能量，导电物体或植入导线可能引入局部加热；必须依据适用的设备与附件安全条件使用（FDA, 2026查阅, Benefits and Risks）。 |
| 射频耦合与故障 | 接收线圈在发射期间需要适当保护；失谐失效、异常耦合或器件损耗可能影响安全与信号质量(Gruber et al., 2018, J. Magn. Reson. Imaging)。 |
| 高场激发不均匀 | 随工作频率提高，人体内射频场分布可能更加不均匀，产生区域信号差异；较高场强不保证所有脑区的图像质量均改善(Gruber et al., 2018, J. Magn. Reson. Imaging)。 |
| 其他设备与植入物 | 磁场及射频能量可能导致器件移位、加热、功能异常或图像伪迹；应核对实际型号的 MR Safe、MR Conditional 或 MR Unsafe 标识及适用条件（FDA, 2026查阅, Benefits and Risks）。 |

梯度切换相关的声噪声和外周神经刺激亦属于 MRI 系统安全问题，但不能归因为主磁体或射频线圈的相同物理机制（FDA, 2026查阅, Benefits and Risks）。

### 射频暴露与安全标准

比吸收率（specific absorption rate，SAR）用于表示单位质量吸收射频功率的速率，单位 W/kg。全身平均 SAR 不能单独描述所有局部加热情况；线圈类型、人体负载及导电附件均需纳入安全评估（Gruber et al., 2018, J. Magn. Reson. Imaging；FDA, 2026查阅, Benefits and Risks）。

IEC 60601-2-33:2022 是医用磁共振设备基本安全及基本性能的专用标准。IEC 官方页面标示其 2025 年 11 月修正版纳入 2023 年及 2025 年的两份解释文件（IEC, 2022／2025修正版, IEC 60601-2-33）。

本节点仅核验标准公开说明，未取得标准全文，不列出具体 SAR 限值、运行模式判据或验收测试程序，也不据此判定任何具体磁体、射频线圈或研究附件已符合标准。

## 关键文献与资料

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| (Moser et al., 2009, Eur. J. Nucl. Med. Mol. Imaging) | Ewald Moser, Andreas Stadlbauer, Christian Windischberger, Harald H. Quick, Mark E. Ladd. Magnetic resonance imaging methodology | European Journal of Nuclear Medicine and Molecular Imaging, 36, 30–41；2008 年在线发表 | [DOI](https://doi.org/10.1007/s00259-008-0938-3) | 方法综述；核验网页相关正文 | Hardware 相关章节及图1；支持三类磁场及硬件职责，不采用其历史市场描述作为当前市场结论。出版页面另列勘误，本节点未核验勘误全文。 |
| (Gruber et al., 2018, J. Magn. Reson. Imaging) | Bernhard Gruber et al. RF coils: A practical guide for nonphysicists | Journal of Magnetic Resonance Imaging, 2018 | [DOI](https://doi.org/10.1002/jmri.26187) | 射频硬件综述；核验出版商网页相关正文 | 发射接收、谐振匹配、线圈结构、去耦、信噪比及高场限制；不作为具体型号规格证明。 |
| (Marques et al., 2019, J. Magn. Reson. Imaging) | José P. Marques, Frank F. J. Simonis, Andrew G. Webb. Low-field MRI: An MR physics perspective | Journal of Magnetic Resonance Imaging, 2019 | [DOI](https://doi.org/10.1002/jmri.26637) | 物理与硬件综述；核验出版商网页相关正文 | 磁体设计、制冷及低场工程条件；不将论文中的低场分类或历史商品信息当作现行统一规范。 |
| (Siemens Healthineers, 2026查阅, MAGNETOM Prisma) | Siemens Healthineers. MAGNETOM Prisma | 官方产品网页；2026-12-08 查阅 | [官方产品页](https://www.siemens-healthineers.com/magnetic-resonance-imaging/3t-mri-scanner/magnetom-prisma) | 厂商技术介绍；核验网页 | Features & Benefits、Clinical Use；支持标称场强、氦管理、接收架构及线圈名称；非独立测试。 |
| (Wiggins et al., 2006, Magn. Reson. Med.) | G. C. Wiggins, C. Triantafyllou, A. Potthast, A. Reykowski, M. Nittka, L. L. Wald. 32-channel 3 Tesla receive-only phased-array head coil with soccer-ball element geometry | Magnetic Resonance in Medicine, 56(1), 216–223 | [DOI](https://doi.org/10.1002/mrm.20925) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/16767762/) | 原始硬件研究；核验摘要 | 支持原型配置及报告的 SNR、g-factor 相对结果；未核验全文测试细节。 |
| (Weiskopf, 2012, NeuroImage) | Nikolaus Weiskopf. Real-time fMRI and its application to neurofeedback | NeuroImage, 62(2), 682–692 | [DOI](https://doi.org/10.1016/j.neuroimage.2011.10.009) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/22019880/) | 综述；核验摘要 | 支持实时 fMRI 的 BCI 与 BOLD 神经反馈用途，不据此证明临床有效性。 |
| (FDA, 2026查阅, Benefits and Risks) | U.S. Food and Drug Administration. MRI: Benefits and Risks | FDA 官方网页；2026-12-08 查阅 | [官方网页](https://www.fda.gov/radiation-emitting-products/mri-magnetic-resonance-imaging/benefits-and-risks) | 监管机构安全说明；核验网页正文 | Risks、MR 环境中的医疗器械风险；不代替具体设备安全标签。 |
| (IEC, 2022／2025修正版, IEC 60601-2-33) | International Electrotechnical Commission. Medical electrical equipment — Part 2-33: Particular requirements for the basic safety and essential performance of magnetic resonance equipment for medical diagnosis | IEC 60601-2-33:2022，第4版；2025-11 修正版 | [IEC 官方页面](https://webstore.iec.ch/en/publication/67211) | 正式标准；仅核验公开版本与范围 | 医用磁共振设备基本安全及基本性能要求；未核验付费全文及具体条款。 |
