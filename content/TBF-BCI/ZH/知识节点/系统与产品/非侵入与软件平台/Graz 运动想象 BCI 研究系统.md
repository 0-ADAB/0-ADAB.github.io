---
publish: true
type: system
title: "Graz 运动想象 BCI 研究系统"
description: "奥地利格拉茨工业大学团队发展的非侵入式脑机接口研究原型系列，利用运动想象相关感觉运动节律进行个体化在线分类、视觉反馈与辅助设备控制。"
aliases:
  - Graz-BCI
  - Graz BCI
review_status: needs_review
agent: GPT-6.2
---

# Graz 运动想象 BCI 研究系统

> **一句话介绍：** Graz-BCI 是格拉茨工业大学（Graz University of Technology, TU Graz）团队发展的一系列脑机接口（Brain–Computer Interface, BCI）研究原型，通过头皮脑电（Electroencephalography, EEG）识别运动想象（Motor Imagery, MI）相关的个体化振荡活动，产生在线控制信号，用于视觉反馈及辅助功能控制研究。(Pfurtscheller et al., 2000, IEEE Trans Rehabil Eng)

## 快速理解

经典 Graz-BCI 实验要求参与者按照屏幕提示想象左手或右手运动。系统分析感觉运动区域的脑电节律变化，将分类结果映射为屏幕反馈条的方向和长度。经过训练，参与者可以在无需实际完成目标肢体运动的情况下影响反馈结果。(Pfurtscheller et al., 1997, Electroencephalogr Clin Neurophysiol; Pfurtscheller et al., 2000, IEEE Trans Rehabil Eng)

该系统识别的是预先定义的脑电状态，而非任意运动意图或自然语言。研究团队还探索了不依赖逐试次提示的自主控制，以及利用运动想象触发辅助设备的功能。(Pfurtscheller et al., 2003, Neurosci Lett; Leeb et al., 2007, Comput Intell Neurosci)

## 系统身份与设计目标

- **正式研究名称：** Graz Brain–Computer Interface（Graz-BCI）。本节点的中文标题为描述性名称，不是单一商业产品的正式型号。
- **开发主体：** 奥地利格拉茨工业大学医学信息学与生物医学工程研究团队，代表性研究者包括 Gert Pfurtscheller、Christa Neuper 等。
- **设计目标：** 建立基于主动调节脑电活动的通信和控制方式，探索严重神经肌肉功能障碍者的非肌肉输出途径。
- **历史边界：** 2000 年研究总结明确记载 1991–2000 年间存在多个原型阶段；不能将 1991 年直接认定为纯运动想象版本的发布日期。(Pfurtscheller et al., 2000, IEEE Trans Rehabil Eng，§I)
- **本节点范围：** 以经典提示式运动想象研究原型为核心，具体架构以 2000 年共空间模式在线实验为主要实例；1996 年 Graz BCI II、1997 年双侧手运动想象、2003 年功能性电刺激及 2007 年自主虚拟控制分别记录。2008 年竞赛数据只作为相关复现资料，不作为早期原型的硬件规格。

格拉茨工业大学项目档案还记录了 1995–1998 年的 EEG 脑机接口研究项目，名称为 _EEG-basierte Gehirn-Computer-Schnittstelle_，项目负责人为 Pfurtscheller；其原型采用 Windows 笔记本及 MATLAB/Simulink 快速原型环境。(TU Graz, 1995–1998, EEG-BCI Project)

**资料边界：** 核验日期为 2026-12-07。本节点是对有文献依据的历史系统及其相关实现的记录，未取得统一的产品发布号、完整物料清单或跨年代源代码快照。各实现按发表年份和实验配置区分，不推定属于同一软件版本，也不推定使用了相同受试者。

## 系统架构与关键组成

### 信号与处理方式

Graz-BCI 利用运动想象期间感觉运动节律（Sensorimotor Rhythm, SMR）的变化。事件相关去同步化（Event-Related Desynchronization, ERD）与事件相关同步化（Event-Related Synchronization, ERS）分别描述相对于基线的相关频带功率降低和升高。1997 年双手运动想象实验观察到对侧中央区 ERD 及同侧 ERS，最具区分力的频率成分因人而异，位于 9–14 Hz 和 18–26 Hz 范围内。(Pfurtscheller et al., 1997, Electroencephalogr Clin Neurophysiol)

团队曾评估频带功率（Band Power, BP）、自适应自回归参数（Adaptive Autoregressive Parameters, AAR）和共空间模式（Common Spatial Patterns, CSP）。分类方法包括学习向量量化（Learning Vector Quantization, LVQ）和线性判别分析（Linear Discriminant Analysis, LDA）。这些是不同处理方案，而非必定依次执行的模块。(Pfurtscheller et al., 2000, IEEE Trans Rehabil Eng，§II)

### 2000 年 CSP 在线原型的配置

| 模块或规格 | 功能／参数及单位 | 对应版本与条件 | 来源 |
| --- | --- | --- | --- |
| 神经接口 | 27 个 Ag/AgCl 头皮 EEG 电极，间距约 2.5 cm，覆盖感觉运动区域；右耳参考、前额接地 | 2000 年 CSP 实验，Fig. 1 | (Guger et al., 2000, IEEE Trans Rehabil Eng) |
| 采集与数字化 | 128 Hz，12 bit；0.5–50 Hz 带通及 50 Hz 陷波 | 同上，§II | (Guger et al., 2000, IEEE Trans Rehabil Eng) |
| 眼电记录 | 记录眼电图（Electrooculography, EOG），辅助检查眼动影响 | 同上，§II | (Guger et al., 2000, IEEE Trans Rehabil Eng) |
| 数据采集接口 | Analog Devices RTI800a 采集板；Simulink 模型输入 27 路 EEG 和触发信号 | 同上，Fig. 6 | (Guger et al., 2000, IEEE Trans Rehabil Eng) |
| 数字处理 | 8–30 Hz 有限冲激响应（Finite Impulse Response, FIR）滤波；4 路 CSP 投影；1 s 方差窗口、归一化及对数变换 | 同上，§III、Fig. 6 | (Guger et al., 2000, IEEE Trans Rehabil Eng) |
| 解码与输出 | 个体化线性分类权重；屏幕连续反馈条 | 同上，§V、Fig. 6 | (Guger et al., 2000, IEEE Trans Rehabil Eng) |

该配置不代表 Graz-BCI 必须使用 27 个电极。1997 年的双手运动想象实验采用中央区双极信号进行在线分类，2007 年自主控制实例则只需一个特定位置的双极 EEG 通道。(Pfurtscheller et al., 1997, Electroencephalogr Clin Neurophysiol; Leeb et al., 2007, Comput Intell Neurosci)

## 数据与控制流程

### 提示式在线反馈

2000 年系统总结给出的经典双类实验从注视十字开始，2 s 时播放提示音，3 s 时呈现左右箭头（持续 1.25 s）。参与者依据方向进行相应手部运动想象。训练数据用于确定个体化特征和分类器；后续反馈实验采用已估计的参数在线处理信号，并可在会话之间重新训练。(Pfurtscheller et al., 2000, IEEE Trans Rehabil Eng，§III)

2000 年 CSP 实例的主要信号流程如下，依据其原始论文 Fig. 6 绘制；该图不适用于全部 Graz-BCI 实现。

```mermaid
flowchart TD
    E["27-channel scalp EEG"] --> B["8–30 Hz filtering"]
    B --> C["Four CSP projections"]
    C --> V["1 s variance estimation"]
    V --> L["Normalization and log transform"]
    L --> D["Linear classifier"]
    D --> F["Visual feedback bar"]
    F --> U["Participant"]
    U --> E
    T["Prior labeled sessions"] --> M["Subject-specific CSP and weights"]
    M --> C
    M --> D
```

图示依据：(Guger et al., 2000, IEEE Trans Rehabil Eng，Fig. 3、6)

令 $X$ 为一个多通道 EEG 时间窗，$W$ 为从训练数据估计的空间投影矩阵。CSP 的线性投影可写为 $Z=WX$。该实现从投影结果中选取对两类方差差异有区分力的四路信号，并生成分类特征。分类输出的符号决定反馈条方向，其绝对值用于控制长度，而不是经过概率校准的置信度。(Guger et al., 2000, IEEE Trans Rehabil Eng，§IV–V)

该实验连续反馈显示于试次的 4.25–8 s。1 s 方差窗口描述特征所覆盖的历史数据范围，不是对系统全部采集、计算及显示延迟的测量。本轮未取得该配置的端到端实测延迟。(Guger et al., 2000, IEEE Trans Rehabil Eng，§VI)

### 自主控制（2007 年独立配置）

Leeb 等使用 Cz 前、后各 2.5 cm 的双极导联及 Fz 接地，采样率为 250 Hz，采集带通为 0.5–30 Hz。实时处理系统 rtsBCI 运行于 MATLAB 7.0.4、Simulink 6.2 与 Real-Time Workshop 6.2 环境，并使用 BioSig。(Leeb et al., 2007, Comput Intell Neurosci，§2.2)

程序计算 15–19 Hz 信号的一秒滑动对数功率，根据约 120 s 静息记录的均值 $\mu$ 与标准差 $\sigma$ 设定阈值：

$$
TH=\mu+3\sigma
$$

功率超过阈值时进入意图控制状态，低于阈值时停止虚拟移动；该实验没有附加最短触发持续时间或不应期。此阈值是针对该参与者的实现参数，不能作为其他使用者的通用设定。(Leeb et al., 2007, Comput Intell Neurosci，§2.2–2.4)

上述反馈条与虚拟移动属于人工视觉反馈。2003 年的功能性电刺激（Functional Electrical Stimulation, FES）实例则包含作用于外周肌肉的执行装置；这不等同于直接向脑组织写入信息。(Pfurtscheller et al., 2003, Neurosci Lett)

## 实际验证与系统性能

### 1. Graz BCI II 与早期双类反馈（1996–1997）

1996 年论文明确命名 Graz BCI II，并报告四名参与者的三类脑电模式分类；训练三次后，最佳情况下的在线准确率约为 60%。本轮仅核验该论文摘要，未补写三类任务的完整定义或硬件配置。(Kalcher et al., 1996, Med Biol Eng Comput)

1997 年研究有三名参与者，每人完成 3–4 次无反馈训练会话、7–8 次反馈会话，每次 160 次手运动想象。记录采用 128 Hz 双极 EEG；在线分类约为 80%，未随会话增加进一步提高。视觉反馈在研究所述 1.5 s 时间范围内提供，不能据摘要将其解释为严格定义的硬件延迟。(Pfurtscheller et al., 1997, Electroencephalogr Clin Neurophysiol)

两项研究的分类数、训练安排与评价条件不同，不能用 60% 与 80% 直接计算系统迭代带来的性能提升。

### 2. 2000 年 CSP 实时反馈实验

三名已有 BCI 经验的右利手男性（17–26 岁）在三天内完成六至七次实验会话。研究报告 13 次有反馈会话，每次 160 个试次。下表取自原文 Table III、§VI–VII，百分比为相应会话的最优分类时点误差，而不是全时间窗平均误差。

| 参与者 | 既往 BCI 会话数 | 首次反馈会话在线错误率 | 最后反馈会话在线错误率 | 最后会话离线交叉验证错误率 |
| --- | ---: | ---: | ---: | ---: |
| g3 | 23 | 18.8% | 1.8% | 0% |
| g7 | 5 | 50% | 6.8% | 6.5% |
| i2 | 7 | 50% | 14% | 8.7% |

来源：(Guger et al., 2000, IEEE Trans Rehabil Eng)

初次在线测试中，g7 和 i2 的反馈条持续偏向同一侧，未能有效控制；i2 在中间会话达到 12.5% 错误率，随后曾升至 23%。因此不能将结果描述为所有参与者均持续改善。研究还提示电极重新放置与跨日状态变化可能影响分类。

这项工作支持 CSP 实时处理与连续反馈的工程可行性。三天为本研究训练周期，不是从零经验开始的学习时间；离线交叉验证也不能替代独立的在线或跨人群验证。(Guger et al., 2000, IEEE Trans Rehabil Eng)

### 3. 功能性电刺激控制（2003）

一项四肢瘫痪患者个案研究使用头皮 EEG 检测足部运动想象相关的 β 振荡，并控制表面电极 FES 装置，使患者能够使用瘫痪的手抓握圆柱物体。(Pfurtscheller et al., 2003, Neurosci Lett)

本轮核验到该研究的 PubMed 摘要，未取得全文中刺激参数、训练细节和错误触发统计，故不补写这些数据。该结果支持辅助抓握的个案可行性，不证明患者在脱离装置后恢复了自主手部运动，也不构成临床有效性的群体证据。

### 4. 自主虚拟轮椅控制（2007）

一名 33 岁脊髓损伤参与者，在既往约四个月 BCI 训练后进行虚拟街道实验。其任务为自主启动与停止虚拟移动，在规定范围内停留至少一秒以触发与虚拟人物的交互。两天内完成十轮、每轮十五个目标；成功交互比例为 90%，其中四轮达到全部目标成功。(Leeb et al., 2007, Comput Intell Neurosci，§2–3、Table 1)

此指标是任务完成比例，不是逐样本 EEG 分类准确率，也不能据此计算误触发率。真实轮椅在投影环境内保持静止，实验验证的是虚拟场景中的前进与停止，而非现实道路中的轮椅导航或避障安全。

## 应用与转化状态

Graz-BCI 的历史研究包含二类或多类选择、屏幕反馈、辅助抓握及虚拟环境控制。早期研究将字符选择和辅助通信列为目标用途，但本节点未将一般性的光标分类结果转写为经过验证的自由文本通信能力。(Pfurtscheller et al., 2000, IEEE Trans Rehabil Eng)

目前本节点取得的功能控制证据主要来自小样本实验和个案报告，包括上述 FES 抓握以及虚拟移动。它们体现了特定配置的功能替代可行性；不支持普遍的神经功能恢复、长期自主使用能力或实际道路通行安全。(Pfurtscheller et al., 2003, Neurosci Lett; Leeb et al., 2007, Comput Intell Neurosci)

**转化边界：** 研究原型系列不等同于单一在售医疗器械。本轮未核验任何指定商业衍生产品与 Graz-BCI 原型的版本映射、监管许可或上市后监测，因此不作商业销售及医疗器械准入判断。

## 安全性、可靠性与适用限制

| 方面 | 有依据的限制及适用边界 |
| --- | --- |
| 个体化与训练 | 反应频带及最优分类特征存在个体差异；早期训练结果不能直接移植到新使用者。(Pfurtscheller et al., 1997, Electroencephalogr Clin Neurophysiol) |
| 跨会话可靠性 | 电极位置变化、跨日状态改变及分类偏置可能影响在线表现；更新模型也未必持续改善。(Guger et al., 2000, IEEE Trans Rehabil Eng) |
| 无意图状态 | 自主控制需要区分休息与主动控制；虚拟任务完成率不足以确定真实误触发率。(Leeb et al., 2007, Comput Intell Neurosci) |
| 人体运动输出 | FES 抓握的单例成功并不能证明适用于所有损伤水平或所有患者。(Pfurtscheller et al., 2003, Neurosci Lett) |
| 真实环境迁移 | 虚拟移动不验证现实执行器的机械安全及复杂环境中的可靠性。(Leeb et al., 2007, Comput Intell Neurosci) |

对于人体连接、电刺激、机械执行器及神经数据存储，应按实际集成系统评估电气安全、误动作后果、停止机制、数据权限和隐私。以上为应用工程及安全评估要求，并非已观察到的 Graz-BCI 专属不良事件。

本轮未核验完整长期不良事件记录、临床级失效保护测试、网络安全审计或系统认证。缺乏相关记录不能作为系统无风险的证据。

## 版本演进与复现资料

### 公开竞赛数据与历史系统的关系

格拉茨团队为 2008 年第四届脑机接口竞赛（BCI Competition IV）提供了数据集 2a 与 2b。这些数据支持离线算法复现与比较。2b 的部分数据是在在线反馈期间记录，但事后对数据进行分类仍属于离线评价。竞赛组织者也明确指出，竞赛不能验证完整 BCI 系统的全部性能。(BCI Competition IV, 2008, Competition Website)

| 项目 | 数据集 2a（Graz data set A） | 数据集 2b（Graz data set B） |
| --- | --- | --- |
| 参与者 | 9 人 | 9 人 |
| 任务 | 左手、右手、双脚、舌部运动想象 | 左手、右手运动想象 |
| EEG | 22 通道 | 3 双极通道 |
| EOG | 3 通道 | 3 通道 |
| 采样率 | 250 Hz | 250 Hz |
| 会话 | 两个不同日期的会话 | 五次会话 |
| 反馈 | 无反馈 | 前两次无反馈，后三次笑脸反馈 |
| 原竞赛划分 | 一次训练、一次评价 | 前三次训练、后两次评价 |
| 来源 | (Brunner et al., 2008, Graz Data Set A) | (Leeb et al., 2008, Graz Data Set B) |

2a 每会话有 288 个试次，提示箭头于试次 2 s 出现，运动想象持续至 6 s。原竞赛规定 EOG 用于伪迹处理而非分类。原始文档指出 A04T 的 EOG 校准记录因技术问题缩短。(Brunner et al., 2008, Graz Data Set A，pp. 1–3)

2b 原始文档列出 B0102T 和 B0504E 缺少用于估计眼电影响的独立校准记录。后三次会话的笑脸反馈会依据分类输出更新位置与表情。这些特征应在复现时保留，不能将 2a 与 2b 视为同一采集协议。(Leeb et al., 2008, Graz Data Set B，pp. 1–4)

### 复现入口

- [2000 年 Graz-BCI 系统总结](https://doi.org/10.1109/86.847821)：历史原型、特征与反馈方案。
- [2000 年 CSP 在线实验](https://doi.org/10.1109/86.895947)：电极布置、实时处理模型及分类结果。
- [2007 年自主控制研究全文](https://pmc.ncbi.nlm.nih.gov/articles/PMC2272302/)：特定单通道实现和虚拟控制任务。
- [BCI Competition IV 官方入口](https://bbci.de/competition/iv/)：数据说明、下载条件及竞赛结果。
- [Graz 2a 原始说明](https://bbci.de/competition/iv/desc_2a.pdf)；[Graz 2b 原始说明](https://bbci.de/competition/iv/desc_2b.pdf)：采集布局、时序、GDF 文件及事件编码。

建议复现时按所选研究分别记录电极布局、参考方式、采样率、频带、滤波器、特征窗口、分类权重训练来源、会话划分、反馈条件及评价指标。本轮未实际下载竞赛原始数据、运行旧版实时软件或复现实验；未取得历史系统完整软件源码及参与者专属分类权重。

## 关键文献与资料

资料核验日期：2026-12-07。以下按实际取得的摘要、论文正文或原始技术资料说明支持范围。不同实验不自动视为独立重复验证；未确认跨研究受试者是否重合。

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| (Pfurtscheller et al., 2000, IEEE Trans Rehabil Eng) | Pfurtscheller G, Neuper C, Guger C, Harkam W, Ramoser H, Schlögl A, Obermaier B, Pregenzer M. Current Trends in Graz Brain-Computer Interface (BCI) Research | IEEE Transactions on Rehabilitation Engineering, 8(2), 216–219, 2000 | [DOI](https://doi.org/10.1109/86.847821)；[全文副本](https://www.cs.hmc.edu/~keller/eeg/Pfurtscheller.pdf) | 开发团队研究总结；核验正文及首图页面 | §I–III；历史身份、算法和提示式流程；不能等同独立性能试验 |
| (TU Graz, 1995–1998, EEG-BCI Project) | Graz University of Technology. EEG-basierte Gehirn-Computer-Schnittstelle | 官方项目档案，项目周期 1995–1998；页面未标明确切发布日期 | [项目档案](https://online.tugraz.at/tug_online/pl/ui/%24ctx%3Blang%3Den/fdb_detail.ansicht?cvfanr=F201\&cvorgnr=14250\&sprache=1) | 机构原始项目记录 | 项目身份、负责人、运行环境；项目周期不是软件发布号 |
| (Kalcher et al., 1996, Med Biol Eng Comput) | Kalcher J, Flotzinger D, Neuper C, Gölly S, Pfurtscheller G. Graz brain-computer interface II: towards communication between humans and computers based on online classification of three different EEG patterns | Medical & Biological Engineering & Computing, 34(5), 382–388, 1996 | [DOI](https://doi.org/10.1007/BF02520010)；[PubMed](https://pubmed.ncbi.nlm.nih.gov/8945865/) | 原始系统论文；摘要 | Graz BCI II 名称及早期三类在线结果；未核验全文配置 |
| (Pfurtscheller et al., 1997, Electroencephalogr Clin Neurophysiol) | Pfurtscheller G, Neuper C, Flotzinger D, Pregenzer M. EEG-based discrimination between imagination of right and left hand movement | Electroencephalography and Clinical Neurophysiology, 103(6), 642–651, 1997 | [DOI](https://doi.org/10.1016/S0013-4694\(97\)00080-1)；[PubMed](https://pubmed.ncbi.nlm.nih.gov/9546492/) | 原始人体研究；摘要 | 双手 MI、频带、会话、ERD/ERS 及在线准确率；不补写全文未核实的参数 |
| (Guger et al., 2000, IEEE Trans Rehabil Eng) | Guger C, Ramoser H, Pfurtscheller G. Real-Time EEG Analysis with Subject-Specific Spatial Patterns for a Brain-Computer Interface (BCI) | IEEE Transactions on Rehabilitation Engineering, 8(4), 447–456, 2000 | [DOI](https://doi.org/10.1109/86.895947)；[全文副本](https://www.cs.hmc.edu/~keller/eeg/GugerRamoser.pdf) | 原始在线人体实验；核验正文及关键图表页面 | §II–VII、Fig. 1、3、6、Table III；具体配置、初期失败及最终错误率；小样本、既往训练 |
| (Pfurtscheller et al., 2003, Neurosci Lett) | Pfurtscheller G, Müller GR, Pfurtscheller J, Gerner HJ, Rupp R. 'Thought'—control of functional electrical stimulation to restore hand grasp in a patient with tetraplegia | Neuroscience Letters, 351(1), 33–36, 2003 | [DOI](https://doi.org/10.1016/S0304-3940\(03\)00947-9)；[PubMed](https://pubmed.ncbi.nlm.nih.gov/14550907/) | 原始病例报告；摘要 | 足 MI、表面 FES 与实际抓握；未核验具体刺激参数，不证明长期疗效 |
| (Leeb et al., 2007, Comput Intell Neurosci) | Leeb R, Friedman D, Müller-Putz GR, Scherer R, Slater M, Pfurtscheller G. Self-Paced (Asynchronous) BCI Control of a Wheelchair in Virtual Environments: A Case Study with a Tetraplegic | Computational Intelligence and Neuroscience, 2007, 79642 | [DOI](https://doi.org/10.1155/2007/79642)；[PMC 全文](https://pmc.ncbi.nlm.nih.gov/articles/PMC2272302/) | 原始个案研究；公开全文相关章节 | §2–3、Fig. 3、Table 1；自主控制参数及任务结果；非现实道路测试 |
| (BCI Competition IV, 2008, Competition Website) | BCI Competition IV organizers. BCI Competition IV | 2008 年竞赛官方网页 | [官网](https://bbci.de/competition/iv/) | 原始竞赛说明 | 竞赛目标、数据提供者与完整系统验证限制 |
| (Brunner et al., 2008, Graz Data Set A) | Brunner C, Leeb R, Müller-Putz GR, Schlögl A, Pfurtscheller G. BCI Competition 2008 – Graz data set A | 竞赛官方数据说明，2008 | [原始 PDF](https://bbci.de/competition/iv/desc_2a.pdf) | 数据提供方技术文档；核验 pp. 1–3 及首页图示 | 2a 采集、任务、会话及数据限制；非在线控制性能报告 |
| (Leeb et al., 2008, Graz Data Set B) | Leeb R, Brunner C, Müller-Putz GR, Schlögl A, Pfurtscheller G. BCI Competition 2008 – Graz data set B | 竞赛官方数据说明，2008 | [原始 PDF](https://bbci.de/competition/iv/desc_2b.pdf) | 数据提供方技术文档；核验 pp. 1–4 及首页图示 | 2b 反馈、采集配置及缺失记录；不把离线竞赛分数当作在线系统性能 |
