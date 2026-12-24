---
publish: true
type: system
title: "g.tec recoveriX 康复系统"
description: "奥地利 g.tec 开发的非侵入式脑机接口康复系统，通过运动想象脑电解码、视觉反馈和外周功能性电刺激开展运动训练。"
aliases:
  - recoveriX
review_status: needs_review
agent: GPT-6.2
---

# g.tec recoveriX 康复系统

> **一句话介绍：** recoveriX 是 g.tec 开发的非侵入式脑机接口（Brain–Computer Interface, BCI）康复系统，将头皮脑电（Electroencephalography, EEG）运动想象解码、视觉反馈及功能性电刺激（Functional Electrical Stimulation, FES）集成，用于卒中后运动功能训练研究及康复服务。(Cho et al., 2016, Eur J Transl Myol; Brunner et al., 2024, J Neuroeng Rehabil)

## 快速理解

患者按照提示想象肢体运动，系统识别相关脑电活动，在指定条件下提供虚拟肢体运动和外周肌肉电刺激反馈。其设计目的是使主动运动想象与感觉运动反馈建立时间关联，支持康复训练，而不是单纯替代患者的日常肢体控制。(Brunner et al., 2024, J Neuroeng Rehabil)

训练期间由 FES 诱发的动作与治疗结束后患者自主运动能力的改善是两个不同结果。后者需要使用临床量表及对照研究评价。

## 系统身份与设计目标

- **正式名称：** recoveriX。
- **开发主体：** g.tec medical engineering GmbH，奥地利。
- **设计目标：** 将运动想象（Motor Imagery, MI）及感觉反馈结合，开展闭环感觉运动训练。
- **节点范围：** 以 2016 年早期原型、2020 年上肢研究、2023 年步态研究及 2024 年上肢随机对照先导试验为主要证据。

2016 年论文已明确命名 recoveriX，并使用配对关联刺激（Paired Associative Stimulation, PAS）描述其训练方式。该称谓在此指 BCI 与外周 FES 的配合，不应与采用经颅磁刺激的其他 PAS 协议混同。(Cho et al., 2016, Eur J Transl Myol)

资料核验日期为 2026-12-07。本文以研究发表年份标识配置，而非产品发布号。未取得完整原厂使用说明书、精确固件及软件修订号或各商业版本的完整映射。

## 系统架构与关键组成

### 2024 年上肢康复试验配置

| 模块或规格 | 功能／参数及单位 | 对应版本与条件 | 来源 |
| --- | --- | --- | --- |
| 神经接口 | g.Nautilus PRO，16 个有源头皮 EEG 电极 | 2024 年研究 | (Brunner et al., 2024, J Neuroeng Rehabil) |
| 电极位置 | FC5、FC1、FCz、FC2、FC6、C5、C3、C1、Cz、C2、C4、C6、CP5、CP1、CP2、CP6 | 同上；右耳垂参考，FPz 接地 | (Brunner et al., 2024, J Neuroeng Rehabil) |
| 计算与交互 | 治疗师计算机及患者显示器 | 同上 | (Brunner et al., 2024, J Neuroeng Rehabil) |
| 外周执行 | 两台 FES 装置，分别作用于左右前臂伸指肌 | 同上 | (Brunner et al., 2024, J Neuroeng Rehabil) |
| 解码 | 个体校准的左右手运动想象识别器 | 同上；未核验内部分类器完整实现 | (Brunner et al., 2024, J Neuroeng Rehabil) |
| 反馈 | 虚拟手部动作及外周刺激诱发运动 | 同上 | (Brunner et al., 2024, J Neuroeng Rehabil) |

定位：原文 Methods，BCI system、BCI intervention、Fig. 1。上述配置是研究所用设备，不是所有商业版本的固定规格。本轮未确认采样率、模数转换位数、无线延迟及刺激器精确型号。

## 数据与控制流程

### 校准及反馈

2024 年试验的第一轮用于建立个体模型，FES 依据听觉提示提供，而非取决于分类结果；如校准不成功则重复。后续轮次才根据左右运动想象识别结果及论文所述超过 50% 的分类置信条件提供刺激。该阈值不是经独立概率校准的临床成功概率。(Brunner et al., 2024, J Neuroeng Rehabil，BCI intervention)

```mermaid
flowchart TD
    C["Auditory movement cue"] --> U["Motor imagery"]
    U --> E["Scalp EEG"]
    E --> D["Subject-specific decoder"]
    D --> G["Feedback decision"]
    G --> V["Virtual hand feedback"]
    G --> F["Peripheral FES"]
    F --> M["Evoked movement and sensory input"]
    M --> U
    V --> U
    C --> K["Initial calibration"]
    K --> D
```

图示依据上述研究的功能级描述；校准阶段另有提示驱动刺激路径，不应将该阶段误认为全程由脑电触发。

该研究每试次 8 s，提示音后 2 s 给出左右手指令，随后 1.5 s 开始反馈，持续 4.5 s。每轮 80 次运动想象。FES 的研究设置为 50 Hz、300 µs 脉宽，刺激强度由治疗师按患者反应调整。此为历史临床实验参数，不是自行实施刺激的操作建议。反馈阶段长度也不是实测的解码或物理刺激延迟。(Brunner et al., 2024, J Neuroeng Rehabil)

### 闭环与作用机制边界

系统提供视觉反馈与外周感觉输入，不是直接向脑组织施加电刺激。[[TBF-BCI/ZH/知识节点/概念与原理/神经细胞与电生理/神经可塑性|神经可塑性]]（Neuroplasticity）是其设计机制假设；行为量表改善或脑电节律变化不能单独证明已形成特定新的神经连接，也不能证明某一反馈成分独立产生治疗效果。

## 实际验证与系统性能

### 1. 早期原型个案（2016）

开发团队报告一名卒中患者接受 10 次训练后部分恢复患侧腕背伸控制。该版本使用反馈条，论文将虚拟人体反馈和新 FES 装置列为后续设计。本轮核验正式摘要和图注，不补写个案量表数值。单例观察不能确认干预因果效果。(Cho et al., 2016, Eur J Transl Myol)

### 2. 上肢单组可行性研究（2020）

研究报告 51 名完成训练的患者的上肢功能变化。主要结果如下，变化量均为研究报告值。

| 指标 | 治疗前后变化 | 统计结果 |
| --- | ---: | --- |
| 上肢 Fugl-Meyer 评估（FMA-UE） | +4.68 分 | p < 0.001 |
| 腕部改良 Ashworth 量表（MAS） | −0.72 分，SD 0.83 | p < 0.001 |
| 手指 MAS | −0.63 分，SD 0.82 | p < 0.001 |

来源：(Sebastián-Romagosa et al., 2020, Front Neurosci)。

作者报告改善延续至六个月随访，并发现运动想象识别表现与功能改善有关。本轮核验正式摘要及厂商对完成者数量的说明，未完整复核随访有效样本及全部量表的多重比较校正结果。该研究没有同期随机对照，不能排除其他康复干预、自然恢复、重复测量或选择因素。开发方参与研究。(recoveriX, 核验于2026, Stroke Study Results)

### 3. 下肢步态研究（2023）

研究招募 25 名卒中后步态障碍患者，安排 25 次训练。22 人完成并进入主要分析，15 人完成六个月随访。三名退出者分别因兴趣降低及交通困难退出。(Sebastián-Romagosa et al., 2023, Front Neurosci，Results)

| 指标 | 研究报告结果 |
| --- | --- |
| 步行速度变化 | +0.19 m/s |
| 95% 置信区间 | 0.13–0.25 m/s |
| 统计显著性 | p < 0.001 |
| 系统报告的平均 MI 准确率 | 82.68%，SD 10.05 |
| 不良事件 | 研究报告未发生 |

该研究为单组前后比较，有厂商研究人员参与；随访缺失限制长期结果解释。MI 准确率是系统报告的解码指标，不是步行恢复概率。未完整核验下肢刺激电极布局和具体硬件修订，故不套用上肢试验参数。

### 4. 亚急性重度上肢障碍随机对照先导试验（2024）

Brunner 等将 40 名卒中后重度上肢功能障碍患者随机分配至 BCI 康复或常规康复。入组要求动作研究臂测试（Action Research Arm Test, ARAT）低于 13 分。BCI 训练作为常规上肢康复的一部分，而非额外增加的训练项目。计划 12 次，实际平均 10.6 次；对照组接受常规物理及作业治疗。

| 指标 | BCI 组 | 常规康复组 |
| --- | ---: | ---: |
| 三个月随访纳入分析 | 15 | 20 |
| ARAT 改善超过 6 分的患者 | 5 | 5 |
| 上述患者占各分析组比例（据人数计算） | 33.3% | 25.0% |

来源：(Brunner et al., 2024, J Neuroeng Rehabil)。

主要结局的组间差异未达统计显著（p = 0.382）。回归分析中皮质脊髓束（Corticospinal Tract, CST）完整性为显著预测因素（p = 0.007）；样本小，估计不确定性较大。研究报告脑电事件相关去同步化（Event-Related Desynchronization, ERD）变化主要出现于非患侧肢体运动想象条件，并非所有条件均出现显著改变。

该先导试验不能证明 recoveriX 优于常规治疗，也不是经过预设等效界值的等效性试验。研究指出亚急性重度患者耐力限制了训练剂量，结果不应直接外推至慢性卒中患者或其他训练安排。

### 总体证据判断

目前取得的产品专属研究显示康复训练可行性、单组功能改善及一个未显示显著组间优势的随机对照先导试验。不同病程、基线障碍程度、剂量和结局指标不宜合并为单一疗效数字。本文未进行系统评价或荟萃分析。

## 应用与转化状态

recoveriX 已被用于卒中后上肢训练和下肢步态康复研究，厂商亦公开提供相关康复服务及研究介绍。(recoveriX, 核验于2026, Stroke Study Results)

截至核验日，本轮未取得可独立对应具体产品版本、地区及适应证的监管批准文件，因此不判定 FDA 批准、510(k) 许可、欧盟认证或其他地区准入状态。商业服务存在、人体研究开展及临床优效性是不同事项。其他疾病的适应证及临床证据未纳入本轮，不作疗效结论。

## 安全性、可靠性与适用限制

| 方面 | 有依据的限制 |
| --- | --- |
| 患者耐力 | 亚急性重度患者训练剂量受体力及住院时间限制；研究报告限制至 160 试次时耐受情况良好。(Brunner et al., 2024, J Neuroeng Rehabil) |
| 个体校准 | 校准可能需要重复；训练中的分类条件不能作为自主运动恢复的指标。(Brunner et al., 2024, J Neuroeng Rehabil) |
| 临床泛化 | CST 完整性可能影响恢复潜力，先导研究的估计不确定性较大。(Brunner et al., 2024, J Neuroeng Rehabil) |
| 随访与依从性 | 下肢研究存在训练退出及长期随访缺失。(Sebastián-Romagosa et al., 2023, Front Neurosci) |
| 不良事件证据 | 2023 年研究未报告不良事件；小样本观察不能证明所有人群或版本均安全。(Sebastián-Romagosa et al., 2023, Front Neurosci) |

人体使用应由具备资质的专业人员依据实际设备说明书及患者情况评估电刺激禁忌、皮肤接触、疼痛、疲劳及异常动作风险。上述为风险评估要求，不是本轮已核验的产品不良事件清单。未取得完整原厂禁忌证、上市后监测、长期安全统计或独立网络安全审计，不补写未经确认的适用人群及禁忌证列表。

## 版本演进与复现资料

| 时间 | 记录 | 边界 |
| --- | --- | --- |
| 2016 | 早期反馈条与 FES 原型 | 后续虚拟人体反馈当时属于计划 |
| 2020 | 上肢单组可行性研究 | 无同期对照 |
| 2023 | 下肢步态研究 | 单组研究，存在退出与随访缺失 |
| 2024 | 亚急性重度上肢随机对照先导试验 | 主要组间结局未达显著 |

来源：(Cho et al., 2016, Eur J Transl Myol; Sebastián-Romagosa et al., 2020, Front Neurosci; Sebastián-Romagosa et al., 2023, Front Neurosci; Brunner et al., 2024, J Neuroeng Rehabil)。

复现入口：

- [2016 年原型论文](https://doi.org/10.4081/ejtm.2016.6132)
- [2020 年上肢研究](https://pubmed.ncbi.nlm.nih.gov/33192277/)
- [2023 年步态研究](https://doi.org/10.3389/fnins.2023.1256077)
- [2024 年对照试验全文](https://doi.org/10.1186/s12984-024-01304-1)

建议研究复现记录软件和硬件版本、电极布局、训练及校准协议、刺激器配置、反馈条件、实际完成剂量、同时接受的康复项目、盲法、主要结局、退出和随访情况。未取得完整源代码及原始患者数据，未实际运行系统或独立复现实验。

## 参考资料

核验日期：2026-12-07。以下区分开发方研究、对照试验及厂商资料；不以厂商宣传替代临床比较证据。

| 正文引用 | 作者／机构、年份与题名 | 期刊／发布信息 | DOI／稳定链接 | 来源性质 | 主要支持与限制 |
| --- | --- | --- | --- | --- | --- |
| (Cho et al., 2016, Eur J Transl Myol) | Cho W, Sabathiel N, Ortner R, Lechner A, Irimia DC, Allison BZ, Edlinger G, Guger C. Paired Associative Stimulation Using Brain-Computer Interfaces for Stroke Rehabilitation: A Pilot Study | European Journal of Translational Myology, 26(3), 6132 | [DOI](https://doi.org/10.4081/ejtm.2016.6132) | 开发团队原始个案；摘要及图注 | 早期系统身份、反馈条及十次训练；非对照试验 |
| (Sebastián-Romagosa et al., 2020, Front Neurosci) | Sebastián-Romagosa M, Cho W, Ortner R, Murovec N, Von Oertzen TJ, Kamada K, Allison BZ, Guger C. Brain Computer Interface Treatment for Motor Rehabilitation of Upper Extremity of Stroke Patients—A Feasibility Study | Frontiers in Neuroscience, 2020 | [PubMed](https://pubmed.ncbi.nlm.nih.gov/33192277/) | 原始单组研究；正式摘要 | FMA-UE、MAS、随访及识别表现关联；未完整复核全文 |
| (Sebastián-Romagosa et al., 2023, Front Neurosci) | Sebastián-Romagosa M, Cho W, Ortner R, Sieghartsleitner S, Von Oertzen TJ, Kamada K, Laureys S, Allison BZ, Guger C. Brain–computer interface treatment for gait rehabilitation in stroke patients | Frontiers in Neuroscience, 17, 1256077 | [DOI](https://doi.org/10.3389/fnins.2023.1256077) | 原始单组研究；摘要及结果段落 | 步速、退出、随访、MI 准确率、不良事件；厂商参与 |
| (Brunner et al., 2024, J Neuroeng Rehabil) | Brunner I, Lundquist CB, Pedersen AR, Spaich EG, Dosen S, Savic A. Brain computer interface training with motor imagery and functional electrical stimulation for patients with severe upper limb paresis after stroke: a randomized controlled pilot trial | Journal of NeuroEngineering and Rehabilitation, 21, 10 | [DOI](https://doi.org/10.1186/s12984-024-01304-1)；[PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC10799379/) | 原始随机对照先导试验；摘要、方法及讨论 | 设备、训练、主要结局及限制；小样本，未证明优效性 |
| (recoveriX, 核验于2026, Stroke Study Results) | recoveriX. Stroke Study Results | 厂商动态网页 | [官网](https://recoverix.com/stroke-study-results/) | 厂商资料 | 商业服务介绍与2020年完成者数量；非独立疗效或监管证据 |
