---
publish: true
type: system
title: "Wadsworth BCI 研究系统"
description: "美国 Wadsworth Center 团队发展的非侵入式脑机接口研究系统，包括感觉运动节律二维光标控制与基于视觉事件相关电位的居家辅助通信实现。"
aliases:
  - Wadsworth BCI
  - Wadsworth BCI home system
review_status: needs_review
agent: GPT-6.2
---

# Wadsworth BCI 研究系统

> **一句话介绍：** Wadsworth BCI 是美国纽约州卫生部门 Wadsworth Center 团队发展的一系列非侵入式脑机接口（Brain–Computer Interface, BCI）研究系统，利用头皮脑电（Electroencephalography, EEG）实现连续运动控制或离散字符选择，并探索严重运动障碍者的辅助通信及独立居家使用。(Wolpaw & McFarland, 2004, PNAS; Wolpaw et al., 2018, Neurology)

## 快速理解

该研究体系包含两种需要分别理解的实现。感觉运动节律（Sensorimotor Rhythm, SMR）系统利用使用者主动调节脑电节律的能力连续移动屏幕光标；视觉事件相关电位（Event-Related Potential, ERP）通信系统则依据使用者对目标字符的注意所引发的脑电响应，从有限候选项中选择字符或功能。(Wolpaw & McFarland, 2004, PNAS; Wolpaw et al., 2018, Neurology)

前者主要验证连续控制能力，后者进一步研究辅助技术能否在患者日常生活环境中使用。两者的信号特征、训练过程、输出方式及性能指标不同，不能合并为一套固定配置。

## 系统身份与设计目标

- **开发主体：** Wadsworth Center，纽约州卫生部门（New York State Department of Health）；代表性研究者包括 Jonathan R. Wolpaw 和 Dennis J. McFarland。
- **研究名称：** Wadsworth BCI 为研究系统称谓；2018 年论文明确使用 Wadsworth BCI home system 指代具体居家通信实现。
- **设计目标：** 为严重运动障碍者提供不依赖常规肢体运动输出的通信及控制方式。
- **节点范围：** 以 1994、2004 年连续光标控制及 2010、2018 年居家通信研究为核心，不将 Wadsworth Center 的所有神经技术项目视为同一系统。

(Wolpaw & McFarland, 1994, Electroencephalogr Clin Neurophysiol; Wolpaw & McFarland, 2004, PNAS; Sellers et al., 2010, Amyotroph Lateral Scler; Wolpaw et al., 2018, Neurology)

2018 年居家系统明确使用 [[TBF-BCI/ZH/知识节点/系统与产品/非侵入与软件平台/BCI2000|BCI2000]] 软件。[[TBF-BCI/ZH/知识节点/系统与产品/非侵入与软件平台/BCI2000|BCI2000]] 是通用软件平台，而 Wadsworth 居家系统是包含采集硬件、通信应用及支持流程的具体实现。本节点不重复 [[TBF-BCI/ZH/知识节点/系统与产品/非侵入与软件平台/BCI2000|BCI2000]] 的通用模块架构。(Wolpaw et al., 2018, Neurology，Methods)

**版本边界：** 资料核验日期为 2026-12-07。本文以论文发表年份标识研究配置，并非软件发布号。尚未取得各实现的完整物料清单、固件及软件精确修订号，亦未核验目前是否存在持续维护的同名产品。

## 系统架构与关键组成

### 2004 年二维光标控制原型

| 模块或规格 | 功能／参数及单位 | 对应版本与条件 | 来源 |
| --- | --- | --- | --- |
| EEG 采集 | 64 个标准头皮记录位置，右耳参考 | 2004 年实验；实际在线控制仅用部分通道 | (Wolpaw & McFarland, 2004, PNAS) |
| 模拟处理与数字化 | 放大 20000 倍，0.1–60 Hz 带通，160 Hz 采样 | 同上 | (Wolpaw & McFarland, 2004, PNAS) |
| 空间处理 | C3、C4 区域的大拉普拉斯（Large Laplacian）滤波 | 同上 | (Wolpaw & McFarland, 2004, PNAS) |
| 特征提取 | 最近 400 ms 数据的自回归频谱分析；个体化 μ 节律（8–12 Hz）或 β 节律（18–26 Hz）幅值 | 同上 | (Wolpaw & McFarland, 2004, PNAS) |
| 解码及适应 | 两个线性运动控制变量；逐试次以最小均方算法（Least Mean Square, LMS）调整特征权重 | 同上 | (Wolpaw & McFarland, 2004, PNAS) |
| 输出 | 屏幕二维光标，每 50 ms 更新 | 同上 | (Wolpaw & McFarland, 2004, PNAS) |

定位：原文 Methods、Control of Cursor Movement、The Adaptive Algorithm。

### 2018 年居家通信系统

| 模块或规格 | 功能／参数及单位 | 对应版本与条件 | 来源 |
| --- | --- | --- | --- |
| 神经接口 | 锡电极帽；Fz、Cz、Pz、P3、P4、PO7、PO8、Oz | 2018 年居家实现 | (Wolpaw et al., 2018, Neurology) |
| 采集 | 8 通道 EEG 放大及数字化 | 同上；本文未核验具体采样率及放大器型号 | (Wolpaw et al., 2018, Neurology) |
| 计算 | 笔记本电脑、[[TBF-BCI/ZH/知识节点/系统与产品/非侵入与软件平台/BCI2000\|BCI2000]] 软件 | 同上；未核验精确软件版本 | (Wolpaw et al., 2018, Neurology) |
| 显示及交互 | 50 cm 显示器；电子邮件应用具有 72 项选择矩阵 | 同上；不是入组测试的 36 项矩阵 | (Wolpaw et al., 2018, Neurology) |
| 辅助设备 | 电源调节设备、连接线、外置扬声器、网络摄像头 | 同上 | (Wolpaw et al., 2018, Neurology) |
| 应用及支持 | 抄写校准、文字通信、邮件、词语预测、新闻阅读和影音内容；远程数据收集与技术支持 | 同上 | (Wolpaw et al., 2018, Neurology) |

定位：原文 The BCI home system、Fig. 1、Study design。居家系统的记录硬件与 2004 年 64 通道实验不同，不能套用其采样参数。

## 数据与控制流程

### 连续运动控制

2004 年实验通过 C3、C4 附近的节律幅值生成水平和垂直运动量，并逐试次调整映射权重。使用者依据视觉反馈学习控制脑电特征；算法根据历史目标位置和脑电特征调整后续控制参数。因此，训练涉及使用者学习与解码器适应，而不仅是离线分类器训练。(Wolpaw & McFarland, 2004, PNAS)

以下为依据原文 Methods 和 Fig. 1 简化的流程：

```mermaid
flowchart TD
    E["Scalp EEG"] --> S["Spatial filtering"]
    S --> A["Autoregressive spectral analysis"]
    A --> L["Adaptive linear mapping"]
    L --> C["Two-dimensional cursor"]
    C --> U["Visual feedback to user"]
    U --> E
    T["Past trials and target positions"] --> W["LMS weight update"]
    W --> L
```

50 ms 更新周期对应 20 Hz 的控制更新频率；400 ms 特征窗与更新周期不同。两者均不是从神经活动发生到显示器实际更新的端到端延迟。本轮未取得该系统的独立物理时序测量。

### 视觉辅助通信

2018 年居家系统使用 P300 等目标相关 ERP。电子邮件场景中，每次闪烁包含约 5–6 个候选项，典型闪烁间隔为 125 ms。系统汇总各候选项对应的脑电响应，并依据个体校准确定的记录位置和刺激后时间段识别目标。(Wolpaw et al., 2018, Neurology，Fig. 1)

其处理过程包括：

1. 佩戴电极帽并由系统协助者（System Assistant, SA）完成准备。
2. 通过已知目标的抄写任务评估能力及更新解码参数。
3. 使用者注意目标，系统记录候选组闪烁后的 EEG。
4. 软件比较目标相关与非目标相关响应，输出选择结果。
5. 应用根据选择执行字符输入、词语补全或其他功能。

此处的反馈为屏幕及应用输出，并非直接神经刺激。125 ms 是闪烁事件间隔，不是每个字符的完整选择时长；词语预测也使选择次数与最终生成字符数量不具有固定比例。

## 实际验证与系统性能

### 1. 早期二维控制（1994）

Wolpaw 与 McFarland 利用左右中央区双极 EEG 的 8–12 Hz 幅值控制二维光标，频谱通过快速傅里叶变换（Fast Fourier Transform, FFT）计算。研究支持多通道节律控制的早期可行性。本轮仅核验摘要；2004 年论文进一步指出早期实现存在两个运动维度之间的串扰。不能把后续自适应系统的成绩归入这一原型。(Wolpaw & McFarland, 1994, Electroencephalogr Clin Neurophysiol; Wolpaw & McFarland, 2004, PNAS)

### 2. 自适应二维光标控制（2004）

研究纳入四名成人，其中 A、D 有脊髓损伤但保留正常上肢功能，B、C 无运动障碍。目标位于屏幕周边八个位置，光标须在 10 s 内到达目标。下列数据来自各参与者最后三次会话，而非初次使用表现。

| 参与者 | 此前 BCI 会话数 | 本研究会话数 | 最后三次会话试次数 | 目标命中率 | 成功试次平均运动时间 |
| --- | ---: | ---: | ---: | ---: | ---: |
| A | 228 | 68 | 742 | 89% | 1.9 s |
| B | 28 | 22 | 521 | 70% | 3.9 s |
| C | 0 | 40 | 528 | 78% | 3.3 s |
| D | 47 | 25 | 717 | 92% | 1.9 s |

来源：(Wolpaw & McFarland, 2004, PNAS，Methods、Results)

原研究 Table 1 记录各轴控制变量与对应目标维度的决定系数（R²），垂直轴为 0.31–0.54，水平轴为 0.27–0.54；与非对应维度的 R² 为 0–0.01。三名接受附加肌电检查的参与者，其前臂肌电与目标维度的 R² 均低于 0.03。这些证据支持两个控制维度在该任务中的相对独立性，但不排除所有可能伪迹。

命中率不是逐样本分类准确率；成功试次运动时间也排除了超时试次。小样本、训练历史和屏幕任务限制了对复杂机械臂控制、完全瘫痪人群或日常使用的外推。

### 3. 长期居家通信个案（2010）

一名 51 岁 ALS 患者已无法继续使用传统辅助设备。照护者负责电极帽、导电凝胶和系统启动；研究团队提供网络远程再校准。定期测试显示超过 2.5 年的准确率维持在 83%，论文给出的随机选择机会水平为 1.4%。患者及家属报告该系统用于电子邮件和工作交流。(Sellers et al., 2010, Amyotroph Lateral Scler)

核验范围为正式摘要。该结果是单例长期使用证据，不是群体平均值；本文不将该个案的设备配置直接等同于 2018 年研究，也不确认两项研究样本是否重合。

### 4. 多中心 ALS 居家研究（2018）

研究在美国五家退伍军人事务部（Department of Veterans Affairs, VA）医疗中心开展。入组能力评估采用 6×6 矩阵抄写；随机机会水平为 1/36，约 2.8%。要求三周内两至三次测试中至少两次准确率达到 70%。通过评估后，患者与协助者接受居家培训。(Wolpaw et al., 2018, Neurology，Methods)

| 研究阶段 | 人数 |
| --- | ---: |
| 签署知情同意 | 42 |
| 满足研究条件 | 39 |
| 接受 BCI 能力评估 | 37 |
| 具备使用能力 | 28 |
| 居家安装 | 27 |
| 完成培训并进入独立使用阶段 | 14 |
| 研究结束时仍使用 | 8 |
| 选择保留系统继续使用 | 7 |

来源：(Wolpaw et al., 2018, Neurology，Results、Fig. 2)

独立使用指不需要研究人员在场操作，不表示无需照护者或技术支持。14 人占最初同意参与者的 33.3%，不是所有 ALS 患者的普遍成功率。

| 居家指标 | 研究报告结果 |
| --- | --- |
| 实际独立使用时间 | 2–17 个月，平均 9±5 个月 |
| 抄写准确率 | 73%±11% |
| 同一批使用者初评准确率 | 86%±10%；与居家结果相比 p=0.003 |
| 应用选择速度 | 2.9±1.3 次/min |
| 每日使用时长 | 1.3±0.6 h（按研究报告的使用日指标） |
| 在可使用日期中实际使用比例 | 26%±8% |
| 通信用途占使用时间 | 62%±20% |
| 技术支持请求 | 134 次；其中 21 次导致无法使用 |
| 条件性设备可用率 | 0.98 |

来源：(Wolpaw et al., 2018, Neurology，BCI use、BCI technical support、Discussion)。± 表示原文报告的标准差（Standard Deviation, SD）。

设备可用率的分母限定为使用者与设备均可用的情况，不能理解为全年 98% 的时间均能通信。14 名使用者的观察期合计 3904 天，其中 1664 天因疾病、住院、照护者缺席等原因无法使用。患者主观获益评分有所下降；生活质量未显著恶化，但作者明确指出结果不足以证明 BCI 改善生活质量。(Wolpaw et al., 2018, Neurology)

## 应用与转化状态

已验证的用途包括二维屏幕控制、文字通信和电子邮件。居家项目将技术支持纳入实际服务流程：Wadsworth 团队提供系统与技术培训，VA 人员负责招募、安装、使用培训及后续支持。(Wolpaw & McFarland, 2004, PNAS; Sellers et al., 2010, Amyotroph Lateral Scler; Wolpaw et al., 2018, Neurology)

2018 年项目经 VA 中央机构审查委员会批准。该事实仅说明该项人体研究的伦理审批情况，不代表医疗器械监管许可。现有结果主要支持特定人群的功能替代与居家可行性，不证明神经功能恢复或相对于眼动等传统辅助技术的临床优越性。

截至本轮核验日，未核验当前商业销售、医疗器械注册、长期服务计划及后续产品版本。本文不将研究系统描述为已经普遍部署的临床产品。

## 安全性、可靠性与适用限制

| 方面 | 证据与适用边界 |
| --- | --- |
| 视觉能力 | 2018 年研究中，视力问题是未达到 BCI 能力要求的重要原因，包括上睑下垂、白内障和复视。(Wolpaw et al., 2018, Neurology) |
| 训练及个体差异 | 连续光标控制需要学习和解码器适应；居家通信需要能力筛选及校准。(Wolpaw & McFarland, 2004, PNAS; Wolpaw et al., 2018, Neurology) |
| 照护者负担 | 居家研究每次准备平均 13±6 min，清理 15±9 min，其他相关操作 4±6 min；协助者缺席会影响使用。(Wolpaw et al., 2018, Neurology) |
| 实验室至家庭迁移 | 同一批居家使用者的抄写准确率显著低于初评；作者提出操作环境与准备方式差异可能是原因，但未通过独立实验确认因果关系。(Wolpaw et al., 2018, Neurology) |
| 技术故障 | 导致无法使用的问题共 21 次，停机时间中位数 3 h、均值 62 h，范围 0.1–288 h。(Wolpaw et al., 2018, Neurology) |

2018 年研究存在疾病进展相关退出，且参与者均为男性。不能将疾病相关死亡归因于 BCI，也不能以未取得不良事件报告证明设备无风险。家庭系统的使用数据通过安全网络连接收集，但本文未核验具体加密协议、权限控制或独立安全审计。(Wolpaw et al., 2018, Neurology)

人体电气安全、皮肤接触风险、视觉刺激适用性、错误输出及隐私保护应根据实际配置另行评估。本轮未取得产品专属安全认证或完整长期不良事件监测资料。

## 版本演进与复现资料

历史研究的主要变化是从早期双通道节律控制发展到自适应二维控制，以及另一路视觉 ERP 通信系统的居家应用。两条研究路线并非同一软件版本的连续替换。

- [1994 年早期二维控制论文摘要](https://pubmed.ncbi.nlm.nih.gov/7515787/)
- [2004 年二维光标研究全文](https://pmc.ncbi.nlm.nih.gov/articles/PMC535103/)：包含任务协议、解码方法及逐人结果。
- [2010 年居家通信研究摘要](https://pubmed.ncbi.nlm.nih.gov/20583947/)
- [2018 年居家研究全文](https://pmc.ncbi.nlm.nih.gov/articles/PMC6059033/)：包含系统结构、入组流程与使用指标。原文 Data availability 说明去标识数据须经 VA 批准后方可按指定用途共享，并非无条件公开下载。

建议复现时分别记录实际电极配置、采样率、软件版本、处理窗、训练参数、反馈任务、成功判据、照护者操作及技术支持条件。本轮未运行系统、获得原始数据或复现实验，亦未取得完整历史软件快照。

## 参考资料

核验日期：2026-12-07。以下区分摘要与全文核验范围。

| 正文引用 | 作者／机构、年份与题名 | 期刊／发布信息 | DOI／稳定链接 | 来源性质 | 主要支持与限制 |
| --- | --- | --- | --- | --- | --- |
| (Wolpaw & McFarland, 1994, Electroencephalogr Clin Neurophysiol) | Wolpaw JR, McFarland DJ. Multichannel EEG-based brain-computer communication | Electroencephalography and Clinical Neurophysiology, 90(6), 444–449 | [DOI](https://doi.org/10.1016/0013-4694\(94\)90135-X)；[PubMed](https://pubmed.ncbi.nlm.nih.gov/7515787/) | 原始研究；摘要 | 早期双通道 μ 节律控制；未核验全文配置 |
| (Wolpaw & McFarland, 2004, PNAS) | Wolpaw JR, McFarland DJ. Control of a two-dimensional movement signal by a noninvasive brain-computer interface in humans | PNAS, 101(51), 17849–17854 | [DOI](https://doi.org/10.1073/pnas.0403504101)；[全文](https://pmc.ncbi.nlm.nih.gov/articles/PMC535103/) | 原始人体研究；全文相关章节 | Methods、Results、Table 1、Fig. 1、3、4；四人连续控制，非机械臂或临床疗效试验 |
| (Sellers et al., 2010, Amyotroph Lateral Scler) | Sellers EW, Vaughan TM, Wolpaw JR. A brain-computer interface for long-term independent home use | Amyotrophic Lateral Sclerosis, 11(5), 449–455 | [DOI](https://doi.org/10.3109/17482961003777470)；[PubMed](https://pubmed.ncbi.nlm.nih.gov/20583947/) | 原始个案研究；摘要 | 长期居家使用、远程校准与准确率；非群体证据 |
| (Wolpaw et al., 2018, Neurology) | Wolpaw JR, Bedlack RS, Reda DJ, et al. Independent home use of a brain-computer interface by people with amyotrophic lateral sclerosis | Neurology, 91(3), e258–e267 | [DOI](https://doi.org/10.1212/WNL.0000000000005812)；[全文](https://pmc.ncbi.nlm.nih.gov/articles/PMC6059033/) | 原始多中心居家研究；全文相关章节 | Methods、Fig. 1–3、Results、Discussion；配置、筛选、实际使用及故障，存在选择与退出限制 |
