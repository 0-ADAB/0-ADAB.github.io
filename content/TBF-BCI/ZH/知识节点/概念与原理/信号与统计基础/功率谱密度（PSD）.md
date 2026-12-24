---
publish: true
type: concept
title: "功率谱密度（PSD）"
description: "功率谱密度把随机信号的功率按频率分布表示：定义与单位、自相关与 Wiener–Khinchin 关系、周期图与 Welch／多窗估计的偏差—方差权衡、窗与频率分辨率、1/f 非周期成分，以及它在 EEG/BCI 频带功率特征、ERD/ERS 与跨研究比较中的用法和陷阱。"
aliases:
  - Power Spectral Density
  - PSD
  - 功率谱密度
  - 自功率谱密度
  - Auto-spectral density
  - 功率谱
review_status: needs_review
agent: DeepSeek-V4.1-Flash
---

# 功率谱密度（PSD）

> **一句话定义：** 功率谱密度（power spectral density，PSD）描述一个随机信号的功率如何随频率分布，单位是「功率／频率」（脑电常用 µV²/Hz）；对宽平稳信号，它是自相关函数的傅里叶变换，在某一频带上对 PSD 积分就得到该频带内的功率 (Wiener, 1930, Acta Math；Khintchine, 1934, Math Ann)。

PSD 是「密度」，不是「某个频率上的功率」。它的高度只有乘以频率宽度才有功率的量纲：PSD 曲线在 8–12 Hz 下的面积，才是 α 频带的功率。这一点决定了 PSD 的读法、单位与常见错误，也是它区别于功率谱、幅度谱的关键。

## 快速理解

把一段脑电的总方差（在零均值下即总功率）想象成一堆可以按频率分装的货物。PSD 就是分装清单：每个频率附近单位带宽里装了多少功率。清单的高度是密度（µV²/Hz），把某一段频率上的高度累加起来，才得到那一段的功率（µV²）。

三个直接推论：

- **看面积，不看高度。** 说「α 功率高」时，指的是 8–12 Hz 曲线下的面积大，而不是某个点的 PSD 值大。
- **频带越宽，功率越大。** 同样高度的 PSD，20 Hz 宽的频带面积是 4 Hz 宽频带的 5 倍；比较不同宽度的频带必须先说明带宽。
- **低频天然更高。** 脑电 PSD 大致按 $1/f$ 下降，δ 频段的绝对功率通常远高于 γ。跨频段比较绝对功率没有意义，跨条件比较也需要先处理这条背景 (He, 2014, Trends Cogn Sci)。

算术演示：若某通道在 8–12 Hz 的平均 PSD 为 10 µV²/Hz，则该频带功率约为 $10 \times 4 = 40$ µV²，对应均方根幅度约 $\sqrt{40} \approx 6.3$ µV。这个换算假设频带内 PSD 近似平坦，只用于说明单位关系，不代表真实脑电的谱形。

PSD 不能直接由数据「读出来」，必须估计。估计需要选择段长、窗函数、重叠与平均方式，每个选择都在偏差与方差之间换位置——这是 PSD 在方法学上最容易出错的地方 (Percival & Walden, 1993, Cambridge University Press)。

## 概念界定与边界

### 定义与适用对象

对宽平稳（wide-sense stationary，WSS）随机过程 $x(t)$，自相关函数定义为 $R_{xx}(\tau)=\mathbb{E}[x(t)x^{*}(t-\tau)]$，PSD 定义为它的傅里叶变换：

$$
S_{xx}(f)=\int_{-\infty}^{\infty}R_{xx}(\tau)e^{-j2\pi f\tau}\,d\tau
$$

其逆变换给出自相关，令 $\tau=0$ 即得总功率：

$$
\int_{-\infty}^{\infty}S_{xx}(f)\,df=R_{xx}(0)=\sigma_x^2
$$

这组关系通常称为 Wiener–Khinchin 定理，是本页定义的来源 (Wiener, 1930, Acta Math；Khintchine, 1934, Math Ann)。它要求信号至少局部平稳、方差有限；对非平稳信号，「整段 PSD」只是一个时间平均的描述，不能代表任一时刻的谱 (Percival & Walden, 1993, Cambridge University Press)。

三类信号需要分开处理：

| 信号类型 | 合适的谱描述 | 单位 | 说明 |
| --- | --- | --- | --- |
| 宽平稳随机信号（背景脑电） | 功率谱密度 | V²/Hz | 连续谱，面积即功率 |
| 有限能量瞬态（单个诱发电位） | 能量谱密度 | J/Hz | 总能量有限，不用「功率」 |
| 确定性周期信号（理想正弦、工频） | 线谱（δ 函数） | V² | 功率集中在离散频点，不存在有限的密度值 |

实际脑电是混合体：背景接近连续谱，工频与 SSVEP 接近线谱，伪迹介于两者之间。任何有限时长、有限分辨率的估计都会把线谱摊成一个峰，峰的高度与宽度取决于窗和段长，而不是「该频率的真实功率密度」 (Harris, 1978, Proc IEEE)。

### 与功率谱、幅度谱、能量谱的区别

| 量 | 单位 | 回答的问题 | 常见误用 |
| --- | --- | --- | --- |
| 功率谱密度（PSD） | V²/Hz | 单位带宽内有多少功率 | 把高度当成功率，忘记乘带宽 |
| 功率谱（power spectrum） | V² | 各离散频点上分到多少功率 | 与 PSD 混称；软件里 `scaling='spectrum'` 实际是幅度平方谱 |
| 幅度谱 | V | 各频率分量的幅度（峰值可读作 RMS） | 把幅度平方误当功率密度 |
| 能量谱密度 | J/Hz | 瞬态信号的总能量如何分布 | 用于持续信号，导致「能量」随记录时长增长 |

软件命名并不统一。以 SciPy 为例，`scaling='density'` 返回 V²/Hz 的 PSD，`scaling='spectrum'` 返回 V² 的幅度平方谱；两者的比值是一个由窗与采样率决定的常数，单边谱还会把负频率的能量并入正频率 (SciPy Developers, 2026, scipy.signal.welch 文档)。跨软件搬运数值前必须确认采用的是哪一种口径。

### 与相邻概念的边界

- **谱估计方法**（周期图、Welch、多窗、STFT、小波）是获得 PSD 或时频功率的手段，属于方法节点；PSD 是这些方法共同指向的统计量。具体实现与参数见「M-052 谱估计与时频表征」。
- **频带功率**是 PSD 在给定频带上的积分，是把 PSD 压缩成特征的第一步；**ERD/ERS** 则进一步把频带功率表示成相对基线的百分比变化 (Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol)。
- **交叉谱与相干性**是 PSD 的双通道推广，描述两个信号在不同频率上的协方差结构，不属于本页范围。
- **1/f 参数化**是对 PSD 整体形状的模型化描述（偏移、指数与峰），不是另一种谱估计方法 (Donoghue et al., 2020, Nat Neurosci)。
- **采样与混叠**决定了 PSD 的有效上限：高于 $f_s/2$ 的成分会折叠进可观测频带，被当作真实功率记录下来，见「[[TBF-BCI/ZH/知识节点/概念与原理/信号与统计基础/采样定理与混叠|采样定理与混叠]]」。

## 核心原理与关键性质

### 周期图：最直接的估计

对 $N$ 个等间隔样本、采样率 $f_s$，离散傅里叶变换为 $X_k=\sum_{n=0}^{N-1}x[n]e^{-j2\pi kn/N}$。单边周期图估计为：

$$
\hat{S}(f_k)=\frac{2}{f_s N}\left|X_k\right|^2,\qquad 0<k<\frac{N}{2}
$$

矩形窗之外的一般窗需要除以窗的能量归一化因子。周期图是 PSD 的渐近无偏估计，但在高斯假设下其方差约等于 $S(f)^2$，并不随记录长度增加而下降，因此不是一致估计 (Percival & Walden, 1993, Cambridge University Press)。这一性质由 Schuster 在寻找隐藏周期时引入的周期图方法延续而来，也是后来所有平均与平滑方法的出发点 (Schuster, 1898, Terr Magn)。

### Welch 平均与多窗估计

Welch 方法把数据切成互相重叠的短段，对每段计算加窗周期图再平均：

$$
\hat{S}_{\mathrm{Welch}}(f)=\frac{1}{K}\sum_{k=1}^{K}\hat{S}_k(f)
$$

段数 $K$ 增大时方差约按 $1/K$ 下降，但每段变短会加宽主瓣、降低频率分辨率，窗与重叠还会引入相关性与额外偏差 (Welch, 1967, IEEE Trans Audio Electroacoust)。这就是 PSD 估计的核心权衡：**方差、分辨率与偏差不能同时最优**。重叠段之间不独立，方差的实际下降小于 $1/K$；重叠比例需要与窗型一起选择。

多窗（multitaper）方法用一组正交窗分别加窗，再对得到的谱估计做加权平均。它把泄漏与方差的控制集中到「时间—带宽积」这一个参数上，在窄带强干扰与宽带背景并存的脑电中特别有用 (Thomson, 1982, Proc IEEE)。代价是需要选择窗数与带宽参数，且对短数据段的自由度有限。

### 窗、泄漏与频率分辨率

有限时长观察等价于给信号乘上一个窗。矩形窗的主瓣最窄，但旁瓣衰减慢，强低频或强工频会「泄漏」到远处频点；Hann 等窗压低旁瓣，代价是主瓣变宽，邻近频率的分辨能力下降 (Harris, 1978, Proc IEEE)。选择窗型没有普遍最优解，取决于要分辨的是邻近峰还是弱峰。

频率分辨率由有效观察时长 $T$ 决定，量级为 $\Delta f \approx 1/T$。补零只改变频率网格的采样密度，让曲线看起来更平滑，不增加真实分辨率：1 s 数据在 250 Hz 下有 250 个样本，频率间隔 1 Hz；补零到 1000 点后网格变成 0.25 Hz，但能分辨的最小频率间隔仍是约 1 Hz。这是傅里叶变换的直接推论，不是估计技巧能绕过的限制。

### 偏差、方差与不确定性

PSD 估计的误差有两个来源：偏差来自窗、段长与平均带来的平滑，方差来自随机涨落。报告单一 PSD 曲线而不给不确定性，会让读者无法判断两个条件的差异是否超出估计噪声。效应量与置信区间的通用讨论见「[[TBF-BCI/ZH/知识节点/概念与原理/信号与统计基础/效应量与置信区间|效应量与置信区间]]」；在谱估计层面，多窗方法可以给出逐频点的置信区间，稳健方法则进一步降低间歇性大伪迹对区间覆盖率的影响 (Melman & Victor, 2016, J Neurosci Methods)。

对含大伪迹的脑电，均值平均会被少数极端段拉高；改用中位数平均或在估计阶段使用分位数统计，可以显著降低这种敏感性 (SciPy Developers, 2026, scipy.signal.welch 文档；Melman & Victor, 2016, J Neurosci Methods)。代价是估计量不再是严格的平方和，解释与归一化需要相应调整。

### 1/f 背景与非周期成分

脑电、脑磁与局部场电位的 PSD 普遍呈 $1/f$ 左右的下降，在对数—对数坐标下近似为直线：

$$
\log S(f)=\log A-\chi\log f
$$

其中 $A$ 是偏移（offset），$\chi$ 是斜率或指数（exponent）。这一成分被称为无标度（scale-free）或非周期活动，与具有特定中心频率的振荡（α 峰、μ 峰）叠加在一起 (He, 2014, Trends Cogn Sci)。

把 PSD 分解为「非周期背景 + 若干周期峰」可以避免一个常见混淆：常规频带功率既受峰的高度影响，也受背景的偏移与斜率影响。两项研究若只在 1/f 斜率上不同，固定频带的功率也会不同，却未必反映任何振荡活动 (Donoghue et al., 2020, Nat Neurosci)。这一区分对组间比较、发育与老化研究尤其重要。

### 单边谱、单位与对数坐标

实信号的负频率与正频率共轭对称，因此常只保留正频率并把负频率的能量并入，得到单边谱。除直流与 Nyquist 频点外，正频率分量乘以 2 (SciPy Developers, 2026, scipy.signal.welch 文档)。忘记这一步会让功率少一半；反过来，在已经单边的数据上再乘 2 则会翻倍。

单位换算遵循「密度 × 带宽 = 功率」：µV²/Hz 乘以 Hz 得 µV²，开方得 µV（RMS）。以 dB 表示时通常取 $10\log_{10}$ 的功率比，只能用于相对比较；绝对 dB 值必须说明参考量，否则不可解释。神经时间序列分析的教材对这些显示与归一化口径有系统讨论 (Cohen, 2014, MIT Press)。

## 与脑机接口的关系

### 频带功率特征

[[TBF-BCI/ZH/知识节点/概念与原理/神经表征与认知行为/运动想象|运动想象]] BCI 的经典特征来自 μ（约 8–13 Hz）与 β（约 13–30 Hz）频段的功率变化。把 PSD 在目标频带上积分，得到每个通道、每个频带的标量特征，再送入分类器，是最常见的谱特征流程。Herman 等比较了 PSD、原子分解、时频能量分布与连续／离散小波等多类谱表示，在 11 名被试、两个会话的左右手运动想象数据上，PSD 类方法表现出最一致的稳健性与有效性 (Herman et al., 2008, IEEE Trans Neural Syst Rehabil Eng)。

这一结果说明「简单的频带功率」在运动想象任务上是强基线，但不意味着 PSD 在所有范式、所有频段都优于时频方法；该研究是离线分析，任务与电极配置固定，外推需要新的验证。

### ERD/ERS 的量化

事件相关去同步（ERD）与同步（ERS）把某一频带的功率表示为相对基线时段的变化百分比。Pfurtscheller 与 Lopes da Silva 的综述指出，这类变化具有频带特异性、非相位锁定，并可在同一时刻的不同皮层区域并存 (Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol)。这意味着 ERD/ERS 的数值依赖基线选择、频带边界与谱估计参数；两个研究报告的「β 功率下降 30%」若使用不同的窗长与基线，不能直接比较。

### 1/f 混淆与谱参数化

在跨被试、跨组或跨 session 的解码中，PSD 的整体斜率可能随年龄、任务需求与认知状态变化。固定频带的功率特征会把这些非周期变化误读为振荡变化，而解码器则可能学会利用这些与任务无关但稳定相关的差异 (Donoghue et al., 2020, Nat Neurosci；He, 2014, Trends Cogn Sci)。

应对方式有两类：一是使用相对功率、基线归一化或对数变换，削弱绝对幅度与斜率的影响；二是显式拟合非周期成分与周期峰，把峰参数作为特征。第二类方法以模型假设为代价，拟合失败或频段选择不当会引入新的偏差，不能默认优于简单频带功率。

### 伪迹、稳健估计与预处理顺序

肌电、眼动、电极脱落与运动伪迹在 PSD 上表现为宽带抬升或低频巨峰。由于 PSD 是平方量，少数大幅伪迹段对均值的影响远大于其对时域波形的影响。Melman 与 Victor 以多窗方法为基础，用分位数估计替换求和、用贝叶斯方法给出置信区间，在仿真与人体脑电上降低了大间歇离群值对谱形与区间覆盖率的影响 (Melman & Victor, 2016, J Neurosci Methods)。

这提示一个流程上的要点：PSD 估计与伪迹处理不是两个独立步骤。先做稳健估计再剔除，还是先剔除再估计，会得到不同的谱；报告时应说明顺序与参数。

### 跨研究、跨设备与跨被试可比性

绝对 PSD 值受参考方式、[[TBF-BCI/ZH/知识节点/概念与原理/测量物理与材料/电极阻抗|电极阻抗]]、放大器带宽与滤波、采样率、窗长、重叠、归一化与单/双边约定共同影响。Bigdely-Shamlo 等整合 6 个站点、18 项研究的脑电数据后发现，只有在元数据一致的条件下，通道级与源级的谱与幅度特征才具有可比性 (Bigdely-Shamlo et al., 2020, NeuroImage)。

Keil 等针对频域与时频域分析给出的报告指南也指出，已发表文献在实现与报告上差异极大，并建议明确记录窗、段长、重叠、归一化、频带定义与统计方法 (Keil et al., 2022, Psychophysiology)。因此，「α 功率」不是跨研究可直接相加的量；比较前需要把口径对齐到参数层。

### 在线计算与参数选择

在线 BCI 需要在延迟与谱分辨率之间取舍。滑窗 PSD 的频率分辨率约为 $1/T$：0.5 s 窗对应约 2 Hz，1 s 窗对应约 1 Hz，2 s 窗对应约 0.5 Hz；窗越长，频率越精细，但每次更新更慢，也更难跟踪快速变化的状态。SSVEP 要分辨间隔为 $\Delta f$ 的相邻刺激频率，窗长至少需约 $1/\Delta f$（例如间隔 0.2 Hz 时约需 5 s）；运动想象则更关心 mu/beta 功率的时间进程，常用 0.5–2 s 的滑窗。具体实现与替代方法见「M-052 谱估计与时频表征」。

算术演示：4 s 数据、250 Hz 采样、无重叠时，1 s 段可切 4 段，频率间隔 1 Hz；0.5 s 段可切 8 段，频率间隔 2 Hz。段数翻倍使方差下降，但频率分辨率减半——这是同一份数据上无法同时消除的取舍。

### 常见误用清单

| 误用 | 后果 | 更合适的做法 |
| --- | --- | --- |
| 把 PSD 高度当频带功率 | 少乘带宽，功率被系统性低估 | 在频带上积分，或使用已归一化的频带功率 |
| 不同段长／窗的 PSD 直接比较 | 分辨率与偏差不同，差异可能来自参数 | 固定段长、窗、重叠与归一化后再比较 |
| 跨频段比较绝对功率 | 1/f 背景主导，γ 通常低于 δ | 用相对功率、基线归一化或参数化后的峰参数 |
| 忽略单边／双边与窗归一化 | 功率出现 2 倍或窗因子误差 | 明确软件口径，核对单位与单边约定 |
| 对含大伪迹的数据做均值平均 | 少数段主导谱形 | 剔除、稳健估计或中位数平均 |
| 在明显非平稳段上算整段 PSD | 谱被时间平均抹平，掩盖状态变化 | 滑窗／[[TBF-BS/ZH/03_方法与模型轴/数据分析/时频分析\|时频分析]]，并报告窗长 |

## 关键研究与证据

| 研究 | 对象与方法 | 关键结果 | 解释限制 |
| --- | --- | --- | --- |
| Schuster, 1898 | 气象与地球物理时间序列中的隐藏周期性 | 引入周期图，以傅里叶系数平方和寻找周期成分 | 历史方法论文；未涉及现代谱估计的偏差与方差理论 |
| Welch, 1967 | 以 FFT 加速的分段平均周期图 | 短段加窗、重叠、平均可在方差与分辨率之间折中 | 方法论文；不提供针对脑电的最优段长或重叠比例 |
| Harris, 1978 | 离散傅里叶分析中的窗函数比较 | 主瓣宽度与旁瓣抑制存在系统性权衡，需按目的选择窗 | 综述；不针对神经信号给出推荐窗型 |
| Thomson, 1982 | 多窗谱估计与谐波分析 | 以一组正交窗加权平均控制泄漏与方差，时间—带宽积为核心参数 | 方法论文；窗数与带宽选择仍依赖具体问题 |
| Percival & Walden, 1993 | 非参数谱估计的系统处理 | 周期图不一致、需平滑或平均；偏差—方差权衡是估计的核心结构 | 专著；非脑电专用，未给出 EEG 参数建议 |
| He, 2014 | 无标度脑活动的综述 | 多种空间尺度上的脑信号呈 1/f 样功率谱，与振荡活动并存但性质不同 | 综述；1/f 的生成机制仍有争议 |
| Donoghue et al., 2020 | 神经功率谱的周期／非周期参数化 | 常规频带分析会把周期参数（中心频率、功率、带宽）与非周期参数（偏移、指数）混淆；提出无需预设频带的参数化算法 | 算法在仿真与示例数据上验证；模型假设与拟合稳定性需逐数据集检查 |
| Melman & Victor, 2016 | 以多窗为基础的分位数谱估计与贝叶斯置信区间 | 在含大间歇离群值的仿真与人体脑电上，谱形与区间覆盖率优于标准方法 | 方法学研究；稳健估计的归一化与解释需相应调整 |
| Herman et al., 2008 | 11 名被试、两个会话的左右手运动想象离线分类 | PSD 类谱表示在一致性与有效性上优于原子分解、时频能量分布与小波方法 | 离线分析；任务、通道与预处理固定，不能外推到所有 BCI 范式 |
| Bigdely-Shamlo et al., 2020 | 6 个站点、18 项研究的脑电整合分析 | 只有元数据一致时，通道级与源级的谱和幅度特征才具可比性 | 观察性整合；不能给出唯一的归一化规范 |
| Keil et al., 2022 | 频域与时频域分析的报告指南 | 文献在实现与报告上差异极大；建议明确记录窗、段长、重叠、归一化与频带定义 | 共识／指南；不提供具体参数取值，也不评价某一实现优劣 |

这些证据分成三层：理论层（周期图的不一致性、窗与多窗的性质）、方法层（参数化与稳健估计）、应用层（运动想象特征与跨研究可比性）。三层结论不能互相替代——例如「PSD 特征在运动想象上稳健」不能证明「任意 PSD 参数选择都合理」。

## 适用限制与不确定性

**平稳性假设常被违反。** PSD 描述的是宽平稳过程的平均谱；脑电在秒级就可能改变状态。整段 PSD 是时间平均，滑窗 PSD 也只是局部近似。窗长选择本身会改变看到的谱，报告时应同时给出窗长与重叠。

**偏差与方差无法同时消除。** 周期图方差大，Welch 平均降方差但损失分辨率，多窗在泄漏与方差之间换参数，稳健估计改变估计量的性质。没有一组参数适合所有任务；参数必须与后续特征、分类器与延迟要求一起选择 (Percival & Walden, 1993, Cambridge University Press)。

**1/f 参数化不是万能解。** 参数化模型假设谱形可由「背景 + 若干峰」描述；当谱形复杂、峰重叠或数据质量差时，拟合可能不稳定，峰参数也可能吸收背景的弯曲 (Donoghue et al., 2020, Nat Neurosci)。把它当作探索工具而非绝对真值。

**绝对 PSD 的跨研究可比性有限。** 参考、阻抗、滤波、采样率与估计参数都会改变数值；只有在元数据对齐后才有条件比较 (Bigdely-Shamlo et al., 2020, NeuroImage)。「α 功率 10 µV²/Hz」离开设备与流程没有独立意义。

**应用证据的样本与任务有限。** Herman 等的结论来自 11 名被试、两个会话的离线运动想象数据 (Herman et al., 2008, IEEE Trans Neural Syst Rehabil Eng)；它支持 PSD 作为强基线，不支持「PSD 在所有范式上最优」。在线闭环、患者人群与长期使用需要独立验证。

**软件口径随版本变化。** 默认段长、窗、重叠、去趋势与单边处理在不同版本与不同软件中可能不同；本页引用的 SciPy 行为以 1.18.0 文档为准，其他版本需重新核对 (SciPy Developers, 2026, scipy.signal.welch 文档)。

**本页未核验的事项。** 未逐一核对各 EEG 软件（EEGLAB、FieldTrip、MNE、Brainstorm）的默认 PSD 参数与归一化；未系统检索「不同 PSD 参数对在线 BCI 准确率的影响」的对照实验；1/f 生成机制与参数化算法的跨数据集稳健性仍属活跃研究。上述缺口保持为待核验状态，不以推断补齐。

## 相关节点

- [[TBF-BCI/ZH/知识节点/神经信号/节律与频带/G-009 神经振荡频带（δ θ α μ β γ 高γ）|G-009 神经振荡频带]]：α、μ、β、γ 等频段的边界与含义，是频带功率积分的依据。
- [[TBF-BCI/ZH/知识节点/方法与技术/特征提取与表征/M-052 谱估计与时频表征（FFT-Welch STFT 小波 频带功率）|M-052 谱估计与时频表征]]：周期图、Welch、STFT、小波与频带功率的具体实现与参数。
- [[TBF-BCI/ZH/知识节点/方法与技术/预处理与伪迹处理/M-037 滤波、参考与基线处理（抗混叠 带通陷波 重参考 表面拉普拉斯 去趋势）|M-037 滤波、参考与基线处理]]：滤波与参考如何改变 PSD 的低频与高频端。
- [[TBF-BCI/ZH/知识节点/神经信号/辅助生理与干扰信号/G-038 生理与电磁干扰信号（呼吸心血管 工频 刺激伪迹）|G-038 生理与电磁干扰信号]]：工频与生理干扰在谱上的形态。
- [[TBF-BCI/ZH/知识节点/概念与原理/信号与统计基础/采样定理与混叠|采样定理与混叠]]：采样率与抗混叠决定 PSD 的有效频率上限。
- [[TBF-BCI/ZH/知识节点/概念与原理/信号与统计基础/效应量与置信区间|效应量与置信区间]]：谱估计不确定性与条件间差异的统计表达。

以下主题与本页直接相关，但知识库中目前仅有空模板或尚未建设，列为待建设：[[TBF-BCI/ZH/知识节点/概念与原理/信号与统计基础/信噪比（SNR）|信噪比（SNR）]]、[[TBF-BCI/ZH/知识节点/概念与原理/信号与统计基础/信号平稳性与非平稳性|信号平稳性与非平稳性]]、事件相关去同步／同步（ERD/ERS）、相干性与相位同步、交叉谱、频谱参数化（1/f 与峰值拟合）、多窗谱估计的实现。

## 参考资料

| 正文引用 | 作者／机构、年份与题名 | 期刊／发布信息 | DOI／稳定链接 | 来源性质 | 主要支持与限制 |
| --- | --- | --- | --- | --- | --- |
| (Schuster, 1898, Terr Magn) | Schuster A. On the investigation of hidden periodicities with application to a supposed 26 day period of meteorological phenomena. | Terrestrial Magnetism. 1898;3(1):13-41. | https://doi.org/10.1029/TM003i001p00013 | 原始理论文献 | Crossref 元数据核验。支持：周期图方法的历史来源。限制：不含现代偏差—方差分析，本页仅用于方法溯源。 |
| (Wiener, 1930, Acta Math) | Wiener N. Generalized harmonic analysis. | Acta Mathematica. 1930;55:117-258. | https://doi.org/10.1007/BF02546511 | 原始理论文献 | Crossref 元数据核验。支持：广义调和分析框架，PSD 与自相关关系的理论来源之一。限制：数学文献，不涉及有限样本估计。 |
| (Khintchine, 1934, Math Ann) | Khintchine A. Korrelationstheorie der stationären stochastischen Prozesse. | Mathematische Annalen. 1934;109(1):604-615. | https://doi.org/10.1007/BF01449156 | 原始理论文献 | Crossref 元数据核验。支持：平稳过程的相关理论，与 Wiener 的工作共同构成 Wiener–Khinchin 关系。限制：理论文献，未讨论估计与窗。 |
| (Welch, 1967, IEEE Trans Audio Electroacoust) | Welch PD. The use of fast Fourier transform for the estimation of power spectra: a method based on time averaging over short, modified periodograms. | IEEE Trans Audio Electroacoust. 1967;15(2):70-73. | https://doi.org/10.1109/TAU.1967.1161901 | 原始研究（方法） | Crossref 元数据核验。支持：分段、加窗、重叠与平均的估计框架及方差—分辨率权衡。限制：方法论文，不提供脑电参数建议。 |
| (Harris, 1978, Proc IEEE) | Harris FJ. On the use of windows for harmonic analysis with the discrete Fourier transform. | Proc IEEE. 1978;66(1):51-83. | https://doi.org/10.1109/PROC.1978.10837 | 综述 | Crossref 元数据核验。支持：主瓣宽度与旁瓣抑制的权衡、窗型选择依据。限制：未针对神经信号给出推荐。 |
| (Thomson, 1982, Proc IEEE) | Thomson DJ. Spectrum estimation and harmonic analysis. | Proc IEEE. 1982;70(9):1055-1096. | https://doi.org/10.1109/PROC.1982.12433 | 原始研究（方法） | Crossref 元数据核验。支持：多窗谱估计、正交窗加权与时间—带宽积控制。限制：窗数与带宽参数仍需按问题选择。 |
| (Percival & Walden, 1993, Cambridge University Press) | Percival DB, Walden AT. Spectral Analysis for Physical Applications. | Cambridge University Press; 1993（第 9 章 Nonparametric Spectral Estimation, pp. 187-330）。 | https://doi.org/10.1017/CBO9780511622762 | 专著 | Crossref 专著与章节元数据核验。支持：周期图不一致性、偏差—方差权衡与非参数谱估计框架。限制：非脑电专用，未给出 EEG 参数建议。 |
| (Cohen, 2014, MIT Press) | Cohen MX. Analyzing Neural Time Series Data: Theory and Practice. | MIT Press; 2014. | https://doi.org/10.7551/mitpress/9609.001.0001 | 教材 | Crossref 元数据核验。支持：神经时间序列谱分析的实践框架与常见口径。限制：教材，非原始实验证据；未逐章核对。 |
| (He, 2014, Trends Cogn Sci) | He BJ. Scale-free brain activity: past, present, and future. | Trends Cogn Sci. 2014;18(9):480-487. | https://doi.org/10.1016/j.tics.2014.04.003 | 综述 | PubMed 摘要核验。支持：EEG/MEG/LFP 等多种尺度呈 1/f 样谱，无标度活动与振荡活动并存。限制：生成机制仍有争议，未给出统一参数化方法。 |
| (Donoghue et al., 2020, Nat Neurosci) | Donoghue T, Haller M, Peterson EJ, Varma P, Sebastian P, Gao R, Noto T, Lara AH, Wallis JD, Knight RT, Shestyuk A, Voytek B. Parameterizing neural power spectra into periodic and aperiodic components. | Nat Neurosci. 2020;23(12):1655-1665. | https://doi.org/10.1038/s41593-020-00744-x | 原始研究（方法） | PubMed 摘要核验。支持：常规频带分析混淆周期与非周期参数；提出无需预设频带的参数化算法并在仿真与示例数据上验证。限制：模型假设与拟合稳定性需逐数据集检查；不能支持对所有谱形普遍适用。 |
| (Melman & Victor, 2016, J Neurosci Methods) | Melman T, Victor JD. Robust power spectral estimation for EEG data. | J Neurosci Methods. 2016;268:14-22. | https://doi.org/10.1016/j.jneumeth.2016.04.015 | 原始研究（方法） | PubMed 摘要核验。支持：以多窗为基础的分位数估计与贝叶斯置信区间，在仿真与人体数据上降低大间歇离群值的影响。限制：稳健估计的归一化与解释需调整；未给出在线 BCI 验证。 |
| (Herman et al., 2008, IEEE Trans Neural Syst Rehabil Eng) | Herman P, Prasad G, McGinnity TM, Coyle D. Comparative analysis of spectral approaches to feature extraction for EEG-based motor imagery classification. | IEEE Trans Neural Syst Rehabil Eng. 2008;16(4):317-326. | https://doi.org/10.1109/TNSRE.2008.926694 | 原始研究（对比评测） | PubMed 摘要核验。支持：11 名被试两会话左右手运动想象上，PSD 类方法最一致稳健；时频与小波方法未显示优势。限制：离线分析；任务与预处理固定，不能外推到所有范式。 |
| (Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol) | Pfurtscheller G, Lopes da Silva FH. Event-related EEG/MEG synchronization and desynchronization: basic principles. | Clin Neurophysiol. 1999;110(11):1842-1857. | https://doi.org/10.1016/S1388-2457(99)00141-8 | 理论综述 | Crossref 元数据与既有摘录核验。支持：ERD/ERS 的频带特异性、非相位锁定与空间并存。限制：综述性；具体百分比依赖基线与估计参数。 |
| (Bigdely-Shamlo et al., 2020, NeuroImage) | Bigdely-Shamlo N, Touryan J, Ojeda A, Kothe C, Mullen T, Robbins K. Automated EEG mega-analysis I: Spectral and amplitude characteristics across studies. | NeuroImage. 2020;207:116361. | https://doi.org/10.1016/j.neuroimage.2019.116361 | 原始研究（整合分析） | 摘要级核验：6 站点、18 项研究。支持：元数据一致时通道级与源级谱／幅度特征才可比。限制：观察性整合，不能给出唯一归一化规范。 |
| (Keil et al., 2022, Psychophysiology) | Keil A, Bernat EM, Cohen MX, Ding M, Fabiani M, Gratton G, Kappenman ES, Maris E, Mathewson KE, Ward RT, Weisz N. Recommendations and publication guidelines for studies using frequency domain and time-frequency domain analyses of neural time series. | Psychophysiology. 2022;59(5):e14052. | https://doi.org/10.1111/psyp.14052 | 共识／指南 | 摘要级核验：指出实现与报告差异大，并给出报告建议。支持：窗、段长、重叠、归一化与频带定义应明确记录。限制：不提供具体参数取值，不评价某一实现优劣。 |
| (SciPy Developers, 2026, scipy.signal.welch 文档) | SciPy Developers. scipy.signal.welch — SciPy v1.18.0 Manual. | 在线文档，访问日期 2026-12-08；版本 1.18.0。 | https://docs.scipy.org/doc/scipy/reference/generated/scipy.signal.welch.html | 软件文档 | 全文核验。支持：density（V²/Hz）与 spectrum（V²）两种缩放、单边谱把负频并入正频、默认段长 256 与 50% 重叠、median 平均对离群值的稳健性示例。限制：默认值不是方法学推荐；文档不评价具体 BCI 任务中的参数优劣。 |
