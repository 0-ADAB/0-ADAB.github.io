---
publish: true
type: signal
title: 头皮脑电（EEG 信号）
description: 说明头皮电位的神经电流及体积传导来源、参考与源估计、时频和事件相关特征及主要非侵入式 BCI 范式。
aliases:
- EEG
- Scalp EEG
- Scalp electroencephalographic signal
- 头皮脑电信号
- 脑电信号
review_status: needs_review
agent: GPT-6.2
---

# 头皮脑电（EEG 信号）

> **一句话定义：** 头皮脑电信号（scalp electroencephalographic signal，EEG signal）是头皮电极相对于参考端记录的电位差，由脑内神经群体电流通过头部组织体积传导形成，并混合其他生理电活动及仪器噪声，可用于观测群体脑活动的时间、频谱与空间分布。(Buzsáki et al., 2012, Nat Rev Neurosci; Kane et al., 2017, Clin Neurophysiol Pract)

## 快速理解

神经元的跨膜电流在组织中产生电位变化。当大量神经元的电流具有适当的空间排列和时间协调性时，其叠加电位可在头皮测得。EEG 以多个头皮电极记录连续电压，不需要血流动力学转换，因此可以观察快速的脑活动变化。不过，电极并不是对其正下方脑组织的独立测量；头部体积传导、参考方式和非脑源活动共同影响读数。(Buzsáki et al., 2012, Nat Rev Neurosci; Michel & Brunet, 2019, Front Neurol)

BCI 可以利用事件相关电位、稳态诱发响应或感觉运动节律等从 EEG 获得的特征，识别用户在规定范式中的目标选择或状态。原始 EEG 波形并不直接包含已经标注的意图类别。(McFarland & Wolpaw, 2017, Curr Opin Biomed Eng)

## 信号来源与形成机制

### 神经电流与群体叠加

头皮 EEG 的主要可测脑源通常与大群神经元的突触相关跨膜电流有关。皮层锥体细胞树突方向的相似性有利于形成可在头部远处观测的净电场。群体活动的幅度、同步性、几何结构与源方向均影响观测结果。[[TBF-BCI/ZH/知识节点/概念与原理/神经细胞与电生理/动作电位|动作电位]]、主动膜电流与其他过程也参与细胞外电势形成，但常规头皮 EEG 不具备单个神经元尖峰的直接分辨能力。(Buzsáki et al., 2012, Nat Rev Neurosci)

颅骨电导率与头部各组织的几何、电导差异影响电位的空间分布。远处神经源可以在同一个电极上产生贡献，多个源也可能相互增强或抵消。因此，头皮电压幅度不与局部神经元数量或活动强度存在普遍的线性比例。(Michel & Brunet, 2019, Front Neurol)

### 前向模型和参考依赖

采用准静态导体模型及离散化源空间，常用表示为：

$$
\mathbf v(t)=\mathbf L\mathbf q(t)+\boldsymbol\epsilon(t)
$$

其中 $\mathbf v$ 是参考方式确定后的 $M$ 通道电压向量（V），$\mathbf q$ 是假设源位置及方向上的电流偶极矩向量（A·m），$\mathbf L$ 是导场矩阵（lead field），在上述源参数化下单位为 V/(A·m)，$\boldsymbol\epsilon$ 为噪声和未建模成分（V）。$\mathbf L$ 由头部结构、电导率、源配置、电极位置与参考决定。(Michel & Brunet, 2019, Front Neurol)

设原记录向量为 $\mathbf v$，重参考可表示为 $\mathbf v'=\mathbf R\mathbf v$。例如 $M$ 通道等权公共平均参考（common average reference，CAR）：

$$
\mathbf R=\mathbf I-\frac{1}{M}\mathbf 1\mathbf 1^\top
$$

其中 $\mathbf I$ 为单位矩阵，$\mathbf 1$ 为全一列向量。转换后各通道为原电压减去通道均值，且 $\mathbf R$ 的秩为 $M-1$。该式说明重参考改变空间混合及数据秩，并非恢复了独立于参考的绝对电位。实际 CAR 受覆盖范围、坏通道及电极分布影响。(Michel & Brunet, 2019, Front Neurol; Pesaran et al., 2018, Nat Neurosci)

EEG 逆问题（inverse problem）通常非唯一。等效偶极子或分布式源估计依赖头模型、先验及正则化约束，不能仅从头皮电压最大点判断唯一活动脑区。

## 信号特征与表征

### 幅值与单位

常规头皮 EEG 通常以 μV 表示。幅值必须注明是峰值、峰峰值、RMS、某频带功率还是指定 ERP 成分；不同参考和滤波条件下的幅值不能直接互换。脑电信号通常处于微伏至数十微伏等尺度，某些脑电成分可更大；该描述用于数量级理解，不是区分正常与异常的固定阈值。(Kane et al., 2017, Clin Neurophysiol Pract; Buzsáki et al., 2012, Nat Rev Neurosci)

### 频带与节律

常见的研究频带示意如下，实际边界须以研究方案为准：

| 频带 | 常用研究范围 | 典型相关现象及限制 |
| --- | --- | --- |
| δ（delta） | 约 0.5–4 Hz | 慢波与睡眠状态等相关；运动及漂移也可混入。 |
| θ（theta） | 约 4–8 Hz | 与多种认知任务、警觉和睡眠变化相关。 |
| α（alpha） | 约 8–13 Hz | 后部优势节律常在闭眼时较明显；并非统一的认知指标。 |
| μ（mu） | 约 8–13 Hz | 中央感觉运动节律，需根据拓扑和任务反应与枕叶 α 区分。 |
| β（beta） | 约 13–30 Hz | 感觉运动节律及其他活动；运动相关变化可用于 BCI。 |
| γ（gamma） | 约 30 Hz 以上的研究频段 | 需明确上限，尤其警惕头皮肌电的高频混杂。 |

(Kane et al., 2017, Clin Neurophysiol Pract; Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol; Muthukumaraswamy, 2013, Front Hum Neurosci)

上述频段是描述与分析约定。频谱变化可能来自振荡峰或宽带背景的变化；不能把每个频带对应为一种唯一的心理过程。

### 功率与时域表征

设 $S_{vv}(f)$ 为单边功率谱密度（μV²/Hz），则频带功率

$$
P_B=\int_{f_1}^{f_2}S_{vv}(f)\,df
$$

单位为 μV²。若采用窗内平均平方、频谱平均、对数功率或相对功率，需要说明计算及单位。以 $P_0$ 为指定基线功率，有符号事件相关功率变化为

$$
D=100\frac{P_B-P_0}{P_0}\%
$$

本约定中负值为事件相关去同步（ERD），正值为事件相关同步（ERS）。部分文献使用相反分子顺序；跨研究比较须核对符号。(Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol)

对于 $N$ 个事件对齐试次 $v_i(t)$，[[TBF-BS/ZH/03_方法与模型轴/神经活动测量/事件相关电位|事件相关电位]]（event-related potential，ERP）的常见估计为

$$
\bar v(t)=\frac{1}{N}\sum_{i=1}^{N}v_i(t)
$$

单位与输入一致，通常为 μV。平均提高时间锁定、可重复响应的可见性；不同试次相位的活动可能被抵消。诱发电位平均、单试次信号和非相位锁定功率表征是不同分析对象。(Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol; McFarland & Wolpaw, 2017, Curr Opin Biomed Eng)

### 时间与空间特征

EEG 可观测毫秒尺度电活动，但数字采样精度、滤波及特征窗共同限制实际时间分辨率。例如 256 Hz 采样的样本间隔为约 3.906 ms；IFCN 与 ILAE 的 2023 年指南将 256 Hz 列为常规和睡眠临床 EEG 的最低采样建议。这一具体标准不是所有 BCI 或高频研究的最低充分条件，所需带宽和采样率须根据任务确定。(Peltola et al., 2023, Clin Neurophysiol)

空间表征包括头皮电位拓扑、多通道频谱模式及模型估计的源分布。电极数量、排列、参考及头模型影响可辨别性。高密度 EEG 可以改善空间采样和源估计条件，但不能消除逆问题的非唯一性。(Michel & Brunet, 2019, Front Neurol)

## 观测条件与干扰因素

### 电极及记录配置

国际 10–20 系统及其扩展使用头部解剖标志与比例距离定义电极位置；位置标签（如 C3、C4、Pz、Oz）代表头皮记录位置，不是精确皮层源坐标。记录可采用湿电极、干电极等配置，应注明电极接触、参考及地电极、通道排列、采样率、滤波和阻抗或其他质量指标。地电极的电气功能取决于放大器设计，不一定是每个 EEG 通道的参考端。(Seeck et al., 2017, Clin Neurophysiol; Peltola et al., 2023, Clin Neurophysiol; McFarland & Wolpaw, 2017, Curr Opin Biomed Eng)

| 干扰因素 | 影响及控制边界 |
| --- | --- |
| 眼球运动、眨眼及眼电（EOG） | 低频大幅变化及扫视相关快速成分；可能与视觉选择类别共同变化。 |
| 面部、颈部、头皮肌电（EMG） | 宽带活动可混入 β、γ 等频带，尤其影响高频分析。 |
| 心电、脉搏与呼吸 | 产生非脑源电信号、周期性变化或探头运动。 |
| 电极接触不良、出汗、导线移动 | 慢漂移、阶跃及宽带伪迹，干电极的运动条件需特别验证。 |
| 工频及设备干扰 | 窄带和谐波，可能影响特定刺激频率或频带。 |
| 觉醒、疲劳、用药及任务状态 | 改变真实脑电基线与任务相关活动，不一定属于伪迹。 |
| 参考、滤波、ICA 与空间滤波 | 改变信号秩、时间响应和空间表征；可能误去除真实神经成分。 |

(Kane et al., 2017, Clin Neurophysiol Pract; Peltola et al., 2023, Clin Neurophysiol; Muthukumaraswamy, 2013, Front Hum Neurosci; Pesaran et al., 2018, Nat Neurosci)

Whitham 等通过比较神经肌肉阻滞前后的头皮 EEG，在其研究条件下观察到 20 Hz 以上功率的显著差异，支持高频头皮 EEG 易受肌电污染。该证据不是说所有 20 Hz 以上成分均为肌电。对高频脑源主张，应有适当肌电监测、任务控制及其他支持证据。(Whitham et al., 2007, Clin Neurophysiol; Muthukumaraswamy, 2013, Front Hum Neurosci)

## 与脑机接口的关系

### 主要可利用信号表征

| 表征 | 信息及典型 BCI 任务 | 适用边界 |
| --- | --- | --- |
| 感觉运动节律（sensorimotor rhythm，SMR） | [[TBF-BCI/ZH/知识节点/概念与原理/神经表征与认知行为/运动执行\|运动执行]]、想象或训练产生的 μ/β 功率变化，可映射为选择或连续光标控制 | 依赖个体节律、训练及空间特征；不直接测量肌肉力或速度 |
| P300 等 ERP | 任务相关刺激诱发的时间锁定电位，用于字符或目标选择 | 潜伏期和幅值依任务变化；不是所有响应均固定在 300 ms |
| 稳态视觉诱发电位（steady-state visual evoked potential，SSVEP） | 周期性视觉刺激相关频率、谐波及相位特征，用于多目标选择 | 常见实现依赖视觉注视及注意；需区别眼电、视觉响应与用户选择 |
| 慢皮层电位（slow cortical potential，SCP） | 慢电位的自愿调节，可用于经训练的二元控制 | 容易受基线漂移及低频记录条件影响 |

(McFarland & Wolpaw, 2017, Curr Opin Biomed Eng; Farwell & Donchin, 1988, Electroencephalogr Clin Neurophysiol; Wolpaw & McFarland, 2004, PNAS; Chen et al., 2015, PNAS)

### 在线系统与性能解释

EEG BCI 将多通道电位转换为频谱、时域或空间特征，再由解码器估计目标标签或连续控制量。模型的正确分类率属于特定任务与数据划分下的结果。在线性能还取决于特征窗、反馈更新、状态识别、错误处理和用户适应。

Wolpaw 与 McFarland 2004 年通过中央感觉运动节律实现人体非侵入二维光标控制，证明 EEG 功率可支持连续控制任务；不能由此推断所有用户均可不经训练控制任意二维动作。

Chen 等 2015 年的 SSVEP 拼写研究以 40 个字符、0.5 s 刺激窗及个体校准模板进行目标识别，报告最高信息传输率 5.32 bit/s，在线拼写速度最高可达约 60 字符/min。该数值是特定刺激、选择及反馈系统下的报告上限，而非所有受试者平均表现、长期家庭有效速度或 EEG 固有带宽。(Wolpaw & McFarland, 2004, PNAS; Chen et al., 2015, PNAS)

### 独立脑源控制及转化评价

在研究目标明确为脑源控制时，须检查眼动、肌肉及任务相关外部信号能否解释分类表现。若任务需要视线选择，应如实注明眼动依赖，而非把所有视觉 BCI 描述为完全独立于眼动的通信。模型应在独立数据或在线任务中验证，并评估实际目标选择、误触发、使用负担和目标用户表现。(McFarland & Wolpaw, 2017, Curr Opin Biomed Eng; Chen et al., 2015, PNAS)

## 关键研究与证据

| 研究 | 对象与条件 | 主要支持及边界 |
| --- | --- | --- |
| (Farwell & Donchin, 1988, Electroencephalogr Clin Neurophysiol) | 人体 P300 目标选择与字符通信范式 | 证明任务相关 ERP 可用于计算机通信；不是自由语义读取。 |
| (Wolpaw & McFarland, 2004, PNAS) | 人体中央感觉运动节律与二维光标闭环 | 非侵入连续控制可行性；训练及个体差异重要。 |
| (Whitham et al., 2007, Clin Neurophysiol) | 神经肌肉阻滞前后 EEG 比较 | 高于 20 Hz 的肌电污染证据；不能普遍排除脑源高频。 |
| (Chen et al., 2015, PNAS) | 人体 40 目标 SSVEP 拼写、0.5 s 刺激、个体校准 | 最高 5.32 bit/s 与约 60 字符/min；范式及系统依赖。 |
| (Michel & Brunet, 2019, Front Neurol) | EEG 源成像方法综述 | 头模型、导场及逆解的必要条件；不是电极直接测得的源定位。 |
| (Peltola et al., 2023, Clin Neurophysiol) | IFCN/ILAE 常规及睡眠 EEG 临床记录指南 | 记录质量与最低采样标准；不能作为所有 BCI 的通用充分标准。 |

## 适用限制与解释边界

- EEG 是参考依赖的群体电位信号，不直接测得单神经元放电、突触输入或绝对局部电流密度。
- 头皮空间分布与脑内源不一一对应；高密度采集也不能消除模型依赖。
- ERP、频带功率、相干性及分类标签属于不同派生表征；统计相关不能直接证明神经连接或因果关系。
- 眼动、肌电及任务伴随活动可能携带类别信息；成功解码不能自动证明使用了目标脑源。
- 实验室分类与闭环可行性不等于长期独立使用、患者功能获益或所有人群的临床有效性。

(Buzsáki et al., 2012, Nat Rev Neurosci; Michel & Brunet, 2019, Front Neurol; Muthukumaraswamy, 2013, Front Hum Neurosci; McFarland & Wolpaw, 2017, Curr Opin Biomed Eng)

## 关键文献与资料

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| Buzsáki et al., 2012, Nat Rev Neurosci | Buzsáki、Anastassiou、Koch（2012）. The origin of extracellular fields and currents — EEG, ECoG, LFP and spikes. | Nat Rev Neurosci 13:407–420 | https://doi.org/10.1038/nrn3241 | 综述 | 期刊页面摘要及正文摘录；细胞外电流的多重来源、体积传导与不同记录尺度。 |
| Pesaran et al., 2018, Nat Neurosci | Pesaran 等（2018）. Investigating large-scale brain dynamics using field potential recordings: analysis and interpretation. | Nat Neurosci 21:903–919 | https://doi.org/10.1038/s41593-018-0171-8 | 方法学综述 | 期刊摘要及正文摘录；场电位分析和推断边界。 |
| Kane et al., 2017, Clin Neurophysiol Pract | Kane 等（2017）. A revised glossary of terms most commonly used by clinical electroencephalographers and updated proposal for the report format of the EEG findings. Revision 2017. | Clin Neurophysiol Pract 2:170–185 | https://pmc.ncbi.nlm.nih.gov/articles/PMC6123891/ | 术语与报告规范 | 公开正文摘录；频带、幅度及伪迹术语；存在后续勘误，未依赖勘误涉及的具体条文。 |
| Michel & Brunet, 2019, Front Neurol | Michel & Brunet（2019）. EEG Source Imaging: A Practical Review of the Analysis Steps. | Front Neurol 10:325 | https://doi.org/10.3389/fneur.2019.00325 | 综述 | 期刊正文摘录及摘要；头模型、导场、逆解及空间解释。 |
| McFarland & Wolpaw, 2017, Curr Opin Biomed Eng | McFarland & Wolpaw（2017）. EEG-based brain-computer interfaces. | Curr Opin Biomed Eng | https://doi.org/10.1016/j.cobme.2017.11.004 | 综述 | 摘要及 PMC 正文摘录；主要 BCI 范式、在线适应及记录条件。 |
| Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol | Pfurtscheller & Lopes da Silva（1999）. Event-related EEG/MEG synchronization and desynchronization: basic principles. | Clin Neurophysiol 110:1842–1857 | https://pubmed.ncbi.nlm.nih.gov/10576479/ | 综述 | 摘要及出版正文摘录；ERD/ERS 与 ERP 的区别。 |
| Muthukumaraswamy, 2013, Front Hum Neurosci | Muthukumaraswamy（2013）. High-frequency brain activity and muscle artifacts in MEG/EEG: a review and recommendations. | Front Hum Neurosci | https://pmc.ncbi.nlm.nih.gov/articles/PMC3625857/ | 综述 | 公开正文摘录；肌电与高频脑电频谱重叠。 |
| Whitham et al., 2007, Clin Neurophysiol | Whitham 等（2007）. Scalp electrical recording during paralysis: quantitative evidence that EEG frequencies above 20 Hz are contaminated by EMG. | Clin Neurophysiol 118:1877–1888 | https://pubmed.ncbi.nlm.nih.gov/17574912/ | 原始研究 | PubMed 摘要及出版页面摘录；阻滞前后高频差异，非全部高频均为肌电。 |
| Seeck et al., 2017, Clin Neurophysiol | Seeck 等（2017）. The standardized EEG electrode array of the IFCN. | Clin Neurophysiol 128:2070–2077 | https://www.sciencedirect.com/science/article/pii/S1388245717304832 | 专业指南 | 出版摘要；标准化电极定位与命名。 |
| Peltola et al., 2023, Clin Neurophysiol | Peltola 等（2023）. Routine and sleep EEG: Minimum recording standards of the International Federation of Clinical Neurophysiology and the International League Against Epilepsy. | Clin Neurophysiol 147:108–120 | https://doi.org/10.1016/j.clinph.2023.01.002 | 专业指南 | 摘要及期刊表格摘录；256 Hz 最低建议，仅适用于该指南范围。 |
| Farwell & Donchin, 1988, Electroencephalogr Clin Neurophysiol | Farwell & Donchin（1988）. Talking off the top of your head: toward a mental prosthesis utilizing event-related brain potentials. | Electroencephalogr Clin Neurophysiol 70 | https://pubmed.ncbi.nlm.nih.gov/2461285/ | 原始研究 | PubMed 及期刊摘要；P300 通信范式。 |
| Wolpaw & McFarland, 2004, PNAS | Wolpaw & McFarland（2004）. Control of a two-dimensional movement signal by a noninvasive brain-computer interface in humans. | PNAS 101:17849–17854 | https://pubmed.ncbi.nlm.nih.gov/15585584/ | 原始研究 | PubMed 摘要及 PMC 正文摘录；二维闭环控制。 |
| Chen et al., 2015, PNAS | Chen 等（2015）. High-speed spelling with a noninvasive brain-computer interface. | PNAS 112:E6058–E6067 | https://pubmed.ncbi.nlm.nih.gov/26483479/ | 原始研究 | PubMed 摘要及 PMC 正文摘录；40 目标、0.5 s 刺激及报告最高性能。 |
