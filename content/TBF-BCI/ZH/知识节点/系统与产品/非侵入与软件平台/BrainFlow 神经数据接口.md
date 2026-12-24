---
publish: true
type: system
title: "BrainFlow 神经数据接口"
description: "BrainFlow 是面向生物信号采集、解析与分析的开源软件库，通过统一设备接口、标准化数据访问及独立的信号处理和模型推理模块支持脑机接口应用开发。"
aliases:
  - BrainFlow
review_status: needs_review
agent: GPT-6.2
---

# BrainFlow 神经数据接口

> **一句话介绍：** BrainFlow 是面向脑电（Electroencephalography, EEG）、肌电（Electromyography, EMG）、心电（Electrocardiography, ECG）等生物信号的开源软件开发工具包（Software Development Kit, SDK），通过统一的设备访问接口及可独立使用的信号处理、模型推理模块，支持脑机接口（Brain–Computer Interface, BCI）和其他生物传感应用的开发。(BrainFlow, 5.24.0, PyPI; BrainFlow, 核验于2026, User API)

## 快速理解

使用 BrainFlow 的研究程序可以选择受支持的采集设备，建立连接，读取连续数据，再根据设备提供的元数据确定脑电通道、采样率及时间戳所在的数据行。程序既可以使用 BrainFlow 内置的滤波、特征提取和模型接口，也可以将数据交给自行实现的分析程序。(BrainFlow, 核验于2026, User API; BrainFlow, 核验于2026, Data Format)

BrainFlow 的核心职责是软件层面的数据访问与处理，而不是直接测量神经活动。电极、放大器及模数转换器属于外部采集设备；具体实验范式、控制决策和反馈装置通常由上层应用实现。BrainFlow 也能在没有实体采集设备时提供合成数据或回放既有记录，用于开发和测试。(BrainFlow, 5.24.0, PyPI; BrainFlow, 核验于2026, Supported Boards)

## 系统身份与设计目标

- **正式名称：** BrainFlow。“神经数据接口”为本知识节点采用的中文描述性名称，并非已核实的官方产品全称。
- **开发主体：** BrainFlow 开源项目（GitHub 组织 `brainflow-dev`）。官方许可证署名 Andrey Parfenov，版权年份为 2018 年；PyPI 发布页亦列其为作者。该版权年份不等于经过核验的首次公开发布日期。
- **设计目标：** 通过共同的应用程序编程接口（Application Programming Interface, API）减少上层软件对具体设备实现的依赖，并向不同编程语言提供可复用的采集及分析功能。
- **适用对象：** 神经工程研究人员、生物传感应用开发者及需要接入受支持设备的软件团队。
- **系统边界：** 本节点描述 BrainFlow 软件库这一具名工程系统，不将特定脑电头戴设备、外部通信协议、完整闭环 BCI 或由其开发的应用视为 BrainFlow 自身的固定组成。

以上身份与设计目标依据官方项目发布说明、许可证及 API 文档。(BrainFlow, 5.24.0, PyPI; BrainFlow, 2018, MIT License; BrainFlow, 核验于2026, User API)

### 版本范围

资料核验日期为 2026-12-07。本轮取得的 Python 软件包索引（Python Package Index, PyPI）页面列出 5.24.0，发布于 2026-11-08；可见的 GitHub Releases 页面则仍将 5.23.0 标为 Latest，发布记录显示 9 月 26 日。二者属于不同分发渠道的可见记录，不据此认定所有语言绑定均已同步至 5.24.0。(BrainFlow, 5.24.0, PyPI; BrainFlow, 5.23.0, Releases)

正文中的通用 API 与设备说明依据本轮访问的 `stable` 在线技术文档。该文档是可更新的入口，本轮未确认其完整内容对应 5.24.0 的固定源代码快照，故以下接口说明不作为该发布号全部功能的逐项证明。历史应用分别保留研究实际报告的 4.9.0 和开发方演示使用的 5.23.0。

## 系统架构与关键组成

### 软件架构

BrainFlow 的底层采集和分析实现主要使用 C/C++，不同语言的绑定（Language Bindings）调用底层实现。官方 User API 将用户接口分为三个可以独立使用的模块：`BoardShim`、`DataFilter` 和 `MLModel`。用户可以只使用其中一个模块，不必把三者连接成固定处理流程。(BrainFlow, 5.24.0, PyPI; BrainFlow, 核验于2026, User API)

| 模块或规格 | 功能／参数及单位 | 对应版本与条件 | 来源 |
| --- | --- | --- | --- |
| 设备访问接口 `BoardShim` | 设备选择、会话管理、数据流读取、事件标记和元数据查询；底层对应 `BoardController` | stable API；设备能力不同 | (BrainFlow, 核验于2026, User API) |
| 数据处理接口 `DataFilter` | 数字滤波、频谱估计、频带功率、独立成分分析及文件读写；底层对应 `DataHandler` | stable API；各算法有独立输入要求 | (BrainFlow, 核验于2026, User API) |
| 模型接口 `MLModel` | 初始化所选模型、输入特征并计算指标、释放模型资源；底层对应 `MLModule` | stable API；并非完整的通用 BCI 解码训练系统 | (BrainFlow, 核验于2026, User API) |
| 设备标识 `BoardIds` | 选择具体设备或虚拟数据源 | 设备列表随版本变化 | (BrainFlow, 核验于2026, Supported Boards) |
| 连接参数 `BrainFlowInputParams` | 保存串口、网络地址等特定连接条件 | 取决于具体设备及连接方式 | (BrainFlow, 核验于2026, Supported Boards) |

例如，官方示例将 `DataFilter` 提取的频带特征传给 `MLModel` 的 `RESTFULNESS` 指标模型。该示例说明 API 的调用方式，不足以证明输出指标能够有效测量真实心理状态或具有临床诊断效度。(BrainFlow, 核验于2026, Code Samples)

### 神经接口与设备适配

BrainFlow 不是固定的侵入式或非侵入式神经接口。它所接收的信号种类、记录位置、参考方式、通道布局及采样能力，由外部设备与实验配置决定。

官方设备文档区分实体设备和软件数据源。例如，OpenBCI Cyton Daisy 通过 `CYTON_DAISY_BOARD` 与串口参数选择；网络连接型设备则可能需要 IP 地址和端口。官方还提供以下三类不需要直接连接真实采集设备的数据源。(BrainFlow, 核验于2026, Supported Boards)

| 软件数据源 | 数据来源及功能 |
| --- | --- |
| `SYNTHETIC_BOARD` | 软件生成测试信号，便于在没有实体设备时开发 |
| `PLAYBACK_FILE_BOARD` | 回放此前使用 BrainFlow 保存的数据；需指定原设备类型和文件 |
| `STREAMING_BOARD` | 接收由 BrainFlow 数据提供端发送的网络数据流；需配置对应设备标识和网络参数 |

三种数据源的语义不同：合成数据不是实测人体信号；回放不能验证当下硬件连接；网络接收不能替代物理采样精度的测试。官方设备列表中的兼容性声明也不等于对每一种硬件、操作系统及固件组合完成了独立测试。(BrainFlow, 核验于2026, Supported Boards)

### 扩展与开发环境

官方开发文档要求新增设备实现相应设备类、登记设备标识与数据布局，并接入构建配置；项目使用持续集成（Continuous Integration, CI）及设备模拟器支持开发测试。上述内容是开发流程说明，不代表每一设备实现均已通过真实硬件测试。(BrainFlow, 核验于2026, BrainFlow Dev)

## 数据与控制流程

### 采集过程

典型 Python 调用关系如下，具体参数须根据设备和语言绑定确定：

1. 使用设备标识与连接参数构造 `BoardShim` 对象。
2. 调用 `prepare_session()` 建立采集会话。
3. 调用 `start_stream()` 开始接收数据；采集线程将数据存入环形缓冲区（Ring Buffer）。
4. 根据应用需要读取数据、调用分析模块或插入软件事件标记。
5. 使用 `stop_stream()` 结束数据流，使用 `release_session()` 释放会话资源。

读取方法具有不同的数据保留语义：

| 方法 | 返回内容及缓冲区行为 |
| --- | --- |
| `get_current_board_data(N)` | 获取最近不超过 $N$ 个数据包；保留缓冲区内的数据，连续调用可能得到重叠时间窗 |
| `get_board_data(N)` | 读取至多 $N$ 个数据包，并移除已读取部分；省略数量时读取当前可用数据 |
| `get_board_data_count()` | 查询缓冲区中的数据包数量 |
| `get_board_sampling_rate()` | 查询已经准备好的会话所使用的实际采样率 |

以上依据 stable 版 Python API Reference 中的 `BoardShim` 说明。读取方法的区别影响滑动窗口分析、连续存储和重复数据处理，不宜互换使用。(BrainFlow, 核验于2026, User API)

### 数据布局、单位与时间戳

`BoardShim` 返回二维双精度数据数组。在 Python 接口中可记为 $X \in \mathbb{R}^{R\times N}$，其中 $R$ 是数据行数，$N$ 是所返回的数据包数。行可以表示生理信号通道、加速度、时间戳或其他设备元数据；列对应连续数据包。$R$ 不应直接解释为脑电电极数量。

| 数据项 | 数据格式及解释边界 |
| --- | --- |
| 生理电信号 | 官方文档说明 EXG 类通道在可行时采用微伏（µV）；具体设备的实际单位仍需查证 |
| 时间戳 | Unix 时间戳，以秒表示；文档描述微秒级精度，但部分设备使用计算机接收数据包时的时间 |
| 通道索引 | 通过 `get_eeg_channels()`、`get_timestamp_channel()` 等方法获得设备相应数据行 |
| 数据预设（Preset） | `DEFAULT_PRESET`、`AUXILIARY_PRESET`、`ANCILLARY_PRESET`；各自具有采样率、时间戳和数据包标识，是否存在取决于设备 |

来源：官方 Data Format Description 的 Units of Measure、BrainFlow Presets 和 Generic Format Description。(BrainFlow, 核验于2026, Data Format)

**时间戳的数值分辨能力不等于时间同步准确度。** 若时间戳在主机收到数据时生成，传输过程的延迟和波动可能进入时间记录。不同预设的采样频率也可以不同，不能仅按数组列索引认定两种信号已经同步。(BrainFlow, 核验于2026, Data Format)

### 处理、输出和反馈

BrainFlow 数据可以送入 `DataFilter` 做滤波和特征计算，也可以由上层程序独立处理。`MLModel` 是可选的模型接口；上层应用可以直接使用特征、实现自己的解码模型或决定反馈方式。软件事件可通过 `insert_marker()` 插入数据流，文件及网络输出可通过相应 streamer 配置实现。(BrainFlow, 核验于2026, User API; BrainFlow, 核验于2026, Supported Boards)

事件标记写入数据流不构成物理刺激呈现时刻的测量证据。对于事件相关电位（Event-Related Potential, ERP）等时序敏感任务，需另行验证刺激、采集和事件记录之间的时间关系。BrainFlow 本身不规定完整的实验任务或必然形成生理反馈闭环；是否存在反馈、神经刺激或执行器控制取决于具体集成应用。

## 实际验证与系统性能

### 1. 多人脑电同步采集研究（2025）

Viriyopase 与 Narajeenron 在跨专业虚拟模拟教育研究中使用 BrainFlow 4.9.0 接收 OpenBCI 设备数据。这项工作提供了由外部研究者实际使用软件库的证据，而非专门的 BrainFlow 基准性能测试。

| 项目 | 研究报告的配置或结果 |
| --- | --- |
| 研究规模 | 计划并完成 30 场六人模拟任务，90 人参与，其中 85 人纳入分析 |
| 记录方式 | 同时记录参与者头皮脑电；每人配置 15 个湿电极记录位置 |
| 采样率 | 125 Hz |
| 软件与传输 | BrainFlow 4.9.0 接收设备数据；研究者自行开发 C# 软件并经 Lab Streaming Layer（LSL）1.15.2 转发 |
| 分块和时间记录 | 每秒 125 个样本为一组，研究程序在参与者计算机端赋予 Unix 时间戳 |
| 实际结果 | 20 场任务具有六个角色的完整脑电记录；其余记录完整程度不同 |

来源：论文 Methods（EEG Signals）及 Results（Demographic）相关段落。(Viriyopase & Narajeenron, 2025, JMIR Med Educ)

该研究表明 BrainFlow 可以参与多人连续 EEG 采集，但完整系统还依赖外部硬件、C# 软件、网络和同步处理。不能把 20 场完整记录的结果解释为 BrainFlow 的数据包成功率，也不能将其脑间同步分析的统计结果视为 BrainFlow 解码准确率。论文 Discussion 还指出无线连接与传输时序有进一步改进空间。本轮未取得附录中的全部采集质量测试细节，不引用未核验的同步误差或丢包指标。(Viriyopase & Narajeenron, 2025, JMIR Med Educ)

### 2. Android 真实设备运行演示（2026）

BrainFlow 项目公开的 `BrainFlowAndroidTest` 仓库记录了 2026-09-26 的实机运行：使用 BrainFlow 5.23.0、Android 15 的 Samsung Galaxy S23 Ultra 与 Muse S Athena 头戴设备，在约 114 秒的记录检查点累计接收 29,392 个脑电样本，脑电及加速度的标示采样率分别为 256 Hz 与 52 Hz；演示应用还显示了五个频带功率的变化，并报告正常结束采集及释放会话。(BrainFlow, 5.23.0, Android Demo)

这属于开发方公开的指定组合功能验证，而非独立同行评审测试。文档未给出足以计算精确丢包率的采集起止时间和预期样本总数，因此不根据 114 秒与样本数量推算丢包率，也不将演示中的频带曲线视为临床效度证据。本轮未运行该演示或检查其原始采集文件。

### 性能证据的边界

以上案例可支持指定设备与软件组合的数据采集和处理功能。BrainFlow 没有由本轮核验资料支持的统一端到端延迟上限、全设备同步误差、最大可处理通道数或通用解码准确率。不同硬件、缓冲区配置和任务算法下的性能需要分别测量。这里的“尚未核验”不代表相关研究不存在。

## 应用与转化状态

BrainFlow 当前具有可公开取得的软件发行包、开放源代码项目及面向开发者的技术文档。Python 软件包元数据及官方许可证将其核心项目定位为采用 MIT 许可证的开源 SDK。(BrainFlow, 5.24.0, PyPI; BrainFlow, 2018, MIT License)

已核验的实际使用包括上述多人 EEG 研究与移动端生物信号显示演示。官方提供的合成、回放、网络数据源还支持无硬件开发和记录数据处理；这些属于已公开的接口功能，不等于特定临床应用已完成验证。(Viriyopase & Narajeenron, 2025, JMIR Med Educ; BrainFlow, 5.23.0, Android Demo; BrainFlow, 核验于2026, Supported Boards)

本节点不将开源软件可下载、设备接入或人体实验等同于医疗器械监管许可、临床有效性或商业部署。未针对使用 BrainFlow 的具体医疗产品、适应证及地区开展监管核验，不作相关状态判断。

## 安全性、可靠性与适用限制

| 方面 | 已知条件及使用限制 |
| --- | --- |
| 设备可移植性 | 统一 API 不会消除采样率、通道布局、连接方式和固件的差异；更换设备后仍需重新检查相关配置。(BrainFlow, 核验于2026, Supported Boards; BrainFlow, 核验于2026, Data Format) |
| 记录时间与同步 | 主机侧时间戳可能包含数据传输时间影响；多设备或多预设同步需要独立验证。(BrainFlow, 核验于2026, Data Format) |
| 数据读取及异常 | 缓冲区读取语义不同；API 定义了端口打开失败、设备未就绪、采集线程异常等错误。应用需要处理异常退出、采集停止和资源释放。(BrainFlow, 核验于2026, User API) |
| 设备配置 | `config_board()` 等接口可以向具体设备发送命令；官方要求谨慎使用，并区分设备配置与采集会话控制。(BrainFlow, 核验于2026, User API) |
| 实验有效性 | 合成信号可用于开发，但不能替代真实生理信号、伪迹及受试者差异条件下的验证。(BrainFlow, 核验于2026, Supported Boards) |
| 模型输出 | 官方指标示例可以支持接口可用性理解，但不足以单独支持心理状态推断的准确性、泛化能力或医学意义。(BrainFlow, 核验于2026, Code Samples) |

安全评估应针对最终集成系统开展：包括人体连接设备的电气安全、可能的执行器失效、数据保存与访问权限以及通信保密性。上述为依据软件功能边界提出的使用要求，不是本轮观察到的不良事件或已证实的安全漏洞。

MIT 许可证包含无担保条款；本轮未核验独立网络安全审计、医疗软件安全认证、统一的长期稳定性试验或系统性人体不良事件报告。许可证、公开源代码及软件正常运行均不能单独证明人体使用安全。(BrainFlow, 2018, MIT License)

## 版本演进与复现资料

### 可核验的版本记录

| 版本或时间 | 内容 | 证据边界 |
| --- | --- | --- |
| 4.9.0 | 2025 年发表的多人脑电研究明确报告该版本 | 论文发表年份不是该软件版本发布日期。(Viriyopase & Narajeenron, 2025, JMIR Med Educ) |
| 5.23.0 | GitHub 可见发布记录列出 iOS SDK 集成文档相关更新；Android 演示明确使用这一版本 | 不将说明文档更新等同于所有设备已完成实机验证。(BrainFlow, 5.23.0, Releases; BrainFlow, 5.23.0, Android Demo) |
| 5.24.0 | PyPI 页面记录 2026-11-08 的 Python 包发布 | 未取得该版本对应的完整 GitHub 固定源码快照；不推定全部语言绑定同步。(BrainFlow, 5.24.0, PyPI) |

### 复现入口

- [官方源代码与发行包](https://github.com/brainflow-dev/brainflow/releases)：获取版本记录与公开软件资源。
- [Python 5.24.0 发布页](https://pypi.org/project/brainflow/5.24.0/)：核对 Python 包版本及分发文件。
- [官方 API 文档](https://brainflow.readthedocs.io/en/stable/UserAPI.html)：查询接口、参数、返回值与错误状态。
- [官方设备文档](https://brainflow.readthedocs.io/en/stable/SupportedBoards.html)：核对设备标识、连接参数和虚拟数据源。
- [官方示例](https://brainflow.readthedocs.io/en/stable/Examples.html)：包含合成数据采集与信号处理调用示范。
- [Android 演示项目](https://github.com/brainflow-dev/BrainFlowAndroidTest)：查看指定移动端组合的构建及实机验证说明。

建议复现研究时保留 BrainFlow 版本及源码修订号、编程语言与运行环境、设备型号及固件、连接参数、通道与参考设置、实际采样率、预设、缓冲区容量、数据读取方式、时间同步方案和后续处理参数。上述记录用于辨别配置差异，不构成已执行的复现实验。

## 关键文献与资料

在线资料均核验于 2026-12-07。`stable` 文档属于动态更新资料；引注中的核验年份为访问年份而非首次发布时间。开发方说明用于支持软件能力及配置，独立研究用于支持实际应用事实，两者不互相替代。

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| (BrainFlow, 5.24.0, PyPI) | BrainFlow / Andrey Parfenov. brainflow 5.24.0 | PyPI，2026-11-08 | [固定版本页](https://pypi.org/project/brainflow/5.24.0/) | 官方包发布元数据及项目说明 | 软件定位、C/C++ 实现、版本及许可描述；不证明所有绑定或设备性能 |
| (BrainFlow, 2018, MIT License) | Andrey Parfenov / BrainFlow. MIT License | 官方许可证；版权年份 2018 | [许可证](https://brainflow.readthedocs.io/en/stable/License.html) | 正式许可文本 | 开源许可及无担保条款；版权年份不等于首次发布日 |
| (BrainFlow, 核验于2026, User API) | BrainFlow. User API | 官方 stable 在线技术文档 | [API 文档](https://brainflow.readthedocs.io/en/stable/UserAPI.html) | 开发方正式技术文档 | 三模块、Python API Reference、会话管理、缓冲区读取和错误码；未锁定完整源码版本 |
| (BrainFlow, 核验于2026, Data Format) | BrainFlow. Data Format Description | 官方 stable 在线技术文档 | [数据格式](https://brainflow.readthedocs.io/en/stable/DataFormatDesc.html) | 开发方正式技术文档 | Units of Measure、BrainFlow Presets、Generic Format Description；时间戳精度不等于同步准确度 |
| (BrainFlow, 核验于2026, Supported Boards) | BrainFlow. Supported Boards | 官方 stable 在线设备文档 | [设备文档](https://brainflow.readthedocs.io/en/stable/SupportedBoards.html) | 开发方正式技术文档 | BrainFlow Dummy Boards、Cyton Daisy 等章节；设备兼容性随平台与版本变化 |
| (BrainFlow, 核验于2026, Code Samples) | BrainFlow. Code Samples | 官方 stable 在线示例 | [示例](https://brainflow.readthedocs.io/en/stable/Examples.html) | 开发方代码示例 | Typescript EEG Metrics 等示例；调用方法不等同模型效度 |
| (BrainFlow, 核验于2026, BrainFlow Dev) | BrainFlow. BrainFlow Dev | 官方 stable 开发文档 | [开发文档](https://brainflow.readthedocs.io/en/stable/BrainFlowDev.html) | 开发方正式技术文档 | CI and tests、Instructions to add new boards；不证明全部真实硬件测试通过 |
| (BrainFlow, 5.23.0, Releases) | BrainFlow. 5.23.0 release | GitHub Releases；可见发布记录短提交号 `7994b54` | [发行记录](https://github.com/brainflow-dev/brainflow/releases) | 官方版本发布记录 | 5.23.0 文档与发布信息；与本轮 PyPI 可见版本不同 |
| (Viriyopase & Narajeenron, 2025, JMIR Med Educ) | Viriyopase A, Narajeenron K. 2025. Correlation Between Electroencephalogram Brain-to-Brain Synchronization and Team Strategies and Tools to Enhance Performance and Patient Safety Scores During Online Hexad Virtual Simulation-Based Interprofessional Education: Cross-Sectional Correlational Study | JMIR Medical Education, 11, e69725；2025-10-20 | [DOI](https://doi.org/10.2196/69725)；[全文](https://mededu.jmir.org/2025/1/e69725/) | 同行评审原始人体研究；核验摘要及全文 Methods、Results、Discussion 相关段落 | 实际使用 BrainFlow 4.9.0、采集配置及完整记录情况；非软件性能基准测试，未核验全部附录 |
| (BrainFlow, 5.23.0, Android Demo) | BrainFlow. BrainFlowAndroidTest, README | GitHub；记录 2026-09-26 实机测试；内含 BrainFlow 5.23.0，提交号 `7994b54b4ee23898456d96446dc7e51ebfa18840` | [项目 README](https://github.com/brainflow-dev/BrainFlowAndroidTest/blob/master/README.md) | 开发方演示及自报运行验证 | Current state、App data flow；指定手机与头戴设备，非独立性能测试 |
