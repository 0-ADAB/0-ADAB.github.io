---
publish: true
type: system
title: "Precision Neuroscience Layer 7 接口系统"
description: "Precision Neuroscience 的高密度皮层表面微电极接口平台，涵盖研究配置、Layer 7-T 短期使用器械、术中功能定位及神经解码证据和长期植入开发边界。"
aliases:
  - "Layer 7 Cortical Interface"
  - "Layer 7"
review_status: needs_review
agent: GPT-6.2
---

# Precision Neuroscience Layer 7 接口系统

> **一句话介绍：** Layer 7 是 Precision Neuroscience 开发的模块化高密度皮层表面神经接口，利用柔性薄膜微电极阵列进行微尺度皮层脑电记录（micro-electrocorticography，μECoG）及刺激，已用于人体术中功能定位和神经解码研究；其中 Layer 7-T 获得美国短期皮层电极用途的 510(k) 上市许可。(Hettick et al., 2026, Nat Biomed Eng; FDA, 2025, K242618)

## 快速理解

Layer 7 将大量微型电极布置于贴合脑表面的薄膜上，而非将针状电极插入脑实质。阵列可连接外部采集及刺激设备，获取局部皮层电活动，并借助计算机进行功能定位或任务相关神经解码。其模块化设计允许在研究中组合多个阵列扩大覆盖范围。(Hettick et al., 2026, Nat Biomed Eng; FDA, 2025, K242618)

非穿透脑实质不等于无创：阵列仍需通过神经外科操作放置。理解本系统还必须区分已获许可的短期电极、包含解码软件的实验系统，以及拟实现长期辅助通信的未来完整植入系统。

## 系统身份与设计目标

| 项目 | 内容 |
| --- | --- |
| 开发主体 | Precision Neuroscience Corporation |
| 研究平台名称 | Layer 7 Cortical Interface |
| 已核验监管型号 | Layer 7-T；K242618 |
| 神经接口类别 | 高密度皮层表面微电极阵列，μECoG |
| 已验证研究任务 | 术中感觉运动及语言功能定位；短时言语和运动方向解码 |
| 长期开发目标 | 为严重运动或通信障碍人群提供辅助设备控制及通信 |
| 讨论范围 | 公开的研究平台、短期器械及相应人体实验，不将其混为同一固定配置 |
| 核验日期 | 2026-12-07 |

来源：(Hettick et al., 2026, Nat Biomed Eng; Konrad et al., 2025, J Neural Eng; Lehner et al., 2026, Neurosurg Focus; FDA, 2025, K242618; WVU Medicine, 2025, Extended Study)。

### 知识对象边界

- Layer 7 Cortical Interface 是神经接口研究平台名称；不同实验可采用不同电极布局及外部处理装置。
- Layer 7-T 是具有明确监管记录的皮层电极器械型号。其许可并不涵盖任意外部解码软件或长期辅助通信系统。
- 长期全植入 BCI 是开发方向；短期阵列记录、动物长期植入和术中解码均不能直接证明该目标已实现。

## 系统架构与关键组成

### 已获许可的 Layer 7-T

| 模块或规格 | 功能／参数及单位 | 对应版本与条件 | 来源 |
| --- | --- | --- | --- |
| 电极阵列 | 1,024 个铂接触点 | Layer 7-T | (FDA, 2025, K242618) |
| 薄膜结构 | 聚酰亚胺绝缘层、导电线路及背侧聚酰亚胺袋 | Layer 7-T | (FDA, 2025, K242618) |
| 定位辅助 | 金质显影标记与暂时使用的刚性不锈钢导引件 | Layer 7-T | (FDA, 2025, K242618) |
| 外部连接 | 配合记录、监测及刺激设备使用；无无线功能及内置软件 | Layer 7-T | (FDA, 2025, K242618) |
| 使用环境 | 专业医疗环境；一次性使用 | Layer 7-T | (FDA, 2025, K242618) |

FDA 公开文件将该型号描述为被动器械，依靠相连的获许可 EEG 系统供电。不能据此为其配置植入式电池、无线芯片或内置解码器。刺激功能需要外接相应设备；器械具备记录及刺激用途，不代表已经验证长期闭环感觉反馈。

### 研究系统与采集配置

| 模块或规格 | 功能／参数及单位 | 对应版本与条件 | 来源 |
| --- | --- | --- | --- |
| 研究阵列 | 单模块 1,024 通道；论文亦描述 529 通道模块 | 动物实验及早期研究平台，不统一归为 Layer 7-T | (Hettick et al., 2026, Nat Biomed Eng) |
| 电极尺寸 | 研究论文图示包含直径 50 μm 与 380 μm 的电极实例 | 特定研究布局，非所有接触点的统一尺寸 | (Hettick et al., 2026, Nat Biomed Eng) |
| 覆盖面积 | 约 1.5 cm² | 2026 年术中解码研究的单阵列 | (Lehner et al., 2026, Neurosurg Focus) |
| 神经采样 | 20 kHz | 同一术中解码研究 | (Lehner et al., 2026, Neurosurg Focus) |
| 多阵列扩展 | 四块各 1,024 电极的阵列，共 4,096 通道 | 2026 年中央沟定位单例研究；400 μm 电极间距 | (2026, PMID 42735699, 4096-channel mapping) |

物理接触点数、采集通道数、分析保留通道数及可独立解码的信息维度不能互换。未取得所有临床研究配置的完整外部放大器型号、量化位数、传输协议、实时延迟和功耗，故不补写统一参数。

### 植入方式与证据边界

研发论文描述经颅骨微切口（cranial micro-slit）向硬膜下放置柔性阵列的方式，并在猪模型和人体尸体标本中展示避免传统开颅的递送可行性。人体早期术中研究则依托已有神经外科手术暴露条件。(Hettick et al., 2026, Nat Biomed Eng)

因此，不能把动物或尸体标本中的微切口递送验证直接描述为已完成长期人体微创植入验证。Layer 7-T 的监管文件允许开放或钻孔手术放置，但具体临床方法仍受器械说明和医疗条件约束。(FDA, 2025, K242618)

## 数据与控制流程

### 皮层功能定位

以 Konrad 等的人体研究为例，研究者在标准术中功能定位过程中同步获取高密度皮层电活动，分析体感诱发电位的空间变化及言语相关活动，形成皮层功能分布信息。中央沟定位利用诱发电位相位反转；语言研究分析发音前的活动，并结合标准直接皮层刺激确认功能区域。(Konrad et al., 2025, J Neural Eng)

此流程的输出是定位信息，而非患者控制外部执行器的指令。

### 术中神经解码

Lehner 等使用术中任务数据训练言语和运动解码器。其功能关系可概括如下：

```mermaid
flowchart TD
    A["任务相关皮层活动"] --> B["Layer 7 表面微电极阵列"]
    B --> C["外部神经采集与预处理"]
    C --> D["任务数据与解码模型"]
    D --> E["言语分类或合成语音"]
    D --> F["二维光标方向分类"]
```

图为该研究摘要支持的功能级示意，并非原始电路图。言语与运动输出来自不同任务及参与者，不表示一个统一模型同时控制所有输出。(Lehner et al., 2026, Neurosurg Focus)

研究分别使用 Transformer 相关语音合成模型、卷积神经网络言语分类器及卷积循环神经网络运动方向分类器。完整特征窗、训练测试划分、在线反馈细节及延迟统计未取得，不自行补齐。尤其是摇杆任务的方向分类结果不能直接视为无残余运动的瘫痪患者独立光标控制性能。

## 实际验证与系统性能

### 早期工程与动物验证

Hettick 等的系统论文于 2025-10-02 在线发表，正式卷期为 2026 年 6 月。研究覆盖动物及尸体标本递送、皮层记录、局部刺激和人体术中试点。动物实验还包含 42 天植入后的组织学观察，作者报告与对照硬膜下电极区域相比未发现系统性组织结构差异；人体试点为五名神经外科患者。(Hettick et al., 2026, Nat Biomed Eng，Abstract、Fig. 2)

该论文存在开发方资助及多名作者与公司的雇佣、顾问或持股关系。动物组织学结果不能直接外推至人类多年植入安全性，五人术中试点也不能证明长期辅助功能。

### 2025：首次人体高分辨率功能定位

Konrad 等报告八名接受功能区附近脑肿瘤切除的患者，在标准术中定位期间参与短时微电极记录。四人接受全麻下体感诱发电位定位，另四人接受清醒语言定位。研究在预期中央沟区域观察到相位反转，并以约 0.4 mm 的空间尺度描述其轮廓；在经直接刺激确认的 Broca 区观察到发音前的 β 频段活动。(Konrad et al., 2025, J Neural Eng)

0.4 mm 是该研究的空间定位尺度，不是所有脑功能定位误差的上限。该研究未在本轮取得完整方法和逐患者统计，故不推定诊断敏感度、特异度或手术结局改善。

### 2026：术中实时神经解码

Lehner 等纳入四名年龄 23–43 岁的清醒肿瘤切除手术患者，三人参与摇杆中心向外运动任务，一人参与听觉提示下的言语重复任务。

| 指标 | 结果及条件 |
| --- | --- |
| 阵列数及记录通道 | 六块阵列，合计 6,144 通道 |
| 平均电极阻抗 | 各阵列平均值范围 1.21–1.99 MΩ |
| 分析保留通道 | 每阵列 954–990 个 |
| 言语分类 | 四词分类准确率 77.5% |
| [[TBF-BCI/ZH/知识节点/方法与技术/输出映射与辅助执行/实时语音合成\|实时语音合成]] | 约 20 分钟术中记录中能够区分发声与静默 |
| 运动分类 | 四方向分类准确率 78%–84% |
| 短时安全观察 | 四人未报告器械相关不良事件 |

来源：(Lehner et al., 2026, Neurosurg Focus，Abstract)。

这里的六块阵列是跨四人研究的累计配置，不能理解为一名患者同时记录 6,144 通道。四词分类准确率不是开放词汇语音识别率；四方向分类准确率也不是连续二维光标轨迹控制精度。上述结果限于论文摘要支持的范围，尚未复核全文的训练／测试口径和统计不确定性。

### 2026：4,096 通道中央沟定位

2026-10-21 发表的一项单例研究，在一名 56 岁男性右侧镰旁脑膜瘤切除术中部署四块 Layer 7 μECoG 阵列，考察高密度二维感觉运动反应采样与功能定位。(2026, PMID 42735699, 4096-channel mapping)

该配置证实多模块人体术中研究已被正式发表。4,096 是该单例的配置通道数，不代表全部通道均有可用信号、实现 4,096 个独立控制维度，亦不代表长期植入装置已经具备此容量。本轮仅取得摘要检索片段，未核验完整作者名单、DOI、定位统计及逐通道结果，故以 PMID 作为稳定入口，不填入未经确认的数值。

### 扩展术后监测

WVU Medicine 于 2025-11-21 报告其首项延长人体研究，研究对象原本即因其他疾病计划接受开颅手术。相较早期短时术中记录，研究可在术后恢复期间获取更长时间的神经活动。(WVU Medicine, 2025, Extended Study)

医院公告中的最长许可使用时限不等于该受试者实际植入时长。本轮未取得对应队列的完整记录时长、有效通道及不良事件报告。

不同论文可能涉及重叠患者或早期研究数据；本节点不将五人、八人、四人及单例直接相加为独立人体样本总数。

## 应用与转化状态

| 应用 | 已有证据及范围 |
| --- | --- |
| 术中功能定位 | 有人体感觉运动及语言定位研究，尚不能据此推断手术结局改善 |
| 短期皮层记录、监测及刺激 | Layer 7-T 有美国明确器械许可 |
| 神经解码 | 有短时术中运动方向、有限词汇言语分类及合成研究 |
| 长期辅助通信及设备控制 | 属于进一步开发方向；本轮未取得目标瘫痪人群长期独立使用的完整临床结果 |

来源：(Konrad et al., 2025, J Neural Eng; Lehner et al., 2026, Neurosurg Focus; FDA, 2025, K242618; WVU Medicine, 2025, Extended Study)。

### 美国监管许可

FDA 于 2025-03-30 对 Layer 7-T 作出实质等同决定，编号 K242618，分类为 II 类皮层电极，产品代码 GYC，法规编号 21 CFR 882.1310。申报所用对照器械为 Ad-Tech 硬膜下电极（K191186）。许可范围为配合相应设备，短期（不足 30 天）记录、监测和刺激脑表面电信号。(FDA, 2025, K242618)

厂商于 2025-04-17 发布该许可消息；公告日期与 FDA 决定日期不同。(Precision Neuroscience, 2025, Clearance Announcement)

不能将短期电极的 510(k) 许可视为慢性植入、全植入无线系统、言语恢复软件或长期居家辅助控制的整体上市授权。本轮未取得上述完整 BCI 的专属上市许可文件。

### 研究网络进展

厂商于 2026-10-29 公告在阿布扎比扩展首个美国境外临床研究站点。该公告说明研究合作扩展，不证明境外商业许可或疗效已经获得验证。(Precision Neuroscience, 2026, International Site)

本轮未完成各研究的 ClinicalTrials.gov 登记编号、当前招募状态、主要终点和计划样本数核验，不自行补写。动态资料截至 2026-12-07。

## 安全性、可靠性与适用限制

- **手术与组织接触：** 非穿透阵列可避免针状电极插入脑实质，但仍涉及外科放置及取出；动物可逆性和短期组织学不能排除人体感染、出血或其他长期风险。(Hettick et al., 2026, Nat Biomed Eng)
- **短期观察：** Lehner 等四名患者未报告器械相关不良事件，仅适用于该术中样本及观察条件，不是总体风险率。(Lehner et al., 2026, Neurosurg Focus)
- **器械使用约束：** Layer 7-T 为一次性、专业医疗环境使用的器械，FDA 公开摘要明确其不兼容 MRI；实际操作须遵循适用说明书。(FDA, 2025, K242618)
- **长期可靠性：** 尚未取得人体多年植入后的信号稳定性、材料退化、取出难度、感染率、失效及维护统计。
- **系统性能：** 短期术中模型表现不能外推至长期无监督使用；长期校准负担、通信延迟、供电、故障恢复和数据保护方案未完成核验。

FDA 510(k) 文件提供指定用途下的器械评价依据，而非长期神经假体临床有效性报告。未知风险和已观察事件必须分别记录，不以未报告事件证明无风险。

## 版本演进与复现资料（按需）

| 时间 | 公开证据 |
| --- | --- |
| 2022 | 研发平台预印本首次发布；后续正式发表论文优先作为证据 |
| 2025-03 | 人体高密度定位论文；Layer 7-T 获 510(k) 许可 |
| 2025-10 | 系统工程研究在线发表，2026 年正式卷期 |
| 2025-11 | WVU 报告延长人体监测研究 |
| 2026-02 | 术中神经解码论文 |
| 2026-10 | 4,096 通道人体定位研究发表；厂商宣布境外研究合作扩展 |

公开复现入口：[nbme2025 分析代码](https://github.com/precision-neuroscience/nbme2025)，由 Hettick 等正式论文的代码可用性声明列出，涉及神经数据处理、可视化和模型训练。本轮未运行代码或独立复现结果；亦未获得商业器械全套设计文件、所有人体原始记录和临床操作协议。

## 参考资料

| 正文引用 | 作者／机构、年份与题名 | 期刊／发布信息 | DOI／稳定链接 | 来源性质 | 主要支持与限制 |
| --- | --- | --- | --- | --- | --- |
| (FDA, 2025, K242618) | FDA. Layer 7-T — 510(k) K242618. | 2025-03-30 决定；510(k) summary | [数据库](https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfPMN/pmn.cfm?ID=K242618)；[原始文件](https://www.accessdata.fda.gov/cdrh_docs/pdf24/K242618.pdf) | 正式监管文件；决定函及摘要相关页 | 许可范围、器械分类、结构、使用约束；核验 PDF 第 1、5、6、9 页相关文字及部分页面图像 |
| (Hettick et al., 2026, Nat Biomed Eng) | Hettick M, Ho E et al. Minimally invasive implantation of scalable high-density cortical microelectrode arrays for multimodal neural decoding and stimulation. | Nat Biomed Eng 10, 1206–1221 (2026)；2025-10-02 在线发表 | [10.1038/s41551-025-01501-w](https://doi.org/10.1038/s41551-025-01501-w)；[PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13278958/) | 原始工程、动物及人体试点研究；摘要、图注及公开正文片段 | 阵列架构、递送、组织学、五人试点及代码声明；存在开发方利益关系，未全面核验全文 |
| (Konrad et al., 2025, J Neural Eng) | Konrad P et al. First-in-human experience performing high-resolution cortical mapping using a novel microelectrode array containing 1024 electrodes. | J Neural Eng 22(2), 2025-03-07 | [10.1088/1741-2552/adaeed](https://doi.org/10.1088/1741-2552/adaeed) | 人体原始研究；摘要 | 八人功能定位、相位反转及言语活动；未复核全文 |
| (Lehner et al., 2026, Neurosurg Focus) | Lehner KR et al. Initial experience with the precision neuroscience Layer 7 micro-electrocorticography interface for real-time intraoperative neural decoding. | Neurosurg Focus 60(2):E3, 2026-02-01 | [10.3171/2025.11.FOCUS25908](https://doi.org/10.3171/2025.11.FOCUS25908)；[PubMed](https://pubmed.ncbi.nlm.nih.gov/41621103/) | 人体原始研究；摘要 | 四人术中任务、记录配置、分类结果及短期不良事件；未复核全文 |
| (2026, PMID 42735699, 4096-channel mapping) | Ultra high-density, 4096-channel intraoperative neurophysiological brain mapping for functional localization of the human central sulcus. | 2026-10-21；PMID 42735699 | [PubMed](https://pubmed.ncbi.nlm.nih.gov/42735699/) | 人体单例原始研究；摘要检索片段 | 四阵列配置与研究对象；直接访问受浏览器验证限制，作者及 DOI 待补核 |
| (WVU Medicine, 2025, Extended Study) | WVU Rockefeller Neuroscience Institute, Precision Neuroscience expand partnership on next generation brain-computer interface technology. | 2025-11-21 | [医院公告](https://wvumedicine.org/news/article/wvu-medicine/rockefeller-neuroscience-institute/wvu-rockefeller-neuroscience-institute-precision-neuroscience-expand-partnership-on-next-generation-brain-computer-interface-technology) | 参与研究医院公告；正文 | 延长人体监测研究及对象；非完整结果报告 |
| (Precision Neuroscience, 2025, Clearance Announcement) | Precision Neuroscience Receives FDA Clearance for High-Resolution Cortical Electrode Array. | 2025-04-17 | [厂商新闻稿](https://www.globenewswire.com/news-release/2025/04/17/3063418/0/en/Precision-Neuroscience-Receives-FDA-Clearance-for-High-Resolution-Cortical-Electrode-Array.html) | 厂商公告；公开摘要 | 公告日期；许可范围以 FDA 文件为准 |
| (Precision Neuroscience, 2026, International Site) | Precision Neuroscience Expands Clinical Network Beyond the U.S. with First International Site in Abu Dhabi. | 2026-10-29 | [厂商新闻稿](https://www.globenewswire.com/news-release/2026/10/29/3391322/0/en/precision-neuroscience-expands-clinical-network-beyond-the-u-s-with-first-international-site-in-abu-dhabi.html) | 厂商公告；公开摘要 | 研究合作扩展；非上市许可或人体结果 |
