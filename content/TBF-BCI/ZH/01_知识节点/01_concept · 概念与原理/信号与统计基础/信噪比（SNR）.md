---
publish: true
type: concept
title: "信噪比（SNR）"
description: "信噪比（SNR）以信号功率（或幅值）与噪声功率（或幅值）之比刻画观测中目标成分相对于干扰的强度，常用分贝表示；本页界定功率比与幅值比两种口径及 10/20 dB 换算，给出独立噪声合并、相干平均与滤波提升 SNR 的算术关系及其前提，说明 SNR 在 BCI 采集、预处理、特征提取与系统评价各环节的含义差异，并区分 SNR 与可分性、检测率等信息量指标。"
aliases:
  - 信噪比（SNR）
  - SNR
  - signal-to-noise ratio
  - signal to noise ratio
  - 信噪比
review_status: needs_review
agent: DeepSeek-V4.1-Flash
---

# 信噪比（SNR）

## 一句话定义

信噪比（signal-to-noise ratio, SNR）是观测量中目标信号功率与噪声功率之比；按幅值定义时为幅值比，此时幅值比等于功率比的平方根，常以分贝表示为 SNR(dB) = 10·log₁₀(P\_signal/P\_noise)（幅值口径为 20·log₁₀(A\_signal/A\_noise)）。

## 快速理解

任何记录到的信号都是"想要的东西"和"不想要的东西"的混合：EEG 记录里，感觉运动节律的调制是目标，而放大器电子噪声、工频干扰、眨眼和头皮肌电都是噪声。SNR 用一个数概括这场"混合配方"——数值越高，目标成分越突出。它不告诉你信号"有没有用"（那取决于解码任务），只告诉你目标比干扰强多少；同一个 SNR 数值在不同口径（功率比、幅值比、谱峰对背景、试次平均后的增益）下含义完全不同，这是阅读 BCI 文献时最容易出错的地方。

## 概念界定与边界

- 正式定义与口径。功率口径 SNR = P\_signal/P\_noise；幅值口径 SNR = A\_signal/A\_noise，且 A\_signal/A\_noise = √(P\_signal/P\_noise)。分贝表达对功率比为 10·log₁₀(·)，对幅值比为 20·log₁₀(·)，两种口径换算后分贝值一致。Shannon (1948, Bell Syst Tech J) 在建立信道容量理论时即以信号功率与噪声功率之比刻画通信质量，是功率比口径的经典来源；本页的比值与分贝表达为定义性关系。
- 适用对象与成立条件。SNR 的定义要求"信号"与"噪声"能被明确区分：目标成分有已知的频率、波形或时间锁定方式，噪声是其余部分。BCI 语境下"信号"可以是 SSVEP 谱线、ERP 波形、运动单元放电，"噪声"可以是电子噪声、环境干扰或生理伪迹，二者随任务与处理阶段而变。
- 与相邻概念的区别。SNR 是能量层面的比值，不直接等于可分性、检测率或互信息：两个类别的均值差相同而方差不同，分类边界的表现不能用单一 SNR 概括。r²（决定系数）与 d' 常在 BCI 文献中作为 SNR 的代理量使用，但各自定义不同，不能与功率比混用。频域 SNR 的计算载体见 [[TBF-BCI/ZH/01_知识节点/01_concept · 概念与原理/信号与统计基础/功率谱密度（PSD）|功率谱密度（PSD）]]；采样率不足引入的混叠会把带外噪声折叠进带内，见 [[TBF-BCI/ZH/01_知识节点/01_concept · 概念与原理/信号与统计基础/采样定理与混叠|采样定理与混叠]]。

## 核心原理与关键性质

### 分贝表达与噪声合并

功率口径下 SNR(dB) = 10·log₁₀(P\_signal/P\_noise)，故 SNR = −20 dB 表示噪声功率是信号的 100 倍，SNR = +20 dB 表示信号功率是噪声的 100 倍。多个相互独立的噪声源按功率相加：总噪声功率 P\_noise = Σ P\_noise,i。若两独立噪声源各自贡献 −20 dB（各为信号功率的 1%），合计为信号功率的 2%，对应 SNR ≈ 17 dB——独立噪声合并使分贝值下降但不会简单相加。以上为定义性算术，不依赖特定器件或研究；噪声来源的物理机制见 [[TBF-BS/BCI知识库/01_知识节点/01_concept · 概念与原理/测量物理与材料/电磁干扰与共模噪声|电磁干扰与共模噪声]]、[[TBF-BS/BCI知识库/01_知识节点/01_concept · 概念与原理/测量物理与材料/电极阻抗|电极阻抗]] 与 [[TBF-BS/BCI知识库/01_知识节点/01_concept · 概念与原理/测量物理与材料/电极电解质界面|电极电解质界面]]。

### 相干平均与线性滤波的增益算术

两条经典改善路径各有明确前提：

- **相干平均**。若目标波形在每次重复中保持一致（相位锁定），而噪声在各次之间独立、零均值且统计分布相同，则对 N 次重复取平均后信号幅值不变、噪声标准差降为原来的 1/√N，幅值 SNR 提高 √N 倍（功率口径提高 N 倍）。前提一旦被违反——噪声含共同漂移、目标波形试次间有潜伏期抖动——实际增益低于 √N 算术值；该前提与 [[TBF-BCI/ZH/01_知识节点/01_concept · 概念与原理/信号与统计基础/信号平稳性与非平稳性]] 直接相关。
- **线性滤波**。对平稳目标信号与平稳噪声，把处理限制在信号所在频带可滤除带外噪声；在谱估计中，Welch (1967, IEEE Trans Audio Electroacoust) 的修正周期图平均方法给出了"分段长度—平均次数—谱分辨率"之间的折中框架，是频带内 SNR 评估的标准工具（见 [[TBF-BCI/ZH/01_知识节点/03_method· 方法与技术/特征提取与表征/M-052 谱估计与时频表征（FFT-Welch STFT 小波 频带功率）|M-052 谱估计与时频表征（FFT-Welch STFT 小波 频带功率）]]）。

### 空间滤波与多特征合并

多通道记录提供了第三条路径：对各通道加权合并，使目标成分同相叠加而空间分布不同的噪声相互抵消。McFarland et al. (1997, Electroencephalogr Clin Neurophysiol) 针对 EEG 通信提出了空间滤波器的选择方法，Blankertz et al. (2008, IEEE Signal Process Mag) 综述了以鲁棒单试次分析为目标的空间滤波优化；Chen et al. (2015, J Neural Eng) 在 SSVEP 检测中把基频与谐波成分通过滤波器组合并，显著优于仅用基频的标准方法。三者共同说明：SNR 改善不只在时间维度（平均、滤波），也可在空间与特征维度进行。

### SNR 与信息量的关系边界

Shannon (1948, Bell Syst Tech J) 证明带宽 B、信噪比 SNR 与无差错传输速率上限满足 C = B·log₂(1+SNR)。这一定理确立了 SNR 在通信系统中的基础地位，但 BCI 解码性能还取决于特征可分性、模型选择与用户状态：SNR 只是输入条件之一，高 SNR 的无关成分（如眼动伪迹）对解码反而是干扰源（见 [[TBF-BCI/ZH/01_知识节点/02_signal· 神经信号/辅助生理与干扰信号/G-038 生理与电磁干扰信号（呼吸心血管 工频 刺激伪迹）|G-038 生理与电磁干扰信号（呼吸心血管 工频 刺激伪迹）]]）。

## 与脑机接口的关系

SNR 贯穿 BCI 信号链的四个环节，且各环节口径不同：

1. **采集端（器件决定噪声底）**。电极-皮肤或电极-组织界面的阻抗与半电池电位决定热噪声与干扰拾取水平；放大器模拟前端的输入参考噪声与功耗构成设计折中，Tran & Cha (2021, Microelectron J) 报告的 4 通道神经记录 AFE 集成电路（低噪声放大器 + 可编程增益级，180 nm 工艺、1 V 供电、每通道 2.82 µW）是低噪声低功耗前端的一个实例；模数转换引入量化噪声，其与转换位数的关系在 Walden (1999, IEEE J Sel Areas Commun) 的 ADC 性能综述框架下讨论（见 [[TBF-BCI/ZH/01_知识节点/04_hardware · 器件与硬件/信号链与植入封装/H-028 放大器与模拟前端（低噪声 仪表放大器 AFE）|H-028 放大器与模拟前端（低噪声 仪表放大器 AFE）]] 与 [[TBF-BCI/ZH/01_知识节点/04_hardware · 器件与硬件/信号链与植入封装/H-031 采集芯片与嵌入式（ADC 多通道复用 ASIC FPGA）|H-031 采集芯片与嵌入式（ADC 多通道复用 ASIC FPGA）]]）。
2. **预处理端（不创造信息，只重新分配）**。带通滤波、陷波、重参考、伪迹剔除与试次剔除改变 SNR 的分布；平均与滤波的增益算术见上文，其工程落点见 [[TBF-BCI/ZH/01_知识节点/03_method· 方法与技术/预处理与伪迹处理/M-037 滤波、参考与基线处理（抗混叠 带通陷波 重参考 表面拉普拉斯 去趋势）|M-037 滤波、参考与基线处理（抗混叠 带通陷波 重参考 表面拉普拉斯 去趋势）]] 与 [[TBF-BCI/ZH/01_知识节点/03_method· 方法与技术/预处理与伪迹处理/坏道插值与试次剔除]]。
3. **特征端（SNR 的专用口径）**。ERP 幅值特征的"信噪比"通常指幅值与背景噪声标准差之比，随平均次数与特征定义而变（见 [[TBF-BCI/ZH/01_知识节点/03_method· 方法与技术/特征提取与表征/事件相关电位幅值与潜伏期特征]]）；SSVEP 检测用谱峰对背景的比值或相关系数；这些专用口径与功率比口径不能直接换算。
4. **系统评价端（SNR 不是终点）**。BCI 系统的最终指标是分类准确率、信息传输率等行为量（见 [[TBF-BCI/ZH/01_知识节点/01_concept · 概念与原理/评价指标与证据概念/C-096 分类与检测指标（准确率、灵敏度、AUC）|C-096 分类与检测指标（准确率、灵敏度、AUC）]] 与 [[TBF-BCI/ZH/01_知识节点/01_concept · 概念与原理/评价指标与证据概念/C-099 交互效率与系统性能指标（ITR、目标获取、延迟、可用时间）|C-099 交互效率与系统性能指标（ITR、目标获取、延迟、可用时间）]]）；SNR 是链路诊断量——坏道检测、电极质量监测与阈值计数等工程环节以噪声底与信噪比为判定依据（见 [[TBF-BCI/ZH/01_知识节点/03_method· 方法与技术/数据采集协议与同步/信号质量检查与坏道检测]]、[[TBF-BCI/ZH/01_知识节点/03_method· 方法与技术/预处理与伪迹处理/阈值穿越计数]]）。

## 关键研究与证据

| 研究 | 对象与任务 | 关键设计 | 与 SNR 的关系 | 不能支持什么 |
| --- | --- | --- | --- | --- |
| McFarland et al. (1997) | 健康被试的 EEG 通信 | 比较不同空间滤波器（含局部导数）对特征质量的影响 | 提供空间滤波选择 SNR 的系统证据（核验级别：题录级） | 未核验其 SNR 与最终通信性能的定量换算 |
| Donchin, Spencer & Wijesinghe (2000) | 健康被试，6×6 矩阵 P300 拼写 | 行列强化 oddball 范式，bootstrapping 离线评估 | 离线通信速率 7.8 字符/分、准确率 80%，证明 P300 范式可行 | 未给出平均次数—SNR—准确率的定量函数 |
| Suner et al. (2005) | 3 只猕猴运动皮层 100 电极慢性阵列，18/35/51 次记录、最长 569 天 | 四点信号质量量表（波形幅值相对噪声）逐电极评分 | 高质量波形 SNR 均值 4.8、最高约 20、峰峰值 >1200 µV；质量均值随时间无显著变化 | 动物短期数据，不能外推到人体长期植入 |
| Quiroga, Nadasdy & Ben-Shaul (2004) | 特征近似体内记录的模拟多单元数据 | 小波特征 + 超参数聚类，含改进的幅值阈值设定 | 尖峰检测中幅值阈值选择直接影响检出质量与噪声敏感性 | 仿真数据，非实测记录 |
| Triantafyllou, Polimeni & Wald (2011) | 3T 多通道线圈 fMRI，图像 SNR 与时间序列 tSNR | 并行成像加速下比较热噪声与生理噪声占比 | 生理噪声标准差正比于信号强度；32 通道线圈在高分辨率下生理噪声已主导——SNR 提升存在生理噪声地板 | 跨模态（fMRI）证据，数值不能移用于 EEG |
| Chen et al. (2015) | 40 目标 SSVEP 拼写，12 名被试离线 + 10 名在线 | FBCCA 三种子带划分方法与标准 CCA 对比 | 合并基频与谐波成分显著提高目标识别；在线 ITR 151.18 ± 20.34 bits/min（拼写速率约 33.3 字符/分） | 属检测统计量层面的改善，未报告单独的 SNR 数值 |
| Tran & Cha (2021) | 4 通道神经记录 AFE 集成电路（180 nm） | LNA + PGA + 缓冲的完整信号链实现 | 器件层低噪声低功耗的实例（每通道 2.82 µW） | 芯片级指标，不能代表系统级 SNR |

两条综合判断：

- 上述研究覆盖器件（Tran & Cha）、采集质量（Suner、Quiroga）、分析算法（McFarland、Chen、Quiroga）与系统评价（Donchin）不同层级，SNR 在每层的定义与数值口径不同，任何跨层级的数值比较都没有意义。
- 没有一项研究把 BCI 性能提升单独归因于 SNR：McFarland 与 Chen 的改善同时涉及特征与统计量设计，Donchin 的速率-准确率是范式整体性质。把"准确率提高"直接归因于"SNR 提高"缺乏证据支持。

## 适用限制与不确定性

- **口径不统一是最大误用源**。功率比、幅值比、dB、谱峰对背景比、r²、d' 在 BCI 文献中都被称为"信噪比"，数值不可直接比较；引用任何 SNR 数值必须同时注明口径。
- **√N 算术的前提常被违反**。真实 EEG 噪声含共模漂移与节律性波动（非独立），ERP 目标波形存在试次间潜伏期抖动（非严格锁定），实际平均增益低于算术值；具体的衰减幅度取决于数据，本页不提供未经核验的数值。
- **SNR 高不等于信息量大**。C = B·log₂(1+SNR) 是特定编码与噪声模型下的容量上限，不是解码性能的预测公式；对 BCI 而言，与任务无关的高 SNR 成分是干扰而非增益。
- **非平稳性**。噪声统计随时间、电极状态与用户警觉水平变化，单次测量的 SNR 不代表长期特性；慢性植入电极的实测数据（Suner et al., 2005）显示数月尺度上质量均值可保持稳定，但这不排除短时波动。
- **核验范围声明**。本页全部实证数值（7.8 字符/分与 80% 准确率、SNR 均值 4.8 与最高约 20、ITR 151.18±20.34 bits/min、每通道 2.82 µW 等）均取自 PubMed 或 Crossref 收录的摘要，未逐篇核对正文；McFarland et al. (1997) 仅核验题录级别。量化噪声与转换位数的关系按 Walden (1999) 综述的领域定位转述，属标准工程结论。

## 相关节点

- [[TBF-BCI/ZH/01_知识节点/02_signal· 神经信号/神经电活动的记录尺度/头皮脑电（EEG 信号）]]：SNR 所刻画的混合观测对象本身。
- [[TBF-BCI/ZH/01_知识节点/01_concept · 概念与原理/信号与统计基础/功率谱密度（PSD）|功率谱密度（PSD）]]：频域 SNR 的计算载体。
- [[TBF-BCI/ZH/01_知识节点/01_concept · 概念与原理/信号与统计基础/采样定理与混叠|采样定理与混叠]]：采样率不足时带外噪声折叠进带内。
- [[TBF-BCI/ZH/01_知识节点/01_concept · 概念与原理/测量物理与材料/电极阻抗|电极阻抗]] · [[TBF-BCI/ZH/01_知识节点/01_concept · 概念与原理/测量物理与材料/电极电解质界面|电极电解质界面]]：热噪声与干扰拾取的物理来源。
- [[TBF-BCI/ZH/01_知识节点/01_concept · 概念与原理/测量物理与材料/电磁干扰与共模噪声|电磁干扰与共模噪声]]：环境噪声的主要成分与抑制机制。
- [[TBF-BCI/ZH/01_知识节点/02_signal· 神经信号/辅助生理与干扰信号/G-038 生理与电磁干扰信号（呼吸心血管 工频 刺激伪迹）|G-038 生理与电磁干扰信号（呼吸心血管 工频 刺激伪迹）]]：生理伪迹作为噪声源。
- [[TBF-BCI/ZH/01_知识节点/04_hardware · 器件与硬件/信号链与植入封装/H-028 放大器与模拟前端（低噪声 仪表放大器 AFE）|H-028 放大器与模拟前端（低噪声 仪表放大器 AFE）]] · [[TBF-BCI/ZH/01_知识节点/04_hardware · 器件与硬件/信号链与植入封装/H-031 采集芯片与嵌入式（ADC 多通道复用 ASIC FPGA）|H-031 采集芯片与嵌入式（ADC 多通道复用 ASIC FPGA）]]：器件噪声与量化噪声的承载节点。
- [[TBF-BCI/ZH/01_知识节点/03_method· 方法与技术/脑信号采集与定位/头皮脑电记录技术（EEG）|头皮脑电记录技术（EEG）]]：从记录技术总览看 SNR 的保证手段。
- [[TBF-BCI/ZH/01_知识节点/03_method· 方法与技术/预处理与伪迹处理/M-037 滤波、参考与基线处理（抗混叠 带通陷波 重参考 表面拉普拉斯 去趋势）|M-037 滤波、参考与基线处理（抗混叠 带通陷波 重参考 表面拉普拉斯 去趋势）]]：预处理如何改变 SNR。
- [[TBF-BCI/ZH/01_知识节点/03_method· 方法与技术/特征提取与表征/M-052 谱估计与时频表征（FFT-Welch STFT 小波 频带功率）|M-052 谱估计与时频表征（FFT-Welch STFT 小波 频带功率）]]：Welch 方法与频带功率估计。
- [[TBF-BCI/ZH/01_知识节点/03_method· 方法与技术/特征提取与表征/M-057 空间滤波与模板特征（CSP FBCSP CCA FBCCA TRCA xDAWN）|M-057 空间滤波与模板特征（CSP FBCSP CCA FBCCA TRCA xDAWN）]]：空间与特征维度的 SNR 改善。
- [[TBF-BCI/ZH/01_知识节点/03_method· 方法与技术/特征提取与表征/事件相关电位幅值与潜伏期特征]]：ERP 特征专用 SNR 口径。
- [[TBF-BCI/ZH/01_知识节点/03_method· 方法与技术/数据采集协议与同步/信号质量检查与坏道检测]] · [[TBF-BCI/ZH/01_知识节点/03_method· 方法与技术/预处理与伪迹处理/坏道插值与试次剔除]] · [[TBF-BCI/ZH/01_知识节点/03_method· 方法与技术/预处理与伪迹处理/阈值穿越计数]]：以噪声底与信噪比为依据的工程判定。
- [[TBF-BCI/ZH/01_知识节点/01_concept · 概念与原理/信号与统计基础/信号平稳性与非平稳性]]：平均与滤波增益算术的前提条件。
- [[TBF-BCI/ZH/01_知识节点/01_concept · 概念与原理/信号与统计基础/时域与频域表征]]：SNR 口径依赖于所选表征域。
- [[TBF-BCI/ZH/01_知识节点/01_concept · 概念与原理/信号与统计基础/概率分布与贝叶斯推断|概率分布与贝叶斯推断]]：噪声的概率模型与不确定性的量化。
- [[TBF-BCI/ZH/01_知识节点/01_concept · 概念与原理/信号与统计基础/效应量与置信区间|效应量与置信区间]]：SNR 决定单试次估计的精度上限。

## 参考资料

| 正文引用 | 作者／机构、年份与题名 | 期刊／发布信息 | DOI／稳定链接 | 来源性质 | 主要支持与限制 |
| --- | --- | --- | --- | --- | --- |
| (Shannon, 1948, Bell Syst Tech J) | Shannon, C. E. — A Mathematical Theory of Communication | Bell System Technical Journal, 1948, 27(3): 379–423 | 10.1002/j.1538-7305.1948.tb01338.x | 奠基理论论文 | 支持功率比口径与 C = B·log₂(1+SNR)；通信理论语境，非 BCI 实证 |
| (Welch, 1967, IEEE Trans Audio Electroacoust) | Welch, P. D. — The use of fast Fourier transform for the estimation of power spectra: A method based on time averaging over short, modified periodograms | IEEE Transactions on Audio and Electroacoustics, 1967, 15(2): 70–73 | 10.1109/TAU.1967.1161901 | 原始方法论文 | 支持谱估计中分段—平均—分辨率折中；不涉及 EEG 专用口径 |
| (McFarland et al., 1997, Electroencephalogr Clin Neurophysiol) | McFarland, D. J., McCane, L. M., David, S. V., & Wolpaw, J. R. — Spatial filter selection for EEG-based communication | Electroencephalography and Clinical Neurophysiology, 1997, 103(3): 386–394 | 10.1016/S0013-4694(97)00022-2 | 原始实验研究（题录级核验） | 支持"空间滤波选择是 EEG 通信的方法议题"；正文细节未核验 |
| (Blankertz et al., 2008, IEEE Signal Process Mag) | Blankertz, B., Tomioka, R., Lemm, S., Kawanabe, M., & Muller, K.-R. — Optimizing Spatial filters for Robust EEG Single-Trial Analysis | IEEE Signal Processing Magazine, 2008, 25(1): 41–56 | 10.1109/MSP.2008.4408441 | 综述（题录级核验） | 支持空间滤波优化的方法框架；不提供 SNR 数值 |
| (Donchin et al., 2000, IEEE Trans Rehabil Eng) | Donchin, E., Spencer, K. M., & Wijesinghe, R. — The mental prosthesis: assessing the speed of a P300-based brain-computer interface | IEEE Transactions on Rehabilitation Engineering, 2000, 8(2): 174–179 | 10.1109/86.847808 | 原始实验研究（摘要级核验） | 支持 6×6 矩阵范式、bootstrapping 评估与 7.8 字符/分 @ 80% 准确率；未提供平均次数—SNR 定量函数 |
| (Walden, 1999, IEEE J Sel Areas Commun) | Walden, R. H. — Analog-to-digital converter survey and analysis | IEEE Journal on Selected Areas in Communications, 1999, 17(4): 539–550 | 10.1109/49.761034 | 综述（题录级核验） | 支持量化噪声与 ADC 性能的综述定位；量化—位数关系为标准工程结论的转述 |
| (Suner et al., 2005, IEEE Trans Neural Syst Rehabil Eng) | Suner, S., Fellows, M. R., Vargas-Irwin, C., Nakata, G. K., & Donoghue, J. P. — Reliability of signals from a chronically implanted, silicon-based electrode array in non-human primate primary motor cortex | IEEE Transactions on Neural Systems and Rehabilitation Engineering, 2005, 13(4): 524–541 | 10.1109/TNSRE.2005.857687 | 原始实验研究（摘要级核验） | 支持高质量波形 SNR 均值 4.8、最高约 20、峰峰值 >1200 µV 与质量随时间无显著变化；动物数据，限短期 |
| (Quiroga et al., 2004, Neural Comput) | Quiroga, R. Q., Nadasdy, Z., & Ben-Shaul, Y. — Unsupervised Spike Detection and Sorting with Wavelets and Superparamagnetic Clustering | Neural Computation, 2004, 16(8): 1661–1687 | 10.1162/089976604774201631 | 原始方法研究（摘要级核验） | 支持尖峰检测阈值设定问题与改进方法；基于模拟数据 |
| (Triantafyllou et al., 2011, NeuroImage) | Triantafyllou, C., Polimeni, J. R., & Wald, L. L. — Physiological noise and signal-to-noise ratio in fMRI with multi-channel array coils | NeuroImage, 2011, 55(2): 597–606 | 10.1016/j.neuroimage.2010.11.084 | 原始实验研究（摘要级核验） | 支持生理噪声 SD 正比于信号、32 通道高分辨率下生理噪声主导；跨模态证据，数值不可移用于 EEG |
| (Chen et al., 2015, J Neural Eng) | Chen, X., Wang, Y., Gao, S., Jung, T.-P., & Gao, X. — Filter bank canonical correlation analysis for implementing a high-speed SSVEP-based brain–computer interface | Journal of Neural Engineering, 2015, 12(4): 046008 | 10.1088/1741-2560/12/4/046008 | 原始实验研究（摘要级核验） | 支持合并基频与谐波显著优于标准 CCA 及在线 ITR 151.18±20.34 bits/min；未报告单独 SNR 数值 |
| (Tran & Cha, 2021, Microelectron J) | Tran, L. V., & Cha, H.-K. — An ultra-low-power neural signal acquisition analog front-end IC | Microelectronics Journal, 2021, 107: 104950 | 10.1016/j.mejo.2020.104950 | 原始器件研究（摘要级核验） | 支持 4 通道 AFE（LNA+PGA+缓冲）、180 nm、1 V、每通道 2.82 µW；芯片级指标，非系统级 SNR |
| (Wolpaw et al., 2002, Clin Neurophysiol) | Wolpaw, J. R., Birbaumer, N., McFarland, D. J., Pfurtscheller, G., & Vaughan, T. M. — Brain–computer interfaces for communication and control | Clinical Neurophysiology, 2002, 113(6): 767–791 | 10.1016/S1388-2457(02)00057-3 | 权威综述（题录级核验） | 支持 BCI 信号链分层与"信号处理改善 SNR"的领域框架定位；具体机制细节本页未逐章核验 |
