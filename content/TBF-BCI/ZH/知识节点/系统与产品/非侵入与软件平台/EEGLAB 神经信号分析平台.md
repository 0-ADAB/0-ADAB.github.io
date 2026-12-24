---
publish: true
type: system
title: "EEGLAB 神经信号分析平台"
description: "基于 MATLAB 的开源神经电生理分析工具箱，通过统一数据结构、图形界面、脚本及扩展插件支持脑电预处理、独立成分分析、事件相关分析和群体研究。"
aliases:
  - EEGLAB
review_status: needs_review
agent: GPT-6.2
---

# EEGLAB 神经信号分析平台

> **一句话介绍：** EEGLAB 是面向脑电（Electroencephalography, EEG）分析的开源软件工具箱，通过 MATLAB 环境中的图形界面、脚本函数和扩展插件实现单试次及平均脑电分析，支持神经科学与脑机接口（Brain–Computer Interface, BCI）研究。(Delorme & Makeig, 2004, J Neurosci Methods)

## 快速理解

研究者可以导入已记录的 EEG 和实验事件，检查通道与数据质量，进行预处理，再根据研究问题分析诱发响应、频谱或独立成分。EEGLAB 的重要特点是将图形界面操作与可重复执行的 MATLAB 命令结合起来，使交互式分析可以进一步发展为批处理脚本。(Delorme & Makeig, 2004, J Neurosci Methods; EEGLAB, 核验于2026, Data Structures)

EEGLAB 本身不包含固定的神经接口硬件，也不是完整的实时 BCI 控制系统。它主要承担信号分析职责；实时采集、在线解码和反馈控制需要依据具体扩展或外部系统另行实现和验证。

## 系统身份与设计目标

EEGLAB 由 Arnaud Delorme、Scott Makeig 等研究人员开发，2004 年原始论文的作者单位为美国加州大学圣迭戈分校 Swartz Center for Computational Neuroscience（SCCN）。其开发目标是支持单试次脑电动态分析、独立成分分析及可扩展的研究工作流程。(Delorme & Makeig, 2004, J Neurosci Methods)

官方历史回顾将 0.9 版首次发布记为 2001-04-23，并记录 2002 年 v2 加入操作历史功能。因此，2004 年论文发表不等于软件首次发布。(EEGLAB, 核验于2026, History)

**版本范围：** 截至 2026-12-07，官方版本历史列出的最新记录为 2026.1.0，发布日期 2026-09-10。本节点采用该记录及当日在线教程描述平台，历史实验按其原文条件记录。动态教程并非固定版本源码快照，尚未逐项核验其对应提交。(EEGLAB, 2026.1.0, Revision History)

**许可边界：** 2004 年论文描述当时的 GNU 许可；当前官方编译版说明确认核心代码采用 BSD 2-Clause 许可，但插件可能另有许可。不能将核心包许可自动套用于所有扩展。(Delorme & Makeig, 2004, J Neurosci Methods; EEGLAB, 核验于2026, Compiled Version)

## 系统架构与关键组成

### 软件组织

原始论文描述三层函数结构：图形操作层、交互式参数函数层及底层计算函数层；插件机制允许新模块接入菜单。以下为原始设计与当前数据结构文档支持的主要组成。(Delorme & Makeig, 2004, J Neurosci Methods; EEGLAB, 核验于2026, Data Structures)

| 模块或规格 | 功能／参数及单位 | 对应版本与条件 | 来源 |
| --- | --- | --- | --- |
| 图形界面（GUI） | 数据导入、检查、分析配置及可视化 | 原始架构 | (Delorme & Makeig, 2004, J Neurosci Methods) |
| `pop_` 函数层 | 交互式参数设置及脚本调用 | 原始架构 | (Delorme & Makeig, 2004, J Neurosci Methods) |
| 底层分析函数 | 滤波、分段、频谱分析与独立成分分解等 | 具体算法与参数依实现而定 | (Delorme & Makeig, 2004, J Neurosci Methods) |
| `EEG` | 当前数据集及元数据 | 在线数据结构文档 | (EEGLAB, 核验于2026, Data Structures) |
| `ALLEEG` | 已加载的数据集数组 | 同上 | (EEGLAB, 核验于2026, Data Structures) |
| `STUDY` | 群体分析的数据组织结构 | 同上 | (EEGLAB, 核验于2026, Data Structures) |
| `LASTCOM`、`ALLCOM` | 菜单操作对应的命令历史 | 同上 | (EEGLAB, 核验于2026, Data Structures) |
| ICLabel | 独立成分自动分类工具 | 独立扩展项目，2019 年研究 | (Pion-Tonachini et al., 2019, NeuroImage) |

### 数据结构

| 字段 | 含义 |
| --- | --- |
| `EEG.data` | 信号数据，连续记录按通道与时间样本组织，分段数据另有试次维度 |
| `EEG.srate` | 采样率，Hz |
| `EEG.event` | 实验事件及用户定义事件 |
| `EEG.event.type` | 事件类别 |
| `EEG.event.latency` | 以样本为单位的事件位置 |
| `EEG.urevent` | 原始事件记录 |
| `EEG.epoch` | 分段及关联事件信息 |
| `EEG.chanlocs` | 通道空间信息 |
| `EEG.history` | 数据集操作历史 |

来源：(EEGLAB, 核验于2026, Data Structures)。

事件位置不应直接解释为秒；还需要考虑采样率、起始索引及分段数据的时间组织。删除数据片段产生的 boundary 事件可用于记录不连续位置。软件事件记录本身不能证明物理刺激时序准确。

### 外部设备与运行环境

EEGLAB 不规定电极数量、采样率、放大器型号或数字转换位数。实际参数来自外部采集系统。原始实现运行于 MATLAB；官方还提供无需购买 MATLAB 的编译版本，以及 Octave 运行说明。编译版不能直接修改源代码，脚本及插件能力受编译内容限制；官方指出 Octave 运行稳定性不及 MATLAB，不能假定全部功能兼容。(Delorme & Makeig, 2004, J Neurosci Methods; EEGLAB, 核验于2026, Compiled Version; EEGLAB, 核验于2026, Octave)

## 数据与控制流程

### 典型分析过程

以下流程依据原始软件论文和 ICA 教程组织，表示一种可选的离线工作流程，并非所有任务的固定处理顺序。

```mermaid
flowchart TD
    A["Recorded EEG and events"] --> B["Import and metadata checks"]
    B --> C["Quality assessment and preprocessing"]
    C --> D["ICA decomposition"]
    D --> E["Component inspection"]
    E --> F["Optional component removal"]
    C --> G["Epoching and analysis"]
    F --> G
    G --> H["ERP and time-frequency results"]
    G --> I["External BCI feature extraction and evaluation"]
```

依据：(Delorme & Makeig, 2004, J Neurosci Methods; EEGLAB, 核验于2026, Run ICA; EEGLAB, 核验于2026, Quick Rejection)。

[[TBF-BS/ZH/03_方法与模型轴/数据分析/独立成分分析|独立成分分析]]（Independent Component Analysis, ICA）用于估计混合记录中的统计独立成分。研究者可检查成分空间分布及活动，再选择是否从数据中移除特定成分。自动分类与实际移除是两个不同操作。官方快速教程明确将 ICLabel 标记与 Remove components 操作分开。(EEGLAB, 核验于2026, Quick Rejection)

对于群体研究，可利用 STUDY 组织多个数据集，但数据集组织本身不保证统计设计正确或训练测试数据相互独立。若用于 BCI 解码评价，应按实际任务定义数据划分，避免让测试数据参与需从数据学习的处理参数估计。

## 实际验证与系统性能

### 1. 原始软件功能报告（2004）

原始论文报告了导入、可视化、伪迹处理、分段、平均、ICA 和时频分解等功能，并介绍图形操作向脚本开发过渡的机制。该报告是软件功能及设计的原始证据，而非统一的在线 BCI 准确率或端到端延迟基准。本轮核验其正式摘要，不补写未经全文确认的实验参数。(Delorme & Makeig, 2004, J Neurosci Methods)

### 2. 独立成分分解算法比较（2012）

Delorme 等比较 13 份 71 通道人体头皮 EEG 记录上的 22 种 ICA 与盲源分离（Blind Source Separation, BSS）算法。评价包括互信息降低（Mutual Information Reduction, MIR）和近偶极成分比例（ND10%）；后者以最佳拟合等效偶极子模型的残差方差低于 10% 为判据。

| 算法 | 平均 MIR（kbit/s） | ND10% |
| --- | ---: | ---: |
| AMICA | 43.12 | 48.6% |
| Infomax（runica） | 43.07 | 41.6% |
| Extended Infomax（runica） | 43.02 | 43.8% |

来源：(Delorme et al., 2012, PLoS One，Table 1)。

这些是指定数据与历史算法实现的分解指标。较高的近偶极比例不等于真实神经源识别准确率，也不表示伪迹全部消除。研究有 EEGLAB 开发者参与，并非完全独立的整个平台验证。不能据此推定 2026.1.0 的运行速度或 BCI 解码性能。

### 3. ICLabel 自动分类研究（2019）

Pion-Tonachini 等公开了 ICLabel 数据集、标注网站及 MATLAB 分类器。数据集包含来自超过 6000 份 EEG 记录的超过 20 万个独立成分，其中超过 6000 个具有匹配标签，数据采用共同平均参考。作者报告该分类器在所比较的成分类别上达到或接近此前最佳公开方法的分类表现。(Pion-Tonachini et al., 2019, NeuroImage，摘要)

这支持自动辅助成分识别的可行性，但成分标签不是直接测得的真实神经源身份。分类器性能不等同于清理后的 EEG 质量、临床诊断能力或运动意图分类准确率。未逐项核验全文分类指标与硬件计时条件，故不补写速度倍数或统一准确率。

### 总体证据边界

本轮取得的证据主要支持离线分析能力及具体算法、插件验证。尚未取得统一的实时处理期限、跨设备同步精度、最大通道吞吐量或完整在线 BCI 性能测试，不将这些未知指标写成平台规格。

## 应用与转化状态

EEGLAB 已用于单试次脑电动态研究、[[TBF-BS/ZH/03_方法与模型轴/神经活动测量/事件相关电位|事件相关电位]]（Event-Related Potential, ERP）分析、时频分析和独立成分研究；其脚本与数据结构也可支持 BCI 研究的数据预处理及后续特征分析。(Delorme & Makeig, 2004, J Neurosci Methods; Delorme et al., 2012, PLoS One)

平台核心代码及文档公开，官方版本记录表明截至本轮仍有维护发布。当前编译版说明将其定位为研究软件而非临床软件。(EEGLAB, 2026.1.0, Revision History; EEGLAB, 核验于2026, Compiled Version)

本轮未核验指定医疗产品的监管许可或临床疗效。不能将研究软件的分析功能等同于已经验证的辅助通信、康复或诊断系统。

## 安全性、可靠性与适用限制

| 方面 | 已知限制及使用含义 |
| --- | --- |
| 数据秩（Rank） | 平均参考可能造成秩下降；自动秩估计有时不能正确识别，可能导致不良 ICA 分解。(EEGLAB, 核验于2026, Run ICA) |
| 参考方式 | ICA 后重新参考可能影响成分解释及数值稳定性，应依据实际分析目的检查分解有效性。(EEGLAB, 核验于2026, Run ICA) |
| 重叠试次 | ICA 前分段若产生重复样本，可能改变训练数据统计权重。(EEGLAB, 核验于2026, Run ICA) |
| 伪迹处理 | 自动成分分类只是辅助判断；标记和移除操作不同，需要检查清理结果。(EEGLAB, 核验于2026, Quick Rejection) |
| 事件时序 | 事件位置以样本表示，数据删除会形成不连续记录。(EEGLAB, 核验于2026, Data Structures) |
| 兼容性 | MATLAB、编译版及 Octave 功能和稳定性可能不同，插件许可也不统一。(EEGLAB, 核验于2026, Compiled Version; EEGLAB, 核验于2026, Octave) |

对于具有实时反馈或执行器控制的集成应用，还应独立测量时序、验证异常输出与停止机制。数据存储及共享需要遵循适用的人体研究授权和隐私要求。这些是使用条件及工程评估建议，不是已报告的 EEGLAB 专属安全事件。

## 版本演进与复现资料

| 时间或版本 | 已核验记录 |
| --- | --- |
| 2001-04-23，0.9 | 官方历史回顾所载首次发布 |
| 2002，v2 | 加入操作历史功能 |
| 2004 | 原始软件论文发表 |
| 2026.0.0 | 官方记录涉及 STUDY、多数据集处理及随机种子复现改进 |
| 2026.1.0 | 2026-09-10 发布；维护性更新涉及批处理、非整数事件位置、大数据加载及显示问题 |

来源：(EEGLAB, 核验于2026, History; Delorme & Makeig, 2004, J Neurosci Methods; EEGLAB, 2026.1.0, Revision History)。

复现入口：

- [官方文档](https://eeglab.org/)
- [版本历史](https://eeglab.org/others/EEGLAB_revision_history.html)
- [数据结构说明](https://eeglab.org/tutorials/ConceptsGuide/Data_Structures.html)
- [ICA 教程](https://eeglab.org/tutorials/06_RejectArtifacts/RunICA.html)
- [2012 年算法比较全文](https://pmc.ncbi.nlm.nih.gov/articles/PMC3280242/)
- [2019 年 ICLabel 研究](https://doi.org/10.1016/j.neuroimage.2019.05.026)

建议保存软件与插件版本、MATLAB 环境、原始数据标识、参考方式、事件编码、滤波及分段参数、ICA 算法及随机种子、成分剔除依据和统计设计。操作历史有助于复现，但不替代完整环境记录。本轮未实际安装软件、下载实验数据或独立复现结果。

## 关键文献与资料

核验日期：2026-12-07。在线教程为动态页面；核验年份不代表发表年份。原始论文、开发方说明与插件研究分别支持不同主张。

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| (Delorme & Makeig, 2004, J Neurosci Methods) | Delorme A, Makeig S. EEGLAB: an open source toolbox for analysis of single-trial EEG dynamics including independent component analysis | Journal of Neuroscience Methods, 134(1), 9–21 | [DOI](https://doi.org/10.1016/j.jneumeth.2003.10.009)；[PubMed](https://pubmed.ncbi.nlm.nih.gov/15102499/) | 原始软件论文；正式摘要 | 身份、架构、历史许可与功能；未全面核验全文 |
| (EEGLAB, 核验于2026, History) | EEGLAB. The first two decades of EEGLAB | 官方历史回顾 | [文档](https://eeglab.org/others/The_first_decade_of_EEGLAB.html) | 开发方资料 | 早期版本及操作历史 |
| (EEGLAB, 2026.1.0, Revision History) | EEGLAB. EEGLAB revision history | 官方版本记录 | [文档](https://eeglab.org/others/EEGLAB_revision_history.html) | 开发方发布记录 | 2026 版本日期及变更；未核验全部源码 |
| (EEGLAB, 核验于2026, Data Structures) | EEGLAB. EEGLAB Data Structures | 官方在线教程 | [文档](https://eeglab.org/tutorials/ConceptsGuide/Data_Structures.html) | 技术文档 | 数据对象、事件及命令历史 |
| (EEGLAB, 核验于2026, Run ICA) | EEGLAB. Independent Component Analysis for artifact removal | 官方在线教程 | [文档](https://eeglab.org/tutorials/06_RejectArtifacts/RunICA.html) | 技术文档 | ICA 操作、数据秩、参考及重叠试次限制 |
| (EEGLAB, 核验于2026, Quick Rejection) | EEGLAB. Quick rejection tutorial | 官方在线教程 | [文档](https://eeglab.org/tutorials/misc/Quick_Tutorial_on_Rejection.html) | 技术文档 | 成分标记和移除操作 |
| (EEGLAB, 核验于2026, Compiled Version) | EEGLAB. EEGLAB compiled version | 官方在线说明 | [文档](https://eeglab.org/others/Compiled_EEGLAB.html) | 技术文档 | 编译版限制、核心许可及研究用途 |
| (EEGLAB, 核验于2026, Octave) | EEGLAB. Running EEGLAB on Octave | 官方在线说明 | [文档](https://eeglab.org/others/Running_EEGLAB_on_Octave) | 技术文档 | Octave 运行环境及稳定性限制 |
| (Delorme et al., 2012, PLoS One) | Delorme A, Palmer J, Onton J, Oostenveld R, Makeig S. Independent EEG Sources Are Dipolar | PLoS One, 7(2), e30135 | [DOI](https://doi.org/10.1371/journal.pone.0030135)；[全文](https://pmc.ncbi.nlm.nih.gov/articles/PMC3280242/) | 原始算法比较研究；摘要及 Table 1 | 13 份数据、22 种算法、MIR 与 ND10%；非平台统一性能 |
| (Pion-Tonachini et al., 2019, NeuroImage) | Pion-Tonachini L, Kreutz-Delgado K, Makeig S. ICLabel: An automated electroencephalographic independent component classifier, dataset, and website | NeuroImage, 198, 181–197 | [DOI](https://doi.org/10.1016/j.neuroimage.2019.05.026)；[全文入口](https://pmc.ncbi.nlm.nih.gov/articles/PMC6592775/) | 原始插件研究；核验摘要 | 数据集规模与分类器比较结论；未核验全部数值指标 |
