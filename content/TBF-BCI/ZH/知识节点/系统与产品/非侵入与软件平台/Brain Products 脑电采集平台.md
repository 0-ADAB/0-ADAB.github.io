---
publish: true
type: system
title: "Brain Products 脑电采集平台"
description: "德国 Brain Products 的科研脑电采集软硬件体系，涵盖实验室及移动式放大器、电极系统、事件同步、数据记录与分析软件。"
aliases: []
review_status: needs_review
agent: GPT-6.2
---

# Brain Products 脑电采集平台

> **一句话介绍：** Brain Products 脑电采集平台是德国 Brain Products GmbH 提供的神经生理记录软硬件体系，以 BrainAmp、actiCHamp Plus、LiveAmp 等放大器及 BrainVision 软件为代表，支持头皮脑电（Electroencephalography, EEG）、实验事件和辅助生理信号的记录与分析，为脑机接口（Brain–Computer Interface, BCI）及认知神经科学研究提供采集基础。(Brain Products, 核验于2026, BrainAmp; Brain Products, 核验于2026, actiCHamp; Brain Products, 核验于2026, LiveAmp; Brain Products, 核验于2026, Recorder 2)

## 快速理解

研究者根据实验环境选择放大器及电极，建立通道、参考、采样与触发配置，通过记录软件检查信号并保存数据。实验室固定记录、移动记录及磁共振环境需要不同配置。平台可以将数据提供给外部实时分析程序，但采集系统本身并不规定 BCI 解码算法或反馈策略。(Brain Products, 核验于2026, Recorder 2; Brain Products, 核验于2026, Recorder 1)

## 系统身份与设计目标

**开发主体：** Brain Products GmbH，位于德国 Gilching。节点标题为产品体系的描述性名称，而非单一产品正式型号。

**设计目标：** 为神经生理实验提供可配置的电位记录、事件标记、外部传感器接入及数据分析能力。

**节点范围：** 以经典 BrainAmp、actiCHamp Plus、LiveAmp 及配套 BrainVision Recorder、Analyzer 为主体；2026 年新列出的 BrainAmp II、BrainAmp II MR 与 Composer 单独记录，不将其规格与旧型号合并。电极、触发器及放大器的深入器件原理留给独立硬件节点。(Brain Products, 2026, New Releases)

资料核验日期：2026-12-07。官方规格为动态页面，不代表每个生产批次的实际配置。未取得注册下载区完整使用说明书或全部软硬件修订记录。

## 系统架构与关键组成

### 代表性采集配置

| 模块或规格 | 功能／参数及单位 | 对应版本与条件 | 来源 |
| --- | --- | --- | --- |
| BrainAmp Standard / DC | 每单元 32 通道；可扩展至 256 通道；16 bit ADC，5 kHz/通道 | 经典系列，非 BrainAmp II | (Brain Products, 核验于2026, BrainAmp) |
| BrainAmp Standard | 交流耦合；量程 ±3.28 mV；0.1 µV/bit | 标准型号 | (Brain Products, 核验于2026, BrainAmp) |
| BrainAmp DC | 可选交直流耦合；量程 ±3.28 或 ±16.384 mV | 分辨率分别为 0.1 或 0.5 µV/bit | (Brain Products, 核验于2026, BrainAmp) |
| BrainAmp ExG | 8 或 16 双极通道；16 通道型可通过 AUX Box 配置 8 双极及 8 AUX | 外周生理信号扩展 | (Brain Products, 核验于2026, BrainAmp) |
| actiCHamp Plus | 32 通道模块，最多 160 EEG + 8 AUX；24 bit，每通道独立 ADC | 固定实验室配置 | (Brain Products, 核验于2026, actiCHamp) |
| LiveAmp | 8、16、32、64 通道配置；24 bit；250、500 或 1000 Hz；内置三轴加速度计 | 1000 Hz 时总计最多 32 个 EEG/ExG、AUX 与加速度通道 | (Brain Products, 核验于2026, LiveAmp) |
| 数据传输 | BrainAmp 使用光纤连接；LiveAmp 支持无线及 microSD 记录 | 具体连接依型号与配件 | (Brain Products, 核验于2026, BrainAmp; Brain Products, 核验于2026, LiveAmp) |

actiCHamp Plus 的最大采样率随配置变化：32 EEG + 8 AUX 为 100 kHz，64 EEG + 8 AUX 为 50 kHz，96 至 160 EEG + 8 AUX 为 25 kHz。厂商所列 EEG 最大带宽为 DC 至 7500 Hz，不能将最高采样率直接解释为等值信号带宽。(Brain Products, 核验于2026, actiCHamp)

LiveAmp 的硬件低通为三阶 sinc 滤波，250、500、1000 Hz 采样率对应 −3 dB 频率分别为 65、131、262 Hz。无线带宽还受环境干扰影响。(Brain Products, 核验于2026, LiveAmp)

### 标称测量规格与边界

| 型号 | 厂商标称输入噪声 | 数字量化规格 |
| --- | --- | --- |
| BrainAmp Standard | ≤2 µVpp | 0.1 µV/bit |
| BrainAmp DC | ≤1 µVpp | 0.1 或 0.5 µV/bit |
| actiCHamp Plus | 2 µVpp（DC–35 Hz） | 约 0.04883 µV/bit（EEG） |
| LiveAmp | <2 µVpp（0.01–65 Hz，250 Hz 采样，电池及短接输入） | 约 40.7 nV/bit |

来源：(Brain Products, 核验于2026, BrainAmp; Brain Products, 核验于2026, actiCHamp; Brain Products, 核验于2026, LiveAmp)。

噪声测量条件不统一，不能直接据此排序各系统的实际人体记录质量。数字量化步长不是有效分辨率或最小可靠可测信号。电极接触、参考方式、运动及环境干扰也会影响记录。

### 配套软件

| 软件 | 职责 | 版本及条件 |
| --- | --- | --- |
| BrainVision Recorder 1 | 采集、阻抗检查、在线显示、事件记录及 TCP/IP 数据输出 | BrainAmp 与 LiveAmp 当前官方推荐记录版本系列 |
| BrainVision Recorder 2 | 工作区配置、记录、标记及 RDA/LSL 流输出 | 官方当前页面明确支持 actiCHamp 与 actiCHamp Plus |
| BrainVision Analyzer | 离线滤波、分段、平均、独立成分分析及处理历史管理 | 官方下载页列出 2.3.2 |
| BrainVision LSL Connectors | 将支持的设备数据提供给实验室流层（Lab Streaming Layer, LSL） | 分别提供 BrainAmp、LiveAmp、actiCHamp 接入程序 |

来源：(Brain Products, 核验于2026, Recorder 1; Brain Products, 核验于2026, Recorder 2; Brain Products, 核验于2026, Analyzer; Brain Products, 核验于2026, Analyzer Downloads; Brain Products, 核验于2026, Software Downloads)。

Recorder 与 Analyzer 分别承担记录和分析职责。Recorder 2 引入 BrainVision Recording Format（BVRF），基于 JSON 组织元数据；官方列出 Analyzer 2.3.1 对其支持。不能将旧版 BrainVision 文件读取器自动认定为支持新格式。

## 数据与控制流程

### 采集与同步

以下为基于官方接口说明整理的功能级流程，不代表所有型号采用同一通信链路。

```mermaid
flowchart TD
    E["Scalp electrodes"] --> A["EEG amplifier and ADC"]
    T["Physical trigger / stimulus sensor"] --> A
    A --> R["Compatible Recorder or LSL connector"]
    R --> F["Recorded signals and event markers"]
    R --> S["Optional RDA / LSL stream"]
    F --> P["BrainVision Analyzer or external analysis"]
    S --> D["External BCI decoder"]
    D --> V["Optional feedback"]
```

依据：(Brain Products, 核验于2026, Recorder 1; Brain Products, 核验于2026, Recorder 2; Brain Products, 核验于2026, Software Downloads; Brain Products, 2021, Timing Verification)。

远程数据访问（Remote Data Access, RDA）及 LSL 是外部程序获取数据的可选路径。具体设备与记录软件组合应核验兼容性。软件事件标记、硬件触发、实际刺激出现时刻和数据抵达主机时刻不能互相替代。

官方 LSL 接入说明指出 actiCHamp 系列没有专用参考通道，其连接器输出未经参考处理的 EEG；LiveAmp LSL 接入指南明确指出该连接器不能检查阻抗，需要在合适的记录软件中完成准备。BrainAmp 的 LSL Connector 不适用于磁共振环境中的记录。(Brain Products, 核验于2026, Software Downloads; Brain Products, 核验于2026, Mobile EEG-fNIRS)

### 时间指标

采样间隔可由采样率计算，例如 1000 Hz 对应 1 ms；这并不表示物理刺激至记录、网络输出或闭环反馈延迟为 1 ms。应分别测量触发偏移、传输延迟及抖动。

## 实际验证与系统性能

### 1. 厂商时序测试（2021）

厂商公开了采用光传感器、硬件触发及 LSL 标记比较的测试示例，并提供 XDF 数据及分析脚本。

| 比较指标 | LiveAmp 示例 | actiCHamp 系列示例 |
| --- | --- | --- |
| 硬件触发与屏幕光信号差异 | 约 18 ms | 约 18 ms |
| 硬件触发与 LSL 标记差异 | 约 13 ms | 约 3 ms |

来源：(Brain Products, 2021, Timing Verification，Fig. 4)。

该配置使用 60 Hz 屏幕，LSL 标记先出现，随后是硬件触发与实际屏幕更新。上述数值是具体测试链路中的时间差，不是放大器固有延迟或所有版本的延迟保证。该研究由厂商提供，并非独立验证。本轮未下载 XDF 文件重新计算。

### 2. 移动与固定 EEG 系统比较（2026）

Epinat-Duclos 等比较 EMOTIV EPOC Flex、Brain Products LiveAmp 与 BrainAmp。研究采用相同的 32 电极规模、受试者内比较、不同设备分次记录及设备顺序平衡设计，包含频谱和视觉、听觉事件相关电位（Event-Related Potential, ERP）任务。

三种设备均记录到了枕区 alpha 功率变化、随闪烁频率变化的频谱响应以及 N170、N200、P300 和失匹配负波（Mismatch Negativity, MMN）。(Epinat-Duclos et al., 2026, PeerJ，Discussion)

这一结果支持移动设备在指定任务中的记录可行性，不证明所有指标均等效。不同设备分次记录不等于共享电极的同步信号对照。再次访问全文受限，本轮未完整复核受试者数、剔除情况及逐指标差异，因此不补写数值或宣称某一设备全面占优。

### 3. BrainAmp 与 OpenBCI Cyton 同步对照（2026）

五名健康志愿者使用共享头皮电极信号完成视觉 oddball、flanker 和词语关联任务，分别考察 P3b、错误相关负波（ERN）与 N400。BrainAmp 以 1000 Hz 记录，Cyton 以 250 Hz 记录，BrainAmp 使用 BrainVision Recorder 1.25.024；研究随后对信号进行离线降采样及互相关对齐。

| 指标 | 两设备比较结果 |
| --- | --- |
| ERP 关注位置波形 Pearson r² | 97%–100% |
| 平均绝对误差 | 约 1 µV |
| 平均反正切绝对百分比误差 | 约 20% |
| ERP 成分窗口平均幅度 | 未检出显著设备差异 |
| ERP 成分窗口标准差 | 存在显著设备差异 |

来源：(D’Amico & de Sa, 2026, Sensors，Abstract、§2)。

研究因 Cyton 光传感器记录问题改用互相关对齐。BrainAmp 在这里作为比较参照，不是经过独立校准的真实神经电位标准。该结果不证明两设备完全等效，也不验证 BrainAmp 全系列的绝对测量误差或实时 BCI 分类性能。

### 证据边界

本轮未取得针对 BrainAmp II 或 actiCHamp Plus 全配置的独立端到端性能基准，不将经典系列验证结果归属于新型号。亦未获得统一的长期丢包率、控制延迟或人体临床有效性指标。

## 应用与转化状态

已取得的研究证据涉及静息脑电、视觉诱发响应、认知 ERP 及移动脑电记录。厂商还提供多模态记录、多人同步记录及 BCI 应用方案；这些应用说明属于设计与集成资料，不代表每种任务均经过独立验证。(Epinat-Duclos et al., 2026, PeerJ; D’Amico & de Sa, 2026, Sensors; Brain Products, 核验于2026, Hyperscanning)

截至核验日，官方产品目录列有上述系列及新系列。目录记录不保证库存或交付。Analyzer 官方产品页明确标注非医疗产品；本轮未独立核验各放大器的监管注册、地区及适应证，不将软件分类推广至全部硬件。(Brain Products, 核验于2026, Analyzer; Brain Products, 2026, New Releases)

## 安全性、可靠性与适用限制

| 方面 | 证据与适用边界 |
| --- | --- |
| 磁共振兼容性 | 经典 BrainAmp Standard、DC、ExG 规格表明确不适用于 MR 扫描室；专用 MR 型号需依实际说明书与规定条件使用。(Brain Products, 核验于2026, BrainAmp; Brain Products, 核验于2026, Amplifier Selection) |
| 无线传输 | LiveAmp 无线带宽受环境干扰影响，不能仅凭标称采样率认定无丢包。(Brain Products, 核验于2026, LiveAmp) |
| 事件同步 | 厂商时序测试表明 LSL 标记、硬件触发与光信号有不同偏移，应按实际系统测量。(Brain Products, 2021, Timing Verification) |
| 参考与阻抗 | 不同连接器的数据参考及阻抗功能不同，接入外部程序前应检查实际设置。(Brain Products, 核验于2026, Software Downloads; Brain Products, 核验于2026, Mobile EEG-fNIRS) |
| 软件兼容性 | Recorder 2 对经典 BrainAmp 与 LiveAmp 的支持尚未在所查官方页面确认，不把计划功能写成已实现。(Brain Products, 核验于2026, Recorder 2) |

人体连接、供电、外部触发及与刺激设备的组合应依具体原厂说明书及伦理和电气安全评估执行。MR 条件下不能仅凭产品名称或厂商宣传的最高场强判断安全性。上述是工程评估要求，不代表已观察到特定事故。本轮未取得完整不良事件、长期安全性及独立网络安全审计资料。

## 版本演进与复现资料

官方 2026 年 11 月更新的新产品页面列出 BrainAmp II（最多 128 参考式 EEG 通道、最高 20 kHz）、BrainAmp II MR（厂商描述最高 7 T 的磁共振条件应用、最高 20 kHz）以及近实时处理软件 BrainVision Composer。以上仅为新产品公开说明，未完整核验实际发行配置、MR 使用限制、销售状态或独立性能测试。(Brain Products, 2026, New Releases)

可核查入口：

- [经典 BrainAmp](https://www.brainproducts.com/solutions/brainamp/)
- [actiCHamp 系列](https://www.brainproducts.com/solutions/actichamp/)
- [LiveAmp 系列](https://www.brainproducts.com/solutions/liveamp/)
- [Recorder 2](https://www.brainproducts.com/solutions/recorder/)
- [软件及固件下载](https://www.brainproducts.com/downloads/more-software/)
- [厂商时序测试与数据](https://pressrelease.brainproducts.com/timing-verification/)
- [原厂手册目录](https://www.brainproducts.com/downloads/manuals/)（部分下载要求注册）

建议复现时记录实际型号、硬件修订、固件、记录软件及连接器版本、通道和参考、采样率、耦合及滤波、触发路径、物理事件时序、网络配置及丢失数据处理。本文未运行设备、下载实验数据或独立复现实验。

## 关键文献与资料

核验日期：2026-12-07。动态网页核验年份不代表发布日期；厂商规格与原始实测证据分别使用。

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| (Brain Products, 核验于2026, BrainAmp) | Brain Products GmbH. BrainAmp series | 官方技术页 | [文档](https://www.brainproducts.com/solutions/brainamp/) | 厂商规格 | 经典型号通道、采样、噪声、传输及 MR 限制 |
| (Brain Products, 核验于2026, actiCHamp) | Brain Products GmbH. actiCHamp series | 官方技术页 | [文档](https://www.brainproducts.com/solutions/actichamp/) | 厂商规格 | 通道组合、采样、带宽、噪声 |
| (Brain Products, 核验于2026, LiveAmp) | Brain Products GmbH. LiveAmp series | 官方技术页 | [文档](https://www.brainproducts.com/solutions/liveamp/) | 厂商规格 | 无线、滤波、采样、噪声、存储 |
| (Brain Products, 核验于2026, Recorder 1) | Brain Products GmbH. BrainVision Recorder 1 | 官方软件页 | [文档](https://www.brainproducts.com/solutions/recorder-1/) | 厂商技术说明 | 记录功能、兼容性及网络接口 |
| (Brain Products, 核验于2026, Recorder 2) | Brain Products GmbH. BrainVision Recorder 2 | 官方软件页 | [文档](https://www.brainproducts.com/solutions/recorder/) | 厂商技术说明 | BVRF、RDA、LSL 与设备兼容性 |
| (Brain Products, 核验于2026, Analyzer) | Brain Products GmbH. BrainVision Analyzer | 官方软件页 | [文档](https://www.brainproducts.com/solutions/analyzer/) | 厂商技术说明 | 离线分析及非医疗产品定位 |
| (Brain Products, 核验于2026, Analyzer Downloads) | Brain Products GmbH. Download BrainVision Analyzer | 官方下载页 | [文档](https://www.brainproducts.com/downloads/analyzer/) | 发布记录 | 当前所列 2.3.2，未实际安装 |
| (Brain Products, 核验于2026, Software Downloads) | Brain Products GmbH. Download More Software & Firmware | 官方下载页 | [文档](https://www.brainproducts.com/downloads/more-software/) | 技术说明 | LSL 连接器及参考、MR 限制 |
| (Brain Products, 核验于2026, Mobile EEG-fNIRS) | Brain Products GmbH. Mobile EEG-fNIRS: LiveAmp with actiCAP electrodes & Artinis Brite | 官方接入指南 | [文档](https://www.brainproducts.com/support-resources/mobile-eeg-fnirs-liveamp-with-acticap-electrodes-and-artinis-brite/) | 集成技术说明 | LSL 接入及阻抗检查限制 |
| (Brain Products, 2021, Timing Verification) | Brain Products. How to verify timing in your Brain Products based EEG setup | 2021-12-07，厂商技术文章 | [全文](https://pressrelease.brainproducts.com/timing-verification/) | 厂商测试 | Fig. 4、实际时序示例；非独立测试 |
| (Epinat-Duclos et al., 2026, PeerJ) | Epinat-Duclos J, Rossignon A, Prado J, Van der Henst JB, Paulignan Y, Beaudoin-Gobert M, Lecaignard F, Bedoin N. Evaluating portable EEG: a comparison between two wireless systems (EPOC Flex and LiveAmp) and the wired BrainAmp system | PeerJ 14:e20416，2026-01-05 | [DOI](https://doi.org/10.7717/peerj.20416)；[PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12782033/) | 原始比较研究；摘要及正文讨论段落 | 移动与固定设备任务比较；再次访问受限，未完整核验方法及数值 |
| (D’Amico & de Sa, 2026, Sensors) | D’Amico A, de Sa VR. Comparing Simultaneous Scalp EEG Recordings from the OpenBCI Cyton and Brain Products BrainAmp | Sensors 26(4):1153，2026-02-11 | [DOI](https://doi.org/10.3390/s26041153)；[全文](https://www.mdpi.com/1424-8220/26/4/1153) | 原始同步比较研究；摘要与方法段落 | 五人、三种 ERP、信号相似性及对齐限制 |
| (Brain Products, 核验于2026, Hyperscanning) | Brain Products GmbH. Hyperscanning Solutions | 官方应用页 | [文档](https://www.brainproducts.com/solutions/application-fields/hyperscanning/) | 厂商集成说明 | 多人同步记录方案；非独立性能验证 |
| (Brain Products, 核验于2026, Amplifier Selection) | Brain Products GmbH. How to decide which EEG amplifier best fits your research | 官方技术文章 | [文档](https://www.brainproducts.com/support-resources/how-to-decide-which-eeg-amplifier-best-fits-your-research/) | 厂商选型说明 | MR 专用型号及条件使用边界 |
| (Brain Products, 2026, New Releases) | Brain Products GmbH. New releases | 官方新产品页，2026-11-19 更新 | [文档](https://www.brainproducts.com/new-releases/) | 厂商新品说明 | BrainAmp II、II MR、Composer；未核验完整规格与独立性能 |
