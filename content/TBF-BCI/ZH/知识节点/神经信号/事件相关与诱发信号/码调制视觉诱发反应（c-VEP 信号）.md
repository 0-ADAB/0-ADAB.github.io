---
publish: true
type: signal
title: 码调制视觉诱发反应（c-VEP 信号）
description: 解释编码视觉刺激、序列相关性、重卷积响应模型、时序同步及模板解码与个体差异的 BCI 证据。
aliases:
- c-VEP
- cVEP
- Code-modulated visual evoked potential
- 码调制视觉诱发电位
review_status: needs_review
agent: GPT-6.2
---

# 码调制视觉诱发反应（c-VEP 信号）

> **一句话定义：** 码调制视觉诱发反应（code-modulated visual evoked potential，c-VEP）是视觉刺激按照预定编码序列改变时产生、与该序列的时间结构相关的群体电生理响应，通常通过头皮 EEG 观测，并依据其与目标编码所对应的响应模板之间的匹配关系识别目标。(Bin et al., 2011, J Neural Eng; Martínez-Cagigal et al., 2021, J Neural Eng)

## 快速理解

多个屏幕目标可以同时按照各自的编码序列改变亮度或其他视觉属性。用户观看某个目标时，视觉系统产生与其时间编码相关的电位变化。与常见频率编码 SSVEP 不同，c-VEP 通常不只依赖单个刺激频率，而是利用整个序列产生的时域响应结构。不同目标可以共享相同显示刷新率，却因编码不同而形成可区分的响应。EEG 波形不是视觉二进制序列的直接复制，神经响应的延迟、重叠、非线性及噪声会改变其形态。(Bin et al., 2011, J Neural Eng; Thielen et al., 2015, PLoS One)

## 信号来源与形成机制

### 视觉神经活动与编码刺激

视觉调制经视网膜及后续视觉通路引发跨膜电流相关的神经电活动。头皮电极观测这些群体活动经过体积传导形成的电位差。编码本身是实验控制变量，不是神经元的自然放电编码；c-VEP 的核心在于刺激序列与神经响应时间结构之间的可重复统计关系。

当视觉事件快速连续发生时，先前事件的电位尚未完全结束，后续事件即可引发新的活动。观测波形因而包含重叠响应；某些条件下可用线性叠加近似建模，但视觉适应、刺激历史、亮度、注意及神经非线性会限制这一近似。(Norcia et al., 2015, J Vis; Thielen et al., 2015, PLoS One)

### 编码定义与数学性质

设目标 $j$ 的二值刺激码为 $b_j[n]\in\{0,1\}$，$n=0,\ldots,L-1$。双极性表示 $c_j[n]=2b_j[n]-1$ 便于分析相关性。若每个码元持续 $T_b$ 秒，码元速率为 $R_b=1/T_b$（bit/s 或 symbols/s，二值条件下每码元一位），完整序列重复时码周期为

$$
T_c=LT_b=\frac{L}{R_b}.
$$

这里 $R_b$ 是**物理刺激码元速率**，不是用户 BCI 通信的比特率。对于重复序列，其基本重复频率 $1/T_c$ 也不是码元速率。

定义长度相同的双极性码的归一化循环互相关：

$$
R_{ij}[\ell]=\frac{1}{L}\sum_{n=0}^{L-1}c_i[n]c_j[(n+\ell)\bmod L].
$$

该量无量纲。低互相关有助于在理想条件下区分编码；但经过视觉系统响应函数及噪声影响后，EEG 模板的相关性不必与原始刺激码相同。

常用最大长度序列（maximum-length sequence，m-sequence）可由适当本原反馈多项式的 $m$ 阶线性反馈移位寄存器（linear feedback shift register，LFSR）生成，非全零初态下周期为 $L=2^m-1$。理想完整周期的双极性 m 序列循环自相关满足

$$
R_{ii}[\ell]=
\begin{cases}
1,&\ell=0\bmod L,\\
-1/L,&\text{其他循环移位}.
\end{cases}
$$

此为 m 序列的数学性质，不是 EEG 响应的实测相关性。Gold 码是另一类具有受约束互相关性质的编码集合，可用于给多个目标分配不同序列。不同码族及调制形式具有不同的频谱、连续亮暗长度和相关性结构，不能认为所有伪随机二进制码均具备 m 序列的理想性质。(Martínez-Cagigal et al., 2021, J Neural Eng; Thielen et al., 2015, PLoS One)

### 循环移位与独立码

经典 c-VEP 可为各目标使用同一码的不同循环移位：

$$
c_j[n]=c_0[(n-d_j)\bmod L].
$$

$d_j$ 为整数码元偏移。若视觉系统满足稳定的线性时不变响应、各目标的感受条件相近，并已进入周期响应阶段，则相应模板可近似由基本模板时间移位获得。然而视野位置、注意、显示相位、不同起始瞬态及刺激历史均可能破坏此关系，必须验证移位模板与真实目标响应的匹配程度。

另一种方案使用不同的编码序列，并从部分已知序列估计响应模型，再生成其他序列的预测模板。两种设计分别依赖移位等价性或模型泛化，而非必然为所有目标分别采集完整训练数据。(Bin et al., 2011, J Neural Eng; Thielen et al., 2015, PLoS One)

### 响应建模与重卷积（reconvolution）

设 $s_{j,q}[n]$ 是将目标 $j$ 的刺激序列映射到 EEG 采样时基后得到的事件指示序列，$q$ 表示事件类型（如短闪光与长闪光），事件发生时为 1，否则为 0。对通道 $k$ 的离散时间响应，一种模型为

$$
x_{k,j}[n]=\sum_q\sum_{u=0}^{D-1}s_{j,q}[n-u]h_{k,q}[u]+\epsilon_k[n].
$$

$D$ 为响应核长度（样本数），$h_{k,q}[u]$ 是该类刺激事件的估计电位响应（μV），$\epsilon$ 为残差（μV）。事件响应是有限刺激条件下的脉冲响应，不一定是物理意义上对理想 Dirac 冲激的响应。

令 $\mathbf M$ 为根据刺激事件及延迟构建的设计矩阵，$\mathbf h_k$ 为响应核拼接向量，则 $\mathbf x_k=\mathbf M\mathbf h_k+\boldsymbol\epsilon_k$。若设计矩阵具有适当秩和数值条件，可用伪逆估计 $\hat{\mathbf h}_k=\mathbf M^+\mathbf x_k$；加入正则化时，一种标准形式为

$$
\hat{\mathbf h}_k=
(\mathbf M^\top\mathbf M+\lambda\mathbf I)^{-1}
\mathbf M^\top\mathbf x_k.
$$

$\lambda\ge0$ 为与设计矩阵尺度一致的正则化参数，须在训练数据上选择，不能用测试结果反向调参。新序列的预测模板为 $\hat{\mathbf x}_{k,j}=\mathbf M_j\hat{\mathbf h}_k$。以上为基于已发表线性模型的数学表述及常见正则化扩展，不意味着原论文所有实现均采用该正则化。

Thielen 等 2015 年利用短、长两种闪光响应构造未见序列的模板，研究报告模型平均解释约 50% 的响应方差。这支持一定程度的线性可预测性，也说明仍存在大量未解释变化；不能将视觉系统整体视作严格线性系统。(Thielen et al., 2015, PLoS One)

## 信号特征与表征

### 幅值及匹配指标

直接信号以 μV 表示。按完整编码周期或指定子窗进行时间对齐后，可以估计平均响应模板、峰峰值、RMS、频谱及空间滤波分量。模板的振幅受刺激与个体条件影响；不存在一个通用的 c-VEP 幅值阈值可判定用户意图。

设 $\mathbf x$ 为经过相同预处理的一维观测时间序列，$\mathbf t_j$ 为目标 $j$ 的模板。一种常见匹配得分为皮尔逊相关系数：

$$
\rho_j=
\frac{\sum_n(x_n-\bar x)(t_{j,n}-\bar t_j)}
{\sqrt{\sum_n(x_n-\bar x)^2\sum_n(t_{j,n}-\bar t_j)^2}}.
$$

分母非零时 $\rho_j$ 无量纲，范围 −1 至 1。选取最大匹配得分的目标需要额外的决策规则；分数不等于已校准的目标概率。多通道版本可以联合空间滤波或典型相关分析，但必须维持训练、测试的同步及预处理一致性。(Thielen et al., 2015, PLoS One)

### 时间、频谱与码周期

若屏幕以 $F_r$ Hz 刷新，每个码元占 $q$ 个完整刷新帧，则理想 $R_b=F_r/q$。例如仅作数学说明：长度 63 的序列，每码元一帧、60 Hz 刷新时，周期为 1.05 s。此例不指定某项研究的真实配置，也不提供刺激安全保证。

Thielen 等 2015 年研究使用 120 Hz 显示和长度 126 位的调制 Gold 码，周期为 1.05 s；其中短、长亮脉冲分别约 8.3 和 16.6 ms。实验通过光传感器校验显示时序。上述参数是特定刺激实现，码元或亮脉冲持续时间不等于神经反应潜伏期或解码决策时长。(Thielen et al., 2015, PLoS One)

重复码形成周期为 $T_c$ 的刺激，因此理想稳定响应可以具有间隔为 $1/T_c$ 的离散谱线。宽带伪随机刺激也可形成跨多个频段分布的响应；c-VEP 并非没有频谱结构，而是通常需要利用不同于单频检测的序列结构。码长度增加可以提供更多编码自由度，但也可能延长完整周期或训练成本；部分周期识别的可行性取决于实际模板分离及信噪比。

### 空间尺度和数据层次

枕部、顶枕部通道常用于视觉响应的空间滤波。不同目标位置可引起不同的视网膜拓扑响应，因此不能假定任意位置的响应仅是同一波形时间移位。电极空间模式与神经源坐标不是同一对象。(Norcia et al., 2015, J Vis; Martínez-Cagigal et al., 2021, J Neural Eng)

| 数据层次 | 含义与单位 |
| --- | --- |
| 刺激码及实际光学轨迹 | 码元无量纲；光强、亮度等使用相应光度单位；不属于神经读数。 |
| EEG 连续电压 | μV；视觉响应与背景活动混合。 |
| 周期平均或预测模板 | μV；基于多次响应或模型产生的预期波形。 |
| 相关及分类评分 | 通常无量纲；依赖模板、空间滤波及窗口。 |
| 选择标签、指令及 ITR | 系统推断与应用评价；不能视为原始神经信息的直接读数。 |

## 观测条件与干扰因素

### 刺激码与采集同步

需记录实际码序列、码元速率、循环起点、目标与码的映射、显示刷新率、亮度、观看距离、刺激区域、EEG 采样率与记录参考。仅有随机数种子不一定足以复现实际编码，还需生成规则、寄存器初态、码元映射、移位方向及版本。

显示命令时间不等于实际亮度改变时刻。刷新不同步、掉帧、显示器的上升下降响应及帧缓冲都会改变刺激的时间结构。对于依赖相位和模板的 c-VEP，光学时序校验尤其重要。应区分固定延迟（可在模板中补偿）与随机时间抖动（可能破坏试次对齐）。

| 因素 | 对信号的影响及控制边界 |
| --- | --- |
| 眼动、眨眼、目标偏心度 | 改变视觉输入或混入眼电；注视与隐性注意条件须分开验证。 |
| 多目标刺激的空间干扰 | 非目标响应可能叠加，降低编码模板区分度。 |
| 视觉适应、注意及疲劳 | 改变响应强度和时程；训练模板未必跨时段保持。 |
| 码间互相关及神经响应重叠 | 刺激码可分不代表 EEG 模板可分，应实际测量模板混淆。 |
| 刷新延迟、掉帧和电气串扰 | 改变编码相位或形成非神经源同步响应；需核查实际光学序列。 |
| 重参考、滤波和空间投影 | 改变时序幅相及数据秩，可能去除有用信号；记录因果性和延迟。 |
| 校准与测试重叠 | 共享同一试次、重复周期或数据片段可使性能高估；宜按独立试次、会话或人划分。 |

(Thielen et al., 2015, PLoS One; Martínez-Cagigal et al., 2021, J Neural Eng)

### 个体差异及视觉安全

Thielen 2025 年离线比较五类编码（m 序列、de Bruijn、Golay、Gold 及 Gold 码集合）的原始与调制形式，共十种刺激条件，发现即便准确率接近上限，受试者间选择速度仍有明显差异；个体化码选择有益，而某些调制形式降低舒适度。该结果不支持“c-VEP 对所有用户同样高效”的判断，也不能把离线比较直接作为长期使用的耐受性证据。(Thielen, 2025, Biomed Phys Eng Express)

c-VEP 的伪随机性质不消除视觉刺激风险。编码可能包含不同闪烁时间结构及较宽频谱；风险还取决于亮度、对比度、刺激面积、图案及个体易感性。2026 年视觉诱发发作专家共识可为筛查和刺激风险评估提供依据，但不是 c-VEP 特定配置的安全验证。不能仅凭刺激码速率或闪烁不明显而宣称安全。(Epilepsy Foundation Working Group, 2026, Epilepsia)

## 与脑机接口的关系

### 目标识别与模板校准

c-VEP 的典型应用是视觉拼写或菜单选择：各目标由不同编码标记，在线 EEG 与目标响应模板进行匹配，输出当前最有证据的候选。在已知刺激时基下，模板可以由目标专属试次平均获得，也可以由基本模板移位或由响应模型生成。

Bin 等 2011 年在五名受试者中验证 32 目标、时间移位二进制伪随机序列的在线系统，平均 ITR 为 108±12 bit/min，单人最高 123 bit/min。该数字属于论文报告的系统级指标，不能视为刺激码每秒信息量，也不能直接换算为患者自由拼写净速率。(Bin et al., 2011, J Neural Eng)

对于等先验 $M$ 个选择、正确率 $p$、错误在其他选项间均匀分配的简化信道，可用

$$
I=\log_2 M+p\log_2 p+(1-p)\log_2\frac{1-p}{M-1}
$$

描述每次选择信息量（bit/selection）；以连续极限处理零概率项。实际耗时 $T$ 秒时，$60I/T$ 得到 bit/min。必须明确是否包含提示、选择间隔、拒识、纠错和校准；实际语言通信与对称信道假设并不完全相同。

### 响应模型泛化与减少校准

Thielen 等 2015 年采用不同 Gold 码集合检验对未见序列的响应预测；12 名参与者在线使用 6×6 拼写矩阵，平均正确率约 86%，试次长 3.21 s，论文报告 ITR 为 48 bit/min。该研究直接支持模型预测模板可用于在线选择，但不意味着无需个体数据、所有用户均达到相同表现。(Thielen et al., 2015, PLoS One)

Thielen 等 2021 年进一步比较全部类别训练、部分数据、单类别训练和零训练编码模型，报告无需用户专门校准数据的在线拼写可行性。零训练（zero training）在此指不要求预先采集该用户专门的校准试次，并不意味着算法没有结构假设、没有预设刺激信息、也不需要适配记录条件。跨受试者、跨会话、不同视觉设备和目标人群的表现需分别验证。(Thielen et al., 2021, J Neural Eng)

对应的公开数据记录可用于复现离线研究。NEMAR 数据库版本 v1.0.5 说明包含 30 名健康参与者、8 个 EEG 通道、512 Hz 采样率的 c-VEP 数据；数据记录不是 30 人均参与零训练在线实验的证明。本节点未下载或复算原始数据。(NEMAR, v1.0.5, Thielen2021)

### 决策时长、拒识与注视依赖

在在线选择中可以累积模板匹配证据，并按预设条件提前停止。减少平均窗口长度有望提高选择速度，但低信噪比个体可能需要更长时间。应记录实际选择时长分布、准确率、无目标状态的误触发、拒识及重新选择成本。只报告达到某一准确率所需的理想窗长，不能替代真实在线净通信速度。

典型 c-VEP 拼写依赖用户获得充分视觉输入并关注目标。对不能控制眼球运动的用户，注视独立的隐性注意控制必须直接验证；不能从一般视觉目标选择实验推断可适用于完全闭锁状态。现有文献中的免校准、目标数量和高速选择证据与患者长期有效使用分别属于不同主张。(Martínez-Cagigal et al., 2021, J Neural Eng; Thielen et al., 2021, J Neural Eng)

## 关键研究与证据

| 研究 | 对象、记录与任务 | 结果及边界 |
| --- | --- | --- |
| (Bin et al., 2011, J Neural Eng) | 五人，32 个时间移位伪随机码目标 | 在线平均 ITR 108±12 bit/min，单人最高 123；特定系统。 |
| (Thielen et al., 2015, PLoS One) | 12 人，36 目标，调制 Gold 码、120 Hz 显示及重卷积模型 | 在线平均 86% 正确率、3.21 s 试次、48 bit/min；未见序列预测仍有残差。 |
| (Martínez-Cagigal et al., 2021, J Neural Eng) | 系统性文献综述纳入 70 项研究 | 整理多码、模板、应用及免校准证据；异质研究性能不能直接排序。 |
| (Thielen et al., 2021, J Neural Eng) | 编码模型及不同校准量，零训练在线拼写 | 证明特定方案减少校准可行性；不证明所有使用者均无需适配。 |
| (NEMAR, v1.0.5, Thielen2021) | 公开数据记录，30 人、8 通道、512 Hz | 可支持离线复现；未直接验证原始数据或在线子样本。 |
| (Thielen, 2025, Biomed Phys Eng Express) | 十种二值刺激条件的离线比较 | 发现效率个体差异、个体码选择价值与舒适度权衡；非长期临床使用研究。 |

## 适用限制与解释边界

- c-VEP 是编码视觉刺激的神经响应，而不是直接记录刺激序列本身；须排除显示同步的非神经源成分。
- 刺激码的数学自相关、互相关与 EEG 模板分离度不是同一量；模型的线性与时间不变性需要验证。
- 码元速率、码周期、神经响应潜伏期、选择时长与 ITR 不可相互替代。
- 免校准、高正确率及快速在线选择不证明注视独立性、所有人高效或跨设备无适配。
- 视觉刺激耐受、易感人群安全性及临床实际获益需独立证据，不应由解码结果推断。

(Norcia et al., 2015, J Vis; Martínez-Cagigal et al., 2021, J Neural Eng; Thielen, 2025, Biomed Phys Eng Express; Epilepsy Foundation Working Group, 2026, Epilepsia)

## 关键文献与资料

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| Norcia et al., 2015, J Vis | Norcia、Appelbaum、Ales、Cottereau、Rossion（2015）. The steady-state visual evoked potential in vision research: A review. | J Vis 15(6):4 | https://doi.org/10.1167/15.6.4 | 综述 | 期刊图示文字、摘要及正文索引摘录；频域、相位、谐波和周期刺激；PMC 打开时遇验证限制。 |
| Martínez-Cagigal et al., 2021, J Neural Eng | Martínez-Cagigal 等（2021）. Brain-computer interfaces based on code-modulated visual evoked potentials (c-VEP): a literature review. | J Neural Eng 18(6) | https://doi.org/10.1088/1741-2552/ac38cf | 系统性文献综述 | PubMed 完整摘要；70 项纳入研究、编码及识别技术范围；未逐项检查所有纳入研究。 |
| Epilepsy Foundation Working Group, 2026, Epilepsia | Epilepsy Foundation Working Group（2026）. Visually-provoked seizures: Consensus of the Epilepsy Foundation Working Group. | Epilepsia，2026 年 2 月期 | https://doi.org/10.1111/epi.18702 | 专家共识 | PubMed 摘要及期刊索引；视觉诱发发作风险，非 BCI 专用安全认证。 |
| Bin et al., 2011, J Neural Eng | Bin 等（2011）. A high-speed BCI based on code modulation VEP. | J Neural Eng 8:025015 | https://doi.org/10.1088/1741-2560/8/2/025015 | 原始研究 | PubMed 与出版商摘要索引；五人、32 目标、平均及最高 ITR；全文入口不可用。 |
| Thielen et al., 2015, PLoS One | Thielen、van den Broek、Farquhar、Desain（2015）. Broad-Band Visually Evoked Potentials: Re(con)volution in Brain-Computer Interfacing. | PLoS One 10:e0133797 | https://doi.org/10.1371/journal.pone.0133797 | 原始研究与方法 | 实际访问期刊摘要、Methods 的 Equipment、Stimuli、Reconvolution 及 Fig. 4–5 说明；线性模型、码周期及在线结果。 |
| Thielen et al., 2021, J Neural Eng | Thielen、Marsman、Farquhar、Desain（2021）. From full calibration to zero training for a code-modulated visual evoked potentials for brain-computer interface. | J Neural Eng 18:056007 | https://doi.org/10.1088/1741-2552/abecef | 原始研究 | 实际访问 PubMed 完整摘要；校准量与在线零训练证据；未独立核验全部性能表。 |
| NEMAR, v1.0.5, Thielen2021 | NEMAR（v1.0.5）. c-VEP dataset from Thielen et al. (2021). | NEMAR nm000214 | https://www.nemar.org/dataset/nm000214?v=v1.0.5 | 公开数据记录 | 数据目录索引及版本信息；参与者、通道与采样率另经 v1.0.4 记录交叉核对；未下载数据。核验日期 2026-12-08。 |
| Thielen, 2025, Biomed Phys Eng Express | Thielen（2025）. Addressing BCI inefficiency in c-VEP-based BCIs: A comprehensive study of neurophysiological predictors, binary stimulus sequences, and user comfort. | Biomed Phys Eng Express 11(4) | https://doi.org/10.1088/2057-1976/ade316 | 原始研究 | 实际访问 PubMed 完整摘要；十种码条件、效率差异及舒适度；离线结果。 |
