---
publish: true
type: system
title: "MNE-Python 神经信号分析平台"
description: "面向脑电、脑磁及其他神经生理数据的开源 Python 分析软件，提供标准化数据对象、预处理、时频分析、源定位、统计与机器学习接口，支持脑机接口研究中的信号分析和解码验证。"
aliases:
  - MNE-Python
review_status: needs_review
agent: GPT-6.2
---

# MNE-Python 神经信号分析平台

> **一句话介绍：** MNE-Python 是用于脑磁图（Magnetoencephalography, MEG）、[[TBF-BS/ZH/03_方法与模型轴/神经活动测量/脑电图|脑电图]]（Electroencephalography, EEG）及其他神经生理数据分析的开源 Python 软件包，通过统一的数据对象和分析接口实现信号预处理、脑活动源估计、统计分析与机器学习，支持神经科学及脑机接口（Brain–Computer Interface, BCI）研究。(Gramfort et al., 2013, Front Neurosci; MNE Developers, 1.13.2, Homepage)

## 快速理解

研究者可以将已经采集的 EEG 数据导入 MNE-Python，核查通道及实验事件，处理伪迹，再根据任务选择不同分析方式。例如，研究运动想象时，可以保留每个试次的数据，计算空间滤波特征并训练分类器；研究诱发响应时，可以对同一刺激条件下的多个试次取平均。两类任务使用的部分数据结构相同，但后续分析和评价指标不同。(MNE Developers, 1.13.2, Overview; MNE Developers, 1.13.2, CSP Example)

MNE-Python 本身不是 EEG 放大器、固定解码器或完整的实时反馈控制系统。其核心职责是计算和分析；实际采集设备、任务呈现及执行器控制通常由外部系统负责。需要实时流式数据时，可结合生态中的独立软件包 MNE-LSL。(MNE Developers, 1.13.2, Tools Suite; MNE-LSL Developers, 核验于2026, Homepage)

## 系统身份与设计目标

- **正式名称：** MNE-Python；Python 软件包及导入名称为 `mne`。“神经信号分析平台”是本节点的中文描述性名称。
- **开发主体：** 多机构协作的 MNE 开源项目。2013 年原始论文由 Alexandre Gramfort、Martin Luessi、Eric Larson 等研究者发表。
- **设计目标：** 为 M/EEG 分析提供可组合、接口一致且有文档支持的科学计算方法，促进分析流程的标准化和研究复现。
- **软件许可：** 原始论文说明采用 BSD 开源许可证；当前官方示例标注 BSD-3-Clause。
- **适用对象：** 神经科学、神经工程、脑成像和 BCI 研究人员，以及需要构建神经生理数据分析程序的开发者。

MNE-Python 源于更早的 MNE 软件体系；MNE-C 的主要功能之一是计算最小范数估计（Minimum Norm Estimate, MNE）。MNE-Python 扩展了这一体系的分析范围，不能将整个软件包等同于最小范数算法。(Gramfort et al., 2013, Front Neurosci; MNE Developers, 1.13.2, Tools Suite; MNE Developers, 1.13.2, CSP Example)

**版本范围：** 官方发布记录将 0.1 版记为 2011-09-23，1.0 版记为 2022-03-21，1.13.2 版记为 2026-09-11。本轮于 2026-12-07 核验的 stable 文档标注 1.13.2；以下接口说明以该文档为主要依据。历史研究另保留实际报告的软件版本；本轮未独立检查各包分发渠道是否同步，也未核验开发分支的所有新增功能。(MNE Developers, 1.13.2, Release History)

**节点范围：** 讨论 MNE-Python 核心软件及其明确相关的分析实例；MNE-C、MNE-CPP、MNE-MATLAB、MNE-LSL 和 MNE-Connectivity 属于相关软件或扩展项目，不作为核心包的固定组成。(MNE Developers, 1.13.2, Tools Suite; MNE-Connectivity Developers, 0.9.0, Homepage)

## 系统架构与关键组成

### 软件数据对象与计算模块

MNE-Python 使用对象组织信号、通道属性、实验时间及分析结果。原始系统论文描述了与 NumPy、SciPy 和 scikit-learn 等科学计算软件的协作；当前接口仍以 Python 数据对象为基础，但依赖项、函数签名及功能可能随版本变化。(Gramfort et al., 2013, Front Neurosci; MNE Developers, 1.13.2, Overview)

| 模块或规格 | 功能／参数及单位 | 对应版本与条件 | 来源 |
| --- | --- | --- | --- |
| `Raw` | 连续记录；数据通常为通道 × 时间样本 | 1.13.2；不同读入格式 | (MNE Developers, 1.13.2, Overview) |
| `Info` | 记录采样率、通道名称、类型、空间信息等采集元数据 | 1.13.2；依实际记录而定 | (MNE Developers, 1.13.2, Overview) |
| `Epochs` | 分段记录；数据通常为试次 × 通道 × 时间样本 | 1.13.2；根据事件或指定时间区间构造 | (MNE Developers, 1.13.2, Overview) |
| `Evoked` | 同一条件下多个试次的平均响应等传感器空间结果 | 1.13.2；常由 `Epochs.average()` 得到 | (MNE Developers, 1.13.2, Overview) |
| `SourceEstimate` | 保存估计的源空间活动时间序列；不是直接采集的神经信号 | 1.13.2；依逆解及源空间类型而定 | (MNE Developers, 1.13.2, Overview) |
| `mne.preprocessing` | 伪迹检测与处理，例如独立成分分析（Independent Component Analysis, ICA） | 1.13.2；须按信号和伪迹类型选择 | (MNE Developers, 1.13.2, Overview) |
| `mne.decoding` | 共空间模式（Common Spatial Patterns, CSP）等机器学习相关变换，可组合分类器 | 1.13.2；需要相应训练及评价数据 | (MNE Developers, 1.13.2, CSP API) |
| 源空间与逆解接口 | 正向模型、噪声协方差、最小范数估计、波束形成等 | 1.13.2；需要适当空间模型及分析条件 | (MNE Developers, 1.13.2, Overview) |

### 神经接口、数据格式与单位

MNE-Python 支持 EEG、MEG、立体定向脑电（Stereoelectroencephalography, sEEG）、皮层脑电（Electrocorticography, ECoG）及功能性近红外光谱（Functional Near-Infrared Spectroscopy, fNIRS）等数据。它不规定电极植入方式、放大器、电极数量、模数转换位数或物理采样率。(MNE Developers, 1.13.2, Homepage)

原生数据组织基于 FIF 文件格式，同时通过读取接口支持多种外部记录格式。(MNE Developers, 1.13.2, Overview)

| 信号或通道 | 内部表示的物理单位 |
| --- | --- |
| EEG、sEEG、ECoG | V（伏特） |
| 心电、眼电、肌电 | V |
| MEG 磁强计 | T（特斯拉） |
| MEG 梯度计 | T/m |
| fNIRS 氧合及脱氧血红蛋白浓度 | mol/L |
| 刺激触发通道 | 任意单位，用于事件编码 |

来源：官方 Implementation 文档的 Supported channel types 及 Internal representation (units)。(MNE Developers, 1.13.2, Implementation)

例如，外部设备以微伏提供的 EEG 数据，在手动构造以伏特存储的对象时需要换算：$1\ \mu\mathrm{V}=10^{-6}\ \mathrm{V}$。应检查读取器是否已执行换算，不能对已转换数据再次缩放。显示界面的微伏刻度也不意味着内部数组采用微伏。

### 运行环境与相关依赖

官方 1.13 系列安装文档要求 Python 3.11 或以上版本。1.13.2 可通过 pip 或 conda 安装；基础安装包含二维可视化能力，三维渲染及部分文件接口需额外依赖。由个体结构磁共振图像（Magnetic Resonance Imaging, MRI）生成解剖模型时，官方工作流程还使用 FreeSurfer。(MNE Developers, 1.13.2, Installation)

内存、处理器和存储需求取决于数据规模及所选算法，本轮未核验适用于所有分析任务的最低硬件规格。

## 数据与控制流程

### 典型离线分析流程

下面的示意图整理自官方 Overview 教程与 CSP 示例，表示可选分析分支，不是所有 MNE-Python 程序都必须执行的固定流程。

```mermaid
flowchart TD
    A["Recorded signals and metadata"] --> R["Raw"]
    R --> Q["Quality checks and preprocessing"]
    Q --> E["Epochs"]
    Q --> S["Continuous / spectral analysis"]
    E --> V["Evoked responses"]
    E --> D["Feature extraction and decoding"]
    E --> T["Single-trial or time-frequency analysis"]
    V --> I["Inverse modeling"]
    M["Anatomy, forward model and noise model"] --> I
    I --> ST["SourceEstimate"]
    D --> O["Predictions and evaluation"]
```

图示依据：(MNE Developers, 1.13.2, Overview; MNE Developers, 1.13.2, CSP Example)

1. **导入：** 读取记录并核对通道、采样率、参考方式、传感器位置及实验事件。
2. **预处理：** 根据研究目的选择滤波、坏段标记、坏通道处理、参考调整及伪迹校正等操作。
3. **分段：** 按事件提取时间窗，必要时执行基线校正及试次剔除。
4. **分析：** 根据任务进行诱发响应、频谱、时频、源空间、统计或分类分析。
5. **输出：** 保存数据对象、统计结果、图形或分类预测，供后续科研解释或外部应用使用。

这些步骤是可组合的分析操作；连续信号分析不必先构造事件试次，也不要求所有试次求平均。(MNE Developers, 1.13.2, Overview)

### 源空间分析

从 EEG/MEG 传感器记录估计脑内电流源是电磁逆问题（Electromagnetic Inverse Problem）。一般正向模型可表示为：

$$
Y=GJ+E
$$

其中 $Y$ 为传感器信号，$G$ 为正向模型（导联场矩阵），$J$ 为待估计的源电流参数，$E$ 为噪声与未建模成分。不同传感器类型有不同的物理单位。

MNE-Python 提供最小范数估计、动态统计参数映射（Dynamic Statistical Parametric Mapping, dSPM）及线性约束最小方差（Linearly Constrained Minimum Variance, LCMV）波束形成等方法。典型流程先建立传感器与解剖空间的关系，再结合正向模型、协方差及逆解约束计算源估计。(Gramfort et al., 2013, Front Neurosci，§2、§3.5; MNE Developers, 1.13.2, Overview)

源定位结果是模型条件下的推断，并非对脑内电流的直接观测。正则化、模型误差及信噪比会影响结果；不同算法输出的量纲和归一化方式也可能不同，不能将所有源估计数值直接解释为同一物理量。

### BCI 解码与实时性边界

在运动想象分类示例中，CSP 从带标签的训练数据学习空间滤波器，再将处理后的特征交给线性判别分析（Linear Discriminant Analysis, LDA）。官方使用 scikit-learn `Pipeline` 组织这两步，使其在每个交叉验证划分内训练。(MNE Developers, 1.13.2, CSP Example)

实时 BCI 则需要额外的数据流接收、时间同步、因果或有明确延迟的处理、输出控制以及异常处理。MNE-LSL 是基于实验室流层（Lab Streaming Layer, LSL）的独立实时数据流软件包；它能与 MNE-Python 生态协作，但其功能及性能不能直接归为 MNE-Python 核心包的实时控制性能。(MNE-LSL Developers, 核验于2026, Homepage)

同理，MNE-Connectivity 0.9.0 是基于 MNE-Python API 的独立连接性分析软件包。2013 年论文中的历史连接性功能不应直接视为当前核心包中相同接口仍然存在的证明。(MNE-Connectivity Developers, 0.9.0, Homepage)

## 实际验证与系统性能

### 1. 原始软件论文的分析示范（2013）

Gramfort 等公开了从连续数据到诱发响应、脑活动源估计的完整示例，并提供了传感器空间分类的代码。分类任务区分左耳声音刺激与左视野视觉刺激，采用逐时间点的线性支持向量机（Support Vector Machine, SVM）及交叉验证。论文 Fig. 8 显示约 50 ms 时已出现可区分信息，约 100 ms 时区分表现达到峰值。(Gramfort et al., 2013, Front Neurosci，§3.3、Fig. 8、Table 3)

这是数据分析功能的原始演示，不是 BCI 在线控制实验。上述时间表示相对于刺激发生的神经响应分析时间，不是软件执行耗时。本轮未从该图提取未经原文明确报告的峰值准确率，也不将 2013 年代码视为可以在 1.13.2 中不经修改运行的脚本。

### 2. 官方运动想象 CSP 解码示例（1.13.2）

官方文档公开了使用 PhysioNet EEG Motor Movement/Imagery Dataset（EEGBCI）进行离线分类的示例。

| 项目 | 实际示例条件 |
| --- | --- |
| 数据对象 | 受试者 1；运行编号 6、10、14 |
| 分类任务 | 双手与双脚运动想象 |
| EEG 配置 | 64 通道；设置平均参考投影 |
| 预处理 | 7–30 Hz FIR 带通 |
| 试次与特征训练窗口 | 提示前 1 s 至提示后 4 s；训练使用提示后 1–2 s |
| 特征与分类器 | 4 个 CSP 分量；对数功率特征；LDA |
| 评价方法 | `ShuffleSplit` 随机划分 10 次，测试集比例 20%，随机种子 103 |
| 文档记录的平均准确率 | 92.22% |
| 多数类别比例 | 53.33%，示例将其用作参照水平 |

来源：官方 Motor imagery decoding from EEG data using the Common Spatial Pattern (CSP)，代码及页面输出。(MNE Developers, 1.13.2, CSP Example)

该结果是开发方文档中的单人离线示例，不是预先指定的跨受试者、跨会话或真实在线测试。连续记录先经过滤波，再进行试次级划分；其评价不能代表实时因果处理条件下的性能。示例另外计算滑动窗口分类结果，也仍是对既有数据的离线分析。

本轮核验了示例代码与页面输出，未自行下载数据或重新执行该程序。

### 3. BCI 解码算法跨数据集验证（2018）

Jayaram 与 Barachant 开发了基于 MNE 分析工具和 scikit-learn 的 BCI 算法基准框架（Mother of All BCI Benchmarks, MOABB），对 12 个公开数据集、超过 250 名受试者的数据进行分析。结果表明，同一算法流程在不同数据集上的表现可以明显不同，部分单数据集验证所得的优势未能在其他数据集上保持。(Jayaram & Barachant, 2018, J Neural Eng)

这一研究支持 MNE 生态用于可复用的 BCI 数据处理与算法评价，并提供了避免过度泛化的证据。MOABB 是独立软件框架，其基准结果不是 MNE-Python 核心包的一项固定性能指标。本轮核验正式论文摘要及作者预印本摘要，未取得用于逐项重建算法结果的完整配置，不补写各模型分数及 MNE-Python 精确版本。

### 4. MEG 波束形成源定位比较（2020）

Jaiswal 等比较了四套开源 MEG 分析工具的 LCMV 实现，其中 MNE-Python 的版本为 0.18。研究使用模拟数据、静止及运动体模（Phantom）数据和人体诱发场记录；包含 200 份模拟数据。研究以源定位误差（Localization Error, LE）和点扩散体积（Point-Spread Volume, PSV）评价定位及空间分辨性能。(Jaiswal et al., 2020, NeuroImage，Table 1、§2–3)

以下摘录同一论文 Table 2 中 MNE-Python 的平均定位误差，分别对应经过信号空间分离（Signal Space Separation, SSS）预处理的模拟和静止体模数据。

| 输入信噪比（SNR） | 模拟数据平均定位误差 | 静止体模平均定位误差 |
| --- | ---: | ---: |
| <3 dB | 24.9 mm | 3.6 mm |
| 3–15 dB | 6.1 mm | 3.3 mm |
| >15 dB | 9.5 mm | 3.7 mm |

来源：(Jaiswal et al., 2020, NeuroImage，Table 2)

模拟数据在低及高信噪比条件下均可能出现较大定位误差；研究还记录 MNE-Python 在一个预处理后的右耳听觉响应实例中出现定位异常，重新选择传感器后结果发生改善。(Jaiswal et al., 2020, NeuroImage，§3.1、§3.3)

人体记录的真实源位置未知，研究以拟合偶极子的位置作为参照，不能将两者的距离直接认定为人体真实定位误差。该研究含 MNE-Python 开发者参与，且使用历史版本，不能作为当前版本所有定位算法的独立性能保证。

**总体证据边界：** 上述研究验证的是指定的数据分析、解码或定位流程。本轮未取得适用于 MNE-Python 全部功能的统一运行延迟、吞吐量、解码准确率或定位误差上限。

## 应用与转化状态

MNE-Python 已公开用于神经生理数据分析、诱发响应研究、源定位及 BCI 算法开发和离线评价。其开源代码、教程与数据接口使研究者可以构建针对不同任务的计算流程。(Gramfort et al., 2013, Front Neurosci; Jayaram & Barachant, 2018, J Neural Eng)

与 BCI 研究直接相关的用途包括：

- 采集后 EEG 信号质量检查与预处理。
- 运动想象数据的特征提取、分类器训练与交叉验证。
- 公开数据集上的算法比较及跨数据集泛化评价。

上述用途分别由官方 CSP 示例及 MOABB 研究支持，不表示 MNE-Python 本身已经完成辅助通信、运动功能替代或康复治疗的临床验证。(MNE Developers, 1.13.2, CSP Example; Jayaram & Barachant, 2018, J Neural Eng)

**转化边界：** 核心对象为通用分析软件，而非指定适应证的医疗器械产品。本轮未核验采用 MNE-Python 的具体医疗产品、监管地区及许可用途，因此不作 FDA、欧盟或其他地区准入状态判断。

## 安全性、可靠性与适用限制

| 方面 | 已知限制及使用含义 |
| --- | --- |
| 单位与元数据 | 手动构造数据对象时须正确设置单位、通道类型及采样率；错误缩放或空间信息可能导致分析偏差。(MNE Developers, 1.13.2, Implementation) |
| 滤波与重采样 | 连续数据重采样可能降低事件时间精度；对已分段数据进行重采样可能产生各段边界伪迹。(MNE Developers, 1.13.2, Filtering) |
| 解码模型验证 | 同一方法的结果可能随数据集而明显变化；应区分试次内、跨会话及跨受试者评价，避免将测试信息用于特征学习。(Jayaram & Barachant, 2018, J Neural Eng; MNE Developers, 1.13.2, CSP Example) |
| 源定位 | 定位结果受噪声、模型、处理条件及算法实现影响；低误差体模结果不代表所有人体数据均有相同精度。(Jaiswal et al., 2020, NeuroImage) |
| 版本兼容性 | 历史论文的代码与当前接口可能不一致，复现时需要锁定版本和依赖。(MNE Developers, 1.13.2, Release History) |
| 在线控制 | 核心分析能力和流式数据组件不等于已经验证完整闭环系统的实时约束及失效保护。(MNE-LSL Developers, 核验于2026, Homepage) |

官方滤波教程针对事件时序精度和边界效应给出了不同重采样策略的选择依据；其建议取决于滤波器设计及实验目的，不宜作为所有信号的统一参数。(MNE Developers, 1.13.2, Filtering)

若将 MNE-Python 集成到实时人体实验、神经刺激或机械执行系统，应针对最终集成配置验证采集质量、时序、异常输出、停止机制及数据权限。以上属于工程评估要求，不是已观察到的 MNE-Python 专属不良事件。

本轮未核验全版本系统性缺陷监测、独立网络安全审计、医疗软件安全认证或临床长期不良事件资料；开源与文档完善本身不足以证明任意使用方式安全。

## 版本演进与复现资料

### 已核验的版本记录

| 版本或时间 | 记录 | 边界 |
| --- | --- | --- |
| 0.1，2011-09-23 | 官方版本历史所列早期发布 | 不代表 MNE 整个软件体系的起始日期 |
| 2013 年 | 原始 MNE-Python 分析论文发表 | 历史接口与示例，不认定为 1.13.2 代码 |
| 0.18，2019-05-19 | 官方版本记录；2020 年定位比较采用 0.18 | 性能仅对应论文测试设置 |
| 1.0，2022-03-21 | 官方发布记录 | 不推定该版本已具备此后新增的全部功能 |
| 1.13.2，2026-09-11 | 本轮所查 stable 文档与发布记录 | 未独立核验全部软件仓库及分发渠道 |

来源：(MNE Developers, 1.13.2, Release History; Gramfort et al., 2013, Front Neurosci; Jaiswal et al., 2020, NeuroImage)

### 复现入口

- [MNE-Python 官方文档](https://mne.tools/stable/)：安装、教程、API 与版本历史。
- [MNE-Python 源代码项目](https://github.com/mne-tools/mne-python)：公开代码和开发记录。当前条目链接作为项目入口，不表示本轮已审查特定源码提交。
- [官方运动想象 CSP 示例](https://mne.tools/stable/auto_examples/decoding/decoding_csp_eeg.html)：包含数据选择、处理参数、训练划分及输出。
- [MOABB 原始论文](https://doi.org/10.1088/1741-2552/aadea0)：跨数据集算法基准的设计与结果。
- 2020 年波束形成比较研究的 Data and code availability 章节列有[分析代码](https://doi.org/10.5281/zenodo.3471758)及[数据与所用软件版本](https://doi.org/10.5281/zenodo.3233557)的归档入口。本轮核验论文中的资源声明，未下载归档内容。(Jaiswal et al., 2020, NeuroImage，§2.6)

建议复现时保存原始数据来源、受试者和会话编号、事件编码、单位、采样率、参考及通道配置、预处理参数、训练测试划分、随机种子、MNE-Python 及依赖版本。源定位还应记录头模型、源空间、配准方式、协方差及逆解参数。官方安装文档提供 `mne.sys_info()` 用于检查运行环境。(MNE Developers, 1.13.2, Installation)

本轮未安装指定版本、下载实验数据、运行分类或定位代码，也未完成对论文结果的独立计算复现。

## 关键文献与资料

资料核验日期：2026-12-07。标注 1.13.2 的在线文档为本轮访问时所显示的版本，stable 链接可能随维护更新；不将访问日期视为首次发布日期。论文研究、官方示例和版本记录分别支持相应事实，不互相替代。

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| (Gramfort et al., 2013, Front Neurosci) | Gramfort A, Luessi M, Larson E, Engemann DA, Strohmeier D, Brodbeck C, Goj R, Jas M, Brooks T, Parkkonen L, Hämäläinen M. MEG and EEG data analysis with MNE-Python | Frontiers in Neuroscience, 7, 267, 2013-12-26 | [DOI](https://doi.org/10.3389/fnins.2013.00267)；[PMC 全文](https://pmc.ncbi.nlm.nih.gov/articles/PMC3872725/) | 原始软件论文；核验公开正文相关章节及 PubMed 书目 | §1–4、Fig. 8、Table 3；软件设计、分析示例与历史功能，不代表当前全部接口 |
| (MNE Developers, 1.13.2, Homepage) | MNE Developers. MNE-Python Homepage | 官方 stable 文档，显示 1.13.2 | [官网](https://mne.tools/stable/index.html) | 开发方技术介绍 | 软件定位、支持信号类型；非独立性能证明 |
| (MNE Developers, 1.13.2, Overview) | MNE Developers. Overview of MEG/EEG analysis with MNE-Python | 官方 stable 教程，显示 1.13.2 | [教程](https://mne.tools/stable/auto_tutorials/intro/10_overview.html) | 开发方正式技术文档 | 核心对象、事件相关分析和源估计流程；非唯一分析方案 |
| (MNE Developers, 1.13.2, Tools Suite) | MNE Developers. Overview of the MNE tools suite | 官方 stable 文档，显示 1.13.2 | [软件体系](https://mne.tools/stable/install/mne_tools_suite.html) | 开发方正式技术文档 | MNE-C、MNE-Python 等软件范围与依赖 |
| (MNE Developers, 1.13.2, Implementation) | MNE Developers. Algorithms and other implementation details | 官方 stable 文档，显示 1.13.2 | [实现说明](https://mne.tools/stable/documentation/implementation.html) | 开发方正式技术文档 | Supported channel types、Internal representation (units)；单位及通道定义 |
| (MNE Developers, 1.13.2, Installation) | MNE Developers. Install via pip or conda；Testing your installation | 官方 stable 安装文档，显示 1.13.2 | [安装](https://mne.tools/stable/install/manual_install.html)；[环境检查](https://mne.tools/stable/install/check_installation.html) | 开发方正式技术文档 | Python 版本要求、可选依赖和环境检查；未执行安装 |
| (MNE Developers, 1.13.2, CSP API) | MNE Developers. mne.decoding.CSP | 官方 stable API Reference，显示 1.13.2 | [API](https://mne.tools/stable/generated/mne.decoding.CSP.html) | 开发方正式技术文档 | 监督式空间分解、特征变换与参数接口 |
| (MNE Developers, 1.13.2, CSP Example) | MNE Developers; example author Martin Billinger. Motor imagery decoding from EEG data using the Common Spatial Pattern (CSP) | 官方 stable 示例，显示 1.13.2 | [示例与输出](https://mne.tools/stable/auto_examples/decoding/decoding_csp_eeg.html) | 开发方公开可运行示例；核验代码与页面输出 | 数据选择、分类配置、92.22% 准确率；单人离线结果，未独立复现 |
| (MNE Developers, 1.13.2, Filtering) | MNE Developers. Filtering and resampling data | 官方 stable 教程，显示 1.13.2 | [滤波与重采样](https://mne.tools/stable/auto_tutorials/preprocessing/30_filtering_resampling.html) | 开发方正式技术文档 | 重采样时序与边界影响、方法选择限制 |
| (MNE Developers, 1.13.2, Release History) | MNE Developers. What's new | 官方 stable 版本记录，显示 1.13.2 | [版本历史](https://mne.tools/stable/development/whats_new.html) | 官方发布记录 | 0.1 至 1.13.2 的版本日期；未核对所有分发渠道 |
| (MNE-LSL Developers, 核验于2026, Homepage) | MNE-LSL Developers. MNE-LSL | 官方 stable 项目文档 | [项目主页](https://mne.tools/mne-lsl/stable/index.html) | 相关软件官方文档 | 独立实时数据流软件定位；未核验其具体版本与性能 |
| (MNE-Connectivity Developers, 0.9.0, Homepage) | Binns TS, Li A, Larson E, et al. MNE-Connectivity | 官方文档，0.9.0，2026 | [官方文档](https://mne.tools/mne-connectivity/stable/index.html)；[项目 DOI](https://doi.org/10.5281/zenodo.10278399) | 相关软件官方文档 | 独立连接性分析包及引用信息；非 MNE-Python 核心包版本 |
| (Jayaram & Barachant, 2018, J Neural Eng) | Jayaram V, Barachant A. MOABB: trustworthy algorithm benchmarking for BCIs | Journal of Neural Engineering, 15(6), 066011, 2018 | [DOI](https://doi.org/10.1088/1741-2552/aadea0)；[PubMed 摘要](https://pubmed.ncbi.nlm.nih.gov/30177583/)；[作者预印本](https://arxiv.org/abs/1805.06427) | 原始算法基准研究；核验正式摘要及预印本摘要 | 12 数据集、超过 250 人、泛化限制；非核心软件独立性能测试 |
| (Jaiswal et al., 2020, NeuroImage) | Jaiswal A, Nenonen J, Stenroos M, Gramfort A, Dalal SS, Westner BU, Litvak V, Mosher JC, Schoffelen JM, Witton C, Oostenveld R, Parkkonen L. Comparison of beamformer implementations for MEG source localization | NeuroImage, 216, 116797, 2020 | [DOI](https://doi.org/10.1016/j.neuroimage.2020.116797)；[PMC 全文](https://pmc.ncbi.nlm.nih.gov/articles/PMC7322560/) | 原始比较研究；核验全文关键段落与表格 | Table 1–2、§2.6、§3.1–3.3；MNE-Python 0.18 的特定 LCMV 实现，不能泛化至当前版本全部算法 |
