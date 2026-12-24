---
publish: true
type: system
title: "Clinatec WIMAGINE 脑机接口系统"
description: "CEA-Clinatec 开发的全植入式无线硬膜外 ECoG 记录平台及其外骨骼、虚拟化身控制实现，涵盖无线供能、在线自适应解码、长期人体记录、失效事件和后续脑脊髓接口转化。"
aliases:
  - "WIMAGINE"
  - "WIMAGINE BCI"
  - "Clinatec BCI platform"
review_status: needs_review
agent: GPT-6.2
---

# Clinatec WIMAGINE 脑机接口系统

> **一句话介绍：** WIMAGINE 是法国 CEA-Clinatec 开发的无线全植入式硬膜外皮层脑电记录装置及相关 BCI 平台，通过体外无线供能、皮层活动遥测和在线运动意图解码控制虚拟化身或外骨骼，已在人类四肢瘫痪受试者中验证多维运动控制可行性，并被用于后续脑脊髓接口研究。(Mestais et al., 2015, IEEE TNSRE; Benabid et al., 2019, Lancet Neurol; Lorach et al., 2023, Nature)

## 快速理解

WIMAGINE 的特点是将电极与记录电子器件置于颅骨开口处，电极接触硬脑膜外表面，无须穿透脑实质。体外天线为植入体供能并接收数据，计算机从运动相关 ECoG 活动中估计控制意图，进而操纵虚拟化身或可穿戴机器人。

2019 年外骨骼实验包含两个不同控制模式：上肢位置和腕部旋转的多维连续控制，以及下肢预设步行动作的开关控制。机器人步行需要外部悬吊支撑，不能理解为使用者通过 BCI 自主保持平衡或逐关节控制双腿。(Benabid et al., 2019, Lancet Neurol，Fig. 1、5)

无线全植入不意味着整个系统都在体内；使用时仍依赖外部供能、天线、计算设备和执行器。

## 系统身份与设计目标

| 项目 | 内容 |
| --- | --- |
| 名称 | WIMAGINE（Wireless Implantable Multi-channel Acquisition system for Generic Interface with Neurons） |
| 开发主体 | CEA、Leti、Clinatec，与 Université Grenoble Alpes、CHU Grenoble Alpes 等合作 |
| 接口类别 | 硬膜外 ECoG（epidural electrocorticography） |
| 代表性系统 | 双侧 WIMAGINE 记录器、体外基站、Adaptive Brain Signal Decoder（ABSD）及 EMY 外骨骼／虚拟化身 |
| 人体研究 | BCI and Tetraplegia，NCT02550522 |
| 目标 | 为严重运动障碍者提供外部执行器控制，探索长期稳定、多自由度辅助运动 |
| 本节点范围 | 记录平台、2019 外骨骼及后续同平台解码与长期记录研究 |
| 核验日期 | 2026-12-07 |

来源：(Costecalde et al., 2014, EMBC; Sauter-Starace et al., 2019, Front Neurosci; Benabid et al., 2019, Lancet Neurol; Moly et al., 2023, Front Hum Neurosci)。

### 对象与版本边界

- WIMAGINE 严格指植入式记录器；本节点采用广义系统名称，涵盖与其组成完整 BCI 的外部模块。
- EMY（Enhancing MobilitY）是四肢外骨骼执行器，不是植入体，也不是所有 WIMAGINE 应用的必需组件。
- ABSD 是研究用自适应解码软件框架；具体模型随实验而变化。
- NCT02550522 是法国研究登记，不是商业产品编号。
- Lorach 等 2023 脑脊髓接口使用 WIMAGINE 采集脑活动，并接入脊髓刺激系统；本节点记录共同平台关系，其脊髓刺激、步行结果与并发症应在具体脑脊髓接口节点独立维护。
- ONWARD ARC-BCI 是后续整合与商业开发方向，不能视为 2019 外骨骼实现的改名。

来源：(Benabid et al., 2019, Lancet Neurol; Lorach et al., 2023, Nature; CEA, 2024, ONWARD 授权公告)。

### 受试者识别

2019 年论文纳入两名受试者，首名因植入体通信技术故障而取出设备、退出研究；第二名为 28 岁、C4–C5 脊髓损伤后四肢瘫痪男性，2017-06-21 植入并完成论文所述约两年观察。2021 年长期记录论文所称 P1（2017 年 6 月植入）与 P2（2019 年 11 月植入）采用另一编号口径，不能把该 P1 误认为 2019 年因技术故障退出的首名受试者。(Benabid et al., 2019, Lancet Neurol; Larzabal et al., 2021, J Neural Eng)

2026 年 Pollina 等研究的对象为 2019 年 11 月双侧植入、具有残余运动功能的 C6 不完全性脊髓损伤参与者。其资料与上述后续植入时间一致，但本节点不在缺少明确跨论文身份映射时独立确认其匿名编号。各项论文人数不可直接累加。

## 系统架构与关键组成

### 植入端及无线链路

| 模块或规格 | 功能／参数及单位 | 对应版本与条件 | 来源 |
| --- | --- | --- | --- |
| 记录电极 | 每植入体 64 个铂铱（90:10）接触点，另有 5 个参考电极 | 2019 年公开配置 | (Benabid et al., 2019, Lancet Neurol) |
| 电极直径 | 2 mm | 2019 人体外骨骼及 2023 脑脊髓研究描述 | (Benabid et al., 2019, Lancet Neurol; Lorach et al., 2023, Nature) |
| 电极直径（另种文献描述） | 2.3 mm | 2019 动物工程论文及 2023 解码论文 | (Sauter-Starace et al., 2019, Front Neurosci; Moly et al., 2023, Front Hum Neurosci) |
| 电极间距 | 4–4.5 mm | 公开平面阵列布局 | (Sauter-Starace et al., 2019, Front Neurosci) |
| 封装 | 钛外壳及硅胶包覆；约 50 mm 直径，厚度约 7.5–12 mm | 2019 工程论文所述外形 | (Sauter-Starace et al., 2019, Front Neurosci) |
| 记录位置 | 双侧上肢感觉运动皮层上方硬膜外 | 2019 外骨骼研究 | (Benabid et al., 2019, Lancet Neurol) |
| 无线供能 | 13.56 MHz 感应供能 | 植入记录器及外部供能天线 | (Benabid et al., 2019, Lancet Neurol) |
| 无线遥测 | 402–405 MHz 医疗植入通信频段 | 公开研究配置 | (Sauter-Starace et al., 2019, Front Neurosci) |
| 无线数据率 | 不超过 250 kbit/s 的链路限制 | 2019 人体配置；不是控制信息率 | (Benabid et al., 2019, Lancet Neurol) |
| 实际采集配置 | 每侧 32 路，586 Hz；双侧合计 64 路 | 2019 外骨骼及 2023 脑脊髓接口实现 | (Benabid et al., 2019, Lancet Neurol; Lorach et al., 2023, Nature) |
| 信号滤波 | 0.5–300 Hz | 后续解码研究所述植入端滤波设置 | (Moly et al., 2023, Front Hum Neurosci) |
| 输入参考噪声 | 小于 1 μV RMS（0.5–300 Hz） | 2015 卷期工程论文摘要 | (Mestais et al., 2015, IEEE TNSRE) |

电极直径 2 与 2.3 mm 来自不同文献，本轮未取得器件工程图和修订记录，无法确定是设计差异、接触面定义还是舍入方式。保留来源对应关系，不合成一个统一精确值。

双侧共 128 个物理记录电极，但上述人体任务每侧只传输 32 路数据。未被选用的电极不等于失效电极；该选择受无线传输容量及采样设置约束。586 Hz 是采样率，0.5–300 Hz 是文献报告的滤波设置，不能据此推定 300 Hz 处具有完整无混叠有效带宽。

### 外部设备及执行器

| 模块 | 功能／参数 | 适用条件 |
| --- | --- | --- |
| 外部头戴天线 | 固定于头盔，对应植入端供能及通信天线 | 2019 人体配置 |
| 基站与计算机 | 接收无线数据并运行外部解码 | 人体研究平台 |
| ABSD | 自适应模型训练与在线解码 | 2019 外骨骼配置 |
| 虚拟化身 | 屏幕中的肢体动作与目标任务反馈 | 实验室与家庭训练 |
| EMY | 四肢电动外骨骼，14 个驱动关节／14 个机械自由度，质量 65 kg | 2019 论文 Fig. 1 |
| 机器人控制器 | 接收每 100 ms 的位置增量指令，生成关节运动 | 上肢连续控制 |
| 下肢步态程序 | 神经开关触发预设步行 | 不是连续多关节神经解码 |
| 悬吊系统 | 支撑并辅助平衡 | 物理外骨骼步行实验必要条件 |

来源：(Benabid et al., 2019, Lancet Neurol，Fig. 1–3)。

论文所述外骨骼约 2.5 小时自主供电能力属于 EMY 执行器，而非植入记录器电池续航。WIMAGINE 采用体外供能；不能把这一时长归属于脑部器件。

未取得统一的临床器件量化位数、供能效率、组织温升、无线丢包率、完整固件版本与生产规格书。工程测试噪声也不能等同于人体 ECoG 的信噪比或解码精度。

## 数据与控制流程

### 2019 年外骨骼实现

```mermaid
flowchart TD
    A["Motor intention or imagery"] --> B["Bilateral epidural ECoG"]
    B --> C["WIMAGINE signal acquisition"]
    P["External inductive power"] -.-> C
    C --> D["Wireless base station"]
    D --> E["Adaptive brain signal decoder"]
    E --> F["Continuous upper-limb commands"]
    E --> G["Discrete walking switch"]
    F --> H["Avatar or EMY controller"]
    G --> I["Preset gait programme"]
    I --> H
    H --> J["Visual feedback"]
    J --> A
```

图为依据 2019 年 Fig. 1–3 整理的功能级流程，并非电气接线图。步行开关和上肢连续控制对应不同任务模式，不表示该研究同时独立解码全部四肢关节。(Benabid et al., 2019, Lancet Neurol)

1. 术前使用 fMRI、MEG 等定位感觉运动相关活动，确定记录区域。
2. 双侧植入体获取硬膜外 ECoG，传输至体外基站。
3. ABSD 提取运动相关特征，使用任务标注及执行器状态训练模型。
4. 在线模型根据神经活动估计运动指令，机器人控制器将输出转换为实际动作。
5. 使用者观察执行器反馈，调整后续运动意图。

2019 年首先使用递归指数加权多路偏最小二乘（REW-NPLS）回归，后结合 Markov switching linear model（MSLM）改善不同任务状态的选择及静息支持。系统控制更新率为 10 Hz。论文描述约 350 ms 内进行解码；此处不把模型处理或决策时间当作从意图到实际机械运动的完整端到端时延。

上肢控制任务逐渐增加至八维：左右两手各三维平移及一维腕部旋转。机器人具备 14 个机械自由度，不意味着受试者同时连续控制全部 14 维。模型可降低未被使用者主动选择的控制维度的活动，从而支持任务切换。(Benabid et al., 2019, Lancet Neurol)

### 后续特征与自适应模型

Moly 等 2023 年论文明确描述其分析所使用的既有闭环数据：64 路 ECoG，每次取 1 s 时间窗，以 100 ms 步进，采用 Morlet 复连续小波变换提取 10–150 Hz、间隔 10 Hz 的特征，再组织成 10 × 15 × 64 的时间—频率—空间张量。三维位置增量以 10 Hz 发给执行器。(Moly et al., 2023, Front Hum Neurosci，Methods 2.5–2.7)

上述特征参数对应这项具体算法研究，不是所有后续 WIMAGINE 系统的固定配置。该论文提出按空间等结构分组的稀疏惩罚模型，利用既有在线记录进行伪在线离线比较；不能把离线改进解释为已经部署于受试者实时控制链路的增益。

视觉反馈属于外部感觉反馈。WIMAGINE 记录器本身在上述研究中不直接刺激体感皮层。后续与脊髓或外周电刺激器结合形成新的执行通路，但不能因此将原始记录器称为具备皮层感觉写入的双向器件。

## 实际验证与系统性能

### 2014–2015：工程平台与临床前设计

2014 年会议研究介绍由无线记录器、解码软件及四肢外骨骼组成的平台。2015 年卷期的正式工程论文讨论 64 电极采集、可选增益及采样、封装和生物相容性评价。(Costecalde et al., 2014, EMBC; Mestais et al., 2015, IEEE TNSRE)

2015 年论文摘要所报输入参考噪声是电子记录系统指标，并非人体任务信噪比。工程论文所述设计符合临床试验安全与可靠性要求的目标，也不能替代具体市场上市许可。本轮仅核验早期工程论文摘要及 DOI，未取得其全部测试记录。

### 2019：长期羊模型验证

Sauter-Starace 等在两只羊中各植入一套记录装置，观察约十个月，包括静息 ECoG 与体感诱发电位（SSEP），并对信号质量及组织反应进行评估。

| 指标 | 结果及适用条件 |
| --- | --- |
| 样本 | 两只羊 |
| 观察时间 | 10 个月 |
| 有效带宽 | 两只动物约 230 Hz |
| 诱发电位 | 仍观察到感觉运动区相位反转 |
| 组织及信号观察 | 作者认为组织反应未在该观察期内显著损害记录质量 |

来源：(Sauter-Starace et al., 2019, Front Neurosci)，Abstract、Methods、Discussion。

动物模型的颅骨曲率、阵列接触状况与人类不同；该研究采用单装置而非人体双侧配置。十个月记录稳定不等于人类多年植入安全性或长期运动解码性能。

### 2019：四肢外骨骼人体概念验证

#### 研究设计与对象

两人接受手术，首名因植入体通信故障退出，第二名参与后续功能研究。第二名在 2017 年 6 月至 2019 年 7 月接受约两年随访。详细任务进展主要展示前 20 个月，不能把 24 个月随访解释为全部八维任务连续开展两年。(Benabid et al., 2019, Lancet Neurol，Methods、Results、Fig. 5)

研究对象仍保留部分肱二头肌和腕部运动，不能描述为完全没有任何残余上肢运动的人。研究以功能代偿为目标，作者明确指出未观察到自身神经功能缺损改善。

#### 下肢步行开关

| 任务 | 实验次数 | 真阳性率（均值±SD） | 假阳性指标（均值±SD） | AUC（均值±SD） |
| --- | ---: | --- | --- | --- |
| 步行电子游戏 | 18 | 82.5 ± 8.6% | 12.5 ± 5.9% | 0.78 ± 0.14 |
| 虚拟化身步行 | 15 | 92.1 ± 4.3% | 4.9 ± 1.9 次/min | 0.84 ± 0.05 |
| 悬吊外骨骼步行 | 6 | 72.6 ± 15.3% | 7.1 ± 5.6 次/min | 0.84 ± 0.06 |

来源：(Benabid et al., 2019, Lancet Neurol)，Results、Fig. 5–6。

真阳性率评价开关检测，不是步态正确率。假阳性比例与每分钟误触发数具有不同分母，不能直接比较。AUC 为 ROC 曲线下面积，不是百分比任务成功率。

论文报告合计步行距离 145 m、480 步、39 段步行。该数值不是单次连续自主行走纪录，也不是无悬吊条件下的步行距离。原文明确指出该外骨骼尚无法独立保持平衡，需要吊顶支撑。

#### 上肢目标任务：逐步增加控制维度

| 执行器／任务 | 控制维度 | 实验次数 | 命中率（均值±SD，%） | 路径比（均值±SD） |
| --- | ---: | ---: | --- | --- |
| 二维目标，左手 | 2 | 17 | 80.0 ± 15.5 | 2.8 ± 1.4 |
| 二维目标，右手 | 2 | 19 | 82.2 ± 12.0 | 3.3 ± 1.5 |
| 化身，左手三维 | 3 | 7 | 56.9 ± 15.3 | 6.8 ± 4.1 |
| 化身，右手三维 | 3 | 11 | 52.5 ± 11.0 | 6.6 ± 3.6 |
| 化身，双手二维 | 4 | 7 | 69.6 ± 6.1 | 3.8 ± 1.5 |
| 化身，双手三维 | 6 | 6 | 57.2 ± 9.5 | 6.3 ± 3.2 |
| EMY，左手三维 | 3 | 2 | 68.9 ± 1.1 | 5.7 ± 2.4 |
| EMY，右手三维 | 3 | 1 | 61.5 | 6.1 ± 2.5 |
| EMY，双手二维 | 4 | 1 | 83.8 | 8.4 ± 4.7 |
| EMY，双手三维 | 6 | 1 | 71.4 | 5.3 ± 1.4 |

来源：(Benabid et al., 2019, Lancet Neurol)，Fig. 5（机构存档 PDF 第 7 页图像核对）。单场结果未补写不存在的跨场标准差；路径比原表在部分单场中仍报告离散量，不解释为跨场统计。

路径比定义为实际移动距离除以起点至目标的直线距离，理想值为 1。较大值意味着存在额外路径；不能仅依据命中率判断动作效率。不同阶段任务复杂度、练习量和实验次数不同，不构成严格的维度效应或执行器优劣比较。

#### 八维任务

| 指标 | 虚拟化身 | 物理 EMY |
| --- | --- | --- |
| 实验次数 | 11 | 5 |
| 双手三维目标命中率（均值±SD） | 64.0 ± 5.1% | 70.9 ± 11.6% |
| 腕部旋前／旋后目标命中率（均值±SD） | 89.7 ± 5.2% | 99.2 ± 1.8% |
| 双手三维路径比（均值±SD） | 5.2 ± 1.4 | 9.8 ± 3.5 |
| 腕部旋转路径比（均值±SD） | 5.0 ± 1.5 | 4.0 ± 1.0 |
| BCI 控制时长（每场均值±SD） | 29.2 ± 5.2 min | 22.3 ± 7.7 min |

来源：(Benabid et al., 2019, Lancet Neurol)，Fig. 5。

摘要的 64.0% 与 70.9% 对应八维配置中的双手三维目标命中指标，并非将所有腕部及平移目标合并后的总成功率。虚拟化身可在家使用，物理外骨骼在实验室使用。二者不能混称为长期独立居家外骨骼行走。

#### 解码器复用

2019 年报告步行化身模型可约四周不重校准，后期八维模型可约七周不重校准；研究过程中仍进行了模型升级及训练。无重校准是特定测试区间内复用模型，不代表无需初始训练或终身无需适配。(Benabid et al., 2019, Lancet Neurol)

### 2021：人体长期记录稳定性

Larzabal 等对两名双侧植入的四肢瘫痪参与者进行静息 ECoG 纵向分析，分别观察 32 个月和 14 个月。作者还比较运动想象时频活动，报告植入后约一个月和两年仍有较好的任务区分能力。(Larzabal et al., 2021, J Neural Eng)

此研究提供长期神经信号质量证据，但不能视为两名受试者均完成 32 个月观察，亦不能直接换算为长期在线控制准确率。由于本轮主要取得正式摘要和 CEA 文献记录，未补写逐频带变化、每电极阻抗、置信区间及未核验的统计值。

### 2022：长周期固定模型控制

Moly 等通过 REW-MSLM 自适应训练建立可跨时间复用的解码器，研究交替双手三维到达及腕部旋转控制。

| 指标 | 已报告结果 |
| --- | --- |
| 任务维度 | 双手三维到达六维；加双腕旋转八维 |
| 控制方式 | 异步、交替双手任务，包含静息状态 |
| 物理外骨骼固定模型观察跨度 | 167 天 |
| 虚拟化身固定模型观察跨度 | 203 天 |
| 研究性质 | 单例、跨实验会话的在线闭环控制 |

来源：(Moly et al., 2022, J Neural Eng)，摘要及正文检索片段。

167 与 203 天是模型复用的日历跨度，不是连续无中断控制时长。该研究与 2019 年为同一平台的后续模型稳定性研究，不能直接累加为独立受试者。本轮未完整取得正式论文全部表格，不填写未经核实的分状态成功率。

### 2023：结构化稀疏解码研究

Moly 等使用植入后第 468–666 天间获得的 43 场实验数据，前六场用于训练，后 37 场用于评价；原闭环模型训练共约 3 小时 37 分钟。研究对既有记录进行伪在线分析，比较稀疏与非稀疏解码器。(Moly et al., 2023, Front Hum Neurosci，Methods 2.5–2.7)

其价值在于探索减少模型输入规模、改善泛化及计算效率的途径。43 场记录并非 43 名参与者；离线算法结果受原在线模型和反馈行为影响，不能直接推广至实时闭环部署。

### 2026：运动执行与运动想象的神经表征分离

Pollina 等于 2026-03-31 发表对一名不完全性 C6 脊髓损伤参与者的研究。通过 ECoG 特征与神经子空间分析，区分实际执行和运动想象中共享及相对独立的神经活动维度，并考察两类行为同时出现时的解码。(Pollina et al., 2026, Nat Commun)

该工作与 WIMAGINE 的潜在多任务控制和残余运动干扰问题相关，但不是对 2019 外骨骼的直接性能更新，也不是已验证同时独立控制多个真实执行器的临床疗效研究。本轮确认正式发表记录、摘要、部分正文索引和数据存档，未全面复核分类结果分母及模型细节，因此不填写具体准确率。

## 应用与转化状态

| 应用 | 已有证据和范围 |
| --- | --- |
| 虚拟化身及游戏 | 人体目标控制、居家训练及长期模型复用研究 |
| 四肢外骨骼 | 单例人体概念验证；步行依赖预设动作及外部支撑 |
| 脑脊髓接口 | 2023 年 Nature 人体研究采用 WIMAGINE 与脊髓刺激器组合；独立系统实现 |
| 外周功能性电刺激 | 已发现双手物体操作研究预印本，正式发表状态及完整结果未核验 |
| 卒中康复 | 已发现 2026 年 BCI4STROKE-Arm 等登记线索；不代表疗效已证实 |

来源：(Benabid et al., 2019, Lancet Neurol; Moly et al., 2022, J Neural Eng; Lorach et al., 2023, Nature; 2025, Research Square, FES 预印本; ICH GCP, 2026, BCI4STROKE-Arm)。

### 临床研究与监管

法国 BCI and Tetraplegia 研究登记号为 [NCT02550522](https://clinicaltrials.gov/study/NCT02550522)，经法国 ANSM（2015-A00650-49）及伦理委员会 CPP（15-CHUG-19）批准。(Moly et al., 2023, Front Hum Neurosci)

2019 年原文报告的是五名计划参与者中的初期结果，而非当前最终招募或植入人数。未取得核验日的完整原始登记状态、结果表及全部安全终点，因此不填入最新精确总样本或完成状态。

后续跨系统研究入口：

| 研究 | 登记或来源 | 边界 |
| --- | --- | --- |
| STIMO-BSI | [NCT04632290](https://clinicaltrials.gov/study/NCT04632290) | 下肢脑脊髓接口，2023 年已有具名人体论文 |
| 上肢脑脊髓接口 | [NCT05665998](https://clinicaltrials.gov/study/NCT05665998) | WIMAGINE 与颈段硬膜外脊髓刺激组合；登记转载 |
| BCI4STROKE-Arm | [NCT07477613](https://clinicaltrials.gov/study/NCT07477613) | 慢性卒中上肢康复研究；拟结合 FES、机器人矫形器及视频观察训练 |

来源：(Lorach et al., 2023, Nature; Now in Humans, 无日期, NCT05665998; ICH GCP, 2026, BCI4STROKE-Arm)。

登记转载仅用于确认后续研究线索，未直接核对所有原始登记的最新方案版本、招募人数及结果。不可将计划的康复量表终点写为已经实现的改善。

### 技术授权与商业开发

2024 年 10 月，CEA 与 ONWARD Medical 公告签署独家授权协议，由 ONWARD 在 ARC-BCI 系统中进一步开发和商业化 WIMAGINE 技术。ONWARD 官网仍将 ARC-BCI 描述为研究性系统，并披露其获得美国 FDA 突破性器械认定。(CEA, 2024, ONWARD 授权公告; ONWARD, 无日期, BCI)

商业开发授权是知识产权及合作安排，不是医疗器械上市许可；突破性器械认定也不等于上市许可。未取得 WIMAGINE 完整外骨骼 BCI 或 ARC-BCI 具名系统的上市授权文件。其他独立脊髓刺激产品的监管许可不应转移至本系统。

## 安全性、可靠性与适用限制

### 已观察的负面证据

2019 年原始论文记载首名受试者的装置在关闭皮肤时短暂激活后停止通信，随后取出记录器并退出试验。团队报告已在第二名受试者植入前找到并修正技术问题。本轮未取得附录中完整根因分析，不推断故障属于天线、供电、封装还是其他电子模块。(Benabid et al., 2019, Lancet Neurol，Methods)

第二名受试者约两年随访中，作者未报告不良影响或手术并发症，但正文描述术后硬膜外浆血性积液吸收后信号幅度有所增加：术后第 15 天前为 13.7 ± 4.47 μV RMS，第 30–379 天为 18.7 ± 6.54 μV RMS。保留这一临床观察，不自行改判不良事件等级，也不笼统宣称所有植入均无问题。(Benabid et al., 2019, Lancet Neurol，Results)

2023 年脑脊髓接口研究另有相关植入并发症及维护证据，应按该研究配置解释，而不是直接合并到 2019 外骨骼病例分母。本节点未进行全部 WIMAGINE 植入安全事件的系统综述。

### 工程风险与限制

| 事项 | 已知条件及证据边界 |
| --- | --- |
| 手术侵入性 | 硬膜外放置避免穿透脑实质，但仍需颅骨手术及长期植入 |
| 设备可靠性 | 已发生首例通信故障及取出；后续修正不证明所有故障模式均消除 |
| 信号稳定性 | 两人最长 32 个月静息 ECoG 随访及动物数据支持可行性；不是群体终身稳定证明 |
| 无线链路 | 受数据率限制，人体代表性配置仅每侧 32 路；完整丢包和故障恢复统计未取得 |
| 无线供能 | 依赖头戴天线及体外供能；长期热安全、对位和中断管理需独立验证 |
| 影像兼容性 | 2019 论文说明当时记录器不兼容 MRI、MEG；CT 可用于影像随访。不能自动推定后续版本条件 |
| 解码误动作 | 步行开关已观察到假阳性；不应只报告真阳性率 |
| 机器人平衡 | 2019 EMY 步行必须依赖外部悬吊；跌倒防护和独立平衡未获验证 |
| 自身运动恢复 | 2019 年研究未观察到自身临床功能改善；外骨骼运动不等于神经修复 |
| 维护与居家独立性 | 有家庭虚拟化身训练与模型复用证据，缺少物理外骨骼长期无人值守运行证据 |
| 数据保护 | 完整无线安全、访问权限、软件更新和网络安全验证未取得 |

来源：(Benabid et al., 2019, Lancet Neurol; Larzabal et al., 2021, J Neural Eng; Moly et al., 2022, J Neural Eng)。

早期研究以少量病例和重复任务为主，不足以排除罕见并发症、长期材料退化或所有环境中的失效。缺失安全性资料不能视为零事件；已获试验批准不代表所有潜在用途均已证实安全。

## 版本演进与复现资料

| 时间 | 可核验事件 |
| --- | --- |
| 2014–2015 | 无线记录器与外骨骼平台工程研究 |
| 2017 | 代表性外骨骼受试者植入 |
| 2019 | 羊模型十个月研究及人体外骨骼概念验证 |
| 2021 | 两人长期人体 ECoG 记录稳定性研究 |
| 2022 | 约六个月固定模型复用研究 |
| 2023 | 结构化稀疏解码研究；脑脊髓接口正式发表 |
| 2024 | CEA 与 ONWARD 签订独家授权 |
| 2026 | 运动想象与执行分离研究正式发表；卒中康复研究登记线索 |

该表为研究与转化事件，不是完整的硬件世代或固件版本表。

可核查资料：

- 2019 年外骨骼论文：[机构存档 PDF](https://www.clinatec.fr/wp-content/uploads/The-Lancet-Neurology_PUBLI-BCI.pdf)，图 1–6。
- 2019 年工程动物研究：[开放全文](https://pmc.ncbi.nlm.nih.gov/articles/PMC6712079/)。
- 2022 年固定模型：[正式 DOI](https://doi.org/10.1088/1741-2552/ac59a0)，[预印本](https://arxiv.org/abs/2201.10449)；正式论文优先。
- 2023 年稀疏解码：[公开全文](https://pmc.ncbi.nlm.nih.gov/articles/PMC10025377/)。
- 2026 年运动表征：[数据存档 NEMAR nm000408](https://www.nemar.org/dataset/nm000408)，[分析代码 Zenodo](https://doi.org/10.5281/zenodo.18317718)，由作者研究数据入口列出。

本轮未下载运行数据或代码，未取得完整临床器件设计、生产固件、原始外骨骼控制软件或所有人体数据，未实际复现。公开数据与算法不构成可直接应用于患者的医疗设备实现。

## 关键文献与资料

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| (Mestais et al., 2015, IEEE TNSRE) | Mestais CS et al. WIMAGINE: Wireless 64-Channel ECoG Recording Implant for Long Term Clinical Applications. | IEEE Trans Neural Syst Rehabil Eng，2014 在线、2015 卷期 | [10.1109/TNSRE.2014.2333541](https://doi.org/10.1109/TNSRE.2014.2333541)；[PubMed](https://pubmed.ncbi.nlm.nih.gov/25014960/) | 工程原始研究；摘要 | 记录器设计、噪声与生物相容性；未完整复核全文 |
| (Costecalde et al., 2014, EMBC) | Costecalde T et al. CLINATEC BCI platform based on the ECoG-recording implant WIMAGINE and the innovative signal-processing: preclinical results. | IEEE EMBC 2014 | [10.1109/EMBC.2014.6943817](https://doi.org/10.1109/EMBC.2014.6943817) | 工程会议论文；摘要 | 平台及外骨骼架构；非人体结果 |
| (Sauter-Starace et al., 2019, Front Neurosci) | Sauter-Starace F et al. Long-Term Sheep Implantation of WIMAGINE, a Wireless 64-Channel Electrocorticogram Recorder. | Front Neurosci 13:847，2019-08-21 | [10.3389/fnins.2019.00847](https://doi.org/10.3389/fnins.2019.00847)；[PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC6712079/) | 动物原始研究；正文 | 两只羊、器件结构、十个月有效带宽；非人体安全性 |
| (Benabid et al., 2019, Lancet Neurol) | Benabid AL, Costecalde T, Eliseyev A et al. An exoskeleton controlled by an epidural wireless brain-machine interface in a tetraplegic patient: a proof-of-concept demonstration. | Lancet Neurol 18, 1112–1122；2019-10-03 在线 | [10.1016/S1474-4422(19)30321-7](https://doi.org/10.1016/S1474-4422\(19\)30321-7)；[机构全文 PDF](https://www.clinatec.fr/wp-content/uploads/The-Lancet-Neurology_PUBLI-BCI.pdf) | 人体原始研究；正文、Fig. 1、4、5 图像复核 | 核心系统架构、分任务结果、首例故障；补充材料未完整核验 |
| (Larzabal et al., 2021, J Neural Eng) | Larzabal C, Bonnet S, Costecalde T et al. Long-term stability of the chronic epidural wireless recorder WIMAGINE in tetraplegic patients. | J Neural Eng，2021 | [10.1088/1741-2552/ac2003](https://doi.org/10.1088/1741-2552/ac2003)；[PubMed](https://pubmed.ncbi.nlm.nih.gov/34425566/) | 人体纵向原始研究；摘要及机构记录 | 两人分别 32、14 个月；未全面核验全文 |
| (Moly et al., 2022, J Neural Eng) | Moly A, Costecalde T, Martel F et al. An adaptive closed-loop ECoG decoder for long-term and stable bimanual control of an exoskeleton by a tetraplegic. | J Neural Eng 19:026021，2022 | [10.1088/1741-2552/ac59a0](https://doi.org/10.1088/1741-2552/ac59a0)；[PubMed](https://pubmed.ncbi.nlm.nih.gov/35234665/) | 人体原始研究；摘要及正文检索片段 | 167、203 天模型复用、异步控制；全文表格未完整核对 |
| (Moly et al., 2023, Front Hum Neurosci) | Moly A, Aksenov A, Martel F, Aksenova T. Online adaptive group-wise sparse Penalized Recursive Exponentially Weighted N-way Partial Least Square for epidural intracranial BCI. | Front Hum Neurosci，2023 | [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC10025377/)；[PubMed](https://pubmed.ncbi.nlm.nih.gov/36950147/) | 原始算法研究；正文 | Methods 2.5–2.7、采样、特征及伪在线评价；非新增人体在线验证 |
| (Lorach et al., 2023, Nature) | Lorach H et al. Walking naturally after spinal cord injury using a brain–spine interface. | Nature 618, 126–133，2023 | [10.1038/s41586-023-06094-5](https://doi.org/10.1038/s41586-023-06094-5) | 人体原始研究；Methods 相关公开内容 | WIMAGINE 复用及脑脊髓接口关系；详细功能证据留给独立节点 |
| (Pollina et al., 2026, Nat Commun) | Pollina L, Struber L, De Seta V et al. Decoupling simultaneous motor imagination and execution via orthogonal ECoG neural representations. | Nat Commun，2026-03-31 | [10.1038/s41467-026-71234-0](https://doi.org/10.1038/s41467-026-71234-0)；[PubMed](https://pubmed.ncbi.nlm.nih.gov/41917049/) | 人体原始研究；摘要及正文索引 | 单例运动表征分离；完整正文直接访问未成功 |
| (2025, Research Square, FES 预印本) | Brain-controlled functional electrical stimulation restores bimanual object manipulation in chronic tetraplegia. | Research Square，2025，v1 | [10.21203/rs.3.rs-7598810/v1](https://doi.org/10.21203/rs.3.rs-7598810/v1) | 预印本；索引及摘要 | 外周刺激组合研究线索；作者名单与正式发表状态待复核 |
| (Now in Humans, 无日期, NCT05665998) | Brain-controlled spinal stimulation for neck-level spinal cord injury. | NCT05665998，登记转载 | [转载](https://www.nowinhumans.org/trials/NCT05665998)；[原始登记](https://clinicaltrials.gov/study/NCT05665998) | 登记转载 | 颈段刺激研究设计；非完整结果 |
| (ICH GCP, 2026, BCI4STROKE-Arm) | Implantable brain-computer interface for upper-limb rehabilitation after stroke. | NCT07477613，2026 登记转载 | [转载](https://ichgcp.net/clinical-trials-registry/NCT07477613)；[原始登记](https://clinicaltrials.gov/study/NCT07477613) | 登记转载；检索摘要 | 卒中研究目标与拟定终点；未核验原始登记完整状态 |
| (CEA, 2024, ONWARD 授权公告) | CEA / ONWARD Medical. ONWARD Medical Signs Agreement with CEA for Exclusive Rights to Clinatec’s WIMAGINE Brain-Computer Interface Technology. | 2024-10 | [CEA 官网](https://www.cea.fr/english/Pages/News/onward-medical-signs-agreement-with-cea-to-Clinatec-wimagine-brain-computer-interface.aspx) | 研发机构及企业正式公告；检索内容 | 独家开发及商业化授权；非上市批准 |
| (ONWARD, 无日期, BCI) | ONWARD Medical. Brain-Computer Interface. | 官网，核验 2026-12-07 | [官方页面](https://www.onwd.com/brain-computer-interface/) | 开发方说明；检索内容 | ARC-BCI 研究性定位和突破性器械认定；未取得 FDA 原始认定函 |
