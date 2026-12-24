---
publish: true
type: system
title: "EMOTIV 脑电采集平台"
description: "EMOTIV 的可穿戴脑电采集软硬件体系，涵盖固定电极头戴设备、可配置电极帽、Cortex 数据访问接口及记录和脑机接口应用。"
aliases: []
review_status: needs_review
agent: GPT-6.2
---

# EMOTIV 脑电采集平台

> **一句话介绍：** EMOTIV 脑电采集平台是由 EMOTIV 开发的非侵入式可穿戴脑电（Electroencephalography, EEG）软硬件体系，通过无线头戴设备、Cortex 应用程序编程接口（Application Programming Interface, API）及记录软件支持神经科学研究、个人使用及脑机接口（Brain–Computer Interface, BCI）应用开发。(EMOTIV, 核验于2026, Homepage; EMOTIV, 核验于2026, Cortex Getting Started)

## 快速理解

研究者根据任务选择 INSIGHT 2、EPOC X 或 FLEX 2.0，通过无线连接访问 EEG、运动传感器数据、信号质量及软件计算结果。固定电极设备和可配置电极帽具有不同的空间覆盖。平台输出可分为设备测量数据、计算所得频带功率、模型推断的状态及命令；后两者不能直接当作情绪、意图或疾病的客观真值。原始 EEG 的访问取决于型号及授权。(EMOTIV, 核验于2026, Data Subscription; EMOTIV, 核验于2026, Data Sample Object)

## 系统身份与设计目标

开发主体为 EMOTIV。节点标题是产品体系的描述性名称，而非单一型号。平台面向便携式记录、实验室外研究、个人使用及自定义 BCI 开发。本节点主要讨论 INSIGHT 2、EPOC X、FLEX 2.0 及 Cortex，并记录早期 EPOC 与 EPOC Flex 的实验验证。官方目录还列有 MN8 耳道式设备，本轮不完整展开。(EMOTIV, 核验于2026, Homepage; EMOTIV, 核验于2026, Cortex Getting Started)

资料核验日期为 2026-12-07。动态手册未锁定源码提交，未取得全部硬件修订、固件及 Cortex 最新安装包版本。历史研究不自动适用于现行型号。

## 系统架构与关键组成

| 模块或规格 | 功能／参数及单位 | 对应版本与条件 | 来源 |
| --- | --- | --- | --- |
| INSIGHT 2 | 5 EEG 通道：AF3、AF4、T7、T8、Pz；另有 CMS/DRL 电极 | 固定布局，左乳突参考区域 | (EMOTIV, 核验于2026, Insight 2 Specs) |
| INSIGHT 2 | 128 SPS；内部 2048 Hz；16 bit；0.128 µV/LSB | 半干聚合物电极，蓝牙 5.0，标称续航最高 20 h | (EMOTIV, 核验于2026, Insight 2 Specs) |
| EPOC X | 14 EEG 通道；128/256 SPS；内部 2048 Hz；单 ADC 顺序采样 | 依连接与设置 | (EMOTIV, 核验于2026, EPOC X Specs) |
| EPOC X | 14/16 bit 输出；14 bit 模式 0.51 µV/LSB | 盐水湿润毡垫 Ag/AgCl 电极 | (EMOTIV, 核验于2026, EPOC X Specs) |
| EPOC X | 专有 2.4 GHz 或 BLE；标称续航最高 9 h | USB 数据连接需 Extender | (EMOTIV, 核验于2026, EPOC X Specs) |
| 早期 EPOC Flex | 32 通道；128 SPS；内部 1024 Hz；单 ADC 顺序采样 | 历史手册，非 FLEX 2.0 | (EMOTIV, 核验于2026, EPOC Flex Specs) |
| 早期 EPOC Flex | 14 bit，0.51 µV/LSB；最大变化率 32.64 µV/sample | 旧版压缩传输限制 | (EMOTIV, 核验于2026, EPOC Flex Specs) |
| FLEX 2.0 | 32 通道；128/256 SPS；内部 2048 Hz；双 ADC 顺序采样 | 凝胶或盐水电极，BLE5 | (EMOTIV, 核验于2026, Flex 2 Specs) |
| FLEX 2.0 | 标称 16 bit 输出、0.51 µV/LSB；续航最高 6 h | 位数描述存在不一致，见下文 | (EMOTIV, 核验于2026, Flex 2 Specs) |

SPS 表示每秒样本数（Samples per Second），ADC 为模数转换器（Analog-to-Digital Converter），LSB 为最低有效位（Least Significant Bit）。内部采样率不是输出采样率，量化步长也不是有效测量精度。CMS/DRL 为 Common Mode Sense / Driven Right Leg，不计为额外独立 EEG 测量通道。

### 电极与信号规格

EPOC X 固定位置为 AF3、F7、F3、FC5、T7、P7、O1、O2、P8、T8、FC6、F4、F8、AF4。它与 INSIGHT 2 均无固定 C3/C4 通道，因此不能直接复用依赖中央区电极的运动想象配置。FLEX 2.0 可在手册所列标准位置集合中选择电极，但不是同时记录 72 通道。(EMOTIV, 核验于2026, Insight 2 Specs; EMOTIV, 核验于2026, EPOC X Specs; EMOTIV, 核验于2026, Flex 2 Specs)

| 手册信号规格 | INSIGHT 2 | EPOC X | 早期 Flex | FLEX 2.0 |
| --- | --- | --- | --- | --- |
| 带宽（Hz） | 0.5–45 | 0.2–45 | 0.2–45 | 0.2–45 |
| 耦合 | AC | AC | AC | AC |
| 数字滤波 | 五阶 sinc | 五阶 sinc | 五阶 sinc | 五阶 sinc |
| 工频处理 | 50/60 Hz 陷波 | 50/60 Hz 陷波 | 50/60 Hz 高衰减 | 50/60 Hz 陷波 |

来源：(EMOTIV, 核验于2026, Insight 2 Specs; EMOTIV, 核验于2026, EPOC X Specs; EMOTIV, 核验于2026, EPOC Flex Specs; EMOTIV, 核验于2026, Flex 2 Specs)。

官方比较页另列 EPOC X 频率响应 0.16–43 Hz、INSIGHT 2 为 0.5–43 Hz，未确认与手册带宽的统一截止频率定义。FLEX 2.0 手册同时列出 16 bit 输出、16 bit ADC、舍弃两个噪声底相关位及 0.51 µV/LSB；本轮不据此推断有效位数。API 原始 EEG 已经受到设备内置滤波等处理，不等同未经处理的电极电位。(EMOTIV, 核验于2026, Comparison; EMOTIV, 核验于2026, Flex 2 Specs)

### 软件组成

Cortex 管理设备、会话、授权及数据流；客户端通过 API 获取数据。EMOTIV PRO 提供研究记录功能；记录导出接口支持 EDF 或 CSV，具体数据类型受格式及记录许可限制。(EMOTIV, 核验于2026, Cortex Getting Started; EMOTIV, 核验于2026, Export Record)

## 数据与控制流程

```mermaid
flowchart TD
    E["Scalp electrodes"] --> A["ADC and digital filtering"]
    A --> W["Wireless transport"]
    W --> C["Cortex session"]
    C --> R["Authorized EEG stream"]
    C --> Q["Contact and signal quality"]
    C --> P["Computed band powers"]
    C --> M["Model-derived outputs"]
    R --> D["External BCI decoder"]
    D --> F["Optional application feedback"]
    M --> F
    C --> S["Recording and authorized export"]
```

图示依据设备手册及数据订阅文档，为功能级信息流，外部解码和反馈并非平台必需组成。(EMOTIV, 核验于2026, EPOC X Specs; EMOTIV, 核验于2026, Data Subscription; EMOTIV, 核验于2026, Export Record)

应用授权并建立设备会话后订阅数据流，根据返回的列名解析数据。会话关闭后订阅终止。(EMOTIV, 核验于2026, Subscribe; EMOTIV, 核验于2026, Data Subscription)

| 流名称 | 内容 | 输出频率 |
| --- | --- | --- |
| eeg | EEG，单位 µV | 128/256 Hz，依型号 |
| mot | 运动传感器 | 依型号与设置 |
| dev / eq | 设备状态、接触及 EEG 质量 | 2 Hz |
| pow | 频带功率估计 | 8 Hz |
| met | 模型性能指标 | 0.1 或 2 Hz |
| com | 心理命令分类结果 | 8 Hz |
| fac | 面部表情识别 | 32 Hz，依设备支持 |
| sys | 训练等系统事件 | 不固定 |

来源：(EMOTIV, 核验于2026, Data Subscription; EMOTIV, 核验于2026, Data Sample Object)。

pow 使用最近 2 s EEG，单位 µV²/Hz；频带为 theta 4–8 Hz、alpha 8–12 Hz、低 beta 12–16 Hz、高 beta 16–25 Hz、gamma 25–45 Hz。8 Hz 为更新频率，而非 EEG 采样率或独立估计频率。

原始 EEG 要求 eeg 许可范围及已激活会话。通用订阅文档称需付费许可，而设备专项开发指南说明 INSIGHT、MN8 可无额外费用获得全部数据流，EPOC X 和 EPOC Flex 则需高级 Developer API 许可访问原始 EEG。两份文档粒度不同；应依据实际账户、设备和版本核对权限。(EMOTIV, 核验于2026, Subscribe; EMOTIV, 核验于2026, Cortex Getting Started)

EEG 样本包含 COUNTER、INTERPOLATED、时间戳、接触质量及事件标记。INTERPOLATED=1 表示 Cortex 插值样本，不是直接接收的样本。连续输出不等于无线采集无丢失。Unix 时间戳也不能证明实际刺激与物理采样已同步。(EMOTIV, 核验于2026, Data Sample Object)

EPOC X 旧配置说明限制蓝牙 EEG 至 128 Hz，256 Hz 需专用接收器；不能将该限制推广至不同无线实现的 FLEX 2.0。(EMOTIV, 核验于2026, EPOC Configuration; EMOTIV, 核验于2026, Flex 2 Specs)

## 实际验证与系统性能

### 1. 早期 EPOC 的 P300 BCI 比较（2013）

9 名健康参与者使用 EPOC 和 ANT EEG 系统，在坐姿与跑步机恒速步行条件下完成 P300 BCI 实验。研究采用相同电极条件比较分类表现，报告 EPOC 表现显著较差，效应量中等至大。本轮核验正式摘要，未逐项复核完整分类分数及连接细节。结果不代表 EPOC X 或其他后续型号。(Duvinage et al., 2013, Biomed Eng Online)

### 2. EPOC Flex 盐水版同步验证（2020）

Williams 等将早期 EPOC Flex 盐水版与 Neuroscan Synamps2 同时记录，比较 16 通道 EEG，采用五种实验范式，每种分析包含 20 名参与者；部分被排除者由新参与者替换，不能将五种任务的样本数相加视为独立参与者数。

| 指标 | 研究报告结果 |
| --- | --- |
| 失匹配负波（MMN）峰值 | BF10 = 0.25 |
| P300 峰值 | BF10 = 0.26 |
| MMN/P300 波形组内相关系数（ICC） | >0.81 |
| N170 峰值 | BF10 = 35.88，支持设备差异 |
| N170 波形 ICC | P8：0.87–0.97；P7：0.52–0.84 |
| 15 Hz 稳态视觉诱发电位（SSVEP）信噪比 | Neuroscan 19.94；Flex 8.98；BF10 = 51764 |
| 15 Hz 响应信噪比 z 分数 | Neuroscan 12.47；Flex 11.22 |
| 静息 alpha 功率 | BF10 = 0.28（设备比较） |

来源：(Williams et al., 2020, PeerJ，Abstract、Methods)。

研究预设贝叶斯因子（Bayes Factor, BF10）低于 0.33 或高于 3 为支持相应模型的停止标准。BF10 不是 p 值，支持部分峰值相似不等于整个平台等效。两设备均检测到刺激频率的显著响应，但 Flex 信噪比较低；数值沿用原文，不改标为 dB。Table 3 的 P300 剔除试次数中位数为 Neuroscan 0、Flex 4.5，采用超过 ±150 µV 的剔除阈值。剔除数量不是无线丢包数。

第一作者的研究职位由大学与 EMOTIV 的产业合作资助，论文公开披露利益关系。因此该研究虽有科研对照，却不是完全无厂商关联的测试。本轮核验摘要及方法和结果段落，再次访问全文受限，未重新计算统计量。

### 证据边界

上述研究支持特定历史设备记录事件相关电位（Event-Related Potential, ERP）、静息脑电及 SSVEP 的可行性，同时保留分类表现与信噪比限制。本轮未取得现行型号统一的端到端延迟、长期丢包率、临床有效性或专有状态识别算法的通用准确率。

## 应用与转化状态

已有研究用途包括 P300 BCI、听觉与视觉 ERP、SSVEP 和静息脑电；厂商提供个人及应用开发工具。(Duvinage et al., 2013, Biomed Eng Online; Williams et al., 2020, PeerJ; EMOTIV, 核验于2026, Cortex Getting Started)

官方主页声明产品用于研究和个人使用，不作为欧盟 MDR 2017/745 定义下的医疗器械销售，不以疾病诊断或治疗为设计用途。该声明并非全球监管数据库的独立审查，本轮未核验各型号美国 FDA 等地区登记。(EMOTIV, 核验于2026, Homepage)

近期官方选型文章列出 EPOC X PRO：16 通道、24 bit、128/256 Hz，512 Hz 标为未来固件功能。本文不认定未来功能已实现，也未核验正式交付状态。(EMOTIV, 2026, EEG System Selection)

## 安全性、可靠性与适用限制

| 方面 | 证据及使用边界 |
| --- | --- |
| 固定布局 | 任务应与实际电极覆盖匹配。(EMOTIV, 核验于2026, Insight 2 Specs; EMOTIV, 核验于2026, EPOC X Specs) |
| 信号质量 | 历史 Flex 研究存在信噪比与试次质量差异。(Williams et al., 2020, PeerJ) |
| 分类性能 | 早期 EPOC 的 P300 任务表现低于参照设备。(Duvinage et al., 2013, Biomed Eng Online) |
| 无线完整性 | 应记录插值标识及计数器。(EMOTIV, 核验于2026, Data Sample Object) |
| 软件授权 | 数据访问及导出受许可限制。(EMOTIV, 核验于2026, Subscribe; EMOTIV, 核验于2026, Export Record) |
| 电极维护 | 盐水毡垫可能在长时间记录中干燥。(EMOTIV, 2026, EEG System Selection) |

人体研究应按实际说明书评估皮肤接触、清洁、供电及使用环境；外部执行器及闪烁刺激另需验证误输出、停止条件和人体安全。神经数据可能涉及敏感个人信息，应核验账户服务、传输、存储和删除条件。这些是工程建议，不是已观察到的产品事故。本轮未取得独立安全审计、长期不良事件统计及完整安全说明。

## 版本演进与复现资料

| 时间或版本 | 记录 | 边界 |
| --- | --- | --- |
| 2013 | 早期 EPOC P300 比较 | 非 EPOC X 验证 |
| 2019 及以前 INSIGHT | 14 bit、128 SPS | 与 INSIGHT 2 分开 |
| 2020 | 早期 Flex 盐水版验证 | 非 FLEX 2.0 验证 |
| INSIGHT 2 | 16 bit、标称最高 20 h | 所查手册规格 |
| FLEX 2.0 | 双 ADC、128/256 SPS | 不沿用旧版压缩规格 |
| 2026 | EPOC X PRO 新品说明 | 512 Hz 为未来功能 |

来源：(Duvinage et al., 2013, Biomed Eng Online; EMOTIV, 核验于2026, Insight Legacy Specs; Williams et al., 2020, PeerJ; EMOTIV, 核验于2026, Insight 2 Specs; EMOTIV, 核验于2026, Flex 2 Specs; EMOTIV, 2026, EEG System Selection)。

- [Cortex API](https://emotiv.gitbook.io/cortex-api)
- [2013 年比较研究](https://doi.org/10.1186/1475-925X-12-56)
- [2020 年同步验证](https://doi.org/10.7717/peerj.9713)
- [2020 年研究预注册](https://osf.io/b764p)：原文所列入口，未下载资料。

建议记录实际型号、固件、Cortex 版本及许可、连接、输出采样率及位数、通道位置及顺序、参考、电极材料、接触质量、插值标识、事件路径、物理时序及导出格式。专有状态指标需记录模型和训练配置。本轮未连接设备、购买许可、执行数据订阅、下载原始数据或独立复现实验。

## 关键文献与资料

核验日期：2026-12-07。动态文档核验年份不等于发表年份。

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| (EMOTIV, 核验于2026, Homepage) | EMOTIV. Official homepage | 官方主页 | [入口](https://www.emotiv.com/) | 厂商资料 | 产品与用途声明；非独立监管记录 |
| (EMOTIV, 核验于2026, Cortex Getting Started) | EMOTIV. Getting Started | Cortex API | [文档](https://emotiv.gitbook.io/cortex-api) | 开发方说明 | 接口授权及型号差异 |
| (EMOTIV, 核验于2026, Insight 2 Specs) | EMOTIV. Technical specifications | Insight 2 User Manual | [手册](https://emotiv.gitbook.io/insight-2-user-manual/introduction/technical-specifications) | 厂商规格 | 电极、采样、滤波、续航 |
| (EMOTIV, 核验于2026, Insight Legacy Specs) | EMOTIV. Technical Specifications | INSIGHT Manual，Pre-2019 / 2019 | [手册](https://emotiv.gitbook.io/insight-manual/introduction/technical-specifications) | 历史规格 | 旧型号输出位数 |
| (EMOTIV, 核验于2026, EPOC X Specs) | EMOTIV. Technical specifications | EPOC X User Manual | [手册](https://emotiv.gitbook.io/epoc-x-user-manual/introduction/technical-specifications) | 厂商规格 | 14 通道及采样配置 |
| (EMOTIV, 核验于2026, EPOC Flex Specs) | EMOTIV. Technical Specifications | EPOC Flex User Manual | [手册](https://emotiv.gitbook.io/epoc-flex-user-manual/epoc-flex/technical-spec) | 历史规格 | 压缩及变化率限制 |
| (EMOTIV, 核验于2026, Flex 2 Specs) | EMOTIV. Technical Specifications | FLEX 2.0 User Manual | [手册](https://emotiv.gitbook.io/flex-2.0-user-manual/introduction/technical-specifications) | 厂商规格 | 双 ADC、采样；位数表述不一致 |
| (EMOTIV, 核验于2026, Comparison) | EMOTIV. Compare Emotiv's Devices | 官方比较页 | [文档](https://www.emotiv.com/comparison) | 厂商资料 | 频率响应；与部分手册表述不同 |
| (EMOTIV, 核验于2026, Data Subscription) | EMOTIV. Data Subscription | Cortex API | [文档](https://emotiv.gitbook.io/cortex-api/data-subscription) | 技术文档 | 数据流及更新率 |
| (EMOTIV, 核验于2026, Subscribe) | EMOTIV. subscribe | Cortex API | [接口](https://emotiv.gitbook.io/cortex-api/data-subscription/subscribe) | 技术文档 | 许可、会话及列名 |
| (EMOTIV, 核验于2026, Data Sample Object) | EMOTIV. Data sample object | Cortex API | [文档](https://emotiv.gitbook.io/cortex-api/data-subscription/data-sample-object) | 技术文档 | 时间戳、插值、频带功率 |
| (EMOTIV, 核验于2026, Export Record) | EMOTIV. exportRecord | Cortex API | [接口](https://emotiv.gitbook.io/cortex-api/records/exportrecord) | 技术文档 | EDF/CSV 导出及授权 |
| (EMOTIV, 核验于2026, EPOC Configuration) | EMOTIV. EPOC+ and EPOC X configurations | EMOTIV App 手册 | [文档](https://emotiv.gitbook.io/cortex-manual/setting_up_your_eeg_device/epoc%2B-and-epocx-configurations) | 厂商配置说明 | 蓝牙采样限制；非所有型号 |
| (EMOTIV, 2026, EEG System Selection) | EMOTIV. How to Choose the Right EEG System for Your Research | 官方近期文章 | [文章](https://www.emotiv.com/blog/how-to-choose-the-right-eeg-system-for-your-research) | 厂商资料 | 电极维护及新品；未来功能未确认 |
| (Duvinage et al., 2013, Biomed Eng Online) | Duvinage M, Castermans T, Petieau M, Hoellinger T, Cheron G, Dutoit T. Performance of the Emotiv Epoc headset for P300-based applications | BioMedical Engineering OnLine, 12, 56 | [DOI](https://doi.org/10.1186/1475-925X-12-56)；[PubMed](https://pubmed.ncbi.nlm.nih.gov/23800158/) | 原始比较研究；摘要 | 9 人、两种条件及负面结果；未全面核验全文 |
| (Williams et al., 2020, PeerJ) | Williams NS, McArthur GM, de Wit B, Ibrahim G, Badcock NA. A validation of Emotiv EPOC Flex saline for EEG and ERP research | PeerJ, 8, e9713 | [DOI](https://doi.org/10.7717/peerj.9713)；[PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC7427545/) | 原始同步研究；摘要、方法及结果段落 | ERP、SSVEP、alpha 及剔除；产业合作资助，全文再次访问受限 |
