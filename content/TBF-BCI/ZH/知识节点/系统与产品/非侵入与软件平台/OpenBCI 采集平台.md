---
publish: true
type: system
title: "OpenBCI 采集平台"
description: "OpenBCI 的模块化非侵入式生物电信号采集平台，以 Cyton、Cyton + Daisy 和 Ganglion 采集板及配套软件为核心，支持脑电记录、数据传输和脑机接口研究开发。"
aliases:
  - OpenBCI
review_status: needs_review
agent: GPT-6.2
---

# OpenBCI 采集平台

> **一句话介绍：** OpenBCI 采集平台是 OpenBCI, Inc. 提供的模块化生物电信号采集软硬件体系，以外部电极、便携式多通道采集板、无线传输及计算机软件实现脑电（Electroencephalography, EEG）、肌电（Electromyography, EMG）和心电（Electrocardiography, ECG）等信号的记录，服务于脑机接口（Brain–Computer Interface, BCI）研究、工程开发与教育。(OpenBCI, 核验于2026, Hardware & Software; OpenBCI, 核验于2026, GUI)

## 快速理解

使用者通过头皮电极记录脑电，采集板对微弱的电位差信号进行放大与数字化，并将数据传输给计算机。OpenBCI GUI 可以显示和保存信号，也可以将数据提供给外部程序。若要实现运动想象分类、P300 拼写或其他 BCI 任务，还需要设计实验范式、特征提取、分类器和反馈逻辑。(OpenBCI, 核验于2026, GUI; Frey, 2016, PhyCS)

平台主要有三种经典配置：8 通道 Cyton、增加 Daisy 扩展板后的 16 通道配置，以及 4 通道 Ganglion。不同配置的采集通道、无线输出采样率及数据格式不同。不能仅依据采集板名称或模数转换位数判断完整实验系统的测量性能。(OpenBCI, 核验于2026, Hardware & Software; OpenBCI, 核验于2026, Cyton Data Format; OpenBCI, 核验于2026, Ganglion Data Format)

## 系统身份与设计目标

- **正式名称及开发主体：** OpenBCI, Inc.；本节点采用“OpenBCI 采集平台”作为描述性名称，而非某个单独商品的型号。
- **核心配置：** Cyton、Cyton + Daisy、Ganglion 生物电采集板及 OpenBCI GUI（Graphical User Interface，图形用户界面）。
- **设计定位：** 便于工程开发、实验评价和研究的可扩展生物电记录工具。厂商明确将其经典评估板及套件定位为开发、演示或评价用途，而非医学诊断设备。
- **适用对象：** 神经工程研究者、BCI 软件开发者以及生物信号实验教学人员。

来源：(OpenBCI, 核验于2026, Hardware & Software; OpenBCI, 核验于2026, Liability Policy)

**节点范围：** 讨论经典采集板及相应数据接收软件形成的具名系统系列。Daisy 是 Cyton 的扩展模块，不是可独立运行的完整采集系统。Ultracortex 是可选的电极承载装置，并非使用 OpenBCI 板的必要条件；也可使用相容的普通 EEG 电极帽。(OpenBCI, 核验于2026, Cyton Specs; OpenBCI, 核验于2026, Hardware & Software)

本节点不将 OpenBCI 公司的所有其他产品、单独电极、芯片或使用 OpenBCI 数据开发的应用并入同一硬件配置。

**版本与资料边界：** 资料核验日期为 2026-12-07。通用规格依据当日可访问的官方在线文档，其中 Cyton Specs 描述了 V3 设计资料；GUI 文档明确区分 v5 起的 BrainFlow 接入方式。各实验按论文报告的设备、采样配置和软件版本记录。官方页面为动态更新资料，本轮未锁定全部硬件修订号、固件版本及 GUI 的实际最新发布号，不将文档访问日期视为产品发布时间。

## 系统架构与关键组成

### 经典采集板配置

下表为官方规格和指定通信模式的描述，而非独立噪声、带宽或长期稳定性测试。

| 模块或规格 | Cyton | Cyton + Daisy | Ganglion | 来源 |
| --- | --- | --- | --- | --- |
| 生物电采集通道 | 8 | 16 | 4 | (OpenBCI, 核验于2026, Hardware & Software) |
| 模拟前端（Analog Front End, AFE） | TI ADS1299 | 两颗 ADS1299，分属主板和扩展板 | MCP3912 | (OpenBCI, 核验于2026, Cyton Specs; OpenBCI, 核验于2026, Ganglion Specs) |
| ADC 原始数据位数 | 24 bit | 24 bit | 24 bit；无线数据另有压缩 | (OpenBCI, 核验于2026, Cyton Data Format; OpenBCI, 核验于2026, Ganglion Data Format) |
| 标准无线输出的每通道采样率 | 250 Hz | 125 Hz | 200 Hz | (OpenBCI, 核验于2026, Hardware & Software) |
| 计算与通信 | PIC32MX250F128B、RFduino 无线模块、USB 接收器 | 继承 Cyton 通信，Daisy 通过板间接口连接 | Simblee 低功耗蓝牙（Bluetooth Low Energy, BLE）模块 | (OpenBCI, 核验于2026, Cyton Specs; OpenBCI, 核验于2026, Ganglion Specs) |
| 加速度计 | LIS3DH 三轴 | 主板 LIS3DH 三轴 | LIS2DH 三轴 | (OpenBCI, 核验于2026, Cyton Specs; OpenBCI, 核验于2026, Ganglion Specs) |
| 本地存储 | microSD | 主板 microSD，可记录未平均的数据 | 文档注明 microSD 功能不支持 | (OpenBCI, 核验于2026, Cyton Data Format; OpenBCI, 核验于2026, Ganglion Specs) |
| 电源 | 电池 | 由 Cyton 提供 | 电池 | (OpenBCI, 核验于2026, Cyton Specs; OpenBCI, 核验于2026, Ganglion Specs) |

表中的采样率限定于官方 FAQ 所述标准传输配置。不能以无线输出速率直接替代芯片内部转换速率，具体区别见下一节。Ganglion 的模拟前端芯片型号与 Cyton 不同，不能套用 ADS1299 的增益配置或数值换算公式。

### 神经接口及通道设置

采集板本身不规定 EEG 电极的解剖位置。实际实验需选择电极、参考方式、偏置电极及记录通道。Cyton 的通道配置接口支持独立的通道启停、输入源选择、增益及 BIAS、SRB1、SRB2 设置；默认增益为 24 倍，并提供 1、2、4、6、8、12 和 24 倍选项。(OpenBCI, 核验于2026, Cyton SDK)

Ganglion 产品资料另外说明其模拟滤波会衰减约 0.3 Hz 以下的信号；因此不能直接按 Cyton 的低频记录能力理解 Ganglion，也不能仅依据该截止频率推定完整频率响应。(OpenBCI, 核验于2026, Ganglion Product)

电极接触状况、参考配置及信号饱和状态需要随实际任务检查。ADC 的 24 bit 数据位数是数字编码规格，不等于系统具有 24 bit 的有效分辨率；有效分辨率还取决于实际噪声及记录条件。

### 软件与外部接口

官方 OpenBCI GUI 支持 Windows、macOS 和 Linux 环境下的数据记录、显示、回放及数据流输出。自 GUI v5 起，其采集通信由所集成的 BrainFlow Java 库负责。文档说明记录数据可保存为 CSV 或 BDF+ 格式，并可向外部分析程序传输。(OpenBCI, 核验于2026, GUI)

BrainFlow 是独立的软件库，并非 OpenBCI 专有硬件的组成芯片；其他软件若有相应设备驱动，也可以接收 OpenBCI 数据。具体运行环境、驱动及支持的接口需按软件版本核验。(OpenBCI, 核验于2026, Hardware & Software; OpenBCI, 核验于2026, GUI)

## 数据与控制流程

### 采集与输出

以下示意图描述标准无线采集配置的主要信息方向，软件分析与反馈属于可选的外部 BCI 应用。

```mermaid
flowchart TD
    E["Surface electrodes"] --> A["Analog front end and ADC"]
    A --> B["Board firmware and packet encoding"]
    B --> W["Wireless link and receiver"]
    W --> G["OpenBCI GUI / compatible driver"]
    G --> S["Recording and visualization"]
    G --> P["External signal processing and decoding"]
    P --> F["Optional task output or feedback"]
    G -->|Configuration commands| B
    A -->|Cyton: optional local recording| SD["microSD"]
```

图示依据：(OpenBCI, 核验于2026, Cyton Specs; OpenBCI, 核验于2026, Cyton Data Format; OpenBCI, 核验于2026, Ganglion Data Format; OpenBCI, 核验于2026, GUI)

### Cyton 数值转换

Cyton 的 ADS1299 原始通道数据为有符号 24 bit 数值。官方数据格式说明给出以下换算关系：

$$
V_{in}=C\frac{4.5}{G(2^{23}-1)}
$$

其中 $C$ 为有符号 ADC 计数，$G$ 为对应通道的增益，$V_{in}$ 的单位为 V；4.5 V 为该公式使用的参考电压。默认 $G=24$ 时，每计数约对应 $0.02235\ \mu\mathrm{V}$。这属于理想数值换算比例，不是实际测得的输入噪声或最小可检测脑电幅度。(OpenBCI, 核验于2026, Cyton Data Format)

经 BrainFlow 等驱动读取时，数据可能已转换为微伏；使用板内 SD 原始计数则需按实际记录配置换算。不能对已经缩放的数据重复转换，也不能在改变增益后继续使用默认比例。

### Cyton + Daisy：板内采集与无线输出的区别

官方数据格式说明指出，主板及 Daisy 上的两颗 ADS1299 都以 250 samples/s 获取数据；标准串行无线链路每秒发送 250 个数据包，在两组八通道数据之间交替。发送的值取当前与前一个采样值的平均，因而上位机获得每通道 125 Hz 的输出；首个数据包缺乏前一个样本参与平均。官方建议使用 SD 卡记录未平均的板内数据以进行后续处理。(OpenBCI, 核验于2026, Cyton Data Format)

这意味着：

- 16 通道无线输出不是每通道 250 Hz 的原始完整记录。
- 相邻无线数据包分别承载不同的八通道组，不能把它们未经处理地视为同一原始采样时刻。
- 若研究依赖跨通道时间关系或更高频段，应检查接收软件的合并方式、板内记录与事件时间对应关系。

上述限制来自该标准传输协议，不对其他未经核验的固件或通信扩展作推断。

### Ganglion：无线压缩

Ganglion 官方数据格式描述的 BLE 协议每个包为 20 字节，约每秒发送 100 个包，每包承载两个生物电采样时刻的数据，从而实现 200 Hz 的输出。原始 24 bit 数据在标准无线模式下采用 19 bit 或 18 bit 编码，后者为加速度或辅助数据留出传输空间。(OpenBCI, 核验于2026, Ganglion Data Format)

文档同时存在正文与包标识速查表边界不完全一致的情况。本节点不复制其包编号映射作为固定解码规范；自行实现接收程序时需以实际固件与驱动代码核实。官方规格页和数据格式页的电压分辨率描述也采用不同口径，本轮未复核全部模拟增益与压缩实现，不将某个换算数值作为 Ganglion 实际测量精度。

### 反馈与时间边界

数据记录、通道配置命令和实时可视化不等于完整闭环 BCI。若应用需要神经活动驱动的选择、控制或反馈，还应由外部程序实现相应解码及任务逻辑。无线数据抵达主机的时刻不必然等于物理采样或刺激发生的时刻；实际实验需要验证事件对齐、固定延迟及抖动。(Knierim et al., 2023, Sensors; D’Amico & de Sa, 2026, Sensors)

## 实际验证与系统性能

### 1. 早期 BCI 应用对照（2016）

Frey 将早期 OpenBCI 采集板与 g.tec g.USBamp 进行同电极同步记录比较，考察认知负荷监测和视觉 P300 拼写任务所需的频谱及时间域特征。作者报告 OpenBCI 在所测试任务中获得接近对照设备的脑电及分类结果，但对照设备总体表现仍有优势。(Frey, 2016, PhyCS)

本轮核验会议出版记录与作者公开摘要，未完整核验研究的各条件样本量、分类指标及硬件修订号，因此不补写具体准确率，也不将早期采集板的结论直接推广至目前全部 OpenBCI 型号。该研究支持特定 BCI 应用的可行性，而非医疗器械等效性。

### 2. 耳周脑电与时序验证（2023）

Knierim 等将 OpenBCI Cyton + Daisy 与 MBrainTrain Smarting Mobi 比较，包含台架时序测试、14 名健康成人的先后记录实验，以及一名参与者的同步耳周 EEG 比较。同步比较使用 8 通道 Cyton，而非 16 通道 Daisy 配置。(Knierim et al., 2023, Sensors，§3–5)

台架测试以计算机音频输出产生电压变化，并同时记录软件事件标记。研究使用 OpenBCI LSL Python 接口、Windows 10、Python 3.6.0 和 LabRecorder 1.14.0 等软件。32 次记录，每次约 400 个刺激；延迟定义为事件标记至信号达到试次平均响应半峰值的时间，抖动为各试次延迟的标准差。

| OpenBCI 测试条件 | 每通道采样率 | 论文报告的延迟（lag） | 抖动（jitter） |
| --- | ---: | ---: | ---: |
| 默认 16 ms FTDI 缓冲、常规时间戳校正 | 125 Hz | 337.31 ms | — |
| 同上 | 250 Hz | 328.16 ms | — |
| 默认缓冲、作者提出的分块时间戳校正 | 125 Hz | 529.52 ms | 3.19 ms |
| 同上 | 250 Hz | 527.07 ms | 1.69 ms |
| FTDI 缓冲调整为 1 ms | 125 Hz | 21.92 ms | 4.36 ms |
| 同上 | 250 Hz | 18.12 ms | 2.10 ms |

来源：同一论文 §3.1–3.3、Fig. 7。(Knierim et al., 2023, Sensors)

125 Hz 对应 16 通道配置；250 Hz 对应 8 通道 Cyton 配置。表中“—”表示本节点未提取该条件的具体数值，并非抖动为零。原研究汇总值与指标定义须结合 Fig. 7 阅读。

分块校正改善时间戳稳定性，但没有消除固定偏移；离线校正也不表示在线物理传输延迟已缩短。该实验包含刺激程序、音频输出、传输及记录软件的时间影响，不能将表中数值直接解释为 ADC 转换延迟。

14 人实验比较睁闭眼、心算负荷及听觉 P300 响应，放大器使用顺序随机化；作者另对单人同步记录的频域和时域特征进行比较。总体结果支持经指定时序处理后的 OpenBCI 用于耳周 EEG 研究，但不是所有任务或受试者均与 Smarting Mobi 等效。本轮未逐项重算生理响应统计。(Knierim et al., 2023, Sensors，§4–6)

### 3. 同步头皮 EEG 与多类 ERP 对照（2026）

D’Amico 与 de Sa 在 5 名健康志愿者中比较 Cyton 和 Brain Products BrainAmp 的同步记录。两台放大器共享同一组电极信号，记录使用凝胶 Ag/AgCl 电极，Cyton 为 8 通道、250 Hz，BrainAmp 为 1000 Hz。Cyton 使用 OpenBCI GUI Beta 6.0.0，FTDI 缓冲设为 1 ms，记录流通过 Lab Streaming Layer（LSL）与 LabRecorder 1.16.4 保存。(D’Amico & de Sa, 2026, Sensors，§2)

| 项目 | 研究结果或条件 |
| --- | --- |
| 任务 | 视觉 oddball（P3b）、flanker（错误相关负波 ERN）、词语关联（N400） |
| 后处理 | BrainAmp 降采样至 250 Hz；两路信号插值、非因果 FIR 滤波及互相关对齐 |
| ERP 关注位置的波形相似性 | Pearson $r^2$ 为 97%–100% |
| 平均绝对误差（MAE） | 约 1 µV |
| 平均反正切绝对百分比误差（MAAPE） | 约 20% |
| ERP 成分窗口 | 平均幅度未见显著差异，但标准差存在显著差异 |

来源：论文摘要、§2.3–2.4。(D’Amico & de Sa, 2026, Sensors)

研究中的 Cyton 模拟输入未能准确记录光传感器信号，因而采用互相关进行对齐。两路记录平均偏移 31 ms（标准差 21 ms），作者认为可能与记录软件有关。该偏移不是经过独立分环节测量的 Cyton 固有延迟。一名参与者由于较多试次被剔除，未纳入 P300 分析，但其数据用于其他 ERP 分析。(D’Amico & de Sa, 2026, Sensors，§2.1、§2.4.2、§4.1)

该结果支持特定处理条件下的 ERP 记录相似性，但不证明两套设备的信号完全相同，也不等于在线 BCI 分类准确率、全频段等效性或临床诊断等效性。样本规模有限，且离线对齐和滤波是结果成立的重要条件。

### 4. Ganglion 的证据缺口

本轮已核验 Ganglion 的官方硬件及通信规格，但尚未取得足以量化该型号与独立对照设备之间时序误差、有效分辨率、噪声及人体 BCI 表现的专项原始研究证据。故不引用 Cyton 或 Cyton + Daisy 的验证数据作为 Ganglion 性能。此处为本轮检索与核验范围的限制，不代表相关研究不存在。

## 应用与转化状态

本节点所取得的应用证据支持 OpenBCI 参与脑电频谱研究、认知负荷分析、视觉 P300 拼写原型以及耳周与头皮 ERP 实验。(Frey, 2016, PhyCS; Knierim et al., 2023, Sensors; D’Amico & de Sa, 2026, Sensors)

这些证据主要涉及记录质量与实验可行性，不能据此宣称采集板本身已经实现临床辅助通信、神经功能恢复或长期自主控制。

**商业状态：** 截至 2026-12-07 本轮所查官方商店目录仍列有 Cyton、Cyton + Daisy 和 Ganglion 商品。该记录支持其商业产品身份，不代表每个型号当日有库存或可立即交付。(OpenBCI, 核验于2026, Shop Boards)

**监管边界：** 厂商责任政策明确说明其评估板及套件不面向医疗、临床或诊断用途。(OpenBCI, 核验于2026, Liability Policy) 本轮未独立核验 FDA、欧盟或其他地区监管数据库中的具体产品记录，因此不作全球监管许可状态的判断。厂商声明也不能代替研究机构伦理审查或人体电气安全评价。

## 安全性、可靠性与适用限制

| 方面 | 有依据的条件及使用限制 |
| --- | --- |
| 电源与人体连接 | 官方采集板资料要求电池供电。不同页面和产品修订可能采用不同电压范围，应以具体实物标签及原厂适用说明为准。(OpenBCI, 核验于2026, Cyton Specs; OpenBCI, 核验于2026, Ganglion Specs; OpenBCI, 核验于2026, Ganglion Product) |
| 供电规格冲突 | Ganglion Specs 列出 3.3–12 V，而产品页列出 3.3–6 V；本轮未确认适用硬件修订，不将较宽范围作为可安全使用的供电依据。(OpenBCI, 核验于2026, Ganglion Specs; OpenBCI, 核验于2026, Ganglion Product) |
| 传输与采样 | Daisy 无线输出经过交替与平均，Ganglion 采用压缩。采集带宽及数字分辨率需按实际传输方式评价。(OpenBCI, 核验于2026, Cyton Data Format; OpenBCI, 核验于2026, Ganglion Data Format) |
| 时间同步 | 默认缓冲和时间戳处理可导致较大偏移或抖动；软件校正与物理延迟是不同指标。(Knierim et al., 2023, Sensors) |
| 触发记录 | 已有实验报告 Cyton 的模拟输入未能准确记录该研究的光传感器信号。需独立验证外部触发与采集事件的关系。(D’Amico & de Sa, 2026, Sensors) |
| 信号质量与泛化 | 指定任务中的信号相似性不能替代其他电极、活动场景、频段及受试者的测量验证。(D’Amico & de Sa, 2026, Sensors; Knierim et al., 2023, Sensors) |

人体连接状态下，不应将台架实验中的外部信号接线方案直接复制为人体使用方案。涉及外部供电、触发器、其他设备连接或自行改装时，必须按具体集成系统进行电气安全和隔离评估。电池供电本身不足以证明整套系统符合医疗级安全要求。

若使用采集信号控制执行器，还需单独验证错误输出、通信中断、停止与恢复机制。神经数据的本地保存也不自动保证隐私，应结合实际文件权限、外部网络输出及数据管理制度评估。

本轮未核验各型号统一的长期不良事件监测、网络安全审计、人体电气安全认证、连续丢包率及长期校准稳定性。本段为证据缺口与工程评估要求，不是对已发生不良事件的描述。

## 版本演进与复现资料

### 已核验的历史与软件记录

| 时间或版本 | 内容 | 边界 |
| --- | --- | --- |
| 2016 年 | 早期 OpenBCI 采集板用于 P300 与认知负荷研究对照 | 未核验具体板卡修订号。(Frey, 2016, PhyCS) |
| GUI v5 | 官方文档记载开始使用 BrainFlow Java 库进行设备通信 | 未独立核验完整发布日期与版本变更清单。(OpenBCI, 核验于2026, GUI) |
| 2023 年 | Cyton、Cyton + Daisy 耳周 EEG 和时序测试发表 | 结果取决于所用记录接口及缓冲设置。(Knierim et al., 2023, Sensors) |
| 2026 年 | 8 通道 Cyton 与 BrainAmp 同步 ERP 比较；使用 GUI Beta 6.0.0 | 论文中的测试版本不等于目前最新正式版本。(D’Amico & de Sa, 2026, Sensors) |

### 复现入口

- [Cyton Specs](https://docs.openbci.com/Cyton/CytonSpecs/)：电路组成及 V3 设计文件导航。
- [Ganglion Specs](https://docs.openbci.com/Ganglion/GanglionSpecs/)：器件及 PCB 设计文件导航。
- [Cyton Data Format](https://docs.openbci.com/Cyton/CytonDataFormat/) 与 [Ganglion Data Format](https://docs.openbci.com/Ganglion/GanglionDataFormat/)：数据编码与传输协议。
- [Cyton SDK](https://docs.openbci.com/Cyton/CytonSDK/)：通道及采集配置命令。
- [OpenBCI GUI](https://docs.openbci.com/Software/OpenBCISoftware/GUIDocs/)：软件安装、数据记录及输出说明。
- [2023 年比较研究](https://doi.org/10.3390/s23094559)：原始时序测试、耳周 EEG 方法及作者提供的时间戳校正资源入口。
- [2026 年比较研究](https://doi.org/10.3390/s26041153)：同步记录、ERP 处理及限制。

建议复现时保存板卡型号与修订号、固件及驱动版本、GUI 或 BrainFlow 版本、接收器及缓冲设置、电极布局、参考和增益、实际采样率、记录及传输模式、数据缺失处理、事件同步方案与预处理参数。对时序敏感的任务应分别测量固定偏移、抖动与物理事件对齐误差，而非仅记录标称采样率。

本轮未下载硬件设计工程或原始实验数据、运行固件或独立复现实验。公开设计文件入口不等于已经审查实际生产批次的全部电路。

## 关键文献与资料

核验日期：2026-12-07。官方文档的核验年份表示访问年份，非首次发表年份。厂商资料支持产品结构及公开接口，论文支持具体实验结果；不互相替代。

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| (OpenBCI, 核验于2026, Hardware & Software) | OpenBCI. Hardware & Software | 官方 FAQ，动态页面 | [官方文档](https://docs.openbci.com/FAQ/HardFAQ/) | 开发方技术说明 | 三种采集板的通道、无线采样率、外部设备兼容性；非独立测量 |
| (OpenBCI, 核验于2026, Cyton Specs) | OpenBCI. Cyton Specs | 官方硬件文档，含 V3 设计说明 | [官方文档](https://docs.openbci.com/Cyton/CytonSpecs/) | 开发方硬件规格 | Cyton Board、USB Dongle、Daisy Module；未确认所有硬件修订一致 |
| (OpenBCI, 核验于2026, Ganglion Specs) | OpenBCI. Ganglion Specs | 官方硬件文档，动态页面 | [官方文档](https://docs.openbci.com/Ganglion/GanglionSpecs/) | 开发方硬件规格 | 模拟前端、通信、加速度与存储；供电范围与商品页有差异 |
| (OpenBCI, 核验于2026, Ganglion Product) | OpenBCI. Ganglion Board (4-channels) | 官方产品页，动态页面 | [产品页](https://shop.openbci.com/products/ganglion-board) | 厂商产品说明 | 电源、低频滤波及存储说明；未确认所指硬件修订 |
| (OpenBCI, 核验于2026, Cyton Data Format) | OpenBCI. Cyton Data Format | 官方通信规范，动态页面 | [官方文档](https://docs.openbci.com/Cyton/CytonDataFormat/) | 开发方技术文档 | Scale Factor、16 Channel Data with Cyton+Daisy；无线输出与板内采集区别 |
| (OpenBCI, 核验于2026, Ganglion Data Format) | OpenBCI. Ganglion Data Format | 官方通信规范，动态页面 | [官方文档](https://docs.openbci.com/Ganglion/GanglionDataFormat/) | 开发方技术文档 | Binary Format、Sample Transmission、Packet ID Cheat Sheet；压缩及包格式，边界编号有待核对 |
| (OpenBCI, 核验于2026, Cyton SDK) | OpenBCI. Cyton Board SDK | 官方接口文档，动态页面 | [官方文档](https://docs.openbci.com/Cyton/CytonSDK/) | 开发方技术文档 | Channel Setting Commands；通道、输入、增益及参考设置 |
| (OpenBCI, 核验于2026, GUI) | OpenBCI. The OpenBCI GUI | 官方软件文档，动态页面 | [官方文档](https://docs.openbci.com/Software/OpenBCISoftware/GUIDocs/) | 开发方技术文档 | BrainFlow Java Library、Access Recorded Data；GUI v5 起的通信及记录功能，未核验最新发布号 |
| (OpenBCI, 核验于2026, Liability Policy) | OpenBCI. Liability Policy | 官方责任政策，动态页面 | [官方政策](https://docs.openbci.com/FAQ/Liability/) | 厂商正式政策 | 非医疗诊断定位；不是监管机构的许可结论 |
| (OpenBCI, 核验于2026, Shop Boards) | OpenBCI. OpenBCI Products – Boards | 官方商品目录，动态页面 | [目录](https://shop.openbci.com/collections/openbci-products/boards) | 厂商商业目录 | 三种经典配置的商品记录，不保证库存及交付 |
| (Frey, 2016, PhyCS) | Frey J. Comparison of an Open-hardware Electroencephalography Amplifier with Medical Grade Device in Brain-computer Interface Applications | Proceedings of the 3rd International Conference on Physiological Computing Systems, pp. 105–114, 2016 | [DOI](https://doi.org/10.5220/0005954501050114)；[出版记录](https://www.scitepress.org/PublishedPapers/2016/59545/)；[作者预印本摘要](https://arxiv.org/abs/1606.02438) | 原始会议研究；核验出版信息与摘要 | 早期 OpenBCI 对照及 P300、认知负荷任务；未全面核验全文，不补写精确性能值 |
| (Knierim et al., 2023, Sensors) | Knierim MT, Bleichner MG, Reali P. A Systematic Comparison of High-End and Low-Cost EEG Amplifiers for Concealed, Around-the-Ear EEG Recordings | Sensors, 23(9), 4559, 2023-05-08 | [DOI](https://doi.org/10.3390/s23094559)；[PMC 全文](https://pmc.ncbi.nlm.nih.gov/articles/PMC10181552/) | 原始台架及人体比较研究；核验摘要及方法、结果相关段落 | §3–5、Fig. 7；时序配置与误差、耳周 EEG；非全部设备及任务的性能保证 |
| (D’Amico & de Sa, 2026, Sensors) | D’Amico A, de Sa VR. Comparing Simultaneous Scalp EEG Recordings from the OpenBCI Cyton and Brain Products BrainAmp | Sensors, 26(4), 1153, 2026-02-11 | [DOI](https://doi.org/10.3390/s26041153)；[PMC 全文](https://pmc.ncbi.nlm.nih.gov/articles/PMC12944456/) | 原始人体同步比较研究；核验摘要及方法、限制相关段落 | §2、§4.1；多类 ERP 信号相似性、同步失败及后处理限制；小样本，非临床等效性验证 |
