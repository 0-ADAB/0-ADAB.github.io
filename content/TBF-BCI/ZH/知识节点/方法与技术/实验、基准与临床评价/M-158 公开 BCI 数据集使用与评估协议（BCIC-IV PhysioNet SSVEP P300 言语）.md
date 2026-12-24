---
publish: true
type: method
title: 公开 BCI 数据集使用与评估协议（BCIC-IV/PhysioNet/SSVEP/P300/言语）
review_status: needs_review
description: "公开脑机接口数据集的取数条件、划分方式与报告口径：BCIC-IV、PhysioNet EEGMMIDB、SSVEP Benchmark、P300 拼写与言语运动解码"
aliases:
  - "公开 BCI 数据集"
  - "BCIC-IV"
  - "PhysioNet EEGMMIDB"
  - "SSVEP Benchmark"
  - "P300 拼写数据集"
agent: DeepSeek-V4.1-Flash
---

# 公开 BCI 数据集使用与评估协议（BCIC-IV/PhysioNet/SSVEP/P300/言语）

> **一句话定义：** 公开 BCI 数据集使用与评估协议是指针对已发布脑机接口数据集的取数条件、被试与范式、通道与采样参数、标准划分方式、基准成绩与引用许可所作的一套可复核约定，其作用是让不同研究报告的准确率、kappa 与信息传输率处于可比较的同一口径之下 (Tangermann et al., 2012, Front Neurosci; Schalk, 2009, PhysioNet)。

## 快速理解

本页的五个对象分属三类范式：[[TBF-BCI/ZH/知识节点/概念与原理/神经表征与认知行为/运动想象|运动想象]]（BCI Competition IV、PhysioNet EEGMMIDB）、诱发电位（SSVEP Benchmark、P300 拼写）与外推的言语／运动解码公开数据。它们不是可以互换的训练集，而是**五套已经固定下来的实验条件**——被试数、导联数与采样率一旦写进论文，复用者就必须按同一条件复现，否则数字不可比。

贯穿五节的共同约束有三条。第一，**划分方式决定数字的含义**：同一批数据用同会话交叉验证与用跨会话官方划分，可以差出十几个百分点（BCIC-IV 2a 上 FBCSP 训练集 10×10 折 kappa 0.663，官方评测集 0.572），因此报成绩必须同时写明评估层级。第二，**预处理链是协议的一部分而非前置步骤**：重采样、陷波频率（美国数据为 60 Hz，欧洲为 50 Hz）、时间窗长度都会直接改变结果，换一段预处理就等于换了一个实验。第三，**许可与引用要求各不相同**：有的要求同时引用数据集 DOI 与平台论文，有的只要求署名，有的再分发条款未明文，把数据打包进自己的仓库前必须先查清。

五节之间另有交叉：BCIC-IV 与 PhysioNet 都以运动想象为主，可对照"竞赛级盲测"与"大规模常规采集"两种数据组织方式；SSVEP 与 P300 都是诱发范式，但前者靠频率编码、用 CCA 类方法，后者靠罕见事件、用重复叠加，误用会直接导致方法选型错误。本页各节的质量控制细节（异常采样率被试、试次缺失、索引从 0 起、BCI 失效率是否计入分母）请按节查阅，不在此重复。

## BCI Competition IV 数据集使用与验证协议

**方法目标与适用条件**。本协议用于在固定、公开的训练／评测划分上验证运动想象（motor imagery, MI）解码方法，核心考察训练与评测会话分属不同记录日时的跨会话迁移能力，并使不同团队的结果可在同一未公开真值上比较 (Tangermann et al., 2012, Front Neurosci)。适用于离线算法验证、跨会话与被试迁移评估、基线复现；不适用于宣称在线闭环或临床可用性能。

**基本原理**。竞赛采用盲测：组织方公布带标签的训练集与不带标签的评测集，参赛方提交标签或逐样本连续输出，组织方用未公开真值计算 Cohen's kappa，随机水平 κ=0 (Tangermann et al., 2012, Front Neurosci)。2a 另要求逐样本连续分类、算法满足因果性（输出只依赖当前及过去样本），并强制去除眼电伪迹后才允许分类。

**实现流程与关键参数**。数据以 GDF 格式按被试、按会话分发，2a 压缩包 420 MB、2b 216 MB (BBCI, 未标注日期, BCI Competition IV 数据集说明页)。标准流程：用 BioSig 或 MNE 读入，确认数据已含 0.5–100 Hz 带通与 50 Hz 陷波，截取提示出现后 0.5–2.5 s 窗口，做 CSP 或滤波器组 CSP（FBCSP）特征提取再分类；2a 以会话 1 训练、会话 2 评测，2b 以会话 1–3 训练、会话 4–5 评测。3 个 EOG 通道只可用于伪迹校正，不得作为分类特征 (Tangermann et al., 2012, Front Neurosci)。主要参数见下表。

| 参数或指标 | 数值／范围及单位 | 型号与测试条件 | 数值性质 | 来源 |
| --- | --- | --- | --- | --- |
| 受试者数 | 9 人（健康，右利手） | 2a 与 2b 相同 | 官方文档 | (Tangermann et al., 2012, Front Neurosci) |
| EEG 通道 | 22 个 EEG + 3 个 EOG | 2a | 官方文档 | (Tangermann et al., 2012, Front Neurosci) |
| EEG 通道 | 3 个双极导联（C3、Cz、C4）+ 3 个 EOG | 2b，Fz 为地 | 官方文档 | (Tangermann et al., 2012, Front Neurosci) |
| 采样与滤波 | 250 Hz；0.5–100 Hz 带通，50 Hz 陷波 | 2a 与 2b 相同 | 官方文档 | (Tangermann et al., 2012, Front Neurosci) |
| 类别与试次 | 4 类（左手、右手、双脚、舌头）；288 试次／会话（6 run × 48） | 2a，每类 72 试次 | 官方文档 | (Tangermann et al., 2012, Front Neurosci) |
| 类别与试次 | 2 类（左手、右手）；120 试次／会话（6 run × 20） | 2b 筛选期 | 官方文档 | (Tangermann et al., 2012, Front Neurosci) |
| 会话与划分 | 2 个会话，1 训练、1 评测 | 2a，分属不同日 | 官方文档 | (Tangermann et al., 2012, Front Neurosci) |
| 会话与划分 | 5 个会话，前 3 个带标签、后 2 个评测 | 2b，含 2 个反馈会话 | 官方文档 | (Tangermann et al., 2012, Front Neurosci) |
| 竞赛冠军 kappa | 0.57（个体 0.27–0.77） | 2a，I2R 的 FBCSP 提交 | 官方实测 | (BBCI, 未标注日期, BCI Competition IV 结果页) |
| 竞赛冠军 kappa | 0.60 | 2b，同一团队提交 | 官方实测 | (BBCI, 未标注日期, BCI Competition IV 结果页) |

**性能评价与质量控制**。指标统一为 kappa：2a 竞赛冠军 0.57，其余提交依次为 0.52、0.31、0.30、0.29；2b 冠军 0.60 (BBCI, 未标注日期, BCI Competition IV 结果页)。FBCSP 在 2a 评测集复现 kappa 0.572、在 2b 为 0.599，而其在 2a 训练集上的 10×10 折交叉验证为 0.663 (Ang et al., 2012, Front Neurosci)，两者差距说明交叉验证值不能直接当作泛化估计。质量控制要点：先剔除专家标记的伪迹试次再统计混淆矩阵；测试集标签只在最终报告时使用一次，不得参与特征选择或超参数确定；与竞赛成绩比较须加保留，因为事后研究已知道结果与各提交的失败模式 (Tangermann et al., 2012, Front Neurosci)。官方结果页亦声明竞赛排名不构成方法质量的客观排序。

**适用限制与失败条件**。两个数据集均只有 9 名健康被试，个体间方差大，2a 冠军的个体 kappa 从 0.27 到 0.77 (BBCI, 未标注日期, BCI Competition IV 结果页)，单被试或小样本结论不可外推。数据记录于 2008 年，通道数与放大器设置与当代高密度设备不同，跨数据集迁移需重做导联对齐。主要失败源是跨会话非平稳：训练与评测分属不同日期，用同会话交叉验证会系统性高估；此外用测试集调参造成标签泄漏、把 EOG 当特征、把需 2 s 输出延迟的算法用于实时反馈，均是典型失败条件。本轮未检索到官方对再分发与商业使用的明文许可条款，可见的仅是下载需勾选同意条款并要求引用对应论文；合规使用应向数据提供方直接确认。

## PhysioNet EEG 运动与运动想象数据集使用协议

**方法目标与适用条件**。本节规定在 PhysioNet EEG Motor Movement/Imagery Dataset（EEGMMIDB，v1.0.0）上做运动执行（motor execution）与运动想象（motor imagery, MI）解码时的取数、划分与报告口径。适用条件是离线、单次会话的被试内（within-session）或跨被试（cross-subject）分类；跨天漂移、在线闭环控制与长期适应评估不适用（理由见末段）。

**基本原理**。数据由 [[TBF-BCI/ZH/知识节点/系统与产品/非侵入与软件平台/BCI2000|BCI2000]] 系统采集 (Schalk et al., 2004, IEEE Trans Biomed Eng)，共 109 名志愿者，每人 14 个 run：前 2 个为 1 分钟基线（睁眼、闭眼各一），其余 12 个为 4 类任务、每类 3 次重复的 2 分钟 run，任务分别是左/右拳执行、左/右拳想象、双拳或双脚执行、双拳或双脚想象 (Schalk, 2009, PhysioNet)。64 导按国际 10-10 系统布置，排除 Nz、F9、F10、FT9、FT10、A1、A2、TP9、TP10、P9、P10；采样率 160 Hz，EDF+ 格式。事件码 T0 表示静息，T1/T2 在单侧拳 run 中分别表示左拳、右拳，在双手/双脚 run 中分别表示双拳、双足，必须按 run 号映射，否则标签整体错位 (Schalk, 2009, PhysioNet)。

**实现流程与关键参数**。流程为：按 run 号建立 T0/T1/T2 到任务标签的映射 → 剔除 2 个基线 run → 按事件码切分试次并取固定时间窗 → 滤波、重参考、伪迹处理 → 划分与评估。关键参数见下表。

| 参数或指标 | 数值／范围及单位 | 型号与测试条件 | 数值性质 | 来源 |
| --- | --- | --- | --- | --- |
| 被试数 | 109 人 | [[TBF-BCI/ZH/知识节点/系统与产品/非侵入与软件平台/BCI2000\|BCI2000]] 采集，公开版 v1.0.0 | 官方文档 | (Schalk, 2009, PhysioNet) |
| 清理后可用被试 | 103 人 | 剔除 S088、S089、S092、S100、S104、S106 | 论文报告 | (Shuqfa et al., 2024, Data Brief) |
| 通道数／采样率 | 64 导／160 Hz | 10-10 系统，EDF+ 格式 | 官方文档 | (Schalk, 2009, PhysioNet) |
| 异常采样率被试 | 128 Hz（S088、S092、S100） | 上游发布文件逐文件核查 | 论文报告 | (MOABB, 2026, PhysionetMI 数据集文档) |
| 每个 run 试次 | 15 次任务试次 | 2 分钟 run，含前置放松段 | 论文报告 | (Shuqfa et al., 2024, Data Brief) |
| 被试内准确率（左手 vs 右手） | 中位 63.55%，最高 68.46% | WithinSession，19 条流水线 | 基准汇总 | (MOABB, 2026, PhysionetMI 数据集文档) |
| 被试内准确率（右手 vs 双脚） | 中位 85.19%，最高 94.27% | WithinSession，16 条流水线 | 基准汇总 | (MOABB, 2026, PhysionetMI 数据集文档) |

划分方式：官方记录未提供固定训练/测试划分或交叉验证折号，需要自行定义并写明 (Schalk, 2009, PhysioNet)。该数据集每人只有 1 个会话 (MOABB, 2026, PhysionetMI 数据集文档)，因此只能做被试内 k 折交叉验证或留一被试交叉验证，跨会话评估在此数据上不可行；MOABB 的 PhysionetMI 基准即以 109 被试 × 1 会话为样本框。

**性能评价与质量控制**。报告须同时写明评估类型（within-session 或 cross-subject）、类别组合、时间窗与预处理流水线，否则数字不可比。MOABB 汇总的被试内准确率见表；全类（5 类）16 条流水线中位 46.17%、最高 59.93% (MOABB, 2026, PhysionetMI 数据集文档)。质量控制要点：核对 run 号与 T1/T2 语义；核查试次与 run 长度异常——清理分析因试次缺失或 run 过短剔除 6 名被试，可用被试降至 103 人 (Shuqfa et al., 2024, Data Brief)；S088、S092、S100 原始记录为 128 Hz，须重采样到 160 Hz 才可与其他被试拼接，其信号 64 Hz 以上无有效内容 (MOABB, 2026, PhysionetMI 数据集文档)。此外记录在美国采集，工频为 60 Hz，陷波设置需据此确定 (MOABB, 2026, PhysionetMI 数据集文档)。

**适用限制与失败条件**。单人单会话使该数据无法支撑跨天、跨设备泛化结论；109 人原始数据中存在长度异常的 run，直接全量训练会引入污染样本；信号索引从 0 起而电极蒙太奇图从 1 起，索引错一位即导致通道标签整体偏移；许可为 Open Data Commons Attribution License v1.0，可再分发但须署名，并按官方要求同时引用数据集 DOI 与 [[TBF-BCI/ZH/知识节点/系统与产品/非侵入与软件平台/BCI2000|BCI2000]] 平台论文 (Schalk, 2009, PhysioNet)。本轮未检索到该数据集官方的统一试次划分文件或标准交叉验证折号。

## SSVEP Benchmark 数据集使用协议

**方法目标与适用条件**。本节规定在 SSVEP Benchmark Dataset（清华大学 40 目标联合频率-相位调制拼写器数据）上做目标识别时的取数、划分与报告口径，用于算法横向比较与结果复现 (Wang et al., 2017, IEEE Trans Neural Syst Rehabil Eng)。适用条件是离线、被试内、固定时间窗判读单次试次的分类评估；在线闭环、跨天漂移与跨设备泛化不在范围内。

**基本原理**。数据来自 35 名健康被试（8 名有经验者 S01–S08、27 名新手 S09–S35），注视 40 个字符，刺激频率 8–15.8 Hz、步长 0.2 Hz，相邻频率相位差 0.5π 的联合频率-相位调制（JFPM）使 40 个目标在频域可分 (Wang et al., 2017, IEEE Trans Neural Syst Rehabil Eng)。每名被试 6 个 block，每 block 含全部 40 目标各一次、顺序随机；每个试次为 0.5 s 红色方块提示、40 刺激同时闪烁 5 s、空白 0.5 s，共 6 s (MOABB, 2026, Wang2016 数据集文档)。采集用 Synamps2（Neuroscan），原始 1000 Hz、通带 0.15–200 Hz、64 导按国际 10-20 布置，离线切为 6 s 段（刺激前 0.5 s + 刺激后 5.5 s）后降采样至 250 Hz，每试次 1500 点 (MOABB, 2026, Wang2016 数据集文档)。

**实现流程与关键参数**。取 S01.mat–S35.mat 的 `data`（四维 \[64, 1500, 40, 6]）(MOABB, 2026, Wang2016 数据集文档)；参考信号必须用随数据发布的 Freq\_Phase.mat 中的频率与相位构造，不可自推相位；电极位置取 64-channels.loc，被试分组取 Sub\_info.txt。预处理通常为带通加陷波后取刺激后固定窗（0.5/1/2 s）送入 CCA、FBCCA、eTRCA、TDCA (SSVEP Analysis Toolbox, 未标注日期, Benchmark Dataset 参数页)。划分：每个目标恰有 6 次重复对应 6 个 block，通行做法是留一 block 交叉验证（6 折、被试内），MOABB 亦记为 leave-one-out (on six blocks)、6 折、within-subject (MOABB, 2026, Wang2016 数据集文档)。关键参数见下表。

| 参数或指标 | 数值／范围及单位 | 型号与测试条件 | 数值性质 | 来源 |
| --- | --- | --- | --- | --- |
| 被试数 | 35 人（有经验 8 人 S01–S08，新手 27 人 S09–S35） | 健康，17–34 岁，女 17 人，均值 22 岁 | 论文报告 | (Wang et al., 2017, IEEE Trans Neural Syst Rehabil Eng) |
| 目标数与编码 | 40 目标，8–15.8 Hz，步长 0.2 Hz，相位差 0.5π | JFPM，5×8 字符矩阵 | 论文报告 | (Wang et al., 2017, IEEE Trans Neural Syst Rehabil Eng) |
| 通道数与采样率 | 64 导；原始 1000 Hz，发布版 250 Hz | Synamps2（Neuroscan），通带 0.15–200 Hz | 官方文档转述 | (MOABB, 2026, Wang2016 数据集文档) |
| 试次结构 | 6 block×40 trial／人；每试次 6 s（提示 0.5 s＋刺激 5 s＋空白 0.5 s） | 23.6 英寸 LCD（Acer GD245HQ），1920×1080＠60 Hz，PTB-3 呈现 | 官方文档转述 | (MOABB, 2026, Wang2016 数据集文档) |
| 识别准确率（2 s 窗） | CCA 77.6±21.3%、FBCCA 90.2±13.3%、eTRCA 98.3±3.0%、TDCA 99.0±1.3% | 40 类；CCA/FBCCA 免训练，eTRCA/TDCA 用每人每目标 6 试次交叉验证训练 | 第三方实测复算 | (Liang et al., 2023, Sensors) |
| 最优 ITR 与响应时间 | 126.6±41.1 bits/min；Tbest 1.9±0.8 s | 以 FBCCA 为标准算法 | 第三方实测复算 | (Liang et al., 2023, Sensors) |

**性能评价与质量控制**。报告必须写明时间窗长度、算法是否需训练数据、折划分方式，否则数字不可比。以 FBCCA 复算的基准值：SNRt 5.1±8.1 dB、SNRw −11.5±6.1 dB、ACCstand 90.2±13.5%、Tbest 1.9±0.8 s、ITRbest 126.6±41.1 bits/min，在六数据集难度评级中总分 92.4、等级 A，属难度最低一组 (Liang et al., 2023, Sensors)。时间窗是关键变量：1 s 窗降至 CCA 47.8±20.5%、FBCCA 66.0±21.7%、eTRCA 94.3±10.9%、TDCA 96.5±6.1%，0.5 s 窗无训练算法崩至 14.2±8.0% 与 21.4±12.0%，而 eTRCA、TDCA 仍为 81.9±19.1% 与 84.6±15.9% (Liang et al., 2023, Sensors)。质量控制：核对 Freq\_Phase.mat 与目标索引的对应关系，并声明结果是否含 8 名有经验被试；不把 MOABB 聚合流水线成绩当作单一算法成绩——其全类 6 条流水线为 Max 67.52、Median 29.39，离散度极大 (MOABB, 2026, Wang2016 数据集文档)。

**适用限制与失败条件**。官方下载页只标版权、未载明许可条款，可再分发依据目前只能引第三方镜像的 CC BY 4.0 记载，且该镜像仅收录 34 名被试（原文 35 名），从镜像取数会少一人 (NEMAR, 2026, nm000126 数据集记录)。被试为 17–34 岁健康青年 (MOABB, 2026, Wang2016 数据集文档)，向患者、老年人外推不成立；单会话设计无法支撑跨天稳定性结论 (MOABB, 2026, Wang2016 数据集文档)；刺激呈现依赖 60 Hz 显示器时序，换屏或改重采样后频率-相位对应须重新核验 (Wang et al., 2017, IEEE Trans Neural Syst Rehabil Eng)。本轮未检索到官方发布的固定划分文件或折号清单，引用时应同时给出数据集 DOI 与论文 (Wang et al., 2017, IEEE Trans Neural Syst Rehabil Eng)。

## P300 拼写公开数据集使用协议

**方法目标与适用条件**
为 P300 拼写类公开数据规定统一口径：用哪一份数据、按什么方式划分、报告哪一级指标，使不同团队的结果可比。适用于事件相关电位（ERP）目标/非目标二分类与整字符识别两级评估，也适用于跨会话、跨被试迁移的初步检验。常用资源分三类：BCI Competition III 数据集 II（2 名被试、64 通道、240 Hz、36 类，[[TBF-BCI/ZH/知识节点/系统与产品/非侵入与软件平台/BCI2000|BCI2000]] 采集）(BBCI, 2005, BCI Competition III 数据说明与结果)；BNCI Horizon 2020 的 P300 系列，如 008-2014（8 名 ALS 患者、8 通道）与 2014-009（10 名健康被试、16 通道、256 Hz、3 次会话；许可 CC BY-NC-ND 4.0）(Aricò et al., 2014, J Neural Eng; MOABB, 未标注日期, 数据集与基准文档)；以及 2025 年发布的 bigP3BCI（20 项研究的合并集、256 Hz、EDF+ 格式、CC BY 4.0）(Mainsah et al., 2025, PhysioNet)。

**基本原理**
字符矩阵的行与列随机快速闪烁，含目标字符的行/列构成小概率事件，在顶区诱发出事件相关电位正波（P300 成分）。单次闪烁信噪比极低，需靠多轮重复叠加；分类器对每次闪烁输出目标概率，再按行、列累加得分，取最大行列交汇处作为识别字符。因此该范式的评估单元有两层——闪烁级（单试次二分类）与字符级（多试次决策），协议必须指明评的是哪一层。

**实现流程与关键参数**
预处理常规为带通、降采样、按闪烁时刻分段并做基线校正；分类器在竞赛时期以逐步线性判别分析（SWLDA）为代表，近年 MOABB 基准以 XDAWN 空间滤波叠加协方差黎曼分类为主流。划分方式必须写明属官方训练/测试集、会话内交叉验证还是跨会话验证；bigP3BCI 每项研究含校准期与测试期，须按文件级划分，避免同一会话数据同时进入训练与测试 (Mainsah et al., 2025, PhysioNet)。

**性能评价与质量控制**
字符级准确率为主指标，且必须同时报告重复次数——重复增加会抬高准确率但压低信息传输率。36 类矩阵的机会水平为 2.8%，竞赛最佳成绩在取全部重复时为 96.5%，仅用前 5 次重复时降至 73.5% (BBCI, 2005, BCI Competition III 数据说明与结果)；第三方复现基准给出 2014-009 的会话内 ROC-AUC 为 93.43±5.11（XDAWNCov+TS+SVM）(MOABB, 未标注日期, 数据集与基准文档)。质量控制要点：固定随机种子与折划分、逐被试报告而非只报均值、试次级 AUC 与字符准确率分开报、说明是否剔除被试。

| 参数或指标 | 数值／范围及单位 | 型号与测试条件 | 数值性质 | 来源 |
| --- | --- | --- | --- | --- |
| BCI Competition III 数据集 II 采集参数 | 2 名被试；64 通道；240 Hz；36 类 | 6×6 字符矩阵行列闪烁，[[TBF-BCI/ZH/知识节点/系统与产品/非侵入与软件平台/BCI2000\|BCI2000]] 采集 | 官方文档 | (BBCI, 2005, BCI Competition III 数据说明与结果) |
| 竞赛最佳字符准确率 | 96.5%（全部重复）／73.5%（前 5 次重复） | 同上，机会水平 2.8% | 竞赛实测 | (BBCI, 2005, BCI Competition III 数据说明与结果) |
| BNCI2014-009 采集参数 | 10 名健康被试；16 通道；256 Hz；3 次会话 | 36 符号网格拼写，CC BY-NC-ND 4.0 | 数据集文档转述 | (MOABB, 未标注日期, 数据集与基准文档) |
| BNCI2014-009 基准分 | ROC-AUC 93.43±5.11（%） | XDAWNCov+TS+SVM，会话内 5 折 | 第三方复现基准 | (MOABB, 未标注日期, 数据集与基准文档) |
| bigP3BCI 规模 | 20 项研究；256 Hz；EDF+ | [[TBF-BCI/ZH/知识节点/系统与产品/非侵入与软件平台/BCI2000\|BCI2000]] P3Speller，6×6 与 9×8 网格 | 数据集说明 | (Mainsah et al., 2025, PhysioNet) |

**适用限制与失败条件**
主要失效场景有四类：一是被试规模小、个体差异大，均值掩盖低响应者；二是跨会话性能显著下降，会话内交叉验证的高分不能外推；三是标签粒度不一致，试次级 AUC 与字符准确率不可互换；四是健康被试与 ALS 患者数据在通道数和样本量上不匹配，合并训练引入偏倚。此外 BNCI 系列多数条目为 CC BY-NC-ND 4.0，禁止演绎与商用，二次发布衍生特征前须核对条目级许可。本轮未检索到可核验来源：各数据集对分段窗口长度、带通截止频率与信息传输率计算方式的统一规定，以及 bigP3BCI 官方给出的参考基准分数。

## 神经言语与运动解码公开数据使用协议

**方法目标与适用条件**
为神经言语解码（内隐言语、发音言语）与运动解码提供一套可复现的公开数据使用与评估口径：固定被试构成、范式、通道与采样参数，约定划分方式，并给出可对标的基线数值。适用于算法横向比较、预训练与跨会话／跨被试迁移评估。不适用于把离线解码指标直接当作临床沟通效能证据——两者之间还隔着在线闭环与使用时长验证。

**基本原理**
两条链路共用同一条评估逻辑：把连续神经信号按事件切成试次，在会话内（within-session）、跨会话（cross-session）或跨被试（LOSO）条件下训练判别或序列模型，再用分类准确率、音素错误率（PER）、词错误率（WER）、解码速率（WPM）或群体放电的 co-smoothing（co-bps）度量。公开数据的真正价值是锁定"输入口径"：被试数、导联数、采样率、预处理链一旦统一，模型间差异才可归因于方法本身。

**实现流程与关键参数**
获取渠道与许可是第一道关卡。内隐言语 EEG 以 BIDS 结构发布于 OpenNeuro（ds003626），10 名被试、3 个会话、128 导 EEG 加 8 导外部 EXG、四类方向指令、逾 5600 试次、累计 9 小时以上，原始采样 1024 Hz，论文报告的分段数据经四次降采样后为 254 Hz (Nieto et al., 2022, Sci Data)。大样本运动想象数据经 Figshare 分发，13 名被试、75 个会话、60 小时、约 6 万次想象动作、4 种交互范式，有效导联为 19 导 10/20 加 2 导地极与 1 导同步，常规 200 Hz (Kaya et al., 2018, Sci Data)；该论文正文未声明数据许可条款，二次使用前需自行核对 Figshare 条目。多范式数据集经 GigaDB 发布，54 名被试、2 个会话、62 导 Ag/AgCl、1000 Hz、BrainAmp 放大器、鼻尖参考与 AFz 接地，同时含 MI、ERP、SSVEP 三种范式 (Lee et al., 2019, GigaScience)。侵入式言语数据则以受限方式存放，253 通道高密度 ECoG、单被试、需向作者申请后使用，不可再分发 (Metzger et al., 2023, Nature)。运动皮层群体放电基准走 DANDI（MC\_Maze 等 dandiset）加 `nlb_tools` 官方评测脚本，主任务为 co-smoothing (Pei et al., 2021, arXiv)。

预处理链建议按原始论文复刻而非"改良"：BioSemi 系统需以双耳 EXG 作共模重参考，0.5–100 Hz 零相位带通加 50 Hz 陷波，ICA 剔除眨眼、注视与口动成分；关键在于用口周 EMG 通道做污染审计，Nieto 数据集据此标记 115 个试次，约占受检试次的 2.5% (Nieto et al., 2022, Sci Data)。划分上，会话内用分层 5 折、跨会话用留一会话、跨被试用 LOSO，三者必须分开报告，不可混算；言语序列任务另需按句而非按帧切分测试集，避免同句泄漏。

| 参数或指标 | 数值／范围及单位 | 型号与测试条件 | 数值性质 | 来源 |
| --- | --- | --- | --- | --- |
| OpenBMI 二分类运动想象准确率 | 71.1% ± 0.15 | 54 名被试×2 会话，62 导，1000 Hz，CSP+LDA 在线测试 | 实测 | (Lee et al., 2019, GigaScience) |
| OpenBMI P300 拼写准确率 | 96.7% ± 0.05 | 同上，36 符号行列刺激，5 轮闪烁 | 实测 | (Lee et al., 2019, GigaScience) |
| OpenBMI 四分类 SSVEP 准确率 | 95.1% ± 0.09 | 同上，5.45／6.67／8.57／12 Hz 四目标 | 实测 | (Lee et al., 2019, GigaScience) |
| Kaya CLA 三分类准确率 | 75% ± 10% | 13 名被试，19 导，200 Hz，左右手加静息 | 实测 | (Kaya et al., 2018, Sci Data) |
| Kaya 五指想象准确率 | 43% ± 10% | 同上，单侧五指想象 | 实测 | (Kaya et al., 2018, Sci Data) |
| 实时文本解码词错误率 | 中位 WER 25.5%（99% CI 19.3–34.5） | 253 通道 ECoG，1024 词通用句集，249 句未参与训练 | 实测 | (Metzger et al., 2023, Nature) |
| 实时解码速率 | 中位 78.3 WPM（99% CI 75.5–79.4） | 同上，实时闭环 | 实测 | (Metzger et al., 2023, Nature) |

**性能评价与质量控制**
报告口径应统一为"均值 ± 标准差 + 被试间分布"，并单列最差被试，禁止只报最优被试或最优折。跨会话评估要给出两个方向（第 1 天训练／第 2 天测试及其反向），否则无法区分泛化与过拟合。含在线反馈的数据集须把 BCI 失效率计入分母：同一批 54 名被试中，运动想象失效率达 53.7%，而 ERP 与 SSVEP 分别为 11.1% 与 10.2% (Lee et al., 2019, GigaScience)，这一不对称本身就是评估结论的一部分。ECoG 序列解码须用伪块（pseudo-block）而非逐句独立计算置信区间，并对语言模型与受限词表的影响做消融——去掉语言模型后 PER 由 18.5% 升至 29.4% (Metzger et al., 2023, Nature)，说明分数中有相当部分来自语言先验而非神经信号。

**适用限制与失败条件**
主要限制有四点。其一，样本量偏小使跨被试结论不稳：内隐言语数据集 10 人、侵入式言语数据集仅 1 人，个体差异无法被平均掉。其二，许可与可及性不齐：Zenodo 上的言语数据为受限访问，Kaya 数据集未声明统一许可，直接再分发有合规风险。其三，同一数据集在不同论文中的预处理与划分不一致，文献报告的准确率不可脱离划分方式横向比较，跨论文"刷分"结论需回原始划分重跑。其四，运动想象类数据集的类别不平衡与静息态混入会抬高基线。本轮未检索到内隐言语 EEG 四分类任务统一公认基线数值的可核验一手来源，也未能核实 Kaya 数据集的具体许可条款，引用前须回原始条目确认。

## 相关节点

- [[TBF-BCI/ZH/知识节点/方法与技术/实验、基准与临床评价/M-137 数据集划分与统计验证（交叉验证 跨被试 数据泄漏 置换检验）|M-137 数据集划分与统计验证（交叉验证 跨被试 数据泄漏 置换检验）]]：本页各节反复强调的划分与泄漏问题在该节点展开；本页只给每个数据集的具体划分事实。
- [[TBF-BCI/ZH/知识节点/方法与技术/实验、基准与临床评价/M-142 离线评估、在线闭环评估与复现|M-142 离线评估、在线闭环评估与复现]]：本页的基准成绩属离线评估口径，在线闭环结果不能由它外推。
- [[TBF-BCI/ZH/知识节点/方法与技术/特征提取与表征/M-057 空间滤波与模板特征（CSP FBCSP CCA FBCCA TRCA xDAWN）|M-057 空间滤波与模板特征（CSP FBCSP CCA FBCCA TRCA xDAWN）]]：BCIC-IV 的 FBCSP、SSVEP 的 CCA／FBCCA／TRCA 等方法的原理在该节点，本页只引用其基准数值。
- [[TBF-BCI/ZH/知识节点/方法与技术/传统解码与连续估计/M-069 经典分类器族（LDA 逻辑回归 SVM 朴素贝叶斯 随机森林）|M-069 经典分类器族（LDA 逻辑回归 SVM 朴素贝叶斯 随机森林）]]：P300 与运动想象的传统解码器多来自这一族。
- [[TBF-BCI/ZH/知识节点/方法与技术/深度学习与序列解码/M-081 深度解码模型族（EEGNet RNN-TCN Transformer 自监督 基础模型）|M-081 深度解码模型族（EEGNet RNN-TCN Transformer 自监督 基础模型）]]：深度模型在公开数据集上的可比性同样受本页的划分与预处理约定约束。
- [[TBF-BCI/ZH/知识节点/概念与原理/评价指标与证据概念/C-096 分类与检测指标（准确率、灵敏度、AUC）|C-096 分类与检测指标（准确率、灵敏度、AUC）]]：本页出现的 kappa、准确率与信息传输率的定义与适用边界在该节点。
- [[TBF-BCI/ZH/知识节点/神经信号/事件相关与诱发信号/G-017 其他诱发电位与运动相关电位（VEP ASSR SEP MRCP BP N200 MMN）|G-017 其他诱发电位与运动相关电位（VEP ASSR SEP MRCP BP N200 MMN）]]：P300 与 SSVEP 的生理基础在该节点，本页只讨论数据集协议。
- 待建设：公开数据集的许可与合规审查流程（本库暂未单列节点）；BCI 数据集的伦理与再分发实践（本库暂未建立）。

## 关键文献与资料

| 归属小节 | 正文引用 | 作者／机构、年份与题名 | 期刊／发布信息 | DOI／稳定链接 | 来源性质 | 主要支持与限制 |
| --- | --- | --- | --- | --- | --- | --- |
| BCI Competition IV 数据集使用与验证协议 | (Tangermann et al., 2012, Front Neurosci) | Tangermann M., Müller K.-R., Aertsen A., Birbaumer N., Braun J., Brunner C., Leeb R., Mehring C., Miller K. J., Müller-Putz G. R., Nolte G., Pfurtscheller G., Preissl H., Schalk G., Schlögl A., Vidaurre C., Waldert S., Blankertz B.（2012）：Review of the BCI Competition IV | Frontiers in Neuroscience, 2012, 6:55 | 10.3389/fnins.2012.00055（PMC3396284, PMID 22811657） | 竞赛组织方撰写的官方综述，一手权威 | 支持：2a/2b 的被试数、通道、采样与滤波、试次与 run 结构、会话划分、连续输出与因果性要求、EOG 不得用于分类、1.3 节三条数据使用告诫；限制：仅覆盖四组竞赛数据，未定义后续复现协议，且结论限于 2008 年采集条件 |
| BCI Competition IV 数据集使用与验证协议 | (Ang et al., 2012, Front Neurosci) | Ang K. K., Chin Z. Y., Wang C., Guan C.（2012）：Filter Bank Common Spatial Pattern Algorithm on BCI Competition IV Datasets 2a and 2b | Frontiers in Neuroscience, 2012, 6:39 | 10.3389/fnins.2012.00039 | 竞赛冠军团队的赛后方法学论文，一手方法来源 | 支持：FBCSP 流程、提示后 0.5–2.5 s 分析窗口、2a 训练集 10×10 折交叉验证 kappa 0.663 与评测集 0.569／0.572、2b 评测集 0.599；限制：仅验证 FBCSP 一类方法，交叉验证与评测集差距的解释依赖单一算法族 |
| BCI Competition IV 数据集使用与验证协议 | (BBCI, 未标注日期, BCI Competition IV 数据集说明页) | Berlin Institute of Technology, BBCI（Bernstein Focus Neurotechnology Berlin）：BCI Competition IV 官方数据集说明页 | 机构网页，页面未标注发布日期 | https://www.bbci.de/competition/iv/ | 数据提供方官方文档 | 支持：2a 与 2b 的通道构成与滤波设置、四个数据集的模态与通道数、下载与引用要求；限制：为网页说明而非同行评议文献，无版本与更新日期，细节需与综述互校 |
| BCI Competition IV 数据集使用与验证协议 | (BBCI, 未标注日期, BCI Competition IV 数据集说明页) | Berlin Institute of Technology, BBCI：BCI Competition IV 官方下载页 | 机构网页，页面未标注发布日期 | https://www.bbci.de/competition/iv/download/index.html | 数据提供方官方文档 | 支持：GDF 格式与按被试按会话分文件、2a 压缩包 420 MB 与 2b 216 MB、下载须同意条款并引用对应论文；限制：仅给出使用同意的形式要求，未见再分发与商业使用的明文许可条款 |
| BCI Competition IV 数据集使用与验证协议 | (BBCI, 未标注日期, BCI Competition IV 结果页) | Berlin Institute of Technology, BBCI：BCI Competition IV 官方结果页 | 机构网页，页面未标注发布日期 | https://www.bbci.de/competition/iv/results/ | 数据提供方官方结果公示，一手实测 | 支持：以 kappa 为指标、随机水平 κ=0、2a 冠军 0.57（个体 0.27–0.77）及其余提交 0.52／0.31／0.30／0.29、2b 冠军 0.60 与个体分布、竞赛排名不构成方法质量客观排序的声明；限制：仅列最终提交成绩，无错误棒与统计检验，不能用于方法间显著性比较 |
| PhysioNet EEG 运动与运动想象数据集使用协议 | (Schalk, 2009, PhysioNet) | Schalk, G. EEG Motor Movement/Imagery Dataset, version 1.0.0 | PhysioNet, 2009-09-09 发布，RRID:SCR\_007345 | https://doi.org/10.13026/C28G6P | 官方数据集记录 | 支持被试数 109、64 导 10-10 布置与排除电极、160 Hz 采样、EDF+ 格式、14 run 结构、T0/T1/T2 事件码语义、无官方划分、ODC Attribution 1.0 许可与引用要求；局限为作者仅描述协议，不含本实验的同行评审论文 |
| PhysioNet EEG 运动与运动想象数据集使用协议 | (Schalk et al., 2004, IEEE Trans Biomed Eng) | Schalk, G., McFarland, D. J., Hinterberger, T., Birbaumer, N., Wolpaw, J. R. [[TBF-BCI/ZH/知识节点/系统与产品/非侵入与软件平台/BCI2000\|BCI2000]]: A General-Purpose Brain-Computer Interface (BCI) System | IEEE Transactions on Biomedical Engineering, 51(6):1034-1043 | https://doi.org/10.1109/TBME.2004.827072 | 一手期刊论文 | 支持 [[TBF-BCI/ZH/知识节点/系统与产品/非侵入与软件平台/BCI2000\|BCI2000]] 为采集平台、官方要求同时引用此文；局限为该文描述平台本身而非本数据集实验协议 |
| PhysioNet EEG 运动与运动想象数据集使用协议 | (Shuqfa et al., 2024, Data Brief) | Shuqfa, Z., Lakas, A., Belkacem, A. N. Increasing accessibility to a large brain-computer interface dataset: Curation of physionet EEG motor movement/imagery dataset for decoding and classification | Data in Brief, 54:110181, 2024 | https://doi.org/10.1016/j.dib.2024.110181 | 一手期刊论文（数据整理） | 支持清理后 103 人、剔除 S088/S089/S092/S100/S104/S106 及剔除理由（试次缺失、run 过短）、每 run 15 次任务试次；局限为作者自行设定的清理标准，非上游官方结论 |
| PhysioNet EEG 运动与运动想象数据集使用协议 | (MOABB, 2026, PhysionetMI 数据集文档) | MOABB 项目. moabb.datasets.PhysionetMI 数据集文档（含基准表与元数据） | MOABB 文档，页面更新 2026-10-22 | https://moabb.neurotechx.com/docs/generated/moabb.datasets.PhysionetMI.html | 第三方基准文档（非一手实测） | 支持 1 个会话的样本框、S088/S092/S100 为 128 Hz 且重采样后 64 Hz 以上无内容、60 Hz 工频、within-session 准确率中位与最高值；局限为聚合自多条流水线，数值随流水线集合变化，不构成单一方法的官方成绩 |
| SSVEP Benchmark 数据集使用协议 | (Wang et al., 2017, IEEE Trans Neural Syst Rehabil Eng) | Wang, Y., Chen, X., Gao, X., Gao, S. A Benchmark Dataset for SSVEP-Based Brain-Computer Interfaces | IEEE Transactions on Neural Systems and Rehabilitation Engineering, 25(10):1746-1752, 2017 | https://doi.org/10.1109/TNSRE.2016.2627556 | 一手期刊论文（数据集原始论文） | 支持 35 名被试（8 有经验/27 新手）、40 目标、8–15.8 Hz 步长 0.2 Hz、JFPM 相位差 0.5π、6 block×40 trial、刺激 5 s、离线仿真定位与本数据集的引用依据；局限为摘要级信息，显示硬件与呈现参数取自数据集配套 Readme，非论文正文逐句核验 |
| SSVEP Benchmark 数据集使用协议 | (MOABB, 2026, Wang2016 数据集文档) | MOABB 项目. moabb.datasets.Wang2016 数据集文档（含数据集描述、基准表与交叉验证元数据） | MOABB 文档，页面更新 2026-10-22 | https://moabb.neurotechx.com/docs/generated/moabb.datasets.Wang2016.html | 第三方基准文档（非一手实测） | 支持 Synamps2 采集、原始 1000 Hz、通带 0.15–200 Hz、64 导 10-20、6 s 分段（前 0.5 s 刺激前）降采样至 250 Hz 每试次 1500 点、被试分组、leave-one-out on six blocks 六折被试内划分、样本框 35 被试×1 会话、全类 6 条流水线 Max 67.52/Median 29.39；局限为数值聚合自多条流水线，不构成单一算法成绩，且不含论文原文的硬件呈现参数 |
| SSVEP Benchmark 数据集使用协议 | (SSVEP Analysis Toolbox, 未标注日期, Benchmark Dataset 参数页) | SSVEP Analysis Toolbox 文档. Benchmark Dataset 参数页（被试数、block 数、试次时长、潜伏期与数据量） | SSVEP Analysis Toolbox 文档站，未标注更新日期 | https://ssvep-analysis-toolbox.readthedocs.io/en/stable/API\_pages/API\_datasets.html | 第三方工具文档 | 支持 35 被试/40 目标/64 导/6 block/每 block 40 trial/刺激前 0.5 s/间隔 0.5 s/整试次 6 s/默认潜伏期 0.14 s/250 Hz/约 3.45 GB；局限为工具作者整理值，未标注更新日期，数据量随打包方式可能变化 |
| SSVEP Benchmark 数据集使用协议 | (Liang et al., 2023, Sensors) | Liang, L., Zhang, Q., Zhou, J., Li, W., Gao, X. Dataset Evaluation Method and Application for Performance Testing of SSVEP-BCI Decoding Algorithm | Sensors, 23(14):6310, 2023 | https://doi.org/10.3390/s23146310 | 一手期刊论文（第三方统一直方复算） | 支持 SNRt 5.1±8.1 dB、SNRw −11.5±6.1 dB、ACCstand 90.2±13.5%、Tbest 1.9±0.8 s、ITRbest 126.6±41.1 bits/min、总分 92.4 等级 A，以及 2 s/1 s/0.5 s 窗下 CCA/FBCCA/eTRCA/TDCA 精度；局限为以 FBCCA 为标准算法、训练型算法按每人每目标 6 试次交叉验证选参，其绝对值随算法实现与参数搜索而变，不等于任何论文的原始报告值 |
| SSVEP Benchmark 数据集使用协议 | (NEMAR, 2026, nm000126 数据集记录) | NEMAR 项目. Wang2016（nm000126）BIDS 数据 deposits 记录与 dataset\_description.json | NEMAR 数据共享平台，DatasetDOI 10.82901/nemar.nm000126 | https://nemar.org/dataset/nm000126 | 第三方数据镜像记录 | 支持 License 记为 CC-BY-4.0、BIDS 1.9.0/HED 8.4.0、6.48 GB，以及镜像仅含 34 名被试（原文 35 名）；局限为镜像方自填的许可转述，非清华大学官方页原文，且被试数与原论文不一致，取数前须核对 |
| P300 拼写公开数据集使用协议 | (BBCI, 2005, BCI Competition III 数据说明与结果) | BBCI（Berlin BCI Group）、2005、BCI Competition III 数据集 II 数据说明与竞赛结果 | 竞赛官方网页，发布于 bbc i.de | https://www.bbci.de/competition/iii/results/index.html | 一手：数据集发布方与竞赛主办方官方文档 | 支持：2 名被试、64 通道、240 Hz、36 类、6×6 矩阵行列闪烁等采集参数；机会水平 2.8%；字符级准确率 96.5%（全部重复）与 73.5%（前 5 次重复）。限制：页面为静态归档，未给出统一的分段窗长与带通口径 |
| P300 拼写公开数据集使用协议 | (MOABB, 未标注日期, 数据集与基准文档) | MOABB（Mother of All BCI Benchmarks）项目组、未标注日期、数据集目录与 P300 基准结果 | 开源基准文档与在线结果表，GitHub: neurotechx/moabb | https://moabb.neurotechx.com/docs/datasets.html | 一手：第三方可复现基准的官方文档 | 支持：BNCI2014-009 的 10 名被试、16 通道、256 Hz、3 次会话；会话内 5 折 ROC-AUC 93.43±5.11（XDAWNCov+TS+SVM）等对照数值。限制：为统一管线下的复现值，非原论文报告值 |
| P300 拼写公开数据集使用协议 | (Mainsah et al., 2025, PhysioNet) | Mainsah B, Fleeting C, Balmat T, Sellers E, Collins L、2025、bigP3BCI: A large-scale P300-based BCI dataset | PhysioNet v1.0.0，2025-05-19 发布 | https://doi.org/10.13026/0byy-ry86 | 一手：数据集官方发布记录 | 支持：20 项研究的合并集、256 Hz、EDF+ 格式、[[TBF-BCI/ZH/知识节点/系统与产品/非侵入与软件平台/BCI2000\|BCI2000]] P3Speller、含校准期与测试期、CC BY 4.0 许可。限制：未随数据给出官方参考基准分数 |
| P300 拼写公开数据集使用协议 | (Aricò et al., 2014, J Neural Eng) | Aricò P, Aloise F, Schettini F, et al.、2014、Influence of P300 latency jitter on event related potential-based brain-computer interface performance | Journal of Neural Engineering, 11(3): 035008 | https://doi.org/10.1088/1741-2560/11/3/035008 | 一手：BNCI2014-009 数据集原始论文 | 支持：10 名健康被试、16 通道、256 Hz、3 次会话、16.0 s 试次的原始设计依据。限制：样本为健康被试，结论不外推到患者群体 |
| 神经言语与运动解码公开数据使用协议 | (Nieto et al., 2022, Sci Data) | Nieto, N., Peterson, V., Rufiner, H. L., Kamienkowski, J. E. & Spies, R. Thinking out loud, an open-access EEG-based BCI dataset for inner speech recognition. | Scientific Data 9, 52 (2022-02-14)，开放获取 | 10.1038/s41597-022-01147-2；数据：OpenNeuro ds003626，10.18112/openneuro.ds003626.v2.1.0 | 一手：同行评议数据描述论文 + 公开数据仓库条目 | 支持内隐言语数据集的被试构成（10 人／3 会话）、通道（128 EEG + 8 EXG）、采样率（1024 Hz 原始，254 Hz 分段）、试次量（5640）、预处理链与 EMG 污染审计（115 试次，2.5%）；限制：仅四类方向词，无自然语句，无统一四分类基线数值 |
| 神经言语与运动解码公开数据使用协议 | (Kaya et al., 2018, Sci Data) | Kaya, M., Binli, M. K., Ozbay, E., Yanar, H. & Mishchenko, Y. A large electroencephalographic motor imagery dataset for electroencephalographic brain computer interfaces. | Scientific Data 5, 180211 (2018-10-16)，开放获取 | 10.1038/sdata.2018.211；数据：Figshare Data Citation 1 | 一手：同行评议数据描述论文 + 公开数据仓库条目 | 支持 13 被试／75 会话／60 小时／约 6 万试次、19 导 10/20 + 2 地极 + 1 同步、200 Hz 与 0.01 μV 分辨率、四范式划分（5F 43%±10%、CLA 75%±10%、HaLT 57%±20%）；限制：正文未声明统一数据许可条款，二次分发前须核对 Figshare 条目，类别不平衡与静息态混入影响基线 |
| 神经言语与运动解码公开数据使用协议 | (Lee et al., 2019, GigaScience) | Lee, M.-H., Kwon, O.-Y., Kim, Y.-J., Kim, H.-K., Lee, Y.-E., Williamson, J., Fazli, S. & Lee, S.-W. EEG dataset and OpenBMI toolbox for three BCI paradigms: an investigation into BCI illiteracy. | GigaScience 8(5), 1–16 (2019)，开放获取 | 10.1093/gigascience/giz002；数据：GigaDB 10.5524/100542 | 一手：同行评议论文 + 公开数据库条目（MOABB 元数据标 CC0-1.0） | 支持 54 被试／2 会话／62 导 Ag/AgCl／1000 Hz／BrainAmp／鼻尖参考、三范式基准（MI 71.1%±0.15、ERP 96.7%±0.05、SSVEP 95.1%±0.09）与 BCI 失效率（53.7%／11.1%／10.2%）；限制：范式为拼写与四目标 SSVEP，不含言语任务，失效率高使跨被试平均需单列 |
| 神经言语与运动解码公开数据使用协议 | (Metzger et al., 2023, Nature) | Metzger, S. L., Littlejohn, K. T., Silva, A. B., Moses, D. A., Seaton, M. P., Wang, R., Dougherty, M. E., Liu, J. R., Wu, P., Berger, M. A., Zhuravleva, I., Tu-Chan, A., Ganguly, K., Anumanchipalli, G. K. & Chang, E. F. A high-performance neuroprosthesis for speech decoding and avatar control. | Nature 620(7976), 1037–1046 (2023-08-23)；PMC10826467；临床试验 NCT03698149 | 10.1038/s41586-023-06443-4；数据：Zenodo records 8200782 / 8311905（Restricted 受限访问） | 一手：同行评议论文（单被试侵入式闭环研究） | 支持 253 通道 ECoG、1024 词通用集与 249 句留出、中位 PER 18.5%、WER 25.5%、CER 19.9%、78.3 WPM、去语言模型后 PER 29.4%、伪块置信区间做法；限制：单被试不可跨被试泛化，数据需申请且不可再分发，离线指标不等于临床沟通效能 |
| 神经言语与运动解码公开数据使用协议 | (Pei et al., 2021, arXiv) | Pei, F., Ye, J., Rokem, A., Pospisil, D., Bouchard, K., Ranganathan, S., Chowdhury, S., Churchland, M., Dyer, E., Wang, Y., Koyejo, S., Box, G., Pandarinath, C. & Yu, B. M. Neural Latents Benchmark '21: Evaluating latent variable models of neural population activity. | arXiv:2109.04463 (2021)；NeurIPS 2021 Datasets and Benchmarks Track | 10.48550/arXiv.2109.04463；数据：DANDI dandiset 000128/000129/000127/000130/000138/000139/000140；工具：nlb-tools | 一手：预印本 + 官方评测工具与数据仓库 | 支持运动皮层群体放电基准（主任务 co-smoothing，指标 co-bps）、四数据集划分与官方评测脚本；限制：预印本未经期刊同行评议，EvalAI 挑战已于 2026-01 停止新提交，测试集真值公开后榜单可比性下降 |
