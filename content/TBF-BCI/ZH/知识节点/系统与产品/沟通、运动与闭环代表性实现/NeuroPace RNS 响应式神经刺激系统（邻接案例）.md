---
publish: true
type: system
title: "NeuroPace RNS 响应式神经刺激系统（邻接案例）"
description: "用于药物难治性局灶性癫痫辅助治疗的植入式响应神经刺激系统，根据颅内脑电检测结果自动触发电刺激，并支持长期记录与临床参数调整。"
aliases: ["NeuroPace RNS System", "RNS System"]
review_status: needs_review
agent: GPT-6.2
---

# NeuroPace RNS 响应式神经刺激系统（邻接案例）

> **一句话介绍：** NeuroPace RNS System 是一种植入式响应神经刺激（responsive neurostimulation，RNS）医疗器械，通过检测预先定义的颅内脑电模式触发局部电刺激，用于降低特定药物难治性局灶性癫痫患者的发作频率 (FDA, 2013, P100026; NeuroPace, 2024, RNS-320 Physician Manual)。

## 快速理解

植入电极承担神经电活动采集与刺激功能，颅骨固定的神经刺激器执行信号检测与刺激控制。医生根据记录结果和临床表现调整参数。日常检测及响应刺激由植入端完成，无需持续连接外部解码计算机。

**邻接案例定位：** 本系统属于治疗性闭环神经调控（closed-loop neuromodulation），与脑机接口（brain-computer interface，BCI）共享神经记录、特征检测、实时控制及神经刺激等技术模块，但不以解码使用者主动通信或运动意图为目标。这是本知识库的组织边界，并非宣称学界对广义BCI的分类已经形成统一认识。

设备检测到的电生理事件不必然是临床癫痫发作。治疗价值应以临床发作频率等结局评价，而非以刺激次数直接衡量 (Heck et al., 2014, Epilepsia; NeuroPace, 2024, RNS-320 Physician Manual)。

## 系统身份与设计目标

| 项目 | 内容 |
| --- | --- |
| 正式名称 | NeuroPace RNS System |
| 开发主体 | NeuroPace, Inc.（美国） |
| 产品属性 | 植入式癫痫治疗神经刺激器 |
| 设计目标 | 根据个体颅内脑电特征施加响应性刺激，减少致残性癫痫发作 |
| 原始上市批准 | 美国FDA上市前批准（Premarket Approval，PMA）P100026，2013-11-14 |
| 技术配置范围 | 2024年11月医师手册 DN 1019727 Rev. 3 所述RNS-320，固件7.101；RNS Tablet 5000软件1.9及W-02遥测棒 |
| 临床证据范围 | 2014年关键试验两年结果及2020年九年随访；历史试验不作为RNS-320专属硬件性能验证 |

来源：(FDA, 2013, P100026; NeuroPace, 2024, RNS-320 Physician Manual; Heck et al., 2014, Epilepsia; Nair et al., 2020, Neurology)。

资料核验日期：2026-12-08。本节点以明确版本的技术文档及历史批准为范围，不声称所述固件为当前最新版本。

## 系统架构与关键组成

| 模块或规格 | 功能／参数及单位 | 对应版本与条件 | 来源 |
| --- | --- | --- | --- |
| 神经刺激器 | 钛壳，颅骨固定；60 × 28 × 7.7 mm，17.2 g | RNS-320本体，不含连接盖等附加结构增加的重量或尺寸 | (NeuroPace, 2024, RNS-320 Physician Manual)，Table 4 |
| 植入导线 | 皮层条状导线（cortical strip lead）及深部导线（depth lead）；最多连接两条，每条4个触点 | 可连接数量不等于手术最多可植入数量 | 同上，Ch. 4、Table 7 |
| 神经记录 | 最多4个放大器通道；医生选择电极组合 | 区别于8个可选刺激电极 | 同上，Ch. 4 |
| 刺激接口 | 最多8个电极及刺激器外壳可用于配置刺激回路 | 双极或多极路径；不表示8路独立并行电流源 | 同上，Table 4 |
| 植入端计算 | 微处理器、数字信号分析及存储 | 自动执行已编程检测与治疗规则 | 同上，Fig. 3 |
| 植入端供电 | 内置电池，容量1114 mAh（寿命估算条件） | 电池耗尽需更换刺激器 | 同上，Tables 1–2 |
| 外部遥测 | 近距离感应耦合，20–50 kHz，标称工作距离0–3 cm，半双工 | 植入器与遥测棒的链路，非互联网连接频段 | 同上，Table 5 |
| 临床编程器 | RNS Tablet及遥测棒（Wand） | 审阅记录、设置参数及检查器械状态 | 同上，Ch. 4 |
| 患者远程监测器 | 读取存储数据并上传 | 不承担植入端实时刺激控制 | 同上，Ch. 4 |
| 患者数据管理系统（Patient Data Management System，PDMS） | 供临床人员审阅上传记录与诊断信息 | 外部随访系统 | 同上，Ch. 4、Glossary |

### RNS-320刺激输出规格

| 参数 | 医师手册标称范围 |
| --- | --- |
| 波形 | 双相、矩形、恒流 |
| 单相脉宽 | 40–1000 μs |
| 频率 | 1–333 Hz |
| 脉冲串持续时间 | 10 ms–5 s |
| 输出电流上限 | 编程器限制12 mA；电池处于服务终点电压时，500或800 Ω负载下标称最大12 mA，1200 Ω下10 mA，容差±10% |
| 最大电荷密度 | 25 μC/cm²，由可编程选项限制 |

来源：(NeuroPace, 2024, RNS-320 Physician Manual)，Table 4，印刷页57–58。

以上为指定版本工程规格，不是临床推荐参数，也不代表所有极值可同时选用。具体采样率、模数转换精度、检测器内部实现及端到端响应延迟尚未完整核验，不填入推测数值。

## 数据与控制流程

### 植入端检测与响应

1. 根据诊断定位的致痫灶，选择导线及记录组合。
2. 植入刺激器持续监测颅内脑电，按预设规则识别目标电活动模式。
3. 满足响应条件时，设备产生已配置的刺激脉冲串，并继续监测电活动。
4. 按设置保存部分事件相关脑电片段及设备统计信息。
5. 患者使用外部监测设备读取并上传记录，医生在随访中结合电生理记录、发作日记及疗效修改参数。

来源：(NeuroPace, 2024, RNS-320 Physician Manual)，Chs. 4–5；(Heck et al., 2014, Epilepsia)，Methods。

### 检测工具

| 工具 | 功能 |
| --- | --- |
| 线长度（line length）／功率变化检测 | 估计与信号变化及复杂程度相关的指标，可用于识别幅度和频率特征变化 |
| 带通检测（bandpass） | 识别具有特定频率特征的电活动 |
| 面积检测（area） | 利用脑电幅度相关面积指标进行检测 |

来源：(NeuroPace, 2024, RNS-320 Physician Manual)，印刷页22及Glossary。

医生可利用已存储脑电模拟检测设置，再决定是否写入新参数。未核验专有检测器完整数学表达式、阈值逻辑及固件差异，不将通用算法视为设备源码。

### 闭环与数据边界

系统包含植入端实时响应和临床随访调整两个时间尺度的控制过程。前者根据脑电触发刺激，不依赖医生每次手动触发；后者根据临床结局修改参数，不等于系统自行学习最佳治疗策略。

检测对象可包含发作间期癫痫样活动（interictal epileptiform activity），并非必须等待临床发作发生。因此不能将RNS简化为已经验证的癫痫发作预测器，也不能认为每次刺激均阻止一次发作 (Heck et al., 2014, Epilepsia)。

植入端持续感知但仅储存选定脑电片段及统计信息，有限存储空间可能导致旧记录被覆盖。事件计数、长事件（long episode）、实际储存脑电片段与临床发作日记定义不同，不应直接互换。磁铁可作为患者事件标记工具，具体功能取决于临床编程 (NeuroPace, 2024, RNS-320 Physician Manual)，Ch. 8及Glossary。

## 实际验证与系统性能

### 2014年关键临床试验

Heck等报告多中心随机、双盲、假刺激对照关键试验（NCT00264810），共191名受试者。入组对象为18–70岁、至少两种抗癫痫药物治疗未能充分控制发作、定位为一至两个致痫灶的患者。

植入前设置12周基线期，植入后先进行4周无刺激稳定期，再按1:1随机分配至主动刺激组或假刺激组。经过4周参数优化后进行12周盲法评价。之后两组均接受主动刺激，开放标签随访至植入后两年。盲法评价期要求药物方案保持稳定，开放期允许调整。

| 指标 | 主动刺激组 | 假刺激组 | 条件 |
| --- | ---: | ---: | --- |
| 致残性发作频率相对基线下降 | 37.9% | 17.3% | 盲法评价期，组间p = 0.012 |
| 盲法最后一个月发作频率下降 | 41.5% | 9.4% | 特定月份结果 |

| 开放随访指标 | 第1年 | 第2年 |
| --- | ---: | ---: |
| 发作频率下降中位数 | 44% | 53% |
| 应答者比例（发作频率至少下降50%） | 44% | 55% |

来源：(Heck et al., 2014, Epilepsia)，Methods、Results—Seizure reduction、Fig. 4。

盲法主要终点通过广义估计方程（generalized estimating equation，GEE）估计相对基线变化，不能与开放随访中的个体下降比例中位数混为同一统计量。长期开放期无同期假刺激对照。

原文另报告183名有末期三个月数据的受试者中，13人（7%）发作频率较基线至少增加50%，16人（9%）在该三个月内无发作。总体疗效不能代替个体治疗结局。

### 2020年九年长期随访

Nair等报告早期可行性试验及关键试验受试者的前瞻性开放标签长期治疗研究（NCT00572195）。初始两项试验合计256人，230人进入长期研究，162人完成该研究，并非全部初始入组者均有九年完整数据。

| 指标 | 原文结果 | 统计口径 |
| --- | --- | --- |
| 第9年发作频率下降 | 中位数75% | 相对基线，p < 0.0001 |
| 第9年应答者比例 | 73% | 发作频率下降至少50% |
| 第9年高应答比例 | 35% | 发作频率下降至少90% |
| 至少经历一次连续一年无发作 | 47/256（18.4%） | 初始试验总体；不是第9年横断面无发作率 |
| 上述47人中末次随访仍无发作 | 29/47（62%） | 条件性子组比例 |
| 癫痫生活质量量表（QOLIE-89） | 第9年总体及癫痫相关、认知领域仍较基线改善 | p < 0.05；非盲法对照 |

来源：(Nair et al., 2020, Neurology)，Abstract、Fig. 2及公开作者稿相关索引内容。

原文将九年研究归为IV类证据（Class IV evidence）。开放标签、失访、治疗调整及人群选择限制因果解释。该队列部分来自前述关键试验，不能将两篇论文样本数相加视为独立验证人数。

### 指标与机制解释

对具有非零基线发作频率的个体，相对发作频率下降可表示为：

$$
R=100\times\frac{F_0-F_t}{F_0}
$$

其中 $F_0$、$F_t$ 为采用一致时间单位统计的基线及随访发作频率。负值表示发作频率上升。75%的发作频率中位下降不等于75%的患者不再发作。

关键试验论文指出治疗机制尚未完全确定；不能仅依据响应式控制逻辑认定疗效全部来自即时终止癫痫发作 (Heck et al., 2014, Epilepsia)，Discussion。

## 应用与转化状态

2013年FDA原始批准（P100026）及2024年11月版RNS-320医师手册所述适应证为辅助降低符合以下条件患者的发作频率：

- 年龄至少18岁；
- 局灶起始发作，诊断定位不超过两个致痫灶；
- 至少两种抗癫痫药物治疗未能充分控制；
- 存在频繁、致残性发作。

原始批准证据适用范围为最近三个月平均每月至少3次致残性发作，且每月不少于2次；原批准说明未评价发作更少的人群。这是历史标签口径，并非本节点制定的诊疗标准。

来源：(FDA, 2013, P100026; NeuroPace, 2024, RNS-320 Physician Manual)，Ch. 2。

本轮FDA检索记录可定位后续补充审批，包括2026年S104生产流程变更，但未逐项审查全部补充审批及最新标签。因此只陈述已经核验的原始适应证与2024版手册范围，不宣称穷尽2026年的所有批准变更。其他癫痫类型、精神疾病、研究性刺激位置及其他国家地区的监管状态不纳入已批准用途。

## 安全性、可靠性与适用限制

### 临床观察

| 事项 | 研究结果与边界 |
| --- | --- |
| 严重刺激相关不良事件 | 九年研究摘要报告未观察到严重刺激相关不良事件；不代表无其他严重器械或手术事件 |
| 感染 | 每次手术操作感染风险4.1%，包括初次植入、更换和修订；35起感染中16起导致器械取出 |
| 非发作相关颅内出血 | 7人（2.7%）；不能与每次操作感染风险直接比较 |
| 精神健康事件 | 9.8%的受试者出现与自杀倾向相关的不良事件；多数具有既往抑郁史，不能单独确立器械因果关系 |
| 癫痫猝死（sudden unexpected death in epilepsy，SUDEP） | 发生率低于预设外部比较值；非同期随机对照，不能据此断言器械可预防SUDEP |

来源：(Nair et al., 2020, Neurology)，Abstract及公开作者稿Safety相关索引段落。完整事件表及逐例归因未核验。

### 设备可靠性与维护

| 使用负荷参考分位 | RNS-320预计至服务终点的电池寿命 |
| --- | ---: |
| 低（第5百分位） | 12.4年 |
| 中（第50百分位） | 10.8年 |
| 高（第95百分位） | 6.0年 |

来源：(NeuroPace, 2024, RNS-320 Physician Manual)，Tables 1–2，印刷页17–18。

以上为理论估算，采用历史临床使用负荷分布、12个月货架储存及手册规定的MRI模式使用假设，不是三种固定工作模式或实测保证寿命。电池耗尽需手术更换；设备内部无法恢复的故障或达到服务终点可导致复位并停止检测及治疗。

### 使用限制与禁忌证

- 植入及更换涉及感染、出血、组织损伤、皮肤侵蚀、导线移位及器械故障等风险。
- 医师手册列明严重手术风险、已有向脑输送电能的植入器械及无法获得必要协助操作监测设备等禁忌条件。
- 透热疗法（diathermy）、[[TBF-BS/ZH/05_应用与转化轴/治疗与神经调控/电休克治疗|电休克治疗]]（electroconvulsive therapy，ECT）及经颅磁刺激（transcranial magnetic stimulation，TMS）为所述手册中的禁忌操作。
- 磁共振成像（magnetic resonance imaging，MRI）须区分型号：2024版手册列明RNS-320为有条件MRI兼容（MR Conditional），RNS-300M为MR Unsafe。RNS-320进入MRI模式期间停止检测及治疗。具体检查条件必须使用对应版本MRI指南核验。
- 电磁干扰可能影响检测或刺激；数据上传及患者配合仍是长期随访的组成部分。

来源：(NeuroPace, 2024, RNS-320 Physician Manual)，Chs. 2–4、9。

本节点为知识资料，不是个体植入选择、刺激编程或医疗操作指引。完整固件安全限值、网络安全验证、当前召回记录及真实世界故障率尚未系统核验。

## 版本演进与复现资料

2013年系统获得原始FDA批准。2024年手册区分RNS-320和RNS-300M的MRI安全属性，并注明RNS-320固件及编程器版本。不能将RNS-320标称电池寿命追溯为早期试验硬件规格。

- [FDA P100026原始批准及补充审批入口](https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpma/pma.cfm?id=P100026)
- [RNS-320医师手册](https://neuropace.com/wp-content/uploads/2021/02/neuropace-rns-system-manual-320.pdf)：Ch. 4 Fig. 3为系统结构，Ch. 5为检测及响应配置流程，Ch. 10为工程规格。
- [厂家技术文档目录](https://www.neuropace.com/hcp/resources/)：对应版本编程手册与MRI指南入口。
- [关键试验NCT00264810](https://clinicaltrials.gov/study/NCT00264810)及[长期研究NCT00572195](https://clinicaltrials.gov/study/NCT00572195)：登记号经论文核验，当前登记字段未逐项核对。

未取得专有固件、完整检测器代码、原始患者数据或制造文档，不声称可以完整复现商业系统。

## 关键文献与资料

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| (FDA, 2013, P100026) | U.S. Food and Drug Administration. NeuroPace RNS System: Premarket Approval P100026. | 2013-11-14，美国FDA | [PMA记录](https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpma/pma.cfm?id=P100026)；[批准函](https://www.accessdata.fda.gov/cdrh_docs/pdf10/P100026A.pdf)；[安全性与有效性摘要](https://www.accessdata.fda.gov/cdrh_docs/pdf10/P100026B.pdf) | 监管文件 | 核验官方检索记录及批准文件索引中的适应证；原始数据库页面直接访问失败，未逐项核对全部补充审批 |
| (NeuroPace, 2024, RNS-320 Physician Manual) | NeuroPace, Inc. RNS System Physician Manual for the RNS Neurostimulator Model RNS-320. | DN 1019727 Rev. 3，2024-11；固件7.101 | [官方PDF](https://neuropace.com/wp-content/uploads/2021/02/neuropace-rns-system-manual-320.pdf) | 制造商正式技术说明 | 已核验相关章节PDF文本及Fig. 3页面图像、Tables 1、4、5、7；支持指定版本配置、规格及警告，不是独立疗效证据 |
| (Heck et al., 2014, Epilepsia) | Heck, C. N., King-Stephens, D., Massey, A. D., et al. Two-year seizure reduction in adults with medically intractable partial onset epilepsy treated with responsive neurostimulation: Final results of the RNS System Pivotal trial. | Epilepsia, 55(3), 432–441 | [DOI及出版商全文](https://doi.org/10.1111/epi.12534)；[PMC4233950](https://pmc.ncbi.nlm.nih.gov/articles/PMC4233950/) | 人体原始研究，随机双盲对照后开放随访 | 核验出版商Methods、Results、Discussion；支持短期对照疗效及两年观察，不承担RNS-320专属规格验证 |
| (Nair et al., 2020, Neurology) | Nair, D. R., Laxer, K. D., Weber, P. B., et al. Nine-year prospective efficacy and safety of brain-responsive neurostimulation for focal epilepsy. | Neurology, 95(9), e1244–e1256 | [DOI](https://doi.org/10.1212/WNL.0000000000010154)；[PubMed 32690786](https://pubmed.ncbi.nlm.nih.gov/32690786/)；[PMC7538230](https://pmc.ncbi.nlm.nih.gov/articles/PMC7538230/)；[大学公开作者稿](https://www.augusta.edu/mcg/neurology/subspecialties/pedneuro/documents/rns-9-yr-neuro-2020.pdf) | 人体原始研究，前瞻性开放标签长期观察 | 核验PubMed摘要、图注及作者稿相关索引片段；PMC与期刊全文直接访问受限；支持九年结局及部分安全事件，不支持长期随机对照因果结论 |
