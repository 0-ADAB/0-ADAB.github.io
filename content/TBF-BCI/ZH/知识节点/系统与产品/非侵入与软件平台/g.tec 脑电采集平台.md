---
publish: true
type: system
title: "g.tec 脑电采集平台"
description: "奥地利 g.tec 的神经生理采集软硬件体系，以有线 g.USBamp、g.HIamp 和无线 g.Nautilus 为代表，支持脑电记录、实时数据访问、信号处理及脑机接口实验集成。"
aliases: []
review_status: needs_review
agent: GPT-6.2
---

# g.tec 脑电采集平台

> **一句话介绍：** g.tec 脑电采集平台是奥地利 g.tec medical engineering GmbH 提供的神经生理采集软硬件体系，由有线及无线生物电放大器、电极、设备访问接口和配套记录与处理软件组成，支持脑电（Electroencephalography, EEG）及其他兼容生理信号采集和脑机接口（Brain–Computer Interface, BCI）实验开发。(g.tec, 核验于2026, Suite 2024; g.tec, 核验于2026, g.USBamp RESEARCH; g.tec, 核验于2026, g.HIamp Configurator; g.tec, 核验于2026, g.Nautilus PRO Flexible)

## 快速理解

研究者根据任务选择采集设备：g.USBamp 适合相对少通道的有线记录，g.HIamp 提供更大通道规模，g.Nautilus 则用于无线记录。信号经过放大及数字化后，由设备访问服务提供给记录程序或自定义实验软件。

平台可以支持离线分析和实时反馈研究，但不具有统一的运动想象分类准确率、拼写速度或康复疗效。相应结果取决于具体设备、实验协议、算法和使用者。

g.NEEDaccess 是设备访问及网络接口；g.Recorder、g.HIsys 和 g.BSanalyze 分别提供记录、实时处理及离线分析功能，并具有独立许可条件。(g.tec, 核验于2026, Suite 2024)

## 系统身份与设计目标

**开发主体：** g.tec medical engineering GmbH，奥地利。节点标题是产品体系的描述性名称，不是单一商业型号。

**设计目标：** 提供可配置的神经生理信号采集、实验事件集成、在线分析和自定义应用开发环境。

**节点范围：** 以 g.USBamp、g.HIamp、g.Nautilus 及 g.tec Suite 2024 为核心。intendiX 拼写系统和 recoveriX 康复系统属于具体任务应用，不将其性能归为采集平台的通用指标。Unicorn 系列是另一产品系列，本节点不完整展开。g.HIamp 虽也支持兼容的皮层脑电（Electrocorticography, ECoG）等信号，本节点仅以非侵入式记录为讨论主体。

**版本边界：** 资料核验日期为 2026-12-07。当前官方产品页分别列出 RESEARCH、PRO 及多用途配置。历史研究所用电极和放大器不必然与当前产品相同。Suite 2024 是软件体系名称，不能据此确定当前安装包的具体修订号。未取得全部设备说明书、固件和软件发行快照。

## 系统架构与关键组成

### 采集设备

| 模块或规格 | 功能／参数及单位 | 对应版本与条件 | 来源 |
| --- | --- | --- | --- |
| g.USBamp RESEARCH | 每台 16 单极或 8 双极通道；24 bit ADC；同步采样；最高 38.4 kHz/通道 | 当前厂商规格；具体输出采样率由设备配置决定 | (g.tec, 核验于2026, g.USBamp RESEARCH) |
| g.USBamp RESEARCH | 直流耦合、USB 2.0、8 数字触发输入、4 数字输出、4 组独立地 | 同上；并非所有历史版本的通用规格 | (g.tec, 核验于2026, g.USBamp RESEARCH) |
| g.HIamp | 16、32、80、144 或 256 通道配置；24 bit；USB；16 数字触发输入 | 厂商所列 PRO / RESEARCH 系列；最高内部采样率 38.4 kHz/通道 | (g.tec, 核验于2026, g.HIamp Configurator; g.tec, 核验于2026, High-density EEG) |
| g.Nautilus Multi-Purpose | 8、16、32 或 64 EEG 通道配置；24 bit；2.4 GHz 无线；厂商标称室内距离最高 10 m | 多用途配置；生理通道分配取决于实际选型 | (g.tec, 核验于2026, g.Nautilus Multi-Purpose) |
| g.Nautilus PRO Flexible | 32 单极或 16 双极通道；24 bit；内部采样 1.024 MHz/通道；500 Hz 时采样间隔 2 ms | 当前具体型号；内部转换速率与输出速率不同 | (g.tec, 核验于2026, g.Nautilus PRO Flexible) |
| g.Nautilus PRO Flexible | 基站具有 8 个数字触发输入；内置锂电池，32 通道标称续航超过 10 h | 厂商标称，未独立测量 | (g.tec, 核验于2026, g.Nautilus PRO Flexible) |

ADC 为模数转换器（Analog-to-Digital Converter）。内部转换频率、输出采样率和可用模拟带宽为不同规格；不能用内部采样频率推定有效输出带宽。g.HIamp 的最大通道配置不等于任意软件及网络条件下均可维持最大吞吐量。

g.Pype 接口文档给出 g.Nautilus 的 250 或 500 Hz 采样选项；厂家 EEG-fNIRS 组合说明进一步限制 64 EEG 通道配置为 250 Hz，8/16/32 通道可选 250 或 500 Hz。此限制明确对应所查组合，不能无条件套用所有历史无线硬件。(g.tec, 核验于2026, g.Pype Devices; g.tec, 核验于2026, EEG-fNIRS)

### 标称输入噪声

| 设备 | 厂商标称输入噪声 | 测试条件 |
| --- | --- | --- |
| g.USBamp RESEARCH | <0.4 µV RMS | 1–30 Hz |
| g.Nautilus PRO Flexible | <0.6 µV RMS | 1–30 Hz，最高输入灵敏度 |

来源：(g.tec, 核验于2026, g.USBamp RESEARCH; g.tec, 核验于2026, g.Nautilus PRO Flexible)。

RMS 为均方根（Root Mean Square）。这些数值是标称电气指标，不能代表人体 EEG 中伪迹水平、有效位数或解码效果。本轮未取得 g.HIamp 当前全部型号的统一噪声测试条件，故未补列其数值。

### 电极与辅助信号

g.HIamp 支持兼容的有源和无源电极；g.Nautilus Multi-Purpose 官方页列出 g.SAHARA 混合有源电极与 g.SCARABEO 有源电极。历史研究也使用凝胶型 g.LADYbird 和无凝胶 g.SAHARA。电极类型及放大器型号需同时记录，不能只依据放大器品牌判断信号质量。(g.tec, 核验于2026, High-density EEG; g.tec, 核验于2026, g.Nautilus Multi-Purpose; Radüntz, 2018, Front Physiol)

兼容传感器可用于心电（ECG）、肌电（EMG）、眼电（EOG）及其他生理记录。具体通道占用、输入范围及校准方式由相应设备和传感器决定。

### 软件组成及许可

| 软件 | 主要功能 | 对应条件 |
| --- | --- | --- |
| g.NEEDaccess | 设备发现、配置、采集及网络数据访问，提供 Python、MATLAB、C、.NET 和网络 API | Suite 2024 核心组成 |
| g.Recorder | 信号显示、记录、查看及数据导出 | Basic / Professional，另行许可 |
| g.HIsys | MATLAB/Simulink 中的采集、可视化及实时处理 | Basic / Professional；高级 BCI、外部接口及刺激集成按许可配置 |
| g.BSanalyze | 离线神经生理数据分析 | 另行许可 |
| g.Pype | Python 数据处理管线，可连接支持的设备及 LSL、UDP 等输出 | 独立 SDK；所查设备接口依赖 GDS 服务 |

来源：(g.tec, 核验于2026, Suite 2024; g.tec, 核验于2026, g.HIsys; g.tec, 核验于2026, g.Pype Devices)。

Suite 2024 官方说明将其整体运行环境描述为 Windows；g.Pype 设备支持表另列 Windows、macOS、Linux x86\_64。两者对应不同软件组件，不能解释为 Suite 所有应用均跨平台可运行。

## 数据与控制流程

### 采集及数据访问

```mermaid
flowchart TD
    E["EEG electrodes"] --> A["Amplifier and ADC"]
    T["External hardware triggers"] --> A
    A --> G["Device service / g.NEEDaccess"]
    G --> R["g.Recorder"]
    R --> H["HDF5 recording"]
    H --> B["Offline analysis"]
    G --> P["g.HIsys or custom processing"]
    P --> D["Optional BCI decoder"]
    D --> F["Optional feedback / external control"]
    P --> L["Optional LSL or UDP output"]
```

图示依据 Suite 2024、g.HIsys 及原始数据访问文档整理，为功能级关系图，不表示所有程序必须按同一进程链串联运行，也不表示全部功能属于基础许可。(g.tec, 核验于2026, Suite 2024; g.tec, 核验于2026, g.HIsys; g.tec, 2026, Raw EEG Access)

g.NEEDaccess 允许设备连接主机向网络客户端提供数据，支持多客户端访问。g.Pype 官方训练文档另指出，通过设备服务直接打开某台 g.USBamp 或 g.HIamp 时，同一时间只能由一个程序占用该设备。直接设备占用和服务端向多个客户端分发是不同层级的机制。

### 触发与样本完整性

g.USBamp 和 g.HIamp 支持数字事件输入。g.Pype 的 g.USBamp API 将触发输入作为附加通道，但开启样本计数器时会占用物理通道 16，而非增加一个新的测量通道。使用计数器时应核对实际保留的 EEG 通道数。(g.tec, 核验于2026, g.USBamp API)

g.Nautilus 的支持接口可返回加速度、计数器、连接质量、电量、数字输入及有效性指示等辅助字段，实际应按对应驱动的通道描述解释。这些信息可帮助检查无线记录完整性，但不能仅凭字段存在断定没有丢包。(g.tec, 核验于2026, g.Pype Devices)

500 Hz 对应 2 ms 样本间隔。事件时间分辨率、物理刺激延迟、无线传输时间和闭环响应时间分别需要测量，不能把 2 ms 解释为全系统延迟。

### 文件与互操作

2026 年厂商资料说明，g.Recorder 使用 HDF5 保存记录，并可转换为 EDF、GDF 和 GDF24。g.HIsys Professional 提供实验室流层（Lab Streaming Layer, LSL）接口；g.Pype 也可通过支持的输出节点发送数据。外部分析软件能否读取具体文件、保留全部元数据及正确解释事件，需要在实际版本中验证。(g.tec, 2026, Raw EEG Access)

## 实际验证与系统性能

### 1. 移动脑电信号质量比较（2018）

Radüntz 对六种移动 EEG 设备配置进行比较。24 名成人参与，在未屏蔽办公室内进行静息、电脑游戏及认知任务；设备测试顺序随机安排，每天测试一种设备 60 min。以下摘录原文 Table 2 中两个 g.Nautilus 电极组合的汇总结果。

| 电极／采集组合 | 设备相关伪迹比例 | [[TBF-BCI/ZH/知识节点/概念与原理/信号与统计基础/信噪比（SNR）\|信噪比（SNR）]] |
| --- | ---: | ---: |
| g.LADYbird / g.Nautilus（凝胶） | 3.19% | 5.09 dB |
| g.SAHARA / g.Nautilus（无凝胶） | 16.21% | −0.50 dB |

来源：(Radüntz, 2018, Front Physiol，Table 2、Methods、Discussion)。

两种配置均记录到睁闭眼 alpha 功率差异；凝胶配置另记录到所考察的额区 theta 与顶区 alpha 任务效应。无凝胶配置未获得显著额区 theta 增加。伪迹比例由专业人员人工标记，排除了眼动等生理伪迹；因此不是全部伪迹的比例。SNR 也依赖该研究的信号与噪声定义。该比较说明具体电极组合的重要性，不能将其结果推广至所有当前 g.Nautilus 型号。

### 2. 无线 EEG 音乐愉悦度评价（2020）

Chabin 等比较搭配 SAHARA 电极的 g.Nautilus、EMOTIV EPOC+ 与实验室参照 EEG。16 名参与者聆听自行选定的音乐片段并报告主观愉悦体验。研究没有发现 g.Nautilus 与参照系统在其所考察音乐情绪指标上的显著一致性；作者认为 EPOC+ 在该特定任务上更合适。(Chabin et al., 2020, PLoS One)

该结果与 2018 年研究并不直接矛盾：前者评价特定情绪任务的指标一致性，后者比较伪迹、SNR 与任务相关频带变化。不能据此判定任一设备在所有任务上更优，也不能将未显著一致解释为完全无法记录 EEG。

### 3. 实际闭环应用证据（2024）

Brunner 等在卒中康复随机对照先导试验中采用 16 个有源头皮电极的 g.Nautilus PRO，并结合个体化运动想象分类、虚拟肢体反馈和功能性电刺激（Functional Electrical Stimulation, FES）。该研究支持相应无线采集系统能够集成于指定康复任务，但完整治疗系统及疗效应由 recoveriX 节点独立记录。(Brunner et al., 2024, J Neuroeng Rehabil)

### 4. 标称延迟的适用范围

g.USBamp RESEARCH 官方产品页列出特定闭环配置中的 EEG 至经颅磁刺激触发延迟低于 4 ms，以及使用兼容刺激系统时 EEG 至刺激命令延迟低于 5 ms。本轮未取得完整测量协议、样本分布或独立复核结果，故仅作为厂商声明记录。它们不能代表刺激实际到达组织的延迟、任意实时分类器的总延迟或其他放大器的性能。(g.tec, 核验于2026, g.USBamp RESEARCH)

## 应用与转化状态

该平台已在移动 EEG、认知任务、无线生理记录和卒中康复 BCI 研究中使用。厂商还列出 EEG-fNIRS 联合记录、眼动集成及多模态实时处理方案。功能性近红外光谱（Functional Near-Infrared Spectroscopy, fNIRS）组合的存在并不等于全部组合均已完成独立同步验证。(Radüntz, 2018, Front Physiol; Chabin et al., 2020, PLoS One; Brunner et al., 2024, J Neuroeng Rehabil; g.tec, 核验于2026, EEG-fNIRS)

### 美国监管记录

| 设备名称 | FDA 510(k) 编号 | 决定日期 | 决定及分类 |
| --- | --- | --- | --- |
| G.USBAMP | K060803 | 2006-05-02 | 实质等同（SESE）；生理信号放大器，GWL |
| g.HIamp | K123255 | 2012-12-20 | 实质等同（SESE）；生理信号放大器，GWL |

来源：(FDA, 2006, K060803; FDA, 2012, K123255)。两项均为美国食品药品监督管理局（Food and Drug Administration, FDA）公开登记中依据 21 CFR 882.1835 分类的生理信号放大器记录。

510(k) 实质等同决定不同于上市前批准（Premarket Approval, PMA），也不证明所有基于该放大器构建的 BCI 产品具有医疗许可。当前 g.HIamp 厂商配置页面区分 PRO 和明确仅供研究使用的 RESEARCH 版本。g.USBamp RESEARCH 亦不能仅凭历史同名登记认定为当前医疗器械版本。本轮未完成历史登记与各现售硬件修订的逐一对应，亦未独立核验 g.Nautilus 当前监管编号、全部适应证、欧盟证书或其他地区许可。(g.tec, 核验于2026, g.HIamp Configurator)

## 安全性、可靠性与适用限制

| 方面 | 有依据的限制及使用含义 |
| --- | --- |
| 电极与人体适配 | 凝胶及无凝胶配置存在信号质量差异；长时间佩戴干电极的舒适性需要考虑。(Radüntz, 2018, Front Physiol) |
| 任务依赖性 | 无线 EEG 在一种任务中表现良好不保证另一种任务的测量一致性。(Chabin et al., 2020, PLoS One) |
| 采样与通道设置 | 无线采样率取决于通道配置；启用 g.USBamp 计数器可能占用测量通道。(g.tec, 核验于2026, EEG-fNIRS; g.tec, 核验于2026, g.USBamp API) |
| 网络及设备访问 | 应区别设备占用与服务分发；无线质量、缓冲及有效性字段需在实际配置中检查。(g.tec, 核验于2026, Suite 2024; g.tec, 核验于2026, g.Pype Devices) |
| 版本与许可 | 基础访问接口不包含所有高级记录及实时处理功能。(g.tec, 核验于2026, Suite 2024) |
| 监管边界 | 研究版与医疗器械版本不能混同。(g.tec, 核验于2026, g.HIamp Configurator; FDA, 2012, K123255) |

人体连接、电气隔离、外部触发及刺激设备组合需依对应版本说明书，由适当专业人员进行安全评估。不能仅依据放大器标称应用部分类型推定任意集成系统符合医疗电气安全要求。刺激控制应用还需验证异常输出、通信中断及安全停止机制。这些为工程评估建议，不是已观察到的产品事故。

本轮未取得完整不良事件统计、长期无线丢包分布、独立网络安全审计、全部型号校准证书或现行说明书，不将资料缺失解释为安全性已得到证明。

## 版本演进与复现资料

| 时间或版本 | 有来源支持的记录 | 证据边界 |
| --- | --- | --- |
| 2006 | g.USBamp 美国 510(k) 决定 | 不是产品首次发布日期 |
| 2012 | g.HIamp 美国 510(k) 决定 | 不自动覆盖全部后续配置 |
| 2018 | g.Nautilus 电极组合的移动 EEG 比较 | 历史研究配置 |
| 2020 | 无线 EEG 音乐愉悦度评价 | 特定任务验证 |
| Suite 2024 | 设备访问、记录及分析软件体系 | 未核验具体安装包修订 |
| 2026 | 厂商发布原始数据访问及文件格式说明 | 开发方互操作声明，未执行验证 |

来源：(FDA, 2006, K060803; FDA, 2012, K123255; Radüntz, 2018, Front Physiol; Chabin et al., 2020, PLoS One; g.tec, 核验于2026, Suite 2024; g.tec, 2026, Raw EEG Access)。

可核查入口：

- [g.USBamp RESEARCH](https://www.gtec.at/product/gusbamp-research-16-channel-biosignal-amplifier/)
- [g.HIamp 配置](https://www.gtec.at/product-configurator/g-hiamp/)
- [g.Nautilus PRO Flexible](https://www.gtec.at/product/gnautilus-pro-flexible-wireless-clinical-eeg-system/)
- [Suite 2024](https://www.gtec.at/product/gtec-suite-2024-software/)
- [g.Pype 设备支持文档](https://gpype.gtec.at/content/1_basic_concepts/supported_devices.html)
- [2018 年比较研究](https://doi.org/10.3389/fphys.2018.00098)
- [2020 年比较研究](https://doi.org/10.1371/journal.pone.0244820)

建议记录实际放大器型号及硬件修订、固件、软件及许可、通道和电极配置、参考和接地、输入范围、输出采样率、滤波、数据块大小、触发路径、计数器及有效性字段、网络环境和文件转换参数。若用于实时 BCI，还需保存训练测试划分和物理时序测量结果。

本轮未安装软件、连接硬件、下载原始数据或实际运行同步及闭环试验，未完成独立复现。

## 参考资料

核验日期：2026-12-07。动态网页的核验年份不是发表年份。监管资料、厂商规格和原始研究分别用于支持相应事实。

| 正文引用 | 作者／机构、年份与题名 | 期刊／发布信息 | DOI／稳定链接 | 来源性质 | 主要支持与限制 |
| --- | --- | --- | --- | --- | --- |
| (g.tec, 核验于2026, g.USBamp RESEARCH) | g.tec. g.USBamp RESEARCH 16-channel biosignal amplifier | 官方产品页 | [技术规格](https://www.gtec.at/product/gusbamp-research-16-channel-biosignal-amplifier/) | 厂商技术文档 | 通道、采样、噪声及延迟声明；非独立实测 |
| (g.tec, 核验于2026, g.HIamp Configurator) | g.tec. g.HIamp Configurator | 官方配置页 | [配置](https://www.gtec.at/product-configurator/g-hiamp/) | 厂商资料 | 通道与 PRO / RESEARCH 区分；非独立监管核验 |
| (g.tec, 核验于2026, High-density EEG) | g.tec. High-Density EEG & Eye Tracking | 官方技术页 | [技术规格](https://www.gtec.at/product/high-density-eeg-eye-tracking/) | 厂商资料 | g.HIamp 通道配置、24 bit 及兼容电极 |
| (g.tec, 核验于2026, g.Nautilus Multi-Purpose) | g.tec. g.Nautilus Multi-Purpose Brain & Body Monitoring | 官方产品页 | [技术规格](https://www.gtec.at/product/gnautilus-multi-purpose-brain-body-monitoring/) | 厂商资料 | 无线、多模态及电极配置 |
| (g.tec, 核验于2026, g.Nautilus PRO Flexible) | g.tec. g.Nautilus PRO Flexible Wireless Clinical EEG System | 官方产品页 | [技术规格](https://www.gtec.at/product/gnautilus-pro-flexible-wireless-clinical-eeg-system/) | 厂商资料 | 特定 32 通道型号及噪声、采样、续航 |
| (g.tec, 核验于2026, Suite 2024) | g.tec. g.tec Suite 2024 | 官方软件页 | [软件说明](https://www.gtec.at/product/gtec-suite-2024-software/) | 厂商技术文档 | 设备接口、许可、记录和处理环境 |
| (g.tec, 核验于2026, g.HIsys) | g.tec. g.HIsys Professional | 官方软件页 | [软件说明](https://www.gtec.at/product/ghisys-biosignal-acquisition-analysis/) | 厂商技术文档 | Simulink、实时处理与外部接口 |
| (g.tec, 核验于2026, g.Pype Devices) | g.tec. g.Pype Docs: Supported Devices and Platforms | 官方 SDK 文档 | [接口说明](https://gpype.gtec.at/content/1_basic_concepts/supported_devices.html) | 开发方文档 | 设备服务、采样及辅助通道 |
| (g.tec, 核验于2026, g.USBamp API) | g.tec. g.Pype Docs: g.USBamp | 官方 SDK 参考文档 | [接口](https://gpype.gtec.at/content/7_sdk_reference/backend_sources/g_usbamp.html) | 开发方文档 | 触发与计数器通道行为 |
| (g.tec, 核验于2026, EEG-fNIRS) | g.tec. g.Nautilus Wireless EEG-fNIRS | 官方组合系统页 | [技术规格](https://www.gtec.at/product/gnautilus-wireless-eeg-fnirs/) | 厂商技术文档 | 通道及采样率组合限制；非独立同步测试 |
| (g.tec, 2026, Raw EEG Access) | g.tec. Raw EEG Data Access with g.tec | 2026-11-03 官方技术文章 | [全文](https://www.gtec.at/2026/11/03/raw-eeg-data-access-with-g-tec-real-time-streams-apis-and-file-formats-in-one-place/) | 厂商技术说明 | LSL、文件格式及许可条件 |
| (Radüntz, 2018, Front Physiol) | Radüntz T. Signal Quality Evaluation of Emerging EEG Devices | Frontiers in Physiology, 9, 98 | [DOI](https://doi.org/10.3389/fphys.2018.00098) | 原始比较研究；核验 Methods、Results、Table 2 | 24 人、伪迹及 SNR；历史设备和任务 |
| (Chabin et al., 2020, PLoS One) | Chabin T, Gabriel D, Haffen E, Moulin T, Pazart L. Are the new mobile wireless EEG headsets reliable for the evaluation of musical pleasure? | PLoS One, 15(12), e0244820 | [DOI](https://doi.org/10.1371/journal.pone.0244820)；[PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC7775075/) | 原始比较研究；摘要及结果段落 | 16 人音乐愉悦度任务；不能推广至全部 EEG 应用 |
| (Brunner et al., 2024, J Neuroeng Rehabil) | Brunner I et al. Brain computer interface training with motor imagery and functional electrical stimulation for patients with severe upper limb paresis after stroke: a randomized controlled pilot trial | Journal of NeuroEngineering and Rehabilitation, 2024 | [DOI](https://doi.org/10.1186/s12984-024-01304-1) | 原始应用研究；前一 recoveriX 节点已核验方法，本轮未重新全文复核 | 16 通道无线采集的应用实例；非放大器独立性能测试 |
| (FDA, 2006, K060803) | U.S. Food and Drug Administration. 510(k) Premarket Notification: G.USBAMP | 2006-05-02 决定 | [FDA 登记](https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K060803) | 美国原始监管数据库 | 实质等同决定、分类；不涵盖所有现售研究版本 |
| (FDA, 2012, K123255) | U.S. Food and Drug Administration. 510(k) Premarket Notification: g.HIamp | 2012-12-20 决定 | [FDA 登记](https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K123255) | 美国原始监管数据库 | 实质等同决定、分类；未逐一核验后续产品修订 |
