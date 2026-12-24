---
publish: true
type: signal
title: 稳态视觉诱发电位（SSVEP）
description: 描述周期视觉刺激形成的频率及相位锁定响应、谐波及定量模型、视觉刺激条件与脑机接口证据。
aliases:
- SSVEP
- Steady-state visual evoked potential
- 稳态视觉诱发反应
review_status: needs_review
agent: GPT-6.2
---

# 稳态视觉诱发电位（SSVEP）

> **一句话定义：** 稳态视觉诱发电位（steady-state visual evoked potential，SSVEP）是视觉系统受到持续周期性视觉调制时产生、与刺激周期具有稳定时间关系的群体电生理响应，通常在头皮 EEG 中表现为刺激相关频率及其谐波的幅值与相位结构。(Norcia et al., 2015, J Vis)

## 快速理解

当视觉刺激以规定频率重复变化时，视觉通路会产生与重复周期相关的电活动。不同目标采用不同频率或相位调制，用户注视或选择性注意其中一个目标时，相应 EEG 频谱及相位特征可用于识别目标。实际响应不必与屏幕亮度波形完全相同；刺激谐波、神经非线性、空间混合和背景活动均影响测量。(Norcia et al., 2015, J Vis; Chen et al., 2015, PNAS)

## 信号来源与形成机制

### 从周期刺激到神经电响应

周期性亮度变化、图案反转或其他视觉属性的周期调制，经视网膜和视觉通路引发相应的神经响应。头皮观测主要涉及视觉皮层相关群体电场，但不同空间及属性调制可以招募多个视觉处理区域。头皮枕部电位与某个刺激频率一致，不意味着已经确定唯一神经源。

在连续刺激中，初始瞬态反应之后可出现周期稳定的响应；“稳态”指重复周期及相关统计特征在一定时间范围内可描述，并非整个记录的幅度、相位与注意状态完全不变。(Norcia et al., 2015, J Vis)

### 周期、谐波与非线性

若输入周期为 $T_0$ 秒，基本重复频率为 $f_0=1/T_0$ Hz。在一段近似平稳的记录中，可将时间锁定响应表示为有限傅里叶级数：

$$
x_k(t)=\sum_{m=1}^{H}A_{km}\cos(2\pi m f_0t+\phi_{km})+u_k(t).
$$

$A_{km}$ 为通道 $k$ 第 $m$ 次谐波的峰幅（μV），$\phi_{km}$ 为相对指定刺激时间基准的相位（rad），$H$ 为建模的谐波数，$u_k$ 包含背景 EEG、未建模响应与噪声。该式用于描述周期锁定成分，不意味着所有视觉响应只包含这些频率。

正弦输入经理想线性时不变系统时只产生同频稳态输出。实际刺激波形本身可能含谐波，视觉系统非线性也可能产生新的谐波及多频刺激的互调成分。因而观察到 $2f_0$ 或 $3f_0$ 不能单独说明是哪一层神经机制产生的。图案反转若每个完整周期包含两个对称反转，响应可能主要出现在两倍完整周期频率；必须明确“频率”是每秒完整循环数还是反转次数。(Norcia et al., 2015, J Vis)

### 与相邻信号的区别

| 表征 | 形成条件和主要特征 |
| --- | --- |
| 瞬态视觉诱发电位（VEP） | 单次或较稀疏视觉事件引出的时间锁定波形。 |
| SSVEP | 重复周期刺激引起的频率、相位及谐波相关响应。 |
| 码调制 VEP（c-VEP） | 视觉刺激以编码序列变化，依据响应与码或预测模板的对应关系识别。 |
| P300 | 刺激评价及目标识别相关晚期 ERP；不是固定刺激频率的振荡。 |
| 自发 α 节律 | 不需指定周期视觉刺激即可存在；与刺激频带重合时可能混入 SSVEP。 |

(Norcia et al., 2015, J Vis; Martínez-Cagigal et al., 2021, J Neural Eng; Polich, 2007, Clin Neurophysiol)

SSVEP 与 c-VEP 不是物理上完全互斥的信号：周期重复的码同样产生离散频谱结构，区别主要在刺激编码及识别依据。

## 信号特征与表征

### 幅值、功率和相位

对均匀采样 $x[n]$（μV），$n=0,\ldots,N-1$，采样率 $f_s$（Hz），一种在整周期、矩形窗条件下的复幅值估计为

$$
Z(f)=\frac{2}{N}\sum_{n=0}^{N-1}x[n]\exp(-i2\pi fn/f_s).
$$

对于远离零频和奈奎斯特频率的单一整周期余弦，$|Z|$ 估计峰幅（μV），$\arg Z$ 为相位（rad），该余弦的平均平方功率为 $|Z|^2/2$（μV²）。非整周期、其他窗函数、频率漂移和混合成分会影响估计，需要采用相应归一化、谱估计或正余弦回归。功率谱密度的单位为 μV²/Hz，不能与峰幅或频带功率混用。

对不同试次的 $Z_i$，复平均 $\left|\sum_i Z_i/N\right|$ 可反映相位一致的响应；先取幅值再平均则也保留相位不一致的活动。两种运算回答不同问题。常见相位一致性指标为

$$
PLV=\left|\frac{1}{K}\sum_{i=1}^K e^{i\arg Z_i}\right|.
$$

$PLV$ 无量纲，范围 0–1；当单次幅值很低或相位估计不可靠时解释受限，有限样本也有偏差。

若系统仅表现为固定延迟 $\tau$，相位差近似 $\Delta\phi=-2\pi f\tau$（模 $2\pi$）。真实视觉通路具有频率依赖的响应及多个源，且相位包含显示和记录链延迟；单一频点的相位不能唯一确定神经传导时间。(Norcia et al., 2015, J Vis)

### 信噪比及频率分辨

一种谱线信噪比（signal-to-noise ratio，SNR）定义是

$$
SNR_{\mathrm{dB}}=10\log_{10}\frac{P(f_0)}{\frac1K\sum_{j=1}^{K}P(f_j)}.
$$

$f_j$ 为预定义邻近噪声频点，需避开其他刺激谱线及谐波，分子分母均采用相同单位和归一化。这是谱线相对背景的指标，不是分类正确率。若以幅度比表示，应采用相应的 $20\log_{10}$ 约定。

长度 $T=N/f_s$ 秒的记录，其离散傅里叶变换频点间隔为 $\Delta f=1/T$。例如 0.5 s 对应 2 Hz 的频点间隔；这并不等于模板或统计模型不能区分间距小于 2 Hz 的已知频率。零填充可以细化谱显示，不能增加观测时长携带的独立信息。较短数据窗中的频率、相位相关性和噪声限制仍须实际验证。(Chen et al., 2015, PNAS)

### 时间、频率及空间尺度

SSVEP 的可用频率范围依刺激显示、视觉系统及记录链而定。不能将某个数据集的频率区间当作生理带宽，也不能假定响应幅值在所有频率上相同。实际采样率须覆盖拟用谐波并留有抗混叠过渡带。

Wang 等 2017 年发布 35 名健康受试者的 64 通道基准数据，采用 40 个频率－相位联合编码目标，刺激频率 8–15.8 Hz、间距 0.2 Hz；每人六块、每块 40 次、每次刺激 5 s。该数据可用于统一实验条件下的离线识别比较，但 5 s 试次不是固定在线决策时长，也不代表患者及不同显示设备的表现。(Wang et al., 2017, IEEE Trans Neural Syst Rehabil Eng)

头皮枕部及顶枕区常用于视觉响应检测。电极覆盖、参考、空间滤波和目标位置决定多通道表征；响应头皮最大位置不是视觉皮层源坐标。(Norcia et al., 2015, J Vis)

## 观测条件与干扰因素

### 刺激实现与实际时间同步

应记录显示刷新率、亮度与对比度、目标尺寸和位置、观看距离、刺激方式、频率和相位编码、刺激时长及实际光学时间。以刷新率 $F_r$ 的数字显示为例，可通过逐帧亮度序列近似指定正弦调制，但实际亮度受像素响应、量化、屏幕伽马及掉帧影响。代码提交时刻不是实际光刺激出现时刻；涉及相位识别时宜通过光电传感或等效时间校验确认。

| 因素 | 影响及控制边界 |
| --- | --- |
| 注视、眼球运动、视野偏心度 | 改变视觉输入及响应强度；注视依赖不等于使用了眼电作为唯一分类线索。 |
| 注意、疲劳、适应 | 改变真实视觉反应与单次可用性，跨时段需要评价。 |
| 自发 α、肌电、眨眼及工频 | 可能混入刺激频带或谐波；需对照静息及非目标条件。 |
| 多目标空间和频率干扰 | 可出现非目标响应、谱线重叠与互调。 |
| 显示器、电气串扰及触发抖动 | 可能产生刺激同步的非神经电信号，不能仅凭谱线确认脑源。 |
| 窗长、滤波、重参考及模板选择 | 改变幅相、估计方差与在线延迟；训练和测试必须隔离。 |

(Norcia et al., 2015, J Vis; Chen et al., 2015, PNAS)

### 视觉耐受及安全

周期视觉刺激可能导致视觉不适、疲劳；对易感个体还存在视觉诱发发作风险。2026 年 Epilepsia 共识特别关注明亮闪光、10–20 Hz 闪烁、重复颜色闪光和部分图案等风险。该共识并不是特定 BCI 的安全认证。刺激风险还取决于亮度、视野大小、持续时间、图案及个体病史；不能仅根据频率较高、闪烁主观不可见或序列伪随机就宣称安全。实际人体验证需要伦理审查、适当筛查与停止标准。(Epilepsy Foundation Working Group, 2026, Epilepsia)

## 与脑机接口的关系

### 频率与相位编码

为各目标赋予指定频率和相位，记录用户观看目标时的多通道 EEG。可使用频谱峰值、谐波功率、典型相关分析（canonical correlation analysis，CCA）或个体模板识别目标。

设 $\mathbf X$ 为 $C\times N$ 的中心化 EEG，参考矩阵 $\mathbf Y_f$ 包含 $f,2f,\ldots,Hf$ 的正弦及余弦，大小为 $2H\times N$。标准 CCA 的目标为

$$
\rho_f=\max_{\mathbf a,\mathbf b}
\frac{\mathbf a^\top\mathbf X\mathbf Y_f^\top\mathbf b}
{\sqrt{(\mathbf a^\top\mathbf X\mathbf X^\top\mathbf a)
(\mathbf b^\top\mathbf Y_f\mathbf Y_f^\top\mathbf b)}}.
$$

相关系数无量纲；仅在分母非零、协方差估计适当时计算，短窗或高维时可能需要正则化。以最大 $\rho_f$ 识别候选频率是一种典型方法。(Lin et al., 2007, IEEE Trans Biomed Eng)

同一频率的正余弦参考张成相同二维空间，因此基本 CCA 不会因同时旋转参考相位而改变最优相关系数，不能单凭它区分仅有相位不同的目标。相位编码需利用时间锁定模板、额外相位约束或相关组合，并校准实际刺激和生理延迟。

### 高速选择的证据

Chen 等的研究将 40 个字符用频率－相位联合方式标记，使用 0.5 s 刺激和个体校准，报告最高 ITR 为 5.32 bit/s，文中给出的系统拼写速率为 60 字符/min。这是指定方案的报告性能，不是全部受试者平均净正确字符率，也不代表 SSVEP 的固有信息容量。完整选择周期还包含刺激以外时间；任务间比较应统一选择数、正确率、拒识、校准及纠错成本。(Chen et al., 2015, PNAS)

对等概率 $M$ 目标且错误在其他目标均匀分布的简化模型，每次选择的信息量为 $I=\log_2M+p\log_2p+(1-p)\log_2[(1-p)/(M-1)]$ bit，$p$ 为正确率。实际选择耗时 $T$ 秒时，$60I/T$ 为 bit/min；端点按连续极限取值。这个公式是基于对称信道假设的评价指标，不是脑源物理信息容量。

### 注视独立与异步控制

常规 SSVEP 拼写利用对目标的注视。隐性空间注意也可以调制视觉响应，但其成功条件、响应强度和控制性能需要独立评价。2017 年的注视独立混合 BCI 研究联合 P3、SSVEP 和 α 波段特征进行左右注意分类；该证据支持联合隐性注意表征，不能等同于任意多目标 SSVEP 系统均不依赖注视。(Egan et al., 2017, J Neural Eng)

连续实际使用还要求处理未选择状态。强制最大得分分类器会在无目标注意时也产生一个标签，因此应验证拒识、无控制期间每分钟误触发次数、目标切换延迟及实际任务正确选择率。离线已知每次刺激目标的数据集并不能直接验证这些异步条件。

## 关键研究与证据

| 研究 | 对象及条件 | 主要证据与边界 |
| --- | --- | --- |
| (Norcia et al., 2015, J Vis) | 多类周期视觉刺激研究综述 | 支持幅相、谐波、不同视觉属性的频率标记；非单一 BCI 性能试验。 |
| (Lin et al., 2007, IEEE Trans Biomed Eng) | SSVEP 频率识别 | CCA 利用多通道 EEG 与频率参考的相关性；不自动实现纯相位识别。 |
| (Chen et al., 2015, PNAS) | 人体 40 目标、0.5 s 刺激、个体校准 | 最高 5.32 bit/s、报告系统速率 60 字符/min；条件化性能。 |
| (Wang et al., 2017, IEEE Trans Neural Syst Rehabil Eng) | 35 名健康人、64 通道、六块 40 目标、5 s 刺激 | 统一数据集可用于方法评价；非临床或异步使用验证。 |
| (Egan et al., 2017, J Neural Eng) | 注视固定下的左右隐性视觉注意 | 联合多种特征可改善分类；不等同于纯 SSVEP 多目标控制。 |
| (Epilepsy Foundation Working Group, 2026, Epilepsia) | 视觉诱发发作的专家共识 | 约束刺激风险的解释；不是 BCI 设备的安全评估。 |

## 适用限制与解释边界

- 与刺激频率一致的电位可支持周期响应解释，但须排除显示或电气串扰及非目标活动。
- 谐波、相位和幅值不唯一对应特定神经源、兴奋性或视觉意识。
- 频率间隔、采样率、时间窗及 ITR 分别描述不同量，不能相互替代。
- 注视独立、连续异步控制与健康人提示式选择应分别验证。
- 视觉舒适度、发作风险与系统性能是不同评价对象，不能用高分类准确率证明刺激安全。

(Norcia et al., 2015, J Vis; Chen et al., 2015, PNAS; Epilepsy Foundation Working Group, 2026, Epilepsia)

## 关键文献与资料

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| Norcia et al., 2015, J Vis | Norcia、Appelbaum、Ales、Cottereau、Rossion（2015）. The steady-state visual evoked potential in vision research: A review. | J Vis 15(6):4 | https://doi.org/10.1167/15.6.4 | 综述 | 期刊图示文字、摘要及正文索引摘录；频域、相位、谐波和周期刺激；PMC 打开时遇验证限制。 |
| Polich, 2007, Clin Neurophysiol | Polich（2007）. Updating P300: an integrative theory of P3a and P3b. | Clin Neurophysiol 118:2128–2148 | https://pmc.ncbi.nlm.nih.gov/articles/PMC2715154/ | 综述与理论模型 | 实际访问正文；§2、§3、图5及来源研究讨论；认知解释为模型而非唯一机制。 |
| Martínez-Cagigal et al., 2021, J Neural Eng | Martínez-Cagigal 等（2021）. Brain-computer interfaces based on code-modulated visual evoked potentials (c-VEP): a literature review. | J Neural Eng 18(6) | https://doi.org/10.1088/1741-2552/ac38cf | 系统性文献综述 | PubMed 完整摘要；70 项纳入研究、编码及识别技术范围；未逐项检查所有纳入研究。 |
| Epilepsy Foundation Working Group, 2026, Epilepsia | Epilepsy Foundation Working Group（2026）. Visually-provoked seizures: Consensus of the Epilepsy Foundation Working Group. | Epilepsia，2026 年 2 月期 | https://doi.org/10.1111/epi.18702 | 专家共识 | PubMed 摘要及期刊索引；视觉诱发发作风险，非 BCI 专用安全认证。 |
| Lin et al., 2007, IEEE Trans Biomed Eng | Lin、Zhang、Wu、Gao（2007）. Frequency recognition based on canonical correlation analysis for SSVEP-based BCIs. | IEEE Trans Biomed Eng | https://pubmed.ncbi.nlm.nih.gov/17549911/ | 原始方法研究 | PubMed 摘要及 IEEE 书目记录；CCA 识别频率；公式为标准 CCA 数学表述。 |
| Chen et al., 2015, PNAS | Chen 等（2015）. High-speed spelling with a noninvasive brain-computer interface. | PNAS 112:E6058–E6067 | https://doi.org/10.1073/pnas.1508080112 | 原始研究 | PubMed 摘要与 PMC 正文索引；40 目标、刺激窗、频率间隔及性能；全文打开遇验证限制。 |
| Wang et al., 2017, IEEE Trans Neural Syst Rehabil Eng | Wang 等（2017）. A Benchmark Dataset for SSVEP-Based Brain-Computer Interfaces. | IEEE Trans Neural Syst Rehabil Eng | https://pubmed.ncbi.nlm.nih.gov/27849543/ | 公开基准数据研究 | 实际访问 PubMed 完整摘要；样本、通道、频率、块及试次时长；未下载原始数据。 |
| Egan et al., 2017, J Neural Eng | Egan 等（2017）. A gaze independent hybrid-BCI based on visual spatial attention. | J Neural Eng 14:046006 | https://doi.org/10.1088/1741-2552/aa6bb2 | 原始研究 | 实际访问 PubMed 完整摘要；固定注视下的隐性注意多特征分类。 |
