---
publish: true
type: system
title: "g.tec intendiX 拼写系统"
description: "奥地利 g.tec 开发的非侵入式 P300 脑机接口拼写系统，通过头皮脑电采集、视觉字符矩阵刺激和个体化分类实现字符选择及辅助通信。"
aliases:
  - intendiX
  - intendiX-SPELLER
review_status: needs_review
agent: GPT-6.2
---

# g.tec intendiX 拼写系统

> **一句话介绍：** intendiX 是奥地利 g.tec medical engineering GmbH 开发的非侵入式脑机接口（Brain–Computer Interface, BCI）拼写系统，利用头皮脑电（Electroencephalography, EEG）中与视觉目标刺激相关的 P300 等事件相关电位，推断使用者希望选择的字符，主要服务于辅助通信。(g.tec, 2009, Launch Announcement; Guger et al., 2012, Front Neurosci)

## 快速理解

使用者面对屏幕上的字符矩阵，在不同字符组依次闪烁时持续注意所需字符。系统结合脑电记录与刺激事件，判断哪些闪烁引发了目标相关的脑电响应，并将识别结果显示在屏幕上。完成一次字符选择后，可以继续选择下一个字符。(Fazel-Rezai et al., 2012, Front Neuroeng)

该系统提供的是从有限候选符号中进行选择的输入方式，而不是直接从自然思维中恢复任意句子。其设计面向存在严重运动及言语功能障碍、需要额外通信途径的使用者，同时也用于 BCI 研究与临床探索。无需手部按键并不意味着对视觉、注视能力、持续注意或任务理解没有要求。(g.tec, 2009, Launch Announcement; Jadavji et al., 2022, Cureus)

## 系统身份与设计目标

- **正式名称：** intendiX；厂商 2012 年公告亦使用 intendiX-SPELLER 指代拼写系统。
- **开发主体：** g.tec medical engineering GmbH，奥地利。
- **设计目标：** 将脑电拼写技术集成为可由照护者安装和操作的软硬件系统，降低非专业人员使用 BCI 的技术门槛。
- **主要用途：** 辅助与替代沟通（Augmentative and Alternative Communication, AAC），尤其是传统运动输出途径受损者的字符输入与消息表达。

以上身份与目标依据厂商历史发布材料。(g.tec, 2009, Launch Announcement; g.tec, 2012, SOCI Announcement)

**历史时间差异：** g.tec 于 2009-11-09 发布 intendiX 上市公告，2012 年的产品扩展公告亦追溯至 2009 年。厂商 2025 年历史回顾则将 intendiX 的推出列为 2007 年。现有材料不足以厘清 2007 年与 2009 年分别对应研发完成、早期推出还是正式上市的何种阶段，因此保留两种记录，并采用有同期公告支持的 2009-11-09 作为明确的公开上市公告日期。(g.tec, 2009, Launch Announcement; g.tec, 2012, SOCI Announcement; g.tec, 2025, History)

**系统范围与版本：** 本节点以早期 intendiX-SPELLER 产品及 2012、2022 年论文明确指名的实际使用为范围。2012 年预发布的屏幕叠加控制接口（Screen-Overlay-Control Interface, SOCI）属于另一个产品扩展，不将其游戏控制功能并入拼写系统。使用 g.tec 放大器或电极的其他 P300 研究也不自动归入 intendiX 验证证据。(g.tec, 2012, SOCI Announcement)

资料核验日期为 2026-12-07。尚未取得 intendiX 的完整原厂使用说明书、各研究的软件精确发布号、完整版本变更记录及当前在售型号的配置文件。下文按资料年份和具体实验配置描述，不把历史规格认定为现行产品规格。

## 系统架构与关键组成

### 早期产品组成

公开技术描述显示，早期 intendiX 包含集成有源脑电电极的电极帽、便携式生物信号放大器及运行 Windows 拼写软件的计算机。软件支持查看脑电波形及通道质量提示，并提供字符显示、个体化训练与输出功能。(Fazel-Rezai et al., 2012, Front Neuroeng，The first commercial BCI system，Fig. 7)

### 已公开的具体实验配置

以下参数来自 2012 年干电极验证研究，而不是所有 intendiX 产品的固定标称规格。

| 模块或规格 | 功能／参数及单位 | 对应版本与条件 | 来源 |
| --- | --- | --- | --- |
| 神经接口 | 头皮有源 EEG；8 个记录位置，另设参考和地 | 2012 年研究；非侵入式 | (Guger et al., 2012, Front Neurosci) |
| 电极帽与电极 | g.GAMMAcap；干电极 g.SAHARA；对照使用凝胶电极 g.BUTTERfly | 2012 年研究；干电极触点不穿透表皮 | (Guger et al., 2012, Front Neurosci) |
| 参考与地 | 右乳突参考、左乳突接地，两者均采用预涂凝胶电极贴片 | 2012 年研究 | (Guger et al., 2012, Front Neurosci) |
| 放大与数字化 | g.USBamp；24 bit；采样率 256 Hz | 2012 年研究 | (Guger et al., 2012, Front Neurosci) |
| 字符显示 | 行列（Row–Column, RC）闪烁矩阵；50 个候选项，包括 26 个英文字母、10 个数字、14 个特殊字符 | 2012 年研究，Fig. 1 | (Guger et al., 2012, Front Neurosci) |
| 处理及解码 | 0.5–30 Hz 带通，降采样至 64 Hz；线性判别分析（Linear Discriminant Analysis, LDA） | 2012 年研究；不同于图 3 的展示滤波条件 | (Guger et al., 2012, Front Neurosci) |
| 信息输出 | 屏幕显示所选字符 | 2012 年在线抄写任务 | (Guger et al., 2012, Front Neurosci) |

参数定位：Guger 等论文的 Materials and Methods，特别是 Experimental procedure、Hardware and software 及 Fig. 1–2。虽然论文图 3 展示了采用 0.1–30 Hz 带通及 50 Hz 陷波的脑电片段，但实验信号处理参数应以 Hardware and software 所述配置为准，不将图示滤波与分类流程混为一谈。

## 数据与控制流程

### 视觉刺激与目标识别

intendiX 的行列范式属于视觉事件相关电位（Event-Related Potential, ERP）BCI。目标刺激与非目标刺激所诱发的脑电响应存在可用于分类的差异；P300 是其中重要的正向 ERP 成分，但不应将分类器理解为只读取刺激后恰好 300 ms 的单个电位值。(Fazel-Rezai et al., 2012, Front Neuroeng，Introduction、P300 detection)

2012 年实验的实际流程如下：

1. **校准（Calibration）：** 使用者按指定目标抄写 WATER；系统获得已知目标与非目标刺激的训练数据，不显示在线分类反馈。
2. **刺激与采集：** 每次突出显示一行或一列，亮显 100 ms、间隔 60 ms；每行、每列各重复 15 次。
3. **ERP 特征处理：** 以刺激时刻为零点，提取 −100 至 +700 ms 的 EEG 时间段，利用刺激前 100 ms 做基线校正。
4. **分类：** 通过 LDA 计算个体化权重，并应用于随后的在线抄写任务 LUCAS。
5. **反馈：** 每次选择后在屏幕上呈现字符结果，进入下一次选择。

来源：Guger 等 2012 年论文的 Experimental procedure。上述时序为该实验所用设置，不能推定其他版本使用相同窗口及闪烁次数。(Guger et al., 2012, Front Neurosci)

### 选择时间与反馈

该实验每次字符选择包含 225 次行列闪烁。按单次刺激周期 160 ms 计算，仅刺激序列的名义时长约为：

$$
T_{stim}=225\times(0.100+0.060)=36\ \mathrm{s}
$$

其中 $T_{stim}$ 为名义刺激序列时长，尚未计入目标提示、反馈及其他等待时间。该计算仅用于解释实验配置下的时间约束，不是实际测得的字符输入速度。论文记录最后一次闪烁至屏幕反馈不足 1 s；这一指标也不是完成整个字符选择的总延迟。(Guger et al., 2012, Front Neurosci，Experimental procedure)

早期产品技术描述还提到可调整闪烁重复次数、保存个体化权重，以及统计式自动选择策略和非控制状态（No-control State）处理。本轮未取得这些策略的具体阈值、实现代码或误触发率验证。不能将描述的无意图抑制功能理解为已经证明不会产生错误选择。(Fazel-Rezai et al., 2012, Front Neuroeng，The first commercial BCI system)

屏幕结果构成视觉反馈；这里的闭环指用户选择、软件解码与结果反馈之间的交互过程，不涉及向脑组织直接施加电刺激。

## 实际验证与系统性能

### 1. 2012 年干电极在线拼写实验

Guger 等在开放办公环境中测试了 23 名健康成人（22–60 岁，6 名女性）。参与者视力正常或经矫正正常，使用上述 8 通道干电极配置。实验以 WATER 校准、LUCAS 在线抄写；准备时间报告为不足 5 min，并非全部训练与拼写时间。(Guger et al., 2012, Front Neurosci，Materials and Methods)

| 指标 | 2012 年干电极组（n = 23） | 2009 年历史凝胶电极组（n = 81） |
| --- | ---: | ---: |
| 平均分类准确率（均值 ± 标准差） | 90.4% ± 17.2% | 91.0% ± 18.5% |
| 准确率达到 100% 的参与者比例 | 69.6% | 72.8% |
| 准确率达到 80%–100% 的参与者比例 | 87.0% | 88.9% |
| 字符候选数量 | 50 | 36 |
| 均匀随机选择的机会水平 | 2% | 约 2.8% |

来源：同一 2012 年论文 Table 1 与 P300 BCI performance。凝胶电极组来自作者引用的 2009 年研究，而非同期随机分配的对照组。两组准确率差异未达统计显著；只有一名 2012 年受试者另外完成了凝胶电极测试。(Guger et al., 2012, Front Neurosci)

**解释边界：** 这是五字符在线抄写任务的结果，不能直接外推为自由文本、长期使用、患者人群或快速输入配置下的准确率。两组矩阵大小不同，未检出显著差异也不等于已通过预设等效性或非劣效性检验。该论文有厂商雇员及负责人参与，存在开发方利益关联。2009 年研究不另计为一项独立的 intendiX 成品验证，因为本轮没有核实其具体软件版本与上市产品的一致性。(Guger et al., 2012, Front Neurosci，Discussion、Conflict of Interest Statement; Guger et al., 2009, Neurosci Lett)

### 2. 2022 年重度神经功能障碍儿童临床项目

加拿大卡尔加里团队报告了一个采用多套商业与定制 BCI 的探索性临床项目。首批 10 名儿童年龄为 6–16 岁；intendiX 为其中的视觉 P300 拼写设备。拼写训练约 5 min 后建立分类器。(Jadavji et al., 2022, Cureus，Spelling、Results)

| 病例 | intendiX 实际使用记录 |
| --- | --- |
| P1 | 11 岁，四肢脑瘫；能够拼出多个单词，但难以持续参与任务 |
| P2 | 12 岁，Lesch–Nyhan 病伴严重肌张力障碍型四肢脑瘫；多次尝试未成功，并报告电极帽不适 |
| P6 | 11 岁，四肢脑瘫；正确选出 5 个目标字符中的全部 5 个，愿意继续训练 |
| P7 | 8 岁，四肢脑瘫；因头戴装置不适未继续该拼写任务 |
| P8 | 13 岁，急性脑干卒中后闭锁状态；能够完成部分其他 BCI 活动，但无法使用 intendiX 通信板 |

来源：Jadavji 等论文 Results 中的 Participant 1、2、6、7、8 病例描述。(Jadavji et al., 2022, Cureus)

该项目未将全部 10 名儿童纳入同一 intendiX 拼写试验，未报告适合计算统一设备成功率的标准化分母及完整性能数据。个案的 5/5 也不能证明长期准确率为 100%。研究说明临床使用具有个体差异，包括注意、注视、舒适度及参与意愿方面的限制；不能把其他 BCI 设备取得的游戏、环境控制或意识评估结果归属于 intendiX。

## 应用与转化状态

### 辅助通信功能

2009 年厂商公告记录了文本表达、语音朗读、打印及复制到电子邮件等功能，并宣布可提供租用评估。2012 年技术综述还描述了利用用户数据报协议（User Datagram Protocol, UDP）向其他计算机传递文本的能力。这些材料支持历史产品功能及商业推出，不证明外部设备控制的安全性或临床疗效。(g.tec, 2009, Launch Announcement; Fazel-Rezai et al., 2012, Front Neuroeng)

设计目标包含在照护者帮助下居家使用。公开研究支持部分使用者能够进行脑电拼写，但儿童项目同时存在未成功或未能持续使用的案例。居家长期自主通信的使用频次、照护负担、文字输入效率及相对于眼动等替代输入方式的获益，本轮尚未获得针对该产品的充分量化证据。(Jadavji et al., 2022, Cureus)

### 商业与监管边界

同期上市公告及 2022 年临床项目均提供了历史商业化证据。**截至本轮核验日（2026-12-07），当前生产、销售、租赁和技术支持状态未得到确认。** 本轮亦未取得 intendiX 对应具体版本、地区、预期用途的医疗器械监管文件，因此不判断其 FDA 许可、欧盟合规认证或其他地区的准入状态。

历史商品销售、使用商业设备开展人体研究以及临床有效性是不同事项。intendiX 的已核验用途为通信功能替代，不应据此描述为恢复运动或言语生理功能的治疗设备。

## 安全性、可靠性与适用限制

| 方面 | 证据及适用边界 |
| --- | --- |
| 视觉与注意要求 | 儿童临床项目报告因注意分散、难以持续注视而出现的使用困难。(Jadavji et al., 2022, Cureus) |
| 电极舒适度 | 2012 年 23 名健康成人短期使用干电极均未报告不适；2022 年部分儿童因电极帽不适未成功或未继续使用。两项研究的人群、配置和条件不同。(Guger et al., 2012, Front Neurosci; Jadavji et al., 2022, Cureus) |
| 伪迹与信号质量 | 2012 年研究指出干电极较易受到低频漂移、运动及环境电干扰的影响；其短期拼写结果不能替代其他场景的信号质量评价。(Guger et al., 2012, Front Neurosci，Discussion) |
| 输入速度及错误 | 闪烁重复次数关系到选择速度与准确率，固定的短词抄写准确率不能代表日常通信效率。(Guger et al., 2012, Front Neurosci; Fazel-Rezai et al., 2012, Front Neuroeng) |
| 停止与误触发 | 技术综述描述非控制状态处理功能，但尚未核验误选率及失效保护性能。(Fazel-Rezai et al., 2012, Front Neuroeng) |

2022 年项目总体报告累计 334 小时的多种 BCI 活动没有严重不良事件，并非 intendiX 单独累计 334 小时的安全性试验。(Jadavji et al., 2022, Cureus，Abstract)

涉及重复视觉刺激、人体电气连接、皮肤接触及严重运动障碍患者的实际使用时，需由适当专业人员结合个体情况及适用设备说明书评估。对于有光敏性发作风险、无法可靠表达不适或无法持续注意的使用者，不应仅凭“非侵入式”判断适用性。以上属于使用风险评估事项，不代表已观察到 intendiX 导致相关事件。

若通过外部接口发送通信内容或执行控制命令，还需评估信息隐私、错误输出的后果及停止机制。本轮没有核验产品专属长期不良事件监测、网络安全审计、医疗级电气安全认证或外部执行器安全验证，不能据此断言不存在风险。

## 版本演进与复现资料

现有资料可确认以下历史记录：

| 时间 | 已核验事件 | 边界 |
| --- | --- | --- |
| 2009-11-09 | 厂商发表 intendiX 上市公告 | 与 2025 年厂商所述 2007 年推出记录存在时间差异。(g.tec, 2009, Launch Announcement; g.tec, 2025, History) |
| 2012 年 | intendiX 干电极实验公开；另有 SOCI 预发布公告 | 不能将 SOCI 功能视为拼写系统所有版本的功能。(Guger et al., 2012, Front Neurosci; g.tec, 2012, SOCI Announcement) |
| 2022 年 | 儿童临床 BCI 项目报告使用 intendiX | 未报告精确软件发布号；不是新的产品版本发布。(Jadavji et al., 2022, Cureus) |

可供研究者进一步查阅的资料包括：

- [2012 年干电极原始研究全文](https://pmc.ncbi.nlm.nih.gov/articles/PMC3345570/)：Fig. 1–2、Materials and Methods、Table 1 提供实验配置及性能记录。
- [2012 年 P300 技术综述](https://doi.org/10.3389/fneng.2012.00014)：The first commercial BCI system 与 Fig. 7 描述历史产品组成及交互功能。
- [2022 年儿童临床项目全文入口](https://pmc.ncbi.nlm.nih.gov/articles/PMC9307353/)：提供病例及使用限制记录。

上述资料能够支持对历史实验配置的理解和部分方法复现，但本轮未取得 intendiX 专有软件源代码、原始分类器权重、研究原始 EEG 数据或完整刺激程序。建议复现时记录实际软件版本、电极及放大器型号、通道布局、采样率、矩阵布局、闪烁时序、训练策略、在线错误纠正方式及真实字符选择时长。未实际执行复现实验。

## 关键文献与资料

在线资料核验日期：2026-12-07。厂商发布材料用于支持身份、历史上市及功能声明；论文用于支持其实际研究条件和结果。厂商参与的研究不视为完全独立的产品验证。

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| (g.tec, 2009, Launch Announcement) | g.tec medical engineering GmbH. 2009. intendiX - Communication by Thoughts: First Patient-Ready System on the Market | CNW，2009-11-09 | [原始厂商新闻稿](https://www.newswire.ca/news-releases/intendix---communication-by-thoughts-first-patient-ready-system-on-themarket-538877601.html) | 厂商发布公告；全文 | 历史上市、设计目标、租赁及输出功能；不验证监管状态与当前在售情况 |
| (g.tec, 2012, SOCI Announcement) | g.tec Guger Technologies OG. 2012. “intendiX-SOCI”: g.tec Introduces Mind-controlled Computer Gaming at CeBIT2012 | CNW，2012-03-05 | [原始厂商新闻稿](https://www.newswire.ca/news-releases/intendix-soci-gtec-introduces-mind-controlled-computer-gaming-at-cebit2012-509747061.html) | 厂商发布公告；全文 | 区分 SPELLER 与 SOCI；SOCI 在公告中属于预发布，不能证明后续正式上市 |
| (g.tec, 2025, History) | g.tec. 2025. The g.tec Story: 25 Years of Neurotechnology Innovation | 官方网站，2025-02-06 | [历史回顾](https://www.gtec.at/2025/02/06/25-years-of-neurotechnology-innovation/) | 厂商历史回顾 | 将 intendiX 推出列为 2007 年；与同期及后续公告的 2009 年记录有差异，未核实两者所指阶段 |
| (Guger et al., 2012, Front Neurosci) | Guger C, Krausz G, Allison BZ, Edlinger G. 2012. Comparison of Dry and Gel Based Electrodes for P300 Brain–Computer Interfaces | Frontiers in Neuroscience, 6, 60 | [DOI](https://doi.org/10.3389/fnins.2012.00060)；[PMC 全文](https://pmc.ncbi.nlm.nih.gov/articles/PMC3345570/) | 原始人体实验；核验全文关键章节 | Methods、Fig. 1–3、Table 1、Discussion、利益冲突声明；明确使用 intendiX，健康成人短期抄写，历史对照且存在厂商关联 |
| (Fazel-Rezai et al., 2012, Front Neuroeng) | Fazel-Rezai R, Allison BZ, Guger C, Sellers EW, Kleih SC, Kübler A. 2012. P300 brain computer interface: current challenges and emerging trends | Frontiers in Neuroengineering, 5, 14 | [DOI](https://doi.org/10.3389/fneng.2012.00014)；[期刊全文](https://www.frontiersin.org/journals/neuroengineering/articles/10.3389/fneng.2012.00014/full) | 技术综述；核验全文相关章节 | P300 detection、The first commercial BCI system、Fig. 7；历史产品组成与功能，含厂商作者，不是独立产品性能试验 |
| (Guger et al., 2009, Neurosci Lett) | Guger C, Daban S, Sellers E, Holzner C, Krausz G, Carabalona R, Gramatica F, Edlinger G. 2009. How many people are able to control a P300-based brain-computer interface (BCI)? | Neuroscience Letters, 462(1), 94–98 | [DOI](https://doi.org/10.1016/j.neulet.2009.06.045)；[PubMed](https://pubmed.ncbi.nlm.nih.gov/19545601/) | 原始研究；核验文献身份及摘要，历史对照数据另据 2012 年论文 Table 1 | P300 行列拼写历史研究；未核验与上市 intendiX 具体发布版本的一致性，不作为单独成品验证 |
| (Jadavji et al., 2022, Cureus) | Jadavji Z, Zewdie E, Kelly D, Kinney-Lang E, Robu I, Kirton A. 2022. Establishing a Clinical Brain-Computer Interface Program for Children With Severe Neurological Disabilities | Cureus, 14(6), e26215 | [DOI](https://doi.org/10.7759/cureus.26215)；[PMC 全文](https://pmc.ncbi.nlm.nih.gov/articles/PMC9307353/) | 原始临床项目报告；核验 PubMed 摘要与 PMC 公开正文相关段落 | Spelling、Results 病例描述；实际使用、失败与舒适度限制；非 intendiX 专项对照试验，无统一产品准确率 |
