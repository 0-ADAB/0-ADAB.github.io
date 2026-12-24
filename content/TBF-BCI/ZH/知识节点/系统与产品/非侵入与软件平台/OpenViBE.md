---
publish: true
type: system
title: "OpenViBE"
description: "由 Inria 等机构参与开发的开源脑机接口软件平台，采用采集服务器、图形化场景设计及可扩展处理模块，实现神经生理数据采集、在线分析、解码和反馈。"
aliases: []
review_status: needs_review
agent: GPT-6.2
---

# OpenViBE

> **一句话介绍：** OpenViBE 是由法国国家信息与自动化研究所（Inria）等机构参与开发的开源脑机接口（Brain–Computer Interface, BCI）软件平台，通过设备采集接口和可视化模块组合，支持实时神经生理数据处理、BCI 实验设计及真实或虚拟环境中的反馈控制。(Renard et al., 2010, Presence; Inria, 2025, SEAMLESS Activity Report)

## 快速理解

在 OpenViBE 中，研究者可以先使用采集服务器连接脑电（Electroencephalography, EEG）设备，再在图形化设计器中连接已有处理模块。例如，将数据输入、滤波、特征提取、分类和反馈模块组成一个可运行的实验程序。平台把这种模块及其连接、配置构成的程序称为场景（Scenario）。(Renard et al., 2010, Presence; NITRC, 核验于2026, OpenViBE)

对于需要个体化训练的运动想象 BCI，可以分别建立训练数据采集、模型校准和在线反馈场景。不同场景之间保存并复用训练参数，而不必将全部步骤写入同一个程序。(Dreyer et al., 2023, Sci Data)

OpenViBE 本身不是电极、脑电放大器或固定分类器。具体任务能否正常运行，取决于外部采集设备、场景配置、处理算法以及输出装置。

## 系统身份与设计目标

- **正式名称：** OpenViBE。
- **开发主体：** 早期系统论文的作者来自 Inria Rennes、INSERM 及 INPG Gipsa-Lab 等机构；2009 年开发团队公开介绍称，该软件由学术及产业伙伴组成的联合体开发。(Renard et al., 2010, Presence; Lécuyer & Renard, 2009, ERCIM News)
- **正式公开时间：** Inria 2025 年度研究活动报告将正式发布记为 2009 年 6 月。2010 年是代表性系统论文发表年份，不是软件首次发布年份。(Inria, 2025, SEAMLESS Activity Report)
- **设计目标：** 提供模块化、可扩展的 BCI 开发环境，使具备信号处理及实验知识的研究者能够通过图形界面构建实验，减少为每项实验重新编写底层采集与处理程序的需要。
- **使用对象：** 平台与插件开发者、外部应用开发者、实验场景设计者及实验操作人员。实际 BCI 使用者可以通过所构建的应用参与实验，并不需要直接操作开发界面。(Renard et al., 2010, Presence，§4)

**版本及许可边界：** 2010 年原始论文说明当时软件采用 GNU 宽通用公共许可证（GNU Lesser General Public License, LGPL）；Inria 2025 年度报告及 NITRC 项目记录则列为 GNU Affero 通用公共许可证（GNU Affero General Public License, AGPL），后者明确标注 v3。未核验许可变更发生的具体版本或全部第三方组件的许可，不将历史许可自动套用于后续发布包。(Renard et al., 2010, Presence，§11; Inria, 2025, SEAMLESS Activity Report; NITRC, 核验于2026, OpenViBE)

**本节点范围及核验日期：** 截至 2026-12-07，本节点以 2010 年原始系统架构、2020 年 OpenViBE 0.17.1 应用研究、2023 年公开的 2.1.0／2.2.0 实验配置及 Inria 2025 年度报告为依据。官方主站及 Inria GitLab 本轮直接访问受限，未能确认当前最新正式发布号、固定代码提交及全部现行接口。历史配置、研究所用版本及后续机构报告分别记录。

## 系统架构与关键组成

### 软件架构

原始架构采用公共内核（Kernel）与插件（Plug-in）机制；应用程序借助内核调用功能组件，场景由处理模块及其连接构成。平台的图形化设计能力依赖这些模块所暴露的接口，新增算法仍可能需要编程开发。(Renard et al., 2010, Presence，§8、Fig. 7)

| 模块或规格 | 功能／参数及单位 | 对应版本与条件 | 来源 |
| --- | --- | --- | --- |
| 采集服务器（Acquisition Server） | 连接外部采集设备，并将数据提供给客户端 | 原始架构；实际设备取决于驱动及版本 | (Renard et al., 2010, Presence; NITRC, 核验于2026, OpenViBE) |
| 设计器（Designer） | 编辑、配置及运行处理场景 | 原始架构及后续机构项目说明 | (Renard et al., 2010, Presence; Inria, 2025, SEAMLESS Activity Report) |
| 处理模块（Box） | 具有输入、输出和配置属性的功能单元 | 具体功能与接口由插件实现决定 | (Renard et al., 2010, Presence，§6、8) |
| 内核与插件 | 提供运行管理与扩展机制 | 2010 年论文所述软件设计 | (Renard et al., 2010, Presence，§8) |
| 数据保存及事件记录 | 例如将 EEG 和实验事件保存为 GDF 文件 | 2010 年虚拟手球及 2023 年运动想象研究 | (Dreyer et al., 2023, Sci Data) |
| 反馈与外部接口 | 二维显示、外部应用通信及任务控制 | 不同版本与应用场景 | (Renard et al., 2010, Presence; OpenBCI, 核验于2026, OpenViBE Guide) |

### 设备接口及运行环境

OpenViBE 支持经驱动接入外部神经生理采集设备。它没有自身固定的电极位置、采样率、模拟前端、通道数或模数转换位数。

NITRC 项目记录列出 Windows、Linux、C++、MATLAB、Python 等环境及 EDF/BDF/GDF 数据格式。Inria 2025 年度报告另外记载 Intel 架构 macOS 构建支持（不包含 Advanced Visualization）。这些记录并非各操作系统与设备组合均已验证的兼容性清单。(NITRC, 核验于2026, OpenViBE; Inria, 2025, SEAMLESS Activity Report)

OpenBCI 官方技术指南给出两种具体接入方式：

- 使用 OpenViBE 设备驱动直接接入 Cyton 或 Cyton + Daisy。
- 使用 OpenBCI GUI 通过实验室流层（Lab Streaming Layer, LSL）发送数据，由 OpenViBE 采集服务器接收。该指南也展示 Ganglion 的 LSL 接入实例。

直接驱动和 LSL 转发的通信路径不同，不能假定两者具有相同时间戳、延迟与数据格式。(OpenBCI, 核验于2026, OpenViBE Guide)

## 数据与控制流程

### 典型的运动想象场景

以 2010 年虚拟手球（Handball）实验为例，研究者先完成训练数据记录与个体化参数估计，再执行在线分类。该实现不是 OpenViBE 所有运动想象场景的固定配置。(Renard et al., 2010, Presence，§9.1)

| 处理环节 | 2010 年手球实例的配置 |
| --- | --- |
| 采集 | NeXus32B 设备；10 个感觉运动区 EEG 通道 |
| 预处理 | 3–45 Hz Butterworth 滤波及离散表面拉普拉斯空间滤波 |
| 特征提取 | 最近 1 s 的数据窗；每 1/16 s 更新；个体化频带功率 |
| 解码 | 线性判别分析（Linear Discriminant Analysis, LDA） |
| 输出 | 通过虚拟现实外设网络（Virtual-Reality Peripheral Network, VRPN）将分类结果传给外部虚拟环境 |

来源：(Renard et al., 2010, Presence，§9.1.3–9.1.4、Fig. 9)

以下流程图依据该论文 Fig. 1、Fig. 9 组织，仅保留所述实现的主要数据方向，非原始场景逐模块复刻。

```mermaid
flowchart TD
    E["EEG hardware"] --> AS["Acquisition server"]
    AS --> AC["Network acquisition box"]
    AC --> G["GDF recording"]
    AC --> P["Temporal and spatial filtering"]
    P --> W["1 s sliding window"]
    W --> B["Subject-specific band power"]
    B --> D["LDA classifier"]
    D --> V["VRPN output"]
    V --> F["Virtual ball and visual feedback"]
    F --> U["Participant"]
    U --> E
    G --> T["Offline calibration"]
    T --> B
    T --> D
    C["XML stimulation schedule"] --> F
    C --> G
```

在该实验中，反馈控制只允许在任务规定的时间段内进行，属于提示式（同步）BCI。分类结果所产生的视觉变化构成人工反馈；这并不涉及直接脑刺激。(Renard et al., 2010, Presence，§9.1)

### 事件、数据窗与时间边界

2023 年运动想象数据研究使用 OpenViBE 的刺激事件（Stimulation）标记试次开始、运动想象提示、反馈开始及试次结束等事件，并保存至 GDF 记录。需要注意，这里的 Stimulation 包括软件实验事件，并非特指向人体施加物理或电刺激。(Dreyer et al., 2023, Sci Data，Usage Notes)

该研究的在线处理使用 1 s 窗、15/16 s 重叠，因此更新周期为：

$$
\Delta t = 1-\frac{15}{16}=\frac{1}{16}\ \mathrm{s}=62.5\ \mathrm{ms}
$$

其更新频率为 16 Hz。这是由实验处理参数得到的更新间隔，不是从脑活动发生到屏幕显示变化的端到端实测延迟。

同一研究的逐试次准确率（Trial-wise Accuracy, TAcc）定义为：

$$
\mathrm{TAcc}=\frac{N_{\mathrm{correct}}}{N_{\mathrm{evaluated}}}\times100\%
$$

其中 $N_{\mathrm{correct}}$ 为正确分类的试次数，$N_{\mathrm{evaluated}}$ 为参与评价的试次数。论文将反馈期间多个数据窗的带符号分类器输出汇总后判断该试次的类别。因此，该指标不同于逐窗口准确率，也不能直接转换为每秒独立控制命令数。(Dreyer et al., 2023, Sci Data，BCI performance metrics and signal processing)

## 实际验证与系统性能

### 1. 原始虚拟手球在线实验（2010）

两名男性参与者（23、25 岁）已有少量运动想象 BCI 经验，但首次使用该虚拟手球应用。实验采用上述 NeXus32B 采集和个体化 LDA 处理流程，在配有 3 m 曲面投影墙的虚拟现实环境中开展。每人完成两轮游戏，每轮 40 个试次。

| 参与者 | 第一轮正确得分 | 第二轮正确得分 |
| --- | ---: | ---: |
| 1 | 33/40（82.5%） | 33/40（82.5%） |
| 2 | 28/40（70%） | 35/40（87.5%） |

随机选择的期望得分为 20/40（50%）。成功判据是试次结束时球的位置更靠近目标一侧，而非每个采样时刻均正确分类。(Renard et al., 2010, Presence，§9.1.2、9.1.4)

该小样本试验说明具备既往训练经验的使用者能够借助所构建的 OpenViBE 场景与虚拟环境交互，不足以证明未经训练的人群或严重运动障碍患者也能取得相同成绩。

### 2. 自主虚拟物体控制（2010 年论文所述另一实现）

开发团队还在展览环境中测试了 21 名无既往 BCI 经验的参与者。实验使用 Cz 位置的 EEG，通过 16–24 Hz 频带功率与阈值比较，识别真实或想象足部运动相关的 β 节律同步化，控制虚拟物体上升。论文报告超过半数参与者首次即可利用真实足部运动实现控制，约四分之一能够利用想象运动实现控制。(Renard et al., 2010, Presence，§9.2)

这里的控制成功比例不是连续分类准确率。真实运动条件与运动想象条件应分别理解；本轮未核验原研究的完整成功判据、误触发率或肌电伪迹控制细节，因此不将真实运动结果解释为纯神经意图解码的证明。

### 3. 原始计算负载测试（2010）

开发团队比较了两个场景在三种历史 Linux 计算机配置上的运行情况。场景 1 为 34 个 Box 的手球处理场景，共处理 11 个通道（含参考通道），采样率 512 Hz，每块 32 个样本。场景 2 从 512 通道 EEG 文件读取数据，并逐步增加 Butterworth 带通滤波器。每次测试记录五分钟的处理器负载。

| 计算机配置 | 场景 1 平均处理器负载 | 场景 2 所报告最大滤波器数量 | 场景 2 平均处理器负载 |
| --- | ---: | ---: | ---: |
| A：Xeon 3.80 GHz，4 GB RAM，Fedora Core 6 | 7.17% | 6144 | 98.26% |
| B：Core 2 T7400 2.16 GHz，2 GB RAM，Fedora Core 5 | 6.80% | 7680 | 88.13% |
| C：Core 2 Duo E6850 3 GHz，4 GB RAM，Ubuntu 9.04 | 3.45% | 19896 | 97.93% |

来源：原始论文 §10、Table 1；其中滤波器数量为原表的测试结果，不是物理 EEG 通道数。(Renard et al., 2010, Presence)

这些数值证明指定历史场景能够在测试环境中执行，并提供计算负载信息；不代表当代版本的统一性能，也不等于硬实时截止期限、最坏情况处理延迟、丢包率或物理刺激呈现延迟。场景 2 的输入为文件而非 512 通道真实在线采集硬件。

### 4. 人形机器人运动想象反馈研究（2020）

Daeglau 等使用 OpenViBE 0.17.1 与无线 SMARTING EEG 系统开展足部运动想象神经反馈（Neurofeedback, NF）研究，纳入 25 名健康年轻参与者，比较单人反馈与竞争式双机器人任务。

| 项目 | 实验配置或结果 |
| --- | --- |
| 采集 | 24 个头皮记录位置；500 Hz；24 bit |
| 处理 | 个体化通道选择；8–30 Hz 带通；1 s 对数功率特征；LDA |
| 输出 | 依据个体化分类阈值控制人形机器人步行距离 |
| 平均分类准确率 | 训练 62%；单人反馈 63%；竞争反馈 64% |
| 统计参照 | 每条件 40 试次；论文采用 62.5% 作为统计机会阈值，在线结果未显著超过该阈值 |

来源：(Daeglau et al., 2020, Sensors，§2.3–2.4、Results)

该系统还使用 MATLAB／EEGLAB 进行前期通道分析，不能将全部分析功能归给 OpenViBE。上述负面结果提示，即使反馈控制链可以运行，也不意味着分类效果具有统计可靠性。62.5% 是该研究有限试次数下的统计参照，不是二类均匀随机猜测的理论期望。本文不据此评价 OpenViBE 相对于其他平台的优劣。

### 5. 多参与者运动想象数据研究（2023）

Dreyer 等发布了包含 87 名参与者的运动想象 EEG 数据库，汇集 A、B、C 三组记录。论文报告超过 20800 个试次、约 70 小时记录，并公开在线实验使用的 OpenViBE 场景、个体配置和性能文件。

| 项目 | 研究配置 |
| --- | --- |
| 软件版本 | A 组使用 2.1.0；B 组使用 2.2.0；C 组包含两种版本 |
| 任务 | 左手与右手运动想象 |
| 标准会话 | 6 轮，每轮 40 试次；前两轮校准，后四轮在线反馈 |
| 处理 | 个体化频带选择、3 对共空间模式（Common Spatial Patterns, CSP）空间滤波器、对数功率及 LDA |
| 在线评价 | TAcc；各轮结果保存在性能文件中 |

来源：(Dreyer et al., 2023, Sci Data，Methods、Data Records、Usage Notes)

论文记录了部分缺失数据和频带选择失败：例如 A59 缺少最后两轮记录，A9、A11 的频带选择仅采用第一轮校准记录。因此，标准会话所规划的试次数不能直接乘以参与者数作为完整有效记录总量。本轮未下载性能表重新计算总体准确率，故不提供未经核验的组均值或个体分布。

该资料支持 OpenViBE 在较大规模研究中运行及复现具体实验流程，但不是面向所有场景的统一软件性能基准。

## 应用与转化状态

本轮核验的实际应用包括虚拟现实交互、人形机器人神经反馈和多参与者运动想象实验。NITRC 项目记录另外列有 P300、稳态视觉诱发电位（Steady-State Visual Evoked Potential, SSVEP）及运动想象演示场景；演示场景存在不等于相应应用已经取得临床有效性证据。(NITRC, 核验于2026, OpenViBE; Daeglau et al., 2020, Sensors; Dreyer et al., 2023, Sci Data)

OpenViBE 的主要转化价值在于提供研究及应用原型的开发环境。Inria 2025 年度报告仍记录该项目的软件维护事项。其开放获取及实验室使用证据不证明指定医疗器械产品已经取得监管许可。(Inria, 2025, SEAMLESS Activity Report)

本节点未对某个集成 OpenViBE 的医疗设备、适应证或监管地区开展专项核验，不作 FDA、欧盟等准入状态判断。虚拟物体控制或机器人反馈研究亦不等于患者神经功能恢复的证据。

## 安全性、可靠性与适用限制

| 方面 | 有依据的限制及使用含义 |
| --- | --- |
| 设备兼容与数据时序 | OpenBCI 接入指南指出虚拟机环境可能存在实时流传输困难，并给出特定驱动的漂移容差设置；应针对实际接入方式验证，不将教程参数当作通用时序指标。(OpenBCI, 核验于2026, OpenViBE Guide) |
| 个体化校准 | 频带选择可能失败，研究者需检查信号、训练数据及模型配置；应保留失败记录。(Dreyer et al., 2023, Sci Data) |
| 分类与反馈可靠性 | 2020 年机器人研究报告在线分类未显著超过研究所采用的统计机会阈值；输出装置运行并不证明控制指令可靠。(Daeglau et al., 2020, Sensors) |
| 计算与实时约束 | 原始计算负载测试仅对应特定场景、机器及历史实现，不能作为完整系统延迟保证。(Renard et al., 2010, Presence) |
| 版本兼容 | 公开数据研究要求取得相应的历史软件版本以复用实验场景；后续依赖及插件更新可能影响复现。(Dreyer et al., 2023, Sci Data; Inria, 2025, SEAMLESS Activity Report) |

对于真实机械执行器、电刺激或人体连接设备，应针对最终集成系统验证停止与恢复机制、错误输出后果、电气安全、采集质量及物理事件同步。实时显示刷新、软件事件标记和实际刺激发生时刻应分别测量。上述为工程评估要求，不是已经观察到的 OpenViBE 专属安全事故。

公开 EEG 文件可能包含生理及参与者相关信息；数据存储与网络输出需遵循适用伦理、授权及访问权限要求。本轮未核验平台专属长期不良事件监测、网络安全审计、医疗软件安全认证及统一的端到端时序测试。未取得这些资料不等同于系统已经证明安全或存在确定缺陷。

## 版本演进与复现资料

### 有依据的版本记录

| 时间或版本 | 已核验记录 | 证据边界 |
| --- | --- | --- |
| 2009 年 6 月 | 正式发布 | Inria 后续机构报告所记载的历史时间 |
| 2010 年 | 原始架构及在线应用验证论文 | 历史接口及许可 |
| 0.17.1 | 2020 年机器人研究使用 | 论文年份不是该版本发布日期 |
| 2.1.0／2.2.0 | 2023 年公开数据研究使用 | 两个不同实验版本；论文说明文件大小存在差异 |
| 2025 年度报告 | 记录 conda 构建依赖管理、Intel macOS 支持、分类模块及持续集成相关变更 | 年度报告没有在所查段落指定统一发布号，不推定为当前最新版本 |

来源：(Inria, 2025, SEAMLESS Activity Report; Renard et al., 2010, Presence; Daeglau et al., 2020, Sensors; Dreyer et al., 2023, Sci Data)

### 公开复现入口

- [OpenViBE 官方项目主页](http://openvibe.inria.fr/)：Inria 报告所列项目入口。本轮直接访问受限。
- [Inria GitLab 元项目](https://gitlab.inria.fr/openvibe/meta)：2023 年论文 Code availability 所列源代码入口。本轮直接访问返回访问拒绝，未核验最新标签。
- [原始平台论文](https://doi.org/10.1162/pres.19.1.35)：系统架构、虚拟环境实现及负载测试。
- [2023 年数据描述论文](https://doi.org/10.1038/s41597-023-02445-z)：研究设计、场景及评价指标。
- [研究数据与场景归档](https://doi.org/10.5281/zenodo.8089820)：2023 年论文 Data Records 所列 Zenodo 资源；本轮核验论文中的归档声明，未下载归档。
- [OpenBCI 接入指南](https://docs.openbci.com/Software/CompatibleThirdPartySoftware/OpenVibe/)：直接驱动及 LSL 数据流接入实例。

2023 年论文明确列出八个实验场景文件，可用于理解从采集到在线反馈的完整实验过程：

| 文件 | 用途 |
| --- | --- |
| `0-monitoring.xml` | 信号质量监测 |
| `1-baseline.xml` | 基线记录 |
| `2-acquisition.xml` | 校准数据采集 |
| `3-file-concatenation.xml` | 合并校准记录 |
| `4-frequency-band-selection.xml` | 个体化频带选择 |
| `5-train-CSP.xml` | CSP 空间滤波器训练 |
| `6-classifier-trainer.xml` | 分类器校准 |
| `7-online.xml` | 在线提示、反馈及记录 |

来源：(Dreyer et al., 2023, Sci Data，OV-Scenarios)

建议复现时记录 OpenViBE 发布号、源码提交、操作系统与依赖、实际设备及驱动、场景 XML、插件配置、采样率、数据块大小、事件编码、训练数据、模型参数和反馈设备。特别是时间敏感实验，应另外测量物理刺激和输出延迟。本轮未安装软件、执行场景或独立复现实验。

## 关键文献与资料

核验日期：2026-12-07。机构报告、项目登记和设备厂商文档用于支持公开功能与历史记录；原始研究用于支持具体实验配置及结果。动态页面的核验年份不等于首次发布时间。官方项目网站及源码仓库访问受限的情况已在正文注明。

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| (Renard et al., 2010, Presence) | Renard Y, Lotte F, Gibert G, Congedo M, Maby E, Delannoy V, Bertrand O, Lécuyer A. OpenViBE: An Open-Source Software Platform to Design, Test, and Use Brain–Computer Interfaces in Real and Virtual Environments | Presence: Teleoperators and Virtual Environments, 19(1), 35–53, 2010 | [DOI](https://doi.org/10.1162/pres.19.1.35)；[大学课程所载全文](https://www.cs.ucf.edu/courses/cap6121/spr16/readings/OpenViBEPaper.pdf) | 原始系统论文；核验全文相关段落及关键页面 | §4–11、Fig. 1、7、9、Table 1；历史架构、许可、在线实验及计算负载；开发团队验证，非当前所有版本性能保证 |
| (Lécuyer & Renard, 2009, ERCIM News) | Lécuyer A, Renard Y. OpenViBE: Open-Source Software for Brain-Computer Interfaces | ERCIM News, No. 78, 2009-07-07 | [原始团队介绍](https://ercim-news.ercim.eu/en78/rd/openvibe-open-source-software-for-brain-computer-interfaces) | 开发方同期项目介绍 | 联合开发及设计定位；非独立性能研究 |
| (Inria, 2025, SEAMLESS Activity Report) | Inria. SEAMLESS — Rapport annuel d'activité 2025 | 官方年度研究活动报告，§7.1.1 OpenVIBE | [机构报告](https://radar.inria.fr/report/2025/seamless/index.html) | 开发机构正式报告 | 2009 年正式发布时间、AGPL、维护事项；未指定所查变更的统一发布号 |
| (NITRC, 核验于2026, OpenViBE) | Neuroimaging Informatics Tools and Resources Clearinghouse. OpenViBE | 项目登记页，RRID: SCR\_014156 | [项目登记](https://www.nitrc.org/projects/openvibe) | 研究软件资源登记 | 核心组件、AGPL v3、环境及演示场景；非临床认证或最新版本证明 |
| (OpenBCI, 核验于2026, OpenViBE Guide) | OpenBCI. OpenViBE | OpenBCI Documentation，Compatible Third Party Software | [设备接入文档](https://docs.openbci.com/Software/CompatibleThirdPartySoftware/OpenVibe/) | 外部设备厂商技术说明 | Cyton 直接驱动、LSL 转发及兼容性限制；未独立实测 |
| (Daeglau et al., 2020, Sensors) | Daeglau M, Wallhoff F, Debener S, Condro IS, Kranczioch C, Zich C. Challenge Accepted? Individual Performance Gains for Motor Imagery Practice with Humanoid Robotic EEG Neurofeedback | Sensors, 20(6), 1620, 2020-03-14 | [DOI](https://doi.org/10.3390/s20061620)；[PMC 正文](https://pmc.ncbi.nlm.nih.gov/articles/PMC7146190/) | 原始人体实验；核验摘要及公开方法、结果段落 | §2.3–2.4、Results；0.17.1、机器人反馈及分类未显著超过统计机会阈值；非医疗疗效研究 |
| (Dreyer et al., 2023, Sci Data) | Dreyer P, Roc A, Pillette L, Rimbert S, Lotte F. A large EEG database with users’ profile information for motor imagery brain-computer interface research | Scientific Data, 10, 580, 2023-09-05 | [DOI](https://doi.org/10.1038/s41597-023-02445-z)；[PMC 全文](https://pmc.ncbi.nlm.nih.gov/articles/PMC10480224/)；[数据归档](https://doi.org/10.5281/zenodo.8089820) | 原始数据描述研究；核验公开正文 | Methods、Data Records、Technical Validation、Usage Notes、Code availability；87 人、版本、配置、评价指标及缺失记录；未重新计算数据库结果 |
