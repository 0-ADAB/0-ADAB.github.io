---
publish: true
type: system
title: "清华大学 SSVEP 高速拼写研究系统"
description: "以清华大学参与的多机构合作研究为基础，采用联合频相调制视觉刺激与个体化脑电解码实现四十目标高速字符选择的非侵入式脑机接口研究系统。"
aliases: []
review_status: needs_review
agent: GPT-6.2
---

# 清华大学 SSVEP 高速拼写研究系统

> **一句话介绍：** 该系统是清华大学与中国科学院半导体研究所、美国加州大学圣迭戈分校研究人员共同开发的非侵入式脑机接口（Brain–Computer Interface, BCI）拼写原型，利用联合频相调制（Joint Frequency-Phase Modulation, JFPM）视觉刺激及个体化稳态视觉诱发电位（Steady-State Visual Evoked Potential, SSVEP）解码，实现 40 个候选目标的在线字符选择。(Chen et al., 2015, PNAS)

## 快速理解

使用者注视屏幕上希望选择的字符。不同目标按预先设计的频率和相位闪烁，头皮脑电（Electroencephalography, EEG）中出现与视觉刺激相关的振荡响应。系统依据这些响应与候选目标的匹配程度进行识别，并输出字符或操作命令。

2015 年研究使用短至 0.5 s 的刺激窗口；2018 年相关合作研究采用任务相关成分分析（Task-Related Component Analysis, TRCA）进一步缩短在线刺激时间至 0.3 s。刺激时间并不是完成一个字符输入的全部时间，还需要考虑视线转移及错误修正。(Chen et al., 2015, PNAS; Nakanishi et al., 2018, IEEE Trans Biomed Eng)

## 系统身份与设计目标

**名称及范围：** 本节点标题是中文描述性名称，不是论文声明的正式商业型号。以 Chen 等 2015 年发表的高速拼写原型为核心，另记录 2018 年采用集成 TRCA 的相关实现，以及同类四十目标范式产生的公开基准数据。不将全部清华大学 SSVEP 研究或其他机构的视觉 BCI 归入同一系统。

**开发主体：** 2015 年论文作者 Xiaogang Chen、Yijun Wang、Masaki Nakanishi、Xiaorong Gao、Tzyy-Ping Jung、Shangkai Gao 分属清华大学生物医学工程系、中国科学院半导体研究所及美国加州大学圣迭戈分校相关研究机构。其研究目标是提高非侵入式脑电通信的速度，通过联合频相编码与个体校准改善短时窗内的目标识别。(Chen et al., 2015, PNAS)

**版本边界：** 2015、2018 是论文发表年份而非产品发布号；两项研究存在技术延续和作者重合，但不能将其硬件、训练数据及参与者视为完全一致。资料核验日期为 2026-12-07。本轮未取得统一软件版本号或完整原型源代码；2015 年全文再次访问时遇到访问验证，仅采用已取得的摘要及结果段落，不补写未复核的采集规格。

## 系统架构与关键组成

### 2015 年核心原型

已核验的组成包括视觉字符矩阵、40 类联合频相编码、头皮 EEG、个体校准数据及在线目标识别程序。原文提出同步调制与解调方案，利用单试次脑电与刺激频率、相位的一致性提高识别能力。(Chen et al., 2015, PNAS)

本轮未完整复核该原型的放大器型号、采样率、记录电极位置、显示刷新率及分类器全部参数，因此不采用后续研究的规格补齐。

### 2018 年相关 TRCA 实现

| 模块或规格 | 功能／参数及单位 | 对应版本与条件 | 来源 |
| --- | --- | --- | --- |
| 神经接口 | 头皮 EEG；分析采用 9 通道 SSVEP | 2018 年研究的信号分析 | (Nakanishi et al., 2018, IEEE Trans Biomed Eng) |
| 视觉显示 | 23.6 英寸 LCD，1920 × 1080 像素，60 Hz 刷新率 | 2018 年刺激设计 | (Nakanishi et al., 2018, IEEE Trans Biomed Eng) |
| 视觉编码 | 40 类 JFPM 目标，采样正弦刺激方法 | 2018 年配置 | (Nakanishi et al., 2018, IEEE Trans Biomed Eng) |
| 离线预处理 | 降采样至 250 Hz，7–90 Hz IIR 带通，前后向零相位滤波 | 2018 年离线分析；不等同在线因果滤波 | (Nakanishi et al., 2018, IEEE Trans Biomed Eng) |
| 解码 | 集成任务相关成分分析（Ensemble TRCA） | 2018 年在线实验 | (Nakanishi et al., 2018, IEEE Trans Biomed Eng) |
| 在线反馈 | 字符显示及提示音 | 2018 年提示式任务 | (Nakanishi et al., 2018, IEEE Trans Biomed Eng) |

这些参数对应原文 Methods and Materials，不能回填为 2015 年系统的确定规格。离线数据降采样率也不等于原始采集设备的采样率。

## 数据与控制流程

### 编码与识别

联合频相编码同时利用视觉刺激的频率和初相位区分目标。其采样正弦刺激可用一般形式表示为：

$$
s_i[n]=\frac{1+\sin(2\pi f_i n/F_r+\phi_i)}{2}
$$

其中 $n$ 为显示帧序号，$F_r$ 为显示刷新率（Hz），$f_i$ 为目标刺激频率（Hz），$\phi_i$ 为初相位（rad），$s_i[n]$ 为归一化刺激亮度指令。该式说明编码形式，不表示实际屏幕光输出已经经过光度校准。2018 年研究明确使用采样正弦刺激与 JFPM；本轮未逐项复核 2015 年原型的精确相位分配表。(Nakanishi et al., 2018, IEEE Trans Biomed Eng; Chen et al., 2015, PNAS)

### 2018 年在线处理逻辑

```mermaid
flowchart TD
    V["40 visual targets: JFPM"] --> U["User gaze and visual response"]
    U --> E["Scalp EEG"]
    E --> P["Signal processing"]
    P --> T["Ensemble TRCA and template matching"]
    T --> C["Target selection"]
    C --> F["Text output and feedback"]
    F --> U
    K["Individual calibration trials"] --> M["Spatial filters and templates"]
    M --> T
```

图示依据 2018 年论文 Methods and Materials，表示功能级信息流而非软件源码调用关系。(Nakanishi et al., 2018, IEEE Trans Biomed Eng)

TRCA 利用重复试次中可复现的任务相关活动估计空间滤波器；集成方法组合不同刺激类别的滤波器以改善目标识别。2018 年在线训练阶段包含 12 个区块，每区块 40 个试次，共 480 个校准试次。在线提示式测试另有 5 个区块，每区块 40 个试次。此训练安排不是所有 JFPM 系统的必要条件。

### 信息传输率

对于 $N$ 个等概率候选目标、正确率 $P$ 和每次选择时长 $T$（s），常见理论信息传输率（Information Transfer Rate, ITR）为：

$$
B=\log_2 N+P\log_2 P+(1-P)\log_2\frac{1-P}{N-1}
$$

$$
ITR_{\mathrm{min}}=\frac{60B}{T}
$$

单位分别为 bit/selection 和 bit/min；取 $0\log_2 0=0$。在 40 目标、正确率 100%、每次选择 1 s 的理想条件下，$B=\log_2 40\approx5.32$ bit，故理论值为 5.32 bit/s。

该计算与 2015 年论文报告的峰值一致，但标准 ITR 假设目标概率均等、错误均匀分布等，不等于自然语言净信息量。计算时需要明确是否计入注视转移、错误修正、暂停及其他操作时间。自由拼写研究的净字符速度应另行记录。

## 实际验证与系统性能

### 1. 2015 年高速拼写研究

论文报告 40 个目标的在线拼写，提示式任务平均 ITR 为 4.45 bit/s。无提示任务要求 12 名参与者将固定短语 HIGH SPEED BCI 输入三遍，总目标长度 42 字符。该任务属于无视觉提示的指定文本输入，并非无约束的自然对话。(Chen et al., 2015, PNAS，Table 2)

| 指标 | 无提示拼写结果 |
| --- | --- |
| 参与者 | 12 人 |
| 布局熟悉练习 | 约 1 h |
| 平均拼写速度 | 50.83 ± 11.64 字符/min |
| 平均 ITR | 4.50 ± 1.03 bit/s |
| 个体 ITR 范围 | 2.66–5.32 bit/s |
| 错误情况 | 11 人无错误；1 人出现 7 次错误并使用退格修正 |

来源：(Chen et al., 2015, PNAS，Table 2)。± 为标准差。

7 名参与者在 0.5 s 刺激与 0.5 s 视线转移条件下无错误完成任务，达到 60 字符/min；另有参与者需要延长刺激或注视转移时间。出现错误的 S8 共执行 56 次选择，最终完成 42 字符，净速度为 30 字符/min。该结果不能用单次刺激窗口的倒数计算实际输入速度。

论文在当时报告高速性能，本节点不将其历史峰值认定为截至 2026 年的世界纪录。该短时任务也不能证明长期患者居家通信的同等性能。

### 2. 2018 年 TRCA 改进研究

研究分别设置 12 人离线算法比较和 20 人在线提示式测试；在线参与者中 10 人进一步执行无提示任务。参与者为视力正常或经矫正正常的健康成人。离线比较显示集成 TRCA 相对于所比较的扩展典型相关分析（Canonical Correlation Analysis, CCA）方法具有显著分类性能改善。(Nakanishi et al., 2018, IEEE Trans Biomed Eng)

| 指标 | 提示式在线测试 | 无提示拼写 |
| --- | --- | --- |
| 样本数 | 20 | 10 |
| 刺激时长 | 0.3 s | 0.3 s |
| 视线转移 | 0.5 s | 0.7–1.2 s |
| 平均准确率 | 89.83 ± 6.07% | 本节点不另行汇总 |
| 平均 ITR | 325.33 ± 38.17 bit/min | 198.67 ± 50.48 bit/min |
| 字符速度 | 名义选择速率 75 次/min | 净拼写速度 36.17 ± 11.02 字符/min |

来源：(Nakanishi et al., 2018, IEEE Trans Biomed Eng，Table I–II)。

无提示任务中部分参与者出现较多错误。例如 s15 为完成 42 字符执行了 104 次选择，含 31 次错误，净速度为 16.15 字符/min。这说明短刺激窗口与高速提示式选择并不保证同等净输入速度。不能将 75 次/min 的选择频率解释为无错误自然文本输入速度。

2015 与 2018 年研究不是同一批参与者的随机交叉对照；不能仅根据两篇论文的无提示均值判断 TRCA 必然降低实际拼写速度。两项研究的样本、刺激和注视安排不同。

## 应用与转化状态

原始研究支持健康参与者在实验室环境中通过视觉 SSVEP 实现指定字符选择与文本输入。2018 年研究进一步验证短时刺激条件下集成 TRCA 在线解码的可行性。(Chen et al., 2015, PNAS; Nakanishi et al., 2018, IEEE Trans Biomed Eng)

潜在应用包括严重运动障碍者的辅助通信及无需手部输入的选择控制。但上述研究结果不能直接证明无法自主转移视线、视觉功能受损或长期疲劳患者具有相同效果。

截至核验日，本节点未确认该具名研究原型的商业产品、医疗器械监管许可、患者长期家庭部署或临床比较试验。公开研究中的人体实验伦理审批不能替代医疗器械准入证据。

## 安全性、可靠性与适用限制

| 方面 | 证据及适用边界 |
| --- | --- |
| 注视依赖 | 两项在线研究都采用视线转移；部分参与者需要延长注视切换时间。(Chen et al., 2015, PNAS; Nakanishi et al., 2018, IEEE Trans Biomed Eng) |
| 训练负担 | 2018 年实现使用 480 个校准试次；不可将短刺激时间解释为无需训练。(Nakanishi et al., 2018, IEEE Trans Biomed Eng) |
| 视觉疲劳 | 2018 年离线采集在区块之间设置数分钟休息以减轻疲劳；长期连续使用效果未由该研究确定。(Nakanishi et al., 2018, IEEE Trans Biomed Eng) |
| 误选与纠错 | 无提示任务出现重复选择及退格修正，实际文字速度低于名义选择速率。(Chen et al., 2015, PNAS; Nakanishi et al., 2018, IEEE Trans Biomed Eng) |
| 时间处理 | 2018 年离线分析使用前后向滤波，不能将该处理无条件移植至严格因果的在线系统。(Nakanishi et al., 2018, IEEE Trans Biomed Eng) |

重复闪烁刺激的人体研究需要独立评估光敏性发作风险、视觉不适、疲劳及停止条件，尤其不能将研究用刺激参数直接作为面向所有人群的安全使用方案。以上属于风险评估要求，不表示本文已核验系统引发的特定不良事件。

实际显示的亮度与时序可能受到刷新机制、显示响应和软件调度影响，建议通过适当的物理测量验证。本文未取得原型专属长期不良事件监测、无意图状态误触发率、设备安全认证或网络安全审计。

## 版本演进与复现资料

### 相关公开数据集

以下数据集使用相关四十目标 SSVEP 范式，但其采集协议不同于前述高速在线实验。利用数据集进行离线分类不等同于复现完整的实时拼写系统。

| 项目 | Benchmark（2017） | BETA（2020） |
| --- | --- | --- |
| 健康参与者 | 35（8 名有经验、27 名无经验） | 70（均非 SSVEP 初学者） |
| 记录通道 | 64 | 64 |
| 目标数量 | 40 | 40 |
| 采集区块 | 本轮仅核验正式摘要，不补写 | 4 |
| BETA 刺激窗及试次 | 不适用 | S1–S15：2 s 刺激、3 s 记录窗；S16–S70：3 s 刺激、4 s 记录窗 |
| 来源 | (Wang et al., 2017, IEEE Trans Neural Syst Rehabil Eng) | (Liu et al., 2020, Front Neurosci; NEMAR, v1.0.2, BETA) |

BETA 的两组记录窗包含刺激前后各 0.5 s 数据。参与者来自 2018 年脑机接口竞赛第二轮，存在招募与经验选择条件，不能将其视为一般人群的随机样本。(Liu et al., 2020, Front Neurosci，§2–3)

### 复现入口

- [2015 年系统论文](https://doi.org/10.1073/pnas.1508080112)
- [2018 年 TRCA 原始论文全文](https://pmc.ncbi.nlm.nih.gov/articles/PMC5783827/)
- [2017 年 Benchmark 数据描述](https://doi.org/10.1109/TNSRE.2016.2627556)
- [2020 年 BETA 数据描述全文](https://doi.org/10.3389/fnins.2020.00627)
- [Benchmark 数据归档](https://doi.org/10.82901/nemar.nm000126)：归档元数据列出 CC BY 4.0；使用时仍应确认具体原始数据条款。(NEMAR, 核验于2026, Benchmark)
- [BETA 数据归档](https://doi.org/10.82901/nemar.nm000129)：所查 v1.0.2 元数据标注非商业研究用途，不将论文开放许可自动视为原始数据的无限制许可。(NEMAR, v1.0.2, BETA)

建议复现时记录显示器型号、刷新率及实际物理刺激时序、频率与相位映射、采集设备、电极及参考位置、原始与处理采样率、滤波、校准试次、训练测试划分、分类器、注视转移时间、纠错规则和净文本速度。离线分析结果应与真实在线评价分开报告。

本轮未下载数据、实际生成闪烁刺激、运行解码程序或复现实验，未取得完整历史原型源码及个体模型参数。

## 关键文献与资料

核验日期：2026-12-07。论文正式刊载年份与在线发表年份可能不同；原始研究、数据描述与归档元数据分别支持相应事实。

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| (Chen et al., 2015, PNAS) | Chen X, Wang Y, Nakanishi M, Gao X, Jung TP, Gao S. High-speed spelling with a noninvasive brain-computer interface | PNAS, 112(44), E6058–E6067, 2015 | [DOI](https://doi.org/10.1073/pnas.1508080112)；[PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC4640776/) | 原始人体研究；摘要及结果段落、Table 2 | 40 目标 JFPM、峰值 ITR、无提示任务及纠错；再次访问全文受限，未全面复核硬件参数 |
| (Nakanishi et al., 2018, IEEE Trans Biomed Eng) | Nakanishi M, Wang Y, Chen X, Wang YT, Gao X, Jung TP. Enhancing Detection of SSVEPs for a High-Speed Brain Speller Using Task-Related Component Analysis | IEEE Transactions on Biomedical Engineering, 65(1), 104–112；2017 年在线发表，2018 年正式刊载 | [DOI](https://doi.org/10.1109/TBME.2017.2694818)；[PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC5783827/) | 原始人体实验；方法、结果及 Table I–II | TRCA、在线校准、刺激时序及性能；健康成人短期任务，非患者长期验证 |
| (Wang et al., 2017, IEEE Trans Neural Syst Rehabil Eng) | Wang Y, Chen X, Gao X, Gao S. A Benchmark Dataset for SSVEP-Based Brain-Computer Interfaces | IEEE Transactions on Neural Systems and Rehabilitation Engineering, 25(10), 1746–1752；2016 年在线发表 | [DOI](https://doi.org/10.1109/TNSRE.2016.2627556)；[PubMed](https://pubmed.ncbi.nlm.nih.gov/27849543/) | 原始数据描述；正式摘要 | 35 人、64 通道及四十目标范式；未全面核验采集协议 |
| (Liu et al., 2020, Front Neurosci) | Liu B, Huang X, Wang Y, Chen X, Gao X. BETA: A Large Benchmark Database Toward SSVEP-BCI Application | Frontiers in Neuroscience, 14, 627, 2020 | [DOI](https://doi.org/10.3389/fnins.2020.00627)；[全文](https://www.frontiersin.org/journals/neuroscience/articles/10.3389/fnins.2020.00627/full) | 原始数据描述；核验参与者及记录说明 | 70 人、竞赛招募、4 区块及不同记录窗；不是 2015 年高速实验数据 |
| (NEMAR, 核验于2026, Benchmark) | NEMAR. Wang2016 – SSVEP Wang 2016 dataset | 数据归档元数据 | [DOI](https://doi.org/10.82901/nemar.nm000126) | 数据资源登记 | 数据访问、JFPM 及许可记录；未下载验证 |
| (NEMAR, v1.0.2, BETA) | NEMAR. Liu2020 – BETA SSVEP benchmark dataset | 数据归档 v1.0.2 | [DOI](https://doi.org/10.82901/nemar.nm000129) | 数据资源登记 | 64 通道及非商业研究用途；未下载验证 |
