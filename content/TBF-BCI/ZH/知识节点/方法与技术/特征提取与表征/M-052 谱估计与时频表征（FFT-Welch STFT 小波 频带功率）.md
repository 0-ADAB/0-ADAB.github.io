---
publish: true
type: method
title: "谱估计与时频表征（FFT-Welch/STFT/小波/频带功率）"
description: "把时域脑电转成频域或时频域特征的四种基本手段：Welch 谱估计、短时傅里叶变换、小波变换、频带功率与包络提取，以及它们共享的分辨率权衡与参数陷阱。"
aliases: []
review_status: needs_review
agent: DeepSeek-V4.1-Flash
---

# 谱估计与时频表征（FFT-Welch/STFT/小波/频带功率）

> **一句话定义：** 谱估计与时频表征是把脑电从「随时间变化的电压」变换为「按频率或时间-频率组织的功率」的方法族，其共同约束是一条无法绕开的不确定性关系：时间分辨率与频率分辨率不能同时提高 (Percival & Walden, 1993, Cambridge University Press)。

## 快速理解

这一页的四节不是四个可以随便替换的选项，而是**四种不同的取舍**。Welch 谱估计牺牲全部时间信息换取频率分辨率的稳定性，适合做频带功率特征；STFT 用固定窗长换取「局部平稳」的近似，适合做事件相关的时频图；小波用随频率变化的窗长换取「低频用长窗、高频用短窗」的自适应，适合捕捉瞬态；频带功率与包络提取则是在前三种之上再做一层降维，把时频面压成每类若干维特征。

读这一页时抓住三件事。第一是**窗长决定一切**：窗长 $T$ 与频率分辨率 $\Delta f$ 满足 $\Delta f \approx 1/T$，想分辨 8 Hz 与 10 Hz 就需要至少 0.5 s 的数据，而 0.5 s 的窗意味着任何短于 0.5 s 的事件都会被抹平。第二是**估计量有偏且方差大**：单个周期的功率谱估计方差与均值同量级，必须靠分段平均（Welch）或平滑（多窗）才能稳定，而这又进一步损失分辨率。第三是**边界与泄漏**：FFT 隐含周期延拓假设，数据两端不连续会产生泄漏，加窗能压制泄漏但会加宽主瓣。

在 BCI 中的位置很具体：运动想象的 ERD/ERS 特征、SSVEP 的基频与谐波幅值、P300 的时频能量，全都落在这一页的产出上。下游的 CSP、黎曼几何、深度模型吃的都是这里生成的特征或协方差。所以本页的参数选择会一路传导到分类性能，而不是只影响「图好不好看」。

阅读路径：做频带功率特征先读第一节；做事件相关时频分析读第二节；处理瞬态或做跨频段耦合读第三节；需要把时频面压成低维特征读第四节。

## 快速傅里叶变换与 Welch 谱估计

### 方法目标与适用条件

Welch 谱估计的目标是把一段长时程脑电压缩成一条稳定的功率谱密度（power spectral density, PSD）曲线，单位为 V²/Hz，用作频带功率特征、跨条件频谱比较与噪声评估的中间表征。其前提是信号在分析窗内近似平稳，即均值与自相关结构不随时间漂移，段长取数秒（1–4 s）对应 0.25–1 Hz 的频率分辨率。由于它以段间平均换取方差下降，时间信息被整体抹去，只保留平均而言各频率上有多少功率，因此适合运动想象的事件相关去同步／同步（ERD/ERS）、稳态视觉诱发电位的基频与谐波、静息态频谱斜率这类秒级稳定的现象，而不适合捕捉短瞬态与事件相关相位重置（phase resetting），后者须保留时间轴与试次间相位一致性。记录含大幅间歇伪迹时，段平均会被少数段拉偏，宜改用分位数型稳健估计(Melman & Victor, 2016, J Neurosci Methods)。

### 数学定义

离散傅里叶变换（DFT）为 $X_k=\sum_{n=0}^{N-1}x_n e^{-j2\pi kn/N}$，快速傅里叶变换（FFT）只是计算同一变换的快速算法，不改变定义；单段周期图为 $\hat{P}(f_k)=\frac{1}{f_s N}|X_k|^2$。Welch 方法把序列切成 K 段（段长 N、相邻段重叠 D 点），每段乘窗 $w_n$ 后求修正周期图 $P_k^{(i)}=\frac{1}{f_s\sum_n w_n^2}\left|\sum_n w_n x_n^{(i)}e^{-j2\pi kn/N}\right|^2$，再对 K 段取平均。关键性质是平均只降低方差（标准差约按 $1/\sqrt{K}$ 下降，且要求各段近似独立），不降低偏差，偏差由窗形与段长决定，泄漏与主瓣展宽无法靠增加段数消除，这一偏差—方差分离在专著中有系统处理(Percival & Walden, 1993, Cambridge University Press)。归一化最易写错：密度谱须除以采样率与窗能量 $\sum_n w_n^2$，单边谱还须把负频折到正频、除直流与奈奎斯特点外乘 2；漏乘 2 使功率低一半，漏除窗能量使不同窗之间绝对值不可比，漏除采样率则使单位从 V²/Hz 退回 V²。

### 时频分辨率与参数选择

窗长 $T=N/f_s$ 决定频率分辨率，$\Delta f\approx 1/T$，2 s 段对应约 0.5 Hz，主瓣宽度与之同量级；Welch 输出没有时间轴，但每段的有效时间定位仍是 $T$，时间与频率分辨率因此是同一取舍的两端。重叠取 50% 是常用折中：Hann 窗下 50% 既不重复计数也能准确估计功率，矩形窗等更窄的窗需更大重叠（可达 75%）才能使相邻段窗函数之和近似恒定；重叠增加段数从而降低方差，但相邻段不再独立，下降幅度达不到理想的 $1/\sqrt{K}$。矩形窗主瓣最窄而旁瓣最高，强低频成分会泄漏到高频；Hann 窗主瓣约为矩形窗两倍宽、旁瓣衰减快；Hamming 窗第一旁瓣更低但远端衰减慢，权衡细节见经典综述(Harris, 1978, Proc IEEE)。零填充（$nfft>N$）只在频域插值，把栅格变密为 $f_s/nfft$，主瓣宽度不变，不能提高分辨邻近谱峰的能力。

### 实现流程与计算复杂度

流程为逐通道去趋势、分段、加窗、逐段 FFT、按窗能量与采样率归一化、单边化、跨段平均。单次 FFT 为 $O(N\log N)$，K 段合计 $O(KN\log N)$，而 $KN$ 与总样本量同阶，整体近似 $O(M\log N)$，相对按定义计算 DFT 的 $O(MN)$ 是决定性优势，这正是该方法提出的原始动机(Welch, 1967, IEEE Trans Audio Electroacoust)。分段前应逐段去均值，否则直流偏置会在 0 Hz 附近形成平台并向低频泄漏；存在缓慢漂移时可先去线性趋势或高通滤波，但截止频率须远低于关心的最低频带。常用实现中 nperseg 为每段样本数（决定 $\Delta f$ 与段数），noverlap 默认为其一半，window 默认 Hann，detrend 默认常数，nfft 控制零填充，scaling 取 density 得 V²/Hz、取 spectrum 得 V²(SciPy Developers, 2026, scipy.signal.welch 文档)。

### 适用限制与常见误用

第一类误用是把零填充当分辨率提升，报告时应写 $f_s/nperseg$ 而非 $f_s/nfft$。第二类是以单段周期图充当 PSD：周期图渐近无偏但非一致，其相对标准差约为 100%，不足以支撑频带功率比较，必须分段平均或频域平滑。第三类是归一化口径不一致，使不同研究的绝对功率不可比，单边与双边、是否乘 2、是否除窗能量、单位取 V² 还是 V²/Hz，任一环节不同即可差出数倍；Keil 等指出已发表文献中此类分析的实现与报告标准差异极大并给出报告清单(Keil et al., 2022, Psychophysiology)，跨数据集比较还依赖元数据与预处理一致性，Bigdely-Shamlo 等以 18 项研究的整合分析说明可比性需用稳健度量逐项检验(Bigdely-Shamlo et al., 2020, Neuroimage)。第四类是对非平稳数据直接做全段 PSD，把任务切换与伪迹混成一条平均曲线；若关心振荡峰相对 1/f 背景的强弱，还需先分离周期与非周期成分(Donoghue et al., 2020, Nat Neurosci)。

## 短时傅里叶变换（STFT）

### 方法目标与适用条件

短时傅里叶变换把一维脑电展开为以时间与频率为坐标的功率二维分布，适合刻画事件相关的时频结构：[[TBF-BCI/ZH/知识节点/概念与原理/神经表征与认知行为/运动想象|运动想象]] mu/beta 频带事件相关去同步与同步的起始、持续与频宽 (Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol)，以及稳态视觉诱发电位这类对数据段长度敏感的估计问题 (Volosyak et al., 2010, Mechatron Syst Control)；用重叠短段功率序列追踪 alpha 功率下降的做法更早即已出现 (Pfurtscheller & Aranibar, 1977, Electroencephalogr Clin Neurophysiol)。适用条件是事件有明确时间锁时，且所关心成分明显长于窗长，使窗内信号可近似平稳；若成分短于窗长或在窗内快速变频，谱图给出的是平滑后的平均图像而非真实时程。它是以固定分辨率换取可解释性的描述性表征，不是瞬时频率的无偏估计。

### 数学定义

连续形式为 $X(t,f)=\int x(\tau)w(\tau-t)e^{-j2\pi f\tau}\,d\tau$，其中 $w$ 是中心在原点、长度为 $T$ 的实窗，积分只在窗的支撑区内进行，故 $X(t,f)$ 仅依赖 $t$ 前后约 $T$ 秒的信号，这就是用固定窗做局部傅里叶的确切含义；取模平方得谱图 $S(t,f)=|X(t,f)|^{2}$，即功率在时频平面上的分布。离散实现令 $t=n\Delta t$、$f=k/(N\Delta t)$，得 $X[n,k]=\sum_{m=0}^{N-1}x[n+m]w[m]e^{-j2\pi km/N}$，逐帧做 $N$ 点离散傅里叶变换即可。要点在于窗长 $T=N\Delta t$ 一经选定便对所有频点相同，时间与频率分辨率都是常数，不随频率升高而变细，这正是它与小波按频率伸缩窗长的根本差别 (Gabor, 1946, J Inst Electr Eng)。

### 时频分辨率与参数选择

窗长同时决定两个方向的分辨率，$\Delta f\approx 1/T$、$\Delta t\approx T$，二者受 Gabor 极限 $\Delta t\cdot\Delta f\ge 1/4\pi$ 约束，任何窗函数都无法兼顾 (Gabor, 1946, J Inst Electr Eng)。实用规则是分析 8–13 Hz 的 mu/alpha 需 $\Delta f$ 不超过数赫兹，窗长取数百毫秒；分析 4 Hz 以下慢活动需 1 s 以上，否则相邻频点不可分。运动想象研究报告的窗长多在数百毫秒量级，例如 250 Hz 采样下取 140 点窗（约 0.56 s）与 100 点帧移，再抽取 mu 与 beta 能量作分类特征 (Ha & Jeong, 2019, Sensors)；稳态视觉诱发电位若要分辨相隔约 1 Hz 的相邻刺激频率，由 $\Delta f\approx 1/T$ 反推需 1 s 量级的数据段，但现有检索范围内未见统一推荐的具体段长 (Volosyak et al., 2010, Mechatron Syst Control)。重叠率只改变时间轴上的行数，默认 50% 重叠使谱图更密而不改善 $\Delta t$ (SciPy developers, 2025, SciPy documentation)；窗函数则在旁瓣泄漏与主瓣宽度之间折中，Hann 窗为默认选择，需要更强泄漏抑制时采用多窗 (Thomson, 1982, Proc IEEE)。

### 实现流程与计算复杂度

实现流程固定为四步：按帧移切出相互重叠的短段、逐段去均值并乘窗、做 $N$ 点快速傅里叶变换、取模平方换算为功率。计算量由帧数决定，约 $O(N_{f}N\log N)$；$N_{f}$ 与帧移成反比，把重叠率从 50% 提到 75% 会使耗时约翻倍，却不改善频率分辨率。工程上可直接调用 scipy.signal.stft，nperseg、noverlap、nfft 与 scaling 分别控制窗内点数、帧移、变换长度与功率标定，默认 nperseg 为 256、noverlap 取其一半，返回频率轴、时间轴与复系数矩阵 (SciPy developers, 2025, SciPy documentation)。周期图谱估计的方差与频点数同阶、不随数据变长而下降，用多个正交窗加权平均的多窗法可降低方差并抑制泄漏，代价是频率分辨率按窗数展宽 (Thomson, 1982, Proc IEEE)；其统计性质与实现细节已有专著系统讨论 (Percival & Walden, 1993, Cambridge University Press)。

### 适用限制与常见误用

最常见误用是把谱图读作大脑真实的时频活动，忽略它是窗长卷积后的平滑结果：持续约 100 ms 的爆发在 500 ms 窗下被摊薄成低幅、时程拉长的斑块，峰值功率与真实幅度不可比 (Cohen, 2014, MIT Press)。其次是用短窗分析低频，$T=250$ ms 时 $\Delta f\approx 4$ Hz，theta 与 alpha 的相邻频点已经混叠，此时报告低频能量升高缺乏频率归属上的依据。再次是把不同窗长或不同重叠率的谱图并列比较或直接相减，两者平滑尺度不同，差值可能完全来自参数而非生理。第四是基线归一化方式不统一：以刺激前平均功率为分母的相对变化、$10\log_{10}$ 的 dB 变换与 ERD 百分比三种写法数值不可互换，而单试次归一化本身就会改变结果对噪声试次的敏感度 (Grandchamp & Delorme, 2011, Front Psychol)；若再逐像素做显著性检验而不校正多重比较，假阳性会大量出现 (Durka et al., 2004, IEEE Trans Biomed Eng)。此外，谱图类特征在运动想象分类中并不必然优于简单的频带功率 (Herman et al., 2008, IEEE Trans Neural Syst Rehabil Eng)。

## 小波时频分析

### 方法目标与适用条件

小波时频分析用同一母小波经平移与伸缩得到的分析函数匹配信号，等价于窗长随频率变化：低频长窗、高频短窗。它适合非平稳、宽频带、事件时刻不确定的脑电，如棘波尖波的陡升沿与诱发电位中数十毫秒量级的快速成分。非相位锁定的 induced gamma 在跨试次平均后消失，只能靠单试次时频功率观察 (Tallon-Baudry et al., 1997, J Neurosci)，诱发型与 induced 型的区分是它的经典场景 (Tallon-Baudry & Bertrand, 1999, Trends Cogn Sci)。在 BCI 中它服务于事件相关时频特征与单试次 ERP 提取，不替代长时窗的频带功率估计。

### 数学定义

连续小波变换（continuous wavelet transform, CWT）定义为 $W(a,b)=\frac{1}{\sqrt{a}}\int x(t)\psi^{*}\left(\frac{t-b}{a}\right)dt$，$a>0$ 为尺度、$b$ 为平移量；$\psi$ 满足容许性条件时变换等距且可自反演 (Grossmann & Morlet, 1984, SIAM J Math Anal)。复 Morlet 小波为 $\psi(t)=\exp(i2\pi f_c t)\exp(-t^{2}/2\sigma_t^{2})$，中心频率 $f_c$ 固定，故 $f\approx f_c/a$，完成这一步换算横轴才代表赫兹。离散小波变换（discrete wavelet transform, DWT）取二进网格 $a=2^{j}$、$b=k2^{j}$，对应多分辨率分解，每层输出近似与细节系数 (Mallat, 1989, IEEE Trans Pattern Anal Mach Intell)。尺度不是频率：它是无量纲的伸缩因子，与频率的对应取决于母小波中心频率与采样率，同一尺度在不同母小波下对应的赫兹数可差数倍。

### 时频分辨率与参数选择

小波给出的是自适应时频网格，$\Delta t$ 随尺度增大而增大、$\Delta f$ 随之减小，乘积受不确定性关系约束，不存在全能参数。可调的是复 Morlet 的周期数（number of cycles），它等价于高斯包络宽度：增大则频率分辨率升、时间定位降；该参数不直观，建议用时间与频率平滑的半高全宽参数化 (Cohen, 2019, Neuroimage)。母小波选择同样要付代价：复 Morlet 提供相位、适合振荡分析但时域支撑长；Mexican hat 时间定位好、频率分离弱；Daubechies 正交紧支撑、适合 DWT 与去噪，却无解析相位。尺度范围应覆盖目标频段并留冗余；数据两端受有限长度影响形成影响锥（cone of influence），锥内功率不可直接解释 (Torrence & Compo, 1998, Bull Am Meteorol Soc)。

### 实现流程与计算复杂度

CWT 的直接实现是逐尺度卷积，复杂度 $O(N_s N)$（$N_s$ 为尺度数）；改用频域卷积后每尺度为 $O(N\log N)$，pywt.cwt 的 method 参数在 conv 与 fft 间切换 (PyWavelets Developers, 2026, 官方文档)。实用流程为去趋势或带通、按目标频段换算尺度、逐试次变换取模平方得功率、基线 dB 归一化、任务窗内平均。pywt.cwt 需显式给出 scales 与 sampling\_period，换算用 pywt.scale2frequency 或 pywt.frequency2scale，precision 低于 12 会使系数出现锯齿畸变；scipy.signal.cwt 自 1.12 起弃用、计划在 1.15 移除 (SciPy Developers, 2024, SciPy 1.12 文档)。DWT 走 Mallat 塔式算法，每层滤波后二抽取，总运算量随层数线性增长，重构由逆变换完成；正交基下精确可逆，双正交基需配对的对偶滤波器 (Mallat, 1989, IEEE Trans Pattern Anal Mach Intell)。

### 适用限制与常见误用

最常见的错误是把尺度直接当频率轴标注，未做 $f\approx f_c/a$ 换算，整幅时频图频段错位。其次是把影响锥内的系数当真实活动，试次边界与长伪迹附近的功率抬升多为边界效应 (Torrence & Compo, 1998, Bull Am Meteorol Soc)。第三是用 DWT 做频谱分析：二进划分使每层带宽逐层翻倍，alpha 与 beta 可能并入同一层。第四是周期数取大，看似频率更准，实则时间定位变差，P300 或棘波的能量会被抹到数百毫秒之外 (Cohen, 2019, Neuroimage)。此外，对频谱分析常用母小波，小波变换与加窗傅里叶变换、Hilbert 变换数学等价，小波的优势是尺度自适应而非更高分辨率 (Bruns, 2004, J Neurosci Methods)。单试次功率的方差与均值同量级，不做平均或基线校正易把噪声读成诱发响应；基于 CWT 与学生 t 统计量的 t-CWT 已在 BCI Competition 2003 的 P300 拼写器与慢皮层电位数据集上取得该竞赛最佳分类 (Bostanov, 2004, IEEE Trans Biomed Eng)。

## 频带功率与包络提取

### 方法目标与适用条件

频带功率（band power）与包络提取（envelope extraction）把时频面在一条频带、一个时间窗内的取值压成一个标量，即分类器看到的「每类每频带一个数」。运动想象靠 μ 与 β 段功率在想象时下降、结束后回升工作 (Pfurtscheller & Neuper, 2001, Proc IEEE)，稳态视觉诱发电位则取刺激频率及其谐波处的幅值。它适用于窗内近似平稳、判决只需窗口级时间粒度、且要求低维可解释与在线递推的场景；需要毫秒级定位或相位时，应回到完整时频面，因为压缩之后，窗内功率相同而波形结构不同的片段不再可区分。

### 数学定义

时域法是带通后取均方，$P_{b}=\frac{1}{T}\int_{T}|(x*h_{b})(t)|^{2}dt$；频域法用 Welch 周期图在频带上积分，$P_{b}=\int_{f_{1}}^{f_{2}}\hat{S}(f)df$，估计量由分段、加窗、平均构成 (Welch, 1967, IEEE Trans Audio Electroacoust)；解析信号法取 $z(t)=x_{b}(t)+i\mathcal{H}[x_{b}](t)$ 的模 $A(t)$，功率为 $A^{2}(t)$ 的窗内均值，事件相关去同步（event-related desynchronization, ERD）即调幅信号的积分 (Clochon et al., 1996, Electroencephalogr Clin Neurophysiol)。三者不严格等价：常用基函数下形式与谱幅值等价 (Bruns, 2004, J Neurosci Methods)，但滤波器过渡带使时域法实际通过的频段宽于标称区间，Welch 法对离散频点求和、端点落在频点之间时需插值；Hilbert 法另要求窄带，否则 $A(t)$ 不再是包络 (Boashash, 1992, Proc IEEE)。ERD 的常用归一化为 $ERD\%=\frac{P_{task}-P_{ref}}{P_{ref}}\times 100$ (Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol)。

### 时频分辨率与参数选择

带通宽度同时决定频率选择性与可分辨的事件尺度：越窄抗宽带噪声越好，但过渡带占比与群延迟增大，短窗内功率估计越不稳；阶数换取过渡带陡度，代价是计算量与相位失真，前向-反向滤波可消相位失真，却使有效阶数翻倍。包络的平滑窗长要与事件尺度匹配：接近 ERD 持续时间会把起始时刻抹平，远短于振荡周期则包络剧烈起伏。Hilbert 包络只在窄带前提下有意义，宽带信号直接取模会得到随瞬时相位跳变的高频抖动；替代做法是复解调（demodulated band transform），以复指数搬移加低通完成分解，效率高且谱泄漏极小 (Kovach & Gander, 2016, J Neurosci Methods)。取对数（dB）把乘性个体差异变为加性偏移，同时压缩大幅值端的区分度；基线校正宜先在单试次内居中再校正，否则刺激后功率会系统性正偏 (Grandchamp & Delorme, 2011, Front Psychol)。

### 实现流程与计算复杂度

典型流程是带通、平方或取 Hilbert 模、窗内平滑或跨试次平均，最后按频带与通道展平。计算量几乎全落在滤波：长度 $L$ 的 FIR 对 $N$ 点数据为 $O(NL)$，改用 FFT 重叠相加为 $O(N\log N)$，二阶节级联的 IIR 每样本只需常数次乘加，故在线系统多用 IIR 递推逐点更新带通状态与包络，把延迟压在一个窗长以内。特征维数等于频带数乘通道数，这既是它相对时频图的优势，也是它丢失窗内时间结构的原因。

### 适用限制与常见误用

最常见的错误是对宽带信号直接做 Hilbert 包络，把多个成分的拍频当成真实调制。第二类出在归一化：基线窗长度不同，算出的 ERD% 不可直接比较；跨被试比较绝对功率更不可靠，因为电极阻抗与头皮导电性都会改变头皮幅值，此点在现有检索范围内只能作为机制推论陈述，未核到系统量化该偏差的文献，不过颅骨厚度的作用有限，其与 alpha 功率的相关仅 $r=-0.36$ 至 $0.10$ (Hagemann et al., 2008, Clin Neurophysiol)。第三类是频带边界固定：按个体 alpha 频率（individual alpha frequency, IAF）成比例设定带宽优于固定带宽 (Doppelmayr et al., 1998, Biol Cybern)，运动想象中按被试选频带也优于固定 8–30 Hz 宽带 (Wei & Wei, 2016, J Integr Neurosci)，其前提是能快速定出该频率 (Iwama & Ushiba, 2024, IEEE Trans Neural Syst Rehabil Eng)。最后是把功率下降直接读作激活：单极导联上的下降未必来自局部去同步，参考电极与容积传导同样能造成。

## 关键文献与资料

| 归属小节 | 正文引用 | 作者／机构、年份与题名 | 期刊／发布信息 | DOI／稳定链接 | 来源性质 | 主要支持与限制 |
| --- | --- | --- | --- | --- | --- | --- |
| 快速傅里叶变换与 Welch 谱估计 | (Bigdely-Shamlo et al., 2020, Neuroimage) | Bigdely-Shamlo N, Touryan J, Ojeda A, Kothe C, Mullen T, Robbins K. Automated EEG mega-analysis I: Spectral and amplitude characteristics across studies. | Neuroimage. 2020;207:116361. | https://doi.org/10.1016/j.neuroimage.2019.116361 | 原始研究 | 摘要级核验：6 个站点 18 项研究的整合分析，以通道幅度与离散度的稳健度量检验跨研究可比性，并指出元数据一致时通道级与源级整合才可行。不能支持绝对功率在任意两篇文献间必然不可比的强断言，只说明可比性需逐项检验。 |
| 快速傅里叶变换与 Welch 谱估计 | (Donoghue et al., 2020, Nat Neurosci) | Donoghue T, et al. Parameterizing neural power spectra into periodic and aperiodic components. | Nat Neurosci. 2020;23(12):1655-1665. | https://doi.org/10.1038/s41593-020-00744-x | 原始研究 | 仅题录核验（Crossref 元数据）。可支持谱功率可分解为周期与非周期成分、峰高受 1/f 背景影响这一方法学前提；不能支持具体拟合参数、适用频段边界或其在 BCI 任务上的效应量。 |
| 快速傅里叶变换与 Welch 谱估计 | (Harris, 1978, Proc IEEE) | Harris FJ. On the use of windows for harmonic analysis with the discrete Fourier transform. | Proc IEEE. 1978;66(1):51-83. | https://doi.org/10.1109/proc.1978.10837 | 综述 | 仅题录核验。可支持窗函数存在主瓣宽度与旁瓣抑制的权衡、须按信号与目的选择；不能支持具体旁瓣电平数值（本节刻意未列 dB 值），也不能支持对脑电数据的最优窗结论。 |
| 快速傅里叶变换与 Welch 谱估计 | (Keil et al., 2022, Psychophysiology) | Keil A, Bernat EM, Cohen MX, Ding M, Fabiani M, Gratton G, Kappenman ES, Maris E, Mathewson KE, Ward RT, Weisz N. Recommendations and publication guidelines for studies using frequency domain and time-frequency domain analyses of neural time series. | Psychophysiology. 2022;59(5):e14052. | https://doi.org/10.1111/psyp.14052 | 共识／指南 | 摘要级核验：原文明确指出已发表文献中此类分析的实现与报告标准差异极大，并给出报告指南以促进可重复性。可支持报告口径不一致导致跨研究比较困难；不能支持具体某篇论文的功率值错误，也不能给出唯一正确的归一化规范。 |
| 快速傅里叶变换与 Welch 谱估计 | (Melman & Victor, 2016, J Neurosci Methods) | Melman T, Victor JD. Robust power spectral estimation for EEG data. | J Neurosci Methods. 2016;268:14-22. | https://doi.org/10.1016/j.jneumeth.2016.04.015 | 原始研究 | 摘要级核验：确认其以多窗谱为起点、末步换成分位数估计并配贝叶斯置信区间，在仿真与人体数据上降低大幅间歇伪迹对谱估计的影响。不能支持 Welch 平均本身的偏差性质，也不能给出伪迹比例与谱偏差的定量关系。 |
| 快速傅里叶变换与 Welch 谱估计 | (Percival & Walden, 1993, Cambridge University Press) | Percival DB, Walden AT. Spectral Analysis for Physical Applications. | Cambridge University Press; 1993. 第 9 章 Nonparametric Spectral Estimation, pp.187-330. | https://doi.org/10.1017/cbo9780511622762 | 专著 | 仅题录核验（Crossref 专著与章节元数据，ISBN 9780521355322）。可支持非参数谱估计存在系统的偏差—方差处理；不能支持正文之外的任何公式、窗参数或数值。 |
| 快速傅里叶变换与 Welch 谱估计 | (SciPy Developers, 2026, scipy.signal.welch 文档) | SciPy Developers. scipy.signal.welch — SciPy v1.18.0 Manual. | 在线文档，访问于 2026 年。 | https://docs.scipy.org/doc/scipy/reference/generated/scipy.signal.welch.html | 软件文档 | 全文核验：确认 nperseg 默认 256、noverlap 默认 nperseg//2、nfft 为零填充、detrend 默认 constant、scaling 分 density（V²/Hz）与 spectrum（V²）、单边谱把负频并入正频，并说明 Hann 窗下 50% 重叠的折中理由。不能支持：默认值不等于方法学推荐，文档不评价参数对具体 BCI 任务的优劣。 |
| 快速傅里叶变换与 Welch 谱估计；频带功率与包络提取 | (Welch, 1967, IEEE Trans Audio Electroacoust) | Welch PD. The use of fast Fourier transform for the estimation of power spectra: a method based on time averaging over short, modified periodograms. | IEEE Trans Audio Electroacoust. 1967;15(2):70-73. | https://doi.org/10.1109/tau.1967.1161901 | 原始研究（方法） | 仅题录核验（Crossref 元数据，题名、卷期页一致）。可支持方法归属与以 FFT 加速、短段修正周期图时间平均的框架；不能支持具体段长、重叠比例建议或归一化公式细节。 |
| 短时傅里叶变换（STFT） | (Cohen, 2014, MIT Press) | Cohen MX. 2014. Analyzing Neural Time Series Data: Theory and Practice（Short-Time FFT 一章，pp. 215-222） | MIT Press | 10.7551/mitpress/9609.001.0001 | 教材 | 题录级核验（Crossref，含该章 DOI 10.7551/mitpress/9609.003.0020）。可支持：窗长平滑效应、时频表征取舍等教学性表述的出处。不能支持：原始实验证据；未逐字核对正文内容。 |
| 短时傅里叶变换（STFT） | (Durka et al., 2004, IEEE Trans Biomed Eng) | Durka PJ, Zygierewicz J, Klekowicz H, Ginter J, Blinowska KJ. 2004. On the statistical significance of event-related EEG desynchronization and synchronization in the time-frequency plane | IEEE Trans Biomed Eng 51(7):1167-1175 | 10.1109/TBME.2004.827341 | 原始研究（统计方法） | 摘要级核验（PubMed 15248533）。可支持：时频面逐点显著性需 resel 重采样与 FDR 类多重比较校正。不能支持：特定软件实现细节与阈值取值。 |
| 短时傅里叶变换（STFT） | (Gabor, 1946, J Inst Electr Eng) | Gabor D. 1946. Theory of communication. Part 1: The analysis of information | J Inst Electr Eng 93(26):429-441 | 10.1049/ji-3-2.1946.0074 | 原始研究（经典） | 题录级核验（Crossref）。可支持：以固定窗做局部傅里叶、以及时间—频率分辨率乘积下界的思想来源。不能支持：现代离散实现细节；该文分三部分刊于 429-441、442-445、445-457，合订常被引作 429-457。 |
| 短时傅里叶变换（STFT） | (Grandchamp & Delorme, 2011, Front Psychol) | Grandchamp R, Delorme A. 2011. Single-trial normalization for event-related spectral decomposition reduces sensitivity to noisy trials | Front Psychol 2:236 | 10.3389/fpsyg.2011.00236 | 原始研究 | 摘要级核验（PubMed 21994498）。可支持：单试次基线归一化会改变结果对噪声试次的敏感度，即归一化选择影响稳健性。不能支持：三种归一化写法之间可换算，摘要未给公式。 |
| 短时傅里叶变换（STFT） | (Ha & Jeong, 2019, Sensors) | Ha KW, Jeong JW. 2019. Motor Imagery EEG Classification Using Capsule Networks | Sensors 19(13):2854 | 10.3390/s19132854 | 原始研究（方法应用） | 全文级核验（PMC6651225）。可支持：BCI IV 2b 数据 250 Hz 采样、2 s 段，其 STFT 取 140 点窗与 100 点帧移（约 0.56 s 窗、0.4 s 帧移），再抽取 mu/beta 能量。不能支持：该窗长为最优或领域通用推荐，作者未做窗长扫描。 |
| 短时傅里叶变换（STFT） | (Herman et al., 2008, IEEE Trans Neural Syst Rehabil Eng) | Herman P, Prasad G, McGinnity TM, Coyle D. 2008. Comparative analysis of spectral approaches to feature extraction for EEG-based motor imagery classification | IEEE Trans Neural Syst Rehabil Eng 16(4):317-326 | 10.1109/TNSRE.2008.926694 | 原始研究（对比评测） | 摘要级核验（PubMed 18701380）。可支持：11 名被试两 session 的左右手运动想象上 PSD 类方法最稳健一致，时频能量分布类方法未显示优势。不能支持：STFT 在其他范式或频带上一律劣于 PSD。 |
| 短时傅里叶变换（STFT） | (Percival & Walden, 1993, Cambridge University Press) | Percival DB, Walden AT. 1993. Spectral Analysis for Physical Applications: Multitaper and Conventional Univariate Techniques | Cambridge University Press | 10.1017/CBO9780511622762 | 专著 | 题录级核验（Crossref）。可支持：多窗与常规单窗谱估计的系统处理及其统计性质。不能支持：EEG/BCI 特定结论；未核到具体章节页码。 |
| 短时傅里叶变换（STFT） | (Pfurtscheller & Aranibar, 1977, Electroencephalogr Clin Neurophysiol) | Pfurtscheller G, Aranibar A. 1977. Event-related cortical desynchronization detected by power measurements of scalp EEG | Electroencephalogr Clin Neurophysiol 42(6):817-826 | 10.1016/0013-4694(77)90235-8 | 原始研究 | 摘要级核验（PubMed 67933）。可支持：以重叠 EEG 段的序列功率测量追踪 alpha 频带功率下降，分帧功率序列这一做法在 1970 年代已成型。不能支持：其窗长、重叠率与频带边界，摘要未给出。 |
| 短时傅里叶变换（STFT） | (Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol) | Pfurtscheller G, Lopes da Silva FH. 1999. Event-related EEG/MEG synchronization and desynchronization: basic principles | Clin Neurophysiol 110(11):1842-1857 | 10.1016/S1388-2457(99)00141-8 | 原始研究（理论综述） | 摘要级核验（PubMed 10576479）。可支持：ERD/ERS 非相位锁定、具频带特异性、可在同一时刻不同皮层区域并存，且可从时间与空间两个维度量化。不能支持：具体 ERD 百分比代数式与任何窗长建议，全文未取到。 |
| 短时傅里叶变换（STFT） | (SciPy developers, 2025, SciPy documentation) | SciPy developers. 2025. scipy.signal.stft（官方 API 文档） | SciPy v1.18.0 文档 | https://docs.scipy.org/doc/scipy/reference/generated/scipy.signal.stft.html | 软件文档 | 全文级核验。可支持：参数名、默认 nperseg=256 与默认 50% 重叠、返回 f/t/Zxx、scaling 取值，以及该接口已标 legacy 并推荐 ShortTimeFFT。不能支持：任何神经科学层面的参数建议。 |
| 短时傅里叶变换（STFT） | (Thomson, 1982, Proc IEEE) | Thomson DJ. 1982. Spectrum estimation and harmonic analysis | Proc IEEE 70(9):1055-1096 | 10.1109/PROC.1982.12433 | 原始研究（方法学） | 题录级核验（Crossref）。可支持：多窗（multitaper）谱估计的原始出处，即以一组正交窗加权平均降方差、以时间—带宽积控制泄漏。不能支持：窗数选择与其在 EEG 上的表现，正文仅作方法归属引用。 |
| 短时傅里叶变换（STFT） | (Volosyak et al., 2010, Mechatron Syst Control) | Volosyak I, Cecotti H, Gräser A. 2010. Steady-State Visual Evoked Potential Response - Impact of the Time Segment Length | Mechatron Syst Control 7(7) | 10.2316/j.2010.216.680-0145 | 原始研究 | 仅题录级核验（Crossref 元数据，无摘要，参考文献计数为 0）。可支持：SSVEP 响应估计受数据段长度影响这一议题确有此专门研究。不能支持：任何具体段长数值或结论方向，正文未引其数据。 |
| 小波时频分析 | (Bostanov, 2004, IEEE Trans Biomed Eng) | Bostanov V. BCI Competition 2003—Data sets Ib and IIb: feature extraction from event-related brain potentials with the continuous wavelet transform and the t-value scalogram. | IEEE Trans Biomed Eng. 2004;51(6):1057-1061. | https://doi.org/10.1109/TBME.2004.826702 | 原始研究 | 核验深度：PubMed 摘要＋Crossref 题录。可支持 t-CWT 的方法构成（CWT 与学生 t 统计量）及在 P300 speller 与 SCP 两个数据集上取得该竞赛最佳分类。摘要未给准确率数值，不能支持具体百分比、被试数与统计检验。 |
| 小波时频分析；频带功率与包络提取 | (Bruns, 2004, J Neurosci Methods) | Bruns A. Fourier-, Hilbert- and wavelet-based signal analysis: are they really different approaches? | J Neurosci Methods. 2004;137(2):321-332. | https://doi.org/10.1016/j.jneumeth.2004.03.002 | 方法论文 | 核验深度：PubMed 摘要。可支持在频谱分析常用小波类下 Fourier、Hilbert、小波三法形式等价，且谱幅值在实际神经信号上结果等价。不能支持任意实现下的等价性；带通过渡带与积分端点造成的差异属实现层面推论，该文摘要未涉及。 |
| 小波时频分析 | (Cohen, 2019, Neuroimage) | Cohen MX. A better way to define and describe Morlet wavelets for time-frequency analysis. | Neuroimage. 2019;199:81-86. | https://doi.org/10.1016/j.neuroimage.2019.05.048 | 方法论文 | 核验深度：PubMed 摘要。可支持周期数参数不直观、控制时间精度与频谱精度的权衡、可用半高全宽重新参数化。摘要未给推荐 FWHM 数值，不能支持具体取值建议。 |
| 小波时频分析 | (Grossmann & Morlet, 1984, SIAM J Math Anal) | Grossmann A, Morlet J. Decomposition of Hardy functions into square integrable wavelets of constant shape. | SIAM J Math Anal. 1984;15(4):723-736. | https://doi.org/10.1137/0515056 | 原始研究（理论） | 核验深度：Crossref 摘要＋题录。可支持恒定形状小波族、容许性条件、变换等距且自反演。不能支持任何 EEG 应用结论，也不含周期数或尺度-频率换算的实用建议。 |
| 小波时频分析 | (Mallat, 1989, IEEE Trans Pattern Anal Mach Intell) | Mallat SG. A theory for multiresolution signal decomposition: the wavelet representation. | IEEE Trans Pattern Anal Mach Intell. 1989;11(7):674-693. | https://doi.org/10.1109/34.192463 | 原始研究（理论） | 核验深度：仅题录（Crossref 与 Semantic Scholar 元数据，摘要被出版方屏蔽）。可支持该文提出多分辨率分解框架与二进尺度表示。塔式分解的线性总复杂度与正交／双正交重构条件属该框架的标准推论，正文按通行教材口径表述；未读全文，不能支持原文的具体滤波器系数与复杂度表述原文。 |
| 小波时频分析 | (PyWavelets Developers, 2026, 官方文档) | PyWavelets 文档：Continuous Wavelet Transform (CWT) 与 Discrete Wavelet Transform (DWT) 两页 | PyWavelets 官方文档（Sphinx 构建，版权 2006-2026）。 | https://pywavelets.readthedocs.io/en/latest/ref/cwt.html ; https://pywavelets.readthedocs.io/en/latest/ref/dwt-discrete-wavelet-transform.html | 软件文档 | 核验深度：两页正文。可支持 cwt 参数（scales、sampling\_period、method 取 conv 或 fft、precision）、conv 为 O(N\_s·N)、fft 为 O(N log2 N)、scale2frequency 与 frequency2scale、DWT 接口与系数长度公式。文档未给 EEG 场景推荐参数，不能支持参数优选结论。 |
| 小波时频分析 | (SciPy Developers, 2024, SciPy 1.12 文档) | scipy.signal.cwt | SciPy v1.12.0 手册。 | https://docs.scipy.org/doc/scipy-1.12.0/reference/generated/scipy.signal.cwt.html | 软件文档 | 核验深度：函数页正文。可支持 1.12 弃用、计划在 1.15 移除、建议改用 PyWavelets。未核最新版是否已完成移除，不能支持移除后的替代接口细节。 |
| 小波时频分析 | (Tallon-Baudry & Bertrand, 1999, Trends Cogn Sci) | Tallon-Baudry C, Bertrand O. Oscillatory gamma activity in humans and its role in object representation. | Trends Cogn Sci. 1999;3(4):151-162. | https://doi.org/10.1016/S1364-6613(99)01299-1 | 综述 | 核验深度：PubMed 摘要。可支持诱发型／induced 型 gamma 的分类及其分析方法综述定位。不能支持具体小波参数、频段边界数值，也不含 BCI 分类性能。 |
| 小波时频分析 | (Tallon-Baudry et al., 1997, J Neurosci) | Tallon-Baudry C, Bertrand O, Delpuech C, Permier J. Oscillatory gamma-band (30-70 Hz) activity induced by a visual search task in humans. | J Neurosci. 1997;17(2):722-734. | https://doi.org/10.1523/JNEUROSCI.17-02-00722.1997 | 原始研究 | 核验深度：PubMed 摘要。可支持非相位锁定 gamma 在平均数据中消失、约 280 ms 潜伏期抖动、早期相位锁定成分 35／38 Hz。摘要未说明所用小波参数，不能支持方法学细节与统计结果。 |
| 小波时频分析 | (Torrence & Compo, 1998, Bull Am Meteorol Soc) | Torrence C, Compo GP. A practical guide to wavelet analysis. | Bull Am Meteorol Soc. 1998;79(1):61-78. | https://doi.org/10.1175/1520-0477(1998)079<0061:APGTWA>2.0.CO;2 | 方法指南（跨领域） | 核验深度：作者主页公开的摘要与全文分节目录（含 Choice of Scales、Cone of Influence、Wavelet Scale and Fourier Frequency、Reconstruction）。可支持影响锥概念、尺度-频率关系与边缘效应的存在。PDF 正文未能解析，不能支持具体公式常数与显著性阈值数值。 |
| 频带功率与包络提取 | (Boashash, 1992, Proc IEEE) | Boashash B. Estimating and interpreting the instantaneous frequency of a signal. I. Fundamentals. | Proc IEEE. 1992;80(4):520-538. | https://doi.org/10.1109/5.135376 | 综述（信号处理） | 核验深度：仅题录（Crossref 元数据，摘要被出版方屏蔽）。可支持解析信号与瞬时频率的基本框架归属。未读全文，不能支持「窄带前提」的原文表述与反例；正文该要求系依解析信号理论作出，未逐字核到原文。 |
| 频带功率与包络提取 | (Clochon et al., 1996, Electroencephalogr Clin Neurophysiol) | Clochon P, Fontbonne J, Lebrun N, Etévenon P. A new method for quantifying EEG event-related desynchronization: amplitude envelope analysis. | Electroencephalogr Clin Neurophysiol. 1996;98(2):126-129. | https://doi.org/10.1016/0013-4694(95)00192-1 | 原始研究（方法） | 核验深度：PubMed 摘要。可支持 ERD 与调幅信号包络积分在数学上对应、包络法时间分辨率优于经典 ERD 计算。摘要未给滤波器参数与量化误差，不能支持具体窗长、带宽或与其他方法的数值比较。 |
| 频带功率与包络提取 | (Doppelmayr et al., 1998, Biol Cybern) | Doppelmayr M, Klimesch W, Pachinger T, Ripper B. Individual differences in brain dynamics: important implications for the calculation of event-related band power. | Biol Cybern. 1998;79(1):49-57. | https://doi.org/10.1007/s004220050457 | 原始研究（方法） | 核验深度：PubMed 摘要。可支持固定频带计算 ERD 的缺陷、按个体 alpha 频率成比例调整频带与带宽的做法，以及该方法在 oddball 范式中优于固定频率与固定带宽。仅覆盖 alpha/theta 与 oddball，不能支持运动想象或 BCI 分类性能。 |
| 频带功率与包络提取 | (Grandchamp & Delorme, 2011, Front Psychol) | Grandchamp R, Delorme A. Single-trial normalization for event-related spectral decomposition reduces sensitivity to noisy trials. | Front Psychol. 2011;2:236. | https://doi.org/10.3389/fpsyg.2011.00236 | 原始研究（方法） | 核验深度：PubMed 摘要。可支持单试次先做基线校正会使刺激后 ERSP 系统性正偏、先做试次内归一化再基线校正可降低高幅伪迹试次的权重并对离群值稳健。摘要未给 ERD% 场景数值，不能支持该做法在运动想象分类上的增益。 |
| 频带功率与包络提取 | (Hagemann et al., 2008, Clin Neurophysiol) | Hagemann D, Hewig J, Walter C, Naumann E. Skull thickness and magnitude of EEG alpha activity. | Clin Neurophysiol. 2008;119(6):1271-1280. | https://doi.org/10.1016/j.clinph.2008.02.010 | 原始研究 | 核验深度：PubMed 摘要。可支持 49 人 58 通道、3 次间隔 5 周，颅骨厚度（MRI）与额／颞／顶 alpha 功率相关仅 r=-.36 至 .10，作者结论为颅内源贡献远大于颅骨厚度差异。仅覆盖 alpha 与静息态，不能支持其他频段，也不能反证电极阻抗等因素不影响绝对功率。 |
| 频带功率与包络提取 | (Iwama & Ushiba, 2024, IEEE Trans Neural Syst Rehabil Eng) | Iwama S, Ushiba J. Rapid-IAF: rapid identification of individual alpha frequency in EEG data using sequential Bayesian estimation. | IEEE Trans Neural Syst Rehabil Eng. 2024;32:915-922. | https://doi.org/10.1109/TNSRE.2024.3365197 | 原始研究（方法） | 核验深度：PubMed 摘要。可支持 N=147、95% 被试可用不足 26 s 静息数据定出 IAF（传统方法需 2–15 min）、IAF 与感觉运动节律 ERD 最显著频率对应、IAF 跨 session 比后者更稳定。摘要未给 BCI 分类结果，不能支持「个体化 IAF 提升在线 BCI 性能」这一因果结论。 |
| 频带功率与包络提取 | (Kovach & Gander, 2016, J Neurosci Methods) | Kovach CK, Gander PE. The demodulated band transform. | J Neurosci Methods. 2016;261:135-154. | https://doi.org/10.1016/j.jneumeth.2015.12.004 | 原始研究（方法） | 核验深度：PubMed 摘要。可支持窗式傅里叶分解存在计算效率与谱泄漏的固有权衡、复解调（DBT）效率高且谱泄漏极小、可用于非平稳窄带噪声的自适应滤波。摘要未给实现参数，不能支持滤波器阶数、时窗长度或与 Hilbert 法的定量误差比较。 |
| 频带功率与包络提取 | (Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol) | Pfurtscheller G, Lopes da Silva FH. Event-related EEG/MEG synchronization and desynchronization: basic principles. | Clin Neurophysiol. 1999;110(11):1842-1857. | https://doi.org/10.1016/S1388-2457(99)00141-8 | 综述（原理） | 核验深度：PubMed 摘要。可支持 ERD/ERS 非相位锁定、高度频带特异、同一或不同头皮位置可同时出现 ERD 与 ERS。摘要未含 ERD 百分比公式，正文所写归一化式为该领域通行形式，其归属是领域惯例而非摘要逐字内容。 |
| 频带功率与包络提取 | (Pfurtscheller & Neuper, 2001, Proc IEEE) | Pfurtscheller G, Neuper C. Motor imagery and direct brain-computer communication. | Proc IEEE. 2001;89(7):1123-1134. | https://doi.org/10.1109/5.939829 | 综述 | 核验深度：仅题录（Crossref 元数据；IEEE 摘要被出版方屏蔽，Semantic Scholar 亦无摘要）。可支持题名、卷期页码与该文作为运动想象 BCI 控制信号总体论述的定位。未读全文，不能支持 μ/β 频段的具体边界、ERD 百分比或分类正确率。 |
| 频带功率与包络提取 | (Wei & Wei, 2016, J Integr Neurosci) | Wei Z, Wei Q. The backtracking search optimization algorithm for frequency band and time segment selection in motor imagery-based brain-computer interfaces. | J Integr Neurosci. 2016;15(3):347-364. | https://doi.org/10.1142/S0219635216500229 | 原始研究 | 核验深度：PubMed 摘要。可支持 CSP 性能高度依赖被试特异的频带与时间段、按被试选带显著优于固定 8–30 Hz 宽带 CSP。摘要未给被试数与正确率数值，不能支持个体化增益的幅度，也不能支持该流程在在线系统中的可行性。 |

## 相关节点

- [[TBF-BCI/ZH/知识节点/方法与技术/预处理与伪迹处理/M-037 滤波、参考与基线处理（抗混叠 带通陷波 重参考 表面拉普拉斯 去趋势）|M-037 滤波、参考与基线处理（抗混叠 带通陷波 重参考 表面拉普拉斯 去趋势）]]：谱估计之前必须先确定带通范围与采样率，本节的分辨率上限由那里决定。
- [[TBF-BCI/ZH/知识节点/神经信号/节律与频带/G-009 神经振荡频带（δ θ α μ β γ 高γ）|G-009 神经振荡频带（δ θ α μ β γ 高γ）]]：频带边界是人为约定，功率估计的数值随边界移动，两页必须用同一套口径。
- [[TBF-BCI/ZH/知识节点/神经信号/事件相关与诱发信号/G-017 其他诱发电位与运动相关电位（VEP ASSR SEP MRCP BP N200 MMN）|G-017 其他诱发电位与运动相关电位（VEP ASSR SEP MRCP BP N200 MMN）]]：诱发成分的时域波形与本页的时频表征是同一数据的两种看法，潜伏期与相位对应。
- [[TBF-BCI/ZH/知识节点/方法与技术/特征提取与表征/M-057 空间滤波与模板特征（CSP FBCSP CCA FBCCA TRCA xDAWN）|M-057 空间滤波与模板特征（CSP FBCSP CCA FBCCA TRCA xDAWN）]]：滤波器组方法（FBCSP、FBCCA）直接以本页的频带划分为输入结构。
- [[TBF-BCI/ZH/知识节点/概念与原理/评价指标与证据概念/C-096 分类与检测指标（准确率、灵敏度、AUC）|C-096 分类与检测指标（准确率、灵敏度、AUC）]]：特征维数与窗长改变后，分类指标的可比性也随之改变。
- [[TBF-BCI/ZH/知识节点/概念与原理/评价指标与证据概念/C-099 交互效率与系统性能指标（ITR、目标获取、延迟、可用时间）|C-099 交互效率与系统性能指标（ITR、目标获取、延迟、可用时间）]]：窗长直接决定决策延迟，而延迟进入 ITR 的分母。
- [[TBF-BCI/ZH/知识节点/神经信号/辅助生理与干扰信号/G-038 生理与电磁干扰信号（呼吸心血管 工频 刺激伪迹）|G-038 生理与电磁干扰信号（呼吸心血管 工频 刺激伪迹）]]：工频与慢漂移在谱上的位置决定了哪些频段不能直接用。
