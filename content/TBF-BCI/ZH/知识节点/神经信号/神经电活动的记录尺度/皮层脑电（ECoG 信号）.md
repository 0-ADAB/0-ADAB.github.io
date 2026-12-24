---
publish: true
type: signal
title: 皮层脑电（ECoG 信号）
description: 说明皮层表面电位的神经电流来源、硬膜位置、频谱和空间表征，以及运动、言语与长期家庭通信 BCI 证据。
aliases:
- ECoG
- Electrocorticographic signal
- 皮层脑电信号
- 皮层电图信号
review_status: needs_review
agent: GPT-6.2
---

# 皮层脑电（ECoG 信号）

> **一句话定义：** 皮层脑电信号（electrocorticographic signal，ECoG signal）是置于大脑皮层表面附近的电极相对于参考端记录的细胞外电位差，由神经群体跨膜电流及组织体积传导形成，可表征皮层活动的连续波形、诱发响应和频谱变化，而非直接测量单神经元膜电位或放电。(Buzsáki et al., 2012, Nat Rev Neurosci; Branco et al., 2023, Eur J Neurosci)

## 快速理解

ECoG 将电极布置在颅骨以内、皮层表面附近，通常不以穿入皮层组织为记录前提。相比头皮脑电，记录位置更接近皮层电流源，减少颅骨等组织引起的衰减与空间混合，因此在适当条件下可以获得较细致的皮层活动分布及较高频率的任务相关特征。运动、感觉和言语任务均可引起 ECoG 的时空频谱变化；这些变化能够用于 BCI 解码，但不等同于动作电位计数或直接读取任意语义。(Branco et al., 2023, Eur J Neurosci; Miller et al., 2014, NeuroImage; Metzger et al., 2023, Nature)

## 信号来源与形成机制

### 皮层电流源与表面电位

突触电流、主动膜电流、动作电位及其后电位等共同产生细胞外电场。皮层锥体细胞的几何排列及群体活动的时空组织影响净场电势。皮层表面电极接收不同深度、方向和空间分布的电流源贡献，不专属于某一皮层层次或一种神经元类型。ECoG 与组织内 LFP、头皮 EEG 共享基本的电生理来源，但记录边界、空间敏感性及电极几何不同。(Buzsáki et al., 2012, Nat Rev Neurosci; Dubey & Ray, 2019, J Neurosci)

可将通道 $k$ 的测量写为

$$
v_k(t)=\int_{A_k}w_k(\mathbf r)\phi(\mathbf r,t)dA-v_{\mathrm{ref}}(t)+\epsilon_k(t)
$$

其中 $\phi$ 为皮层附近电位（V），$A_k$ 为接触点对应面积（m²），$w_k$ 为归一化空间权重（m⁻²），$v_{\mathrm{ref}}$ 为参考端电压，$\epsilon_k$ 为噪声。该式是用于说明面积平均及参考依赖的简化观测模型；真实电极界面、组织电导、记录链频率响应及体积传导需要更完整的前向模型。由单通道幅值不能唯一求出其下方的神经元放电率或电流源位置。(Buzsáki et al., 2012, Nat Rev Neurosci; Pesaran et al., 2018, Nat Neurosci)

### 硬膜下与硬膜外记录

| 记录形式 | 电极位置及信号边界 |
| --- | --- |
| 硬膜下 ECoG（subdural ECoG） | 位于硬脑膜下、皮层表面附近；常用片状或条状电极。 |
| 硬膜外 ECoG（epidural ECoG） | 位于硬脑膜外侧，仍在颅骨以内；硬膜及电极与脑组织的距离影响幅值和空间敏感性。 |
| 微型皮层脑电（micro-ECoG，μECoG） | 使用较小接触点及较密集排列的表面电极；名称不能替代实际直径、间距与覆盖面积的说明。 |

(Branco et al., 2023, Eur J Neurosci)

本节点包含硬膜下与硬膜外皮层表面记录，但在陈述性能时分别注明。经手术置入硬膜外电极仍属于侵入性记录，不能因电极未穿入脑实质而称为无创。立体定向脑电（stereo-EEG，SEEG）以深部电极记录为特征，属于相邻颅内电生理观测，而非本节点的皮层表面记录定义。

## 信号特征与表征

### 幅值与频谱

直接电压通常以 μV 或 mV 表示；幅值应明确峰峰值、RMS 或具体诱发成分，并注明参考、频带及测量条件。相较头皮 EEG，ECoG 通常具备更有利的信噪比及高频记录条件，但并无跨电极、硬膜位置、任务和频带通用的倍数关系。(Branco et al., 2023, Eur J Neurosci)

常用特征包括：

- 低频连续电位及事件相关电位，表征任务相关的缓慢或时间锁定变化。
- μ、β 等节律功率及事件相关去同步/同步（ERD/ERS）。
- 高频宽带活动（high-frequency broadband activity，HFB）或常称高伽马活动（high-gamma activity，HGA），在多个感觉、运动、语言任务中携带局部活动相关信息。
- 多通道时频模式、空间功率分布及相位关系，均依赖参考及处理方法。

(Miller et al., 2014, NeuroImage; Metzger et al., 2023, Nature; Pesaran et al., 2018, Nat Neurosci)

### 高频宽带与窄带伽马的区别

谱峰代表特定频率附近的相对能量集中；宽带变化则表现为较宽频段内谱背景的改变。对某一频段（如 70–150 Hz）积分得到的 HGA 特征可能含有两者贡献，不能仅因名称含 gamma 即认定存在该频率的同步振荡。

定义单边功率谱密度 $S_{vv}(t,f)$，单位为 V²/Hz，则频带功率

$$
P_B(t)=\int_{f_1}^{f_2}S_{vv}(t,f)\,df
$$

单位为 V²。对于指定参考功率 $P_{B,0}>0$，可用 $10\log_{10}(P_B/P_{B,0})$ 表示相对 dB 变化。若使用对数功率标准化或频带平均而非积分，需说明各自的计算定义。

Miller 等对人类视觉、运动和语言数据的再分析发现，宽带谱变化随任务参与而改变，与局部神经群体非同步放电整合模型相容。该研究支持宽带变化作为局部功能指标，但未建立对所有脑区和个体通用的高伽马功率—绝对放电率转换关系。(Miller et al., 2014, NeuroImage)

### 时间与空间尺度

ECoG 的电生理观测没有血流动力学转换造成的秒级生理延迟。实际响应定位精度取决于采样、滤波、时频分析窗及事件同步；例如 Miller 等报告宽带变化在其多个任务分析中与行为状态在 20–50 ms 尺度上共同变化，该量不等于所有 ECoG 解码器的延迟。(Miller et al., 2014, NeuroImage)

空间分辨率应区分接触点直径、接触点间距、电场敏感范围及经任务验证的功能可分辨尺度。增加通道密度可以改善空间采样，但不会自动产生同等尺度的独立神经源。

- Dubey 与 Ray 在清醒行为猴中使用混合微电极与宏电极阵列，报告其 ECoG 感受野空间分布的估计标准差约 1.5 mm，约两倍标准差为 3 mm；宏电极直径为 2.3 mm。该数值依赖该研究的视觉反应模型和测量配置。
- Muller 等在人类言语皮层研究中发现，30–150 Hz 的包络和相位共享程度在其最小 4 mm 接触点间距下已明显下降，提示更密集阵列可能获得额外的高频空间信息。该结果不能解释为所有皮层区域统一具备 4 mm 定位精度。

(Dubey & Ray, 2019, J Neurosci; Muller et al., 2016, J Neural Eng)

## 观测条件与干扰因素

应记录电极硬膜位置、接触点结构及间距、实际覆盖区、参考方式、采样带宽、坏通道、滤波及行为同步。影像与电极配准用于描述解剖位置，但电极标记并不直接证明信号只来自其下方组织。(Branco et al., 2023, Eur J Neurosci; Muller et al., 2016, J Neural Eng)

| 因素 | 影响及控制边界 |
| --- | --- |
| 公共参考及体积传导 | 多通道共同信号、空间混合或假连接；重参考会改变信号定义。 |
| 电极接触、界面与长期组织变化 | 影响幅值、噪声、阻抗及跨会话特征。 |
| 工频、谐波与设备干扰 | 高频带中可能含窄带干扰；陷波处理需考虑有效频带。 |
| 运动、肌肉、眼动及设备微动 | 即使电极位于颅内，仍需检查非神经来源及任务伴随伪迹。 |
| 电刺激 | 可产生大幅电压、放大器饱和及恢复时间；记录与刺激并用时需独立评价。 |
| 癫痫活动、病变、药物与觉醒状态 | 改变真实神经活动及基线；临床研究数据不自动代表健康人或其他患者。 |
| 平均参考、双极参考、滤波与归一化 | 改变空间敏感性、频谱及特征统计，可能去除真实信号。 |

(Pesaran et al., 2018, Nat Neurosci; Branco et al., 2023, Eur J Neurosci; Vansteensel et al., 2024, N Engl J Med)

在手术临床场景中，电极覆盖常由临床需要决定，不能以无响应推断未覆盖脑区没有相关活动。手术风险、感染、长期植入界面安全及器件可靠性须按系统与临床研究评价，不是由信号幅值或解码准确率决定。

## 与脑机接口的关系

### 运动及离散选择

低频电位、节律功率及 HGA 可用于识别运动准备、[[TBF-BCI/ZH/知识节点/概念与原理/神经表征与认知行为/尝试运动|尝试运动]]、运动想象及其他经校准的任务状态。Leuthardt 等在四名接受临床皮层电极记录的患者中利用运动和言语想象相关信号完成一维二元闭环任务，训练时间为 3–24 min，报告任务成功率 74%–100%。这是该样本与任务的控制结果，不是任意运动的解码准确率，也不能用于估计所有患者训练时间。(Leuthardt et al., 2004, J Neural Eng)

### 言语神经假体

Metzger 等 2023 年使用高密度 ECoG 记录一名因脑干卒中导致严重瘫痪及无法清晰发声的参与者的尝试言语活动，从 253 个记录电极提取 70–150 Hz HGA 与 0.3–17 Hz 低频特征，建立文本、声音及虚拟面部输出。其 1,024 词词汇条件下的实时文本解码中位速度约 78 words/min，中位词错误率（word error rate，WER）为 25%。

WER 定义为 $(S+D+I)/N$，其中 $S,D,I$ 为替换、删除、插入的词数，$N$ 为参考文本词数。该结果属于完整神经解码及语言模型系统的表现，不是 ECoG 信号本身的固有信息传输率。需区分实时评价与扩大词汇的离线分析，也不能将尝试言语解码等同于无任务约束的思想读取。(Metzger et al., 2023, Nature)

### 长期家庭通信

Vansteensel 等 2016 年报告一名肌萎缩侧索硬化（amyotrophic lateral sclerosis，ALS）患者使用完全植入式 ECoG BCI 进行家庭通信。2024 年对同一病例的随访显示，该系统植入后可用超过七年，后期性能出现下降，可能涉及疾病进展及信号变化等因素。这一纵向病例支持长期真实环境使用的可能性，同时不能推定所有 ALS 患者或 ECoG 设备均可获得七年使用寿命。(Vansteensel et al., 2016, N Engl J Med; Vansteensel et al., 2024, N Engl J Med)

## 关键研究与证据

| 研究 | 对象、记录与任务 | 结果与边界 |
| --- | --- | --- |
| (Leuthardt et al., 2004, J Neural Eng) | 四名临床颅内记录患者，运动或言语想象，一维二元闭环 | 3–24 min 训练，成功率 74%–100%；小样本，非长期家庭研究。 |
| (Miller et al., 2014, NeuroImage) | 人体视觉、运动和言语 ECoG 数据再分析 | 分离宽带变化和节律性功率变化；局部功能相关，不是绝对放电率测量。 |
| (Muller et al., 2016, J Neural Eng) | 人体言语皮层，高密度阵列，频带相关性空间分析 | 4 mm 间距仍存在高频空间差异；不等于普遍定位精度。 |
| (Dubey & Ray, 2019, J Neurosci) | 清醒猴视觉皮层，混合电极同时测量 ECoG、LFP 与 MUA | 在该条件下估计 ECoG 的毫米尺度局部敏感性；受感受野模型约束。 |
| (Vansteensel et al., 2016, N Engl J Med) | 一名 ALS 患者，完全植入式表面电极，家庭通信 | 支持自主通信可行性；单病例。 |
| (Metzger et al., 2023, Nature) | 一名严重瘫痪参与者，253 个电极，尝试言语 | 实时文本中位约 78 words/min、25% WER；系统条件及词汇受限定。 |
| (Vansteensel et al., 2024, N Engl J Med) | 2016 年同一 ALS 病例的长期随访 | 植入后功能超过七年，后期下降；不是独立重复或群体疗效研究。 |

## 适用限制与解释边界

- ECoG 为群体电场观测，不直接给出单细胞放电时刻、细胞类型或层特异性膜电位。
- 高频功率可关联局部活动，却不是必然的窄带同步振荡或绝对放电率。
- 记录位置和高密度电极不消除体积传导、源混合或覆盖偏差；未记录区域不能据此判断活动状态。
- 实时解码表现同时依赖任务、训练、模型、语言先验及反馈；不等于原始信号的固有属性。
- 单病例长期应用具有实际使用证据价值，但临床安全性、总体有效性和适用人群仍需相应研究。

(Buzsáki et al., 2012, Nat Rev Neurosci; Miller et al., 2014, NeuroImage; Branco et al., 2023, Eur J Neurosci; Metzger et al., 2023, Nature; Vansteensel et al., 2024, N Engl J Med)

## 关键文献与资料

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| Buzsáki et al., 2012, Nat Rev Neurosci | Buzsáki、Anastassiou、Koch（2012）. The origin of extracellular fields and currents — EEG, ECoG, LFP and spikes. | Nat Rev Neurosci 13:407–420 | https://doi.org/10.1038/nrn3241 | 综述 | 期刊页面摘要及正文摘录；细胞外电流的多重来源、体积传导与不同记录尺度。 |
| Pesaran et al., 2018, Nat Neurosci | Pesaran 等（2018）. Investigating large-scale brain dynamics using field potential recordings: analysis and interpretation. | Nat Neurosci 21:903–919 | https://doi.org/10.1038/s41593-018-0171-8 | 方法学综述 | 期刊摘要及正文摘录；场电位分析和推断边界。 |
| Branco et al., 2023, Eur J Neurosci | Branco 等（2023）. Nine decades of electrocorticography: A comparison between epidural and subdural recordings. | Eur J Neurosci | https://doi.org/10.1111/ejn.15941 | 综述 | 出版摘要与正文摘录；硬膜位置、记录差异及长期应用边界。 |
| Miller et al., 2014, NeuroImage | Miller 等（2014；2013 在线）. Broadband changes in the cortical surface potential track activation of functionally diverse neuronal populations. | NeuroImage 85:711–720 | https://doi.org/10.1016/j.neuroimage.2013.08.070 | 综述与再分析 | PubMed 摘要、图 1、图 5–6 图注；宽带与节律变化的区分。 |
| Dubey & Ray, 2019, J Neurosci | Dubey & Ray（2019）. Cortical Electrocorticogram (ECoG) Is a Local Signal. | J Neurosci | https://pubmed.ncbi.nlm.nih.gov/30914446/ | 原始研究 | 摘要及 PMC 正文摘录；清醒猴混合阵列与感受野空间尺度。 |
| Muller et al., 2016, J Neural Eng | Muller 等（2016）. Spatial resolution dependence on spectral frequency in human speech cortex electrocorticography. | J Neural Eng 13:056013 | https://doi.org/10.1088/1741-2560/13/5/056013 | 原始研究 | 摘要及 PMC 正文摘录；4 mm 间距、高频共享程度。 |
| Leuthardt et al., 2004, J Neural Eng | Leuthardt 等（2004）. A brain-computer interface using electrocorticographic signals in humans. | J Neural Eng 1:63–71 | https://doi.org/10.1088/1741-2560/1/2/001 | 原始研究 | 出版摘要；四名患者、训练时间、二元闭环成功率。 |
| Metzger et al., 2023, Nature | Metzger 等（2023）. A high-performance neuroprosthesis for speech decoding and avatar control. | Nature 620:1037–1046 | https://doi.org/10.1038/s41586-023-06443-4 | 原始研究 | 摘要及期刊正文、PMC 方法摘录；实时文本表现、253 电极、频带及词汇条件。 |
| Vansteensel et al., 2016, N Engl J Med | Vansteensel 等（2016）. Fully Implanted Brain-Computer Interface in a Locked-In Patient with ALS. | N Engl J Med 375 | https://doi.org/10.1056/NEJMoa1608085 | 原始病例研究 | 摘要及期刊正文摘录；完全植入与家庭通信。 |
| Vansteensel et al., 2024, N Engl J Med | Vansteensel 等（2024）. Longevity of a Brain-Computer Interface for Amyotrophic Lateral Sclerosis. | N Engl J Med 391 | https://doi.org/10.1056/NEJMoa2314598 | 纵向病例研究 | 摘要及期刊正文摘录；原病例超过七年功能记录、后期下降及解释限制。 |
