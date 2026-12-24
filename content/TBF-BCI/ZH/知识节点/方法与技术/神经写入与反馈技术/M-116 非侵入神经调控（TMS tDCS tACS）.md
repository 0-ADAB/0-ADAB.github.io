---
publish: true
type: method
title: "非侵入神经调控（TMS/tDCS/tACS）"
description: "三类经颅非侵入刺激：TMS 以磁场诱发皮层电位、tDCS 以弱直流电偏移膜电位、tACS 以交流电场夹带振荡节律；在 BCI 中多作为增强或调节手段而非信号通路，其证据强度按「生理效应 → 行为效应 → 临床疗效」逐级递减。"
aliases: []
review_status: needs_review
agent: DeepSeek-V4.1-Flash
source: "⟲ 主题对应脑科学森林（2026-12-07 二阶段核对记录，判定与候选见 帮助文档/二阶段⟲重叠核对台账.md；本页已由 DeepSeek-V4.1-Flash 建实，不替换正文）"
---

# 非侵入神经调控（TMS/tDCS/tACS）

> **一句话定义：** 非侵入神经调控指在头皮外施加磁场或电流以改变皮层兴奋性与振荡活动的一类技术，在 BCI 中主要作为「提升可解码性或改善功能」的辅助手段，而非 BCI 本身的信号或输出通路 (Nitsche et al., 2008, Brain Stimul)。

## 快速理解

这一页在 BCI 知识库里的位置容易让人误解。神经调控不是「读出」，也不是「写入某个具体信息」——它改变的是**一片皮层的兴奋性水平或振荡节律**，而不是编码一个比特。把它和 ICMS 那种能诱发具体感知的皮层内微刺激混为一谈，是常见的错误。

读这一页时抓住三层区分。

第一层是**参数与靶点**。TMS 的强度按静息运动阈值（resting motor threshold, RMT）的百分比给，脉冲数、频率、序列模式（单脉冲、成对脉冲、重复 TMS 的各型模式）各自对应不同的生理效应；tDCS 的剂量是电流强度乘时长（常写作 mA × min），靶点由电极位置决定，而电极尺寸决定电流的空间弥散；tACS 的剂量还多一个频率参数，且频率决定它想夹带哪个节律。同一个「2 mA 20 分钟」在不同电极布置下是完全不同的干预。

第二层是**生理效应与行为效应**。生理效应指 MEP 幅度变化、EEG 功率变化、皮层兴奋性改变，这类结果相对稳定、可重复性中等。行为效应指运动学习速度、记忆成绩、注意表现的变化，这类结果效应量小、重复性差。临床疗效指患者群体的症状改善，这类结果需要随机对照试验，而多数 BCI 相关的调控研究没有做到这一步。

第三层是**在 BCI 中的角色**。目前有三条路径：一是**离线预处理**，在 BCI 训练前做一次调控以提升后续可解码性；二是**在线闭环**，根据实时脑状态调整刺激参数（这类系统更接近闭环 BCI 的「写入端」）；三是**独立的治疗手段**，与 BCI 只是共用受试者人群。三者的证据要求完全不同，文献里常被混着引用。

还有一条必须写明的边界：**监管状态**。TMS 与 tDCS 在部分适应证上已有地区性批准（如难治性抑郁），但「作为 BCI 辅助手段提升解码性能」不在任何已批准适应证内。凡涉及监管，必须注明地区与核验日期。

阅读路径：先读 TMS（空间分辨率最高、参数体系最复杂），再读 tDCS（设备最简单、剂量学争议最大），最后读 tACS（最年轻、机制最不确定）。

## 经颅磁刺激（TMS）

### 作用机制

[[TBF-BS/ZH/03_方法与模型轴/因果干预/经颅磁刺激|经颅磁刺激]] (transcranial magnetic stimulation, TMS) 依法拉第电磁感应工作：线圈内快速反转的电流产生时变磁场，在下方皮层诱发涡流，使膜电位去极化至阈值而放电 (Hallett, 2007, Neuron)。由此有三条硬约束：figure-8 线圈有效分辨率约 1–2 cm，穿透深度随距离快速衰减，深部结构须以 H 形线圈换取深度而牺牲聚焦性 (Deng et al., 2013, Brain Stimul)；脉冲时程亚毫秒级，时间分辨率远高于血流动力学成像 (Rossini et al., 2015, Clin Neurophysiol)。对 BCI 而言其双重身份须写清：TMS 更常是评估工具，单脉冲测皮层脊髓兴奋性，与脑电联用测有效连接并以扰动复杂性指数 (perturbational complexity index, PCI) 量化皮层反应 (Casali et al., 2013, Sci Transl Med)，而非增强手段。

### 刺激参数范围

剂量不是单一数字，而是强度乘频率乘脉冲数乘序列的四元组。强度以静息运动阈值 (resting motor threshold, RMT) 或活动运动阈值的百分比表示，单脉冲研究常用 80%–120% RMT，阈值按靶点逐人测定，同一百分比对应的绝对场强因人而异 (Rossini et al., 2015, Clin Neurophysiol)。波形分单相与双相，线圈有 figure-8、H 形与锥形，靶点多为初级运动皮层手区，其次为背外侧前额叶。重复 TMS 的常规模式为 1 Hz 抑制与 5–20 Hz 易化；θ 爆发刺激 (theta burst stimulation, TBS) 以 50 Hz 三脉冲串按 5 Hz 间隔共给 600 个脉冲，间歇式易化、连续式抑制，全程数分钟 (Huang et al., 2005, Neuron)。加速方案压缩的是序列密度而非单串参数。

### 安全边界

权威文本是国际临床神经生理学联盟 (International Federation of Clinical Neurophysiology, IFCN) 安全指南 (Rossi et al., 2009, Clin Neurophysiol) 及其十余年后的更新版 (Rossi et al., 2021, Clin Neurophysiol)。癫痫罕见但非零：逾三十万次会话的汇总显示标化发生率约每十万次会话七例，六成以上发生于首次暴露、四分之三在前三次内，故既往无暴露本身即风险因素 (Rossi et al., 2021, Clin Neurophysiol)。操作要求受试者与操作者均佩戴合格耳塞或耳罩，铁磁植入物、颅内电极与心脏起搏器须逐项评估；早期安全表按强度与频率分层给出单串脉冲数、串长与会话上限，2021 版未另立新表而援引旧表。须强调这些是共识推荐而非法规强制限值，超限不违法却构成伦理与责任风险，二者不可混写。

### 对 BCI 性能的影响证据

证据分三层。第一层是评估：TMS 与脑电联用的 PCI 已用于无反应患者意识检测，与意识障碍人群的 BCI 诊断角色相关 (Casali et al., 2013, Sci Transl Med)；反向因果亦有支持，[[TBF-BCI/ZH/知识节点/概念与原理/神经表征与认知行为/运动想象|运动想象]] BCI 训练可提升手肌皮层表征幅度 (Pichiorri et al., 2011, J Neural Eng)、依脑电去同步水平选择性降低皮层内抑制 (Takemi et al., 2018, Neuroimage)，诱发电位亦可充当神经反馈信号 (Liang et al., 2020, Neuroimage Clin)，但 BCI 准确率与兴奋性升高并不相关 (Vasilyev et al., 2017, Neuropsychologia)。第二层是增强：11 名受试的 5 Hz 方案仅使离线准确率呈趋势提高 (Jia et al., 2021, Annu Int Conf IEEE Eng Med Biol Soc)，26 例卒中试验的提升只见于无病灶亚组 (Jia et al., 2025, IEEE Trans Biomed Eng)，8 名健康受试 iTBS 打运动皮层未见改善 (Ding et al., 2021, Front Cell Neurosci)，52 名受试改打右背外侧前额叶则见改善 (Chen et al., 2025, J Neuroeng Rehabil)；这些研究混合了单次即时效应与数周累积方案，样本小、靶点不一、结论相互抵消。第三层是治疗：卒中康复有随机对照试验，群体疗效受参数与病灶调节。现有检索范围内未见 BCI 场景下 TMS 增强解码的系统评价（检索截至 2026 年 12 月）。

### 监管与使用限制

监管状态须标地区与核验日期。美国食品药品管理局于 2008 年 12 月 16 日经 510(k) 实质等同程序清关首个 rTMS 抑郁治疗系统，产品代码 OBP、法规编号 882.5805、类别 II (U.S. Food and Drug Administration, 2008, openFDA 510(k) K083538)。rTMS 此后在多个辖区获批用于难治性抑郁等适应证，但「提升 BCI 性能」不在任何已批准适应证内，作临床用途即属超适应证。研究用途须经伦理批准与知情同意，健康受试者亦然；中国国家药品监督管理局与欧盟的适应证清单待核验。核验日期 2026-12-07。

## 经颅直流电刺激（tDCS）

### 作用机制

[[TBF-BS/ZH/03_方法与模型轴/因果干预/经颅直流电刺激|经颅直流电刺激]]（transcranial direct current stimulation, tDCS）经头皮电极通以弱直流电，使皮层神经元静息膜电位小幅去极化或超极化，改变自发放电率与兴奋性，而不直接诱发动作电位 (Fertonani et al., 2017, Neuroscientist)。运动皮层中阳极升高兴奋性、阴极降低，幅度可达约 40%；右美沙芬压制两极后效应、卡马西平只消除阳极效应，提示后效应依赖 NMDA 受体介导的类长时程增强可塑性 (Liebetanz et al., 2002, Brain)；极性方向随靶区与刺激时状态而变 (Nitsche et al., 2008, Brain Stimul)。颅内记录显示浅层脑区电场峰值仅约 0.5 V/m (Opitz et al., 2016, Sci Rep)，电流在头皮与颅骨大量分流，颅骨厚度与脑脊液分布差异令同等电流下脑内电场相差数倍，此即剂量学争议之源 (Esmaeilpour et al., 2018, Brain Stimul)。

### 刺激参数范围

常用参数为 1–2 mA 电流、单次 10–30 min、电极面积 25–35 cm²，靶点按 10-20 系统定位（如阳极 C3、阴极对侧眶上），并区分刺激后测试的离线与刺激同时作业的在线 (Nitsche et al., 2008, Brain Stimul)。剂量学核心量是电流密度（mA/cm²）而非总电流：面积减半即密度加倍，边缘另有集中，名义值只是均值，累积量还须报总电荷（C）与电荷密度（C/cm²） (Bikson et al., 2016, Brain Stimul)。高密度 tDCS（HD-tDCS）用厘米级电极按 4×1 排布，低总电流下电流更局灶，其剂量—效应证据少于常规双电极方案 (Esmaeilpour et al., 2018, Brain Stimul)。

### 安全边界

限值须区分性质：Bikson 等的共识将常规方案界定为单次不超过 40 min、4 mA、7.2 C，汇总逾 33,200 次会话无严重不良事件，属推荐性证据边界而非法规强制限值 (Bikson et al., 2016, Brain Stimul)；国际临床神经生理学联盟（IFCN）指南把低强度常规经颅电刺激定为低于 4 mA、每日不超过 60 min (Antal et al., 2017, Clin Neurophysiol)。最常见不良事件是电极下皮肤灼伤与红斑，与电极准备、盐水浸渍及刺激时长有关，其次为头痛与疲劳，癫痫史、颅内金属植入物与颅骨缺损需个体化评估。单次即时风险与多次累积电荷须分开评估，高密度 tDCS 与经颅随机噪声刺激的安全数据更少。争议正在此：动物模型提示脑内电流密度达 6.3–13 A/m² 才致损伤，比常规 tDCS 高一个数量级以上 (Bikson et al., 2016, Brain Stimul)，而人类神经生理探测显示剂量—反应呈状态依赖的非单调形态 (Esmaeilpour et al., 2018, Brain Stimul)。

### 对 BCI 性能的影响证据

证据须分三级。离线调控后测解码研究不少，但样本小、方向不一。在线闭环方面，Baxter 等在感觉运动节律 BCI 训练中同步施加高密度 tDCS，报告阳极条件缩短命中时间，样本小 (Baxter et al., 2016, Brain Stimul)。治疗性应用方面，Ang 等的假刺激对照试验在 19 例慢性卒中患者中见 tDCS 组在线准确率更高，但两组 Fugl-Meyer 评分在任一时点均无组间差异 (Ang et al., 2015, Arch Phys Med Rehabil)；同组双盲试验（19 例，1 mA、20 min、阳极同侧 M1）仅见获益趋势 (Chew et al., 2020, Front Neurol)。纳入 9 项研究的 meta 分析认为无足够证据表明活性 tDCS 加 BCI 优于假刺激加 BCI 或单用 BCI，证据质量极低 (Lima et al., 2024, Clin Rehabil)；16 项研究、432 名受试者的综述认为健康人阳极 M1 刺激可能增强运动想象训练，卒中 BCI 方案中获益较不明确 (Bek et al., 2025, Eur J Neurosci)。以 BCI 解码性能为主要终点的大样本试验，现有检索范围内未见；非 BCI 场景的阴性参照为 82 例慢性卒中患者 2 mA、20 min、M1-眶上蒙太奇 tDCS 叠加机器人训练，Fugl-Meyer 增益与假刺激无差异（+6.97 对 +7.73，$p=0.46$） (Edwards et al., 2019, Restor Neurol Neurosci)。

### 监管与使用限制

监管状态按地区而异且逐年变化（本节核验日期 2026-12-07）。多数辖区把 tDCS 设备按医疗器械管理，临床使用限于研究方案或处方使用，研究者须取得伦理批准并履行知情同意与不良事件报告 (Antal et al., 2017, Clin Neurophysiol)。美国对消费级 tDCS 的监管长期存在解释空间与执法灰色地带，合规状态须按产品与时间逐一核对 (Wexler, 2015, J Law Biosci)。提升 BCI 性能不构成任何已批准适应证，已发表的 BCI 联合 tDCS 研究均在研究性框架下进行 (Brunoni et al., 2012, Brain Stimul)。中国注册审批状态与分类编码未取得权威原文，待核验。

## 经颅交流电刺激（tACS）

### 作用机制

tACS 向头皮施加单一频率的正弦交变电流，在皮层形成同频交变电场，干预内源性振荡的时相与幅度。夹带（entrainment）说认为皮层振荡器被外加频率俘获，顶枕区 10 Hz 刺激并同步记录脑电可见 α 功率升高与相位对齐 (Helfrich et al., 2014, Curr Biol)。反对意见来自后效应研究：间歇 α 频率刺激虽复现刺激后 α 功率升高，却无相位连续对齐，作者认为更可能源于可塑性 (Vossen et al., 2015, Brain Stimul)。刺激期伪迹远大于神经信号，证据多取自刺激前后比较，夹带是否真实发生、效应能维持多久仍无定论 (Herrmann et al., 2013, Front Hum Neurosci)。作用位点亦受质疑：幻视可源自视网膜 (Schutter et al., 2010, Clin Neurophysiol)，运动系统效应可源自外周神经经皮激活 (Asamoah et al., 2019, Nat Commun)。与改变兴奋性水平的 tDCS 不同，tACS 改变振荡的时相与幅度，对依赖 μ/β 调制的运动想象 BCI 原理上更对症，但该优势仍属推论。

### 刺激参数范围

tACS 的核心参数是频率而非剂量。强度常取 1–2 mA 峰峰值，模型估计 1 mA 接近或低于皮层放电阈值、2 mA 明显高于阈值 (Herrmann et al., 2013, Front Hum Neurosci)；共识工作区间为强度小于 4 mA、每日不超过 60 min、电极面积 1–100 cm²、总电荷不超过 7.2 C，属推荐限值而非法规强制限值 (Antal et al., 2017, Clin Neurophysiol)。频率须匹配靶点：顶枕 α 靶取 8–12 Hz 或个体静息峰值频率，感觉运动 μ/β 靶取 8–30 Hz。电极布置有两电极对置与高密度环形，后者聚焦更好而电场更弱。单次时长多为 10–20 min，已发表单次最长为 1.5 mA、40/60/80 Hz、45±10 min，多日方案为 1.5 mA、个体 α 频率、每日 20 min 连续 5 天 (Antal et al., 2017, Clin Neurophysiol)。时序是可独立变化的第三个变量：在线同步、离线前后与相位锁定闭环三者的效应量与伪迹代价并不同质。

### 安全边界

不良事件以电极下刺痛、瘙痒、红斑、头痛与疲乏为主，多在刺激结束后短时消退，整体安全判断基于数万次会话的汇总 (Antal et al., 2017, Clin Neurophysiol)。差别在证据总量：tACS 迄今未见持续性不良事件报告，但报告数量远少于 tDCS，正式安全指南对两者均未建立 (Matsumoto et al., 2017, Clin Neurophysiol Pract)。频率相关风险缺乏直接证据，本页检索范围内未见 tACS 频率设置与心脏节律事件或癫痫发作关联的人体研究，将电极路径跨过心脏列为禁忌属保守推断，标注待核验。现有结论仅覆盖健康成人、单次或数日、上述强度与时长区间，超出区间的参数没有安全数据支撑。

### 对 BCI 性能的影响证据

这一层证据 2024 年后才出现，量少且集中于健康人、单次刺激、小样本。按个体静息感觉运动节律峰值 μ 频率施加 20 min 刺激后，10 名健康受试者的 μ 事件相关去同步与在线左右手运动想象成绩提升，10 名主动对照未见改善 (Liu et al., 2025, J Neural Eng)。混合运动想象与稳态视觉诱发电位 BCI 中，20 名健康受试者刺激后融合正确率达 90.25%±11.40%，显著高于刺激前 (Li et al., 2024, IEEE Trans Neural Syst Rehabil Eng)。反向证据是：14 名健康受试者在调幅刺激期间，Laplacian 滤波解码由 72%±8% 降至接近机会水平的 58%±9%，改用 SSD 联合波束成形才维持 76%±9%，说明在线刺激的首要障碍是伪迹而非增益不足 (Vermehren et al., 2026, IEEE Trans Neural Syst Rehabil Eng)。三项研究均无假刺激对照或仅设主动对照、均未纳入患者，只支持单次即时效应，不支持多次累积效应与患者群体疗效。

### 监管与使用限制

tACS 基本处于研究阶段，尚无任何地区批准其用于临床治疗或 BCI 增强。美国 FDA 510(k) 数据库中名称含 transcranial 的清除记录集中于颅电刺激器（适应证为失眠与焦虑）、经颅磁刺激器与经颅多普勒，未见 tACS 专用适应证 (U.S. Food and Drug Administration, 2026, openFDA 510(k) 数据库)；欧洲与中国结论未逐条核验，待核验。指南给出的是伦理与监管建议而非强制标准：研究用途须经伦理委员会批准，知情同意须告知电流参数与未知风险，对消费级设备的宣称保持警惕 (Antal et al., 2017, Clin Neurophysiol)。消费级设备的安全性与有效性未经监管评估，其认知增强或 BCI 提速宣称不构成可用证据；刺激与解码同时进行时须预先声明伪迹抑制方法与失败判据。

## 关键文献与资料

| 归属小节 | 正文引用 | 作者／机构、年份与题名 | 期刊／发布信息 | DOI／稳定链接 | 来源性质 | 主要支持与限制 |
| --- | --- | --- | --- | --- | --- | --- |
| [[TBF-BS/ZH/03_方法与模型轴/因果干预/经颅磁刺激\|经颅磁刺激]]（TMS） | (Casali et al., 2013, Sci Transl Med) | Casali AG, Gosseries O, Rosanova M, et al., 2013, A theoretically based index of consciousness independent of sensory processing and behavior | Sci Transl Med, 2013, 5(198): 198ra105 | 10.1126/scitranslmed.3006294 | 原始研究 | 题录级核验 (Crossref，含全作者列表)。支持 PCI 作为 TMS-EEG 扰动复杂度指标及其与意识水平的关联；不能支持 PCI 可直接预测 BCI 控制能力。 |
| [[TBF-BS/ZH/03_方法与模型轴/因果干预/经颅磁刺激\|经颅磁刺激]]（TMS） | (Chen et al., 2025, J Neuroeng Rehabil) | Chen J, Liu Q, Chen G, et al., 2025, iTBS on RDLPFC improves performance of motor imagery: a brain-computer interface study combining EEG and fNIRS | J Neuroeng Rehabil, 2025, 22(1): 172 | 10.1186/s12984-025-01688-8 | 随机对照试验 (含假刺激) | 摘要级核验 (PubMed 40745321)。支持右背外侧前额叶靶点的正向结果 (n=52 健康受试)；健康人群、单中心、未在患者中验证，不能支持临床 BCI 适应证。 |
| [[TBF-BS/ZH/03_方法与模型轴/因果干预/经颅磁刺激\|经颅磁刺激]]（TMS） | (Deng et al., 2013, Brain Stimul) | Deng ZD, Lisanby SH, Peterchev AV, 2013, Electric field depth–focality tradeoff in transcranial magnetic stimulation: simulation comparison of 50 coil designs | Brain Stimul, 2013, 6(1): 1–13 | 10.1016/j.brs.2012.02.005 | 计算仿真研究 | 题录级核验 (Crossref)。支持深度与聚焦性的权衡关系及 H 形线圈的代价；不能给出某一临床方案的疗效或安全结论。 |
| [[TBF-BS/ZH/03_方法与模型轴/因果干预/经颅磁刺激\|经颅磁刺激]]（TMS） | (Ding et al., 2021, Front Cell Neurosci) | Ding Q, Lin T, Wu M, et al., 2021, Influence of iTBS on the acute neuroplastic change after BCI training | Front Cell Neurosci, 2021, 15: 653487 | 10.3389/fncel.2021.653487 | 原始研究 ([[TBF-BS/ZH/04_证据与推理轴/研究设计/交叉设计\|交叉设计]]) | 摘要级核验 (PubMed 33776653)。支持「iTBS 打运动皮层不改善 BCI 准确率」这一阴性结果 (n=8)；样本小、单靶点，不能推广到其他靶点或患者群体。 |
| [[TBF-BS/ZH/03_方法与模型轴/因果干预/经颅磁刺激\|经颅磁刺激]]（TMS） | (Hallett, 2007, Neuron) | Hallett M, 2007, Transcranial magnetic stimulation: a primer | Neuron, 2007, 55(2): 187–199 | 10.1016/j.neuron.2007.06.026 | 综述 | 题录级核验 (Crossref)。支持电磁感应原理与刺激基本量概念；不能支持具体安全阈值，也不涉及 BCI 疗效。 |
| [[TBF-BS/ZH/03_方法与模型轴/因果干预/经颅磁刺激\|经颅磁刺激]]（TMS） | (Huang et al., 2005, Neuron) | Huang YZ, Edwards MJ, Rounis E, Bhatia KP, Rothwell JC, 2005, Theta burst stimulation of the human motor cortex | Neuron, 2005, 45(2): 201–206 | 10.1016/j.neuron.2004.12.033 | 原始研究 | 题录级核验 (Crossref)。支持 TBS 的脉冲串结构 (50 Hz 三脉冲、5 Hz 间隔、共 600 脉冲) 与间歇式／连续式方向相反的效应；不能支持其在 BCI 中的增益。 |
| [[TBF-BS/ZH/03_方法与模型轴/因果干预/经颅磁刺激\|经颅磁刺激]]（TMS） | (Jia et al., 2021, Annu Int Conf IEEE Eng Med Biol Soc) | Jia T, Mo L, Li C, et al., 2021, 5 Hz rTMS improves motor-imagery based BCI classification performance | Annu Int Conf IEEE Eng Med Biol Soc, 2021: 6116–6120 | 10.1109/EMBC46164.2021.9630102 | 会议论文 | 摘要级核验 (PubMed 34892512)。支持 5 Hz 方案使离线准确率呈趋势改善 (p<0.1, n=11)；未达常规显著性、无独立重复，不能作为增强方案的推荐依据。 |
| [[TBF-BS/ZH/03_方法与模型轴/因果干预/经颅磁刺激\|经颅磁刺激]]（TMS） | (Jia et al., 2025, IEEE Trans Biomed Eng) | Jia T, Mo L, McGeady C, et al., 2025, Cortical activation patterns determine effectiveness of rTMS-induced motor imagery decoding enhancement in stroke patients | IEEE Trans Biomed Eng, 2025, 72(3): 1200–1208 | 10.1109/TBME.2024.3492977 | 随机对照试验 (探索性) | 摘要级核验 (PubMed 39504275)。支持疗效依赖病灶与刺激侧的亚组结论 (n=26)；亚组样本极小，不能外推为普遍增益或临床推荐。 |
| [[TBF-BS/ZH/03_方法与模型轴/因果干预/经颅磁刺激\|经颅磁刺激]]（TMS） | (Liang et al., 2020, Neuroimage Clin) | Liang WD, Xu Y, Schmidt J, et al., 2020, Upregulating excitability of corticospinal pathways in stroke patients using TMS neurofeedback; a pilot study | Neuroimage Clin, 2020, 28: 102465 | 10.1016/j.nicl.2020.102465 | 原始研究 (先导) | 摘要级核验 (PubMed 33395961)。支持 TMS 诱发电位可作神经反馈信号；n=7、无对照，不能支持其改善 BCI 解码或功能结局。 |
| [[TBF-BS/ZH/03_方法与模型轴/因果干预/经颅磁刺激\|经颅磁刺激]]（TMS） | (Pichiorri et al., 2011, J Neural Eng) | Pichiorri F, De Vico Fallani F, Cincotti F, et al., 2011, Sensorimotor rhythm-based brain-computer interface training: the impact on motor cortical responsiveness | J Neural Eng, 2011, 8(2): 025020 | 10.1088/1741-2560/8/2/025020 | 原始研究 | 摘要级核验 (PubMed 21436514)。支持 BCI 训练可提升皮层兴奋性且仅见于掌握策略者；方向是 BCI 改变 TMS 指标，不能反推 TMS 提升 BCI。 |
| [[TBF-BS/ZH/03_方法与模型轴/因果干预/经颅磁刺激\|经颅磁刺激]]（TMS） | (Rossi et al., 2009, Clin Neurophysiol) | Rossi S, Hallett M, Rossini PM, Pascual-Leone A, 2009, Safety, ethical considerations, and application guidelines for the use of transcranial magnetic stimulation in clinical practice and research | Clin Neurophysiol, 2009, 120(12): 2008–2039 | 10.1016/j.clinph.2009.08.016 | 学会指南 | 题录级核验 (Crossref)。支持按强度与频率分层的脉冲数上限表与筛查流程；不能反映 2021 年后的新增证据。 |
| [[TBF-BS/ZH/03_方法与模型轴/因果干预/经颅磁刺激\|经颅磁刺激]]（TMS） | (Rossi et al., 2021, Clin Neurophysiol) | Rossi S, Antal A, Bestmann S, et al., 2021, Safety and recommendations for TMS use in healthy subjects and patient populations, with updates on training, ethical and regulatory issues: expert guidelines | Clin Neurophysiol, 2021, 132(1): 269–306 | 10.1016/j.clinph.2020.10.003 | 学会指南 | 全文核验 (PMC9094636)。支持癫痫标化风险、听力保护、植入物与起搏器处理、H 线圈数据；原文自陈几乎无安全性专设研究、无法给出证据等级，故不能当作法规限值或剂量-效应定量依据。 |
| [[TBF-BS/ZH/03_方法与模型轴/因果干预/经颅磁刺激\|经颅磁刺激]]（TMS） | (Rossini et al., 2015, Clin Neurophysiol) | Rossini PM, Burke D, Chen R, et al., 2015, Non-invasive electrical and magnetic stimulation of the brain, spinal cord, roots and peripheral nerves: basic principles and procedures for routine clinical and research application. An updated report from an I.F.C.N. Committee | Clin Neurophysiol, 2015, 126(6): 1071–1107 | 10.1016/j.clinph.2015.02.001 | 学会共识／技术报告 | 题录级核验 (Crossref)。支持阈值定义、参数报告规范与常规操作流程；不提供 BCI 场景下的有效性证据。 |
| [[TBF-BS/ZH/03_方法与模型轴/因果干预/经颅磁刺激\|经颅磁刺激]]（TMS） | (Takemi et al., 2018, Neuroimage) | Takemi M, Maeda T, Masakado Y, Siebner HR, Ushiba J, 2018, Muscle-selective disinhibition of corticomotor representations using a motor imagery-based brain-computer interface | Neuroimage, 2018, 183: 597–605 | 10.1016/j.neuroimage.2018.08.070 | 原始研究 | 摘要级核验 (PubMed 30172003)。支持脑状态依赖 TMS 可显示 MI-BCI 的选择性去抑制；样本小、健康受试，不能支持临床 BCI 增益。 |
| [[TBF-BS/ZH/03_方法与模型轴/因果干预/经颅磁刺激\|经颅磁刺激]]（TMS） | (U.S. Food and Drug Administration, 2008, openFDA 510(k) K083538) | U.S. Food and Drug Administration, 2008, 510(k) premarket notification K083538, NeuroStar TMS Therapy System, Model 1.1 (申请人 Neuronetics) | openFDA 510(k) 数据库，decision\_date 2008-12-16，product\_code OBP，regulation\_number 882.5805，class II | https://api.fda.gov/device/510k.json?search=k\_number:K083538 | 监管数据库记录 | 记录级核验 (openFDA API 返回原始字段)。支持美国 2008 年对 rTMS 抑郁治疗系统的上市前清关时点与器械分类；不能支持任何 BCI 相关适应证，也不能代表中国或欧盟的批准状态。 |
| [[TBF-BS/ZH/03_方法与模型轴/因果干预/经颅磁刺激\|经颅磁刺激]]（TMS） | (Vasilyev et al., 2017, Neuropsychologia) | Vasilyev A, Liburkina S, Yakovlev L, Perepelkina O, Kaplan A, 2017, Assessing motor imagery in brain-computer interface training: psychological and neurophysiological correlates | Neuropsychologia, 2017, 97: 56–65 | 10.1016/j.neuropsychologia.2017.02.005 | 原始研究 | 摘要级核验 (PubMed 28167121)。支持 BCI 准确率与皮层脊髓兴奋性升高的解耦 (n=19 健康受试)；不能据此否定其他靶点或其他指标的相关性。 |
| [[TBF-BS/ZH/03_方法与模型轴/因果干预/经颅直流电刺激\|经颅直流电刺激]]（tDCS） | (Ang et al., 2015, Arch Phys Med Rehabil) | Ang KK, Guan C, Phua KS, et al. 2015. Facilitating effects of tDCS on motor imagery BCI with robotic feedback for stroke rehabilitation | Arch Phys Med Rehabil, 96(3 Suppl):S79-S87 | 10.1016/j.apmr.2014.08.008 | 随机对照试验 | 摘要级核验。支持在线准确率提升而临床评分无组间差异；n=19，不能外推到其他人群与参数。 |
| [[TBF-BS/ZH/03_方法与模型轴/因果干预/经颅直流电刺激\|经颅直流电刺激]]（tDCS）；经颅交流电刺激（tACS） | (Antal et al., 2017, Clin Neurophysiol) | Antal A, Alekseichuk I, Bikson M, et al. 2017. Low intensity transcranial electric stimulation: safety, ethical, legal regulatory and application guidelines | Clin Neurophysiol. 2017;128(9):1774-1809 | 10.1016/j.clinph.2017.06.001 | 专家共识/指南（全文已读） | 支持 <4 mA、≤60 min/日、1–100 cm²、≤7.2 C 的低强度界定与最长单次/多日 tACS 记录；属推荐区间而非法规强制限值，不覆盖超区间参数，也不构成个体安全性保证。 |
| [[TBF-BS/ZH/03_方法与模型轴/因果干预/经颅直流电刺激\|经颅直流电刺激]]（tDCS） | (Baxter et al., 2016, Brain Stimul) | Baxter BS, Edelman BJ, Nesbitt N, He B. 2016. Sensorimotor rhythm BCI with simultaneous high definition-tDCS alters task performance | Brain Stimul, 9(6):834-841 | 10.1016/j.brs.2016.07.003 | 原始实验研究（在线闭环） | 摘要级核验。支持在线闭环可行性；样本小，不能支持普遍增益或剂量优化结论。 |
| [[TBF-BS/ZH/03_方法与模型轴/因果干预/经颅直流电刺激\|经颅直流电刺激]]（tDCS） | (Bek et al., 2025, Eur J Neurosci) | Bek J, Aziz A, Brady N. 2025. tDCS to augment motor imagery training: a systematic review | Eur J Neurosci, 62(8):e70280 | 10.1111/ejn.70280 | 系统综述 | 摘要级核验。支持健康人与卒中人群的获益差异；方法与结局异质，不能支持剂量建议。 |
| [[TBF-BS/ZH/03_方法与模型轴/因果干预/经颅直流电刺激\|经颅直流电刺激]]（tDCS） | (Bikson et al., 2016, Brain Stimul) | Bikson M, Grossman P, Thomas C, et al. 2016. Safety of transcranial direct current stimulation: evidence based update 2016 | Brain Stimul, 9(5):641-661 | 10.1016/j.brs.2016.06.004 | 安全共识 | 摘要级核验。支持 40 min／4 mA／7.2 C 与不良事件汇总；属推荐性边界，不能作为法规强制限值引用。 |
| [[TBF-BS/ZH/03_方法与模型轴/因果干预/经颅直流电刺激\|经颅直流电刺激]]（tDCS） | (Brunoni et al., 2012, Brain Stimul) | Brunoni AR, Nitsche MA, Bolognini N, et al. 2012. Clinical research with transcranial direct current stimulation (tDCS): challenges and future directions | Brain Stimul, 5(3):175-195 | 10.1016/j.brs.2011.03.002 | 方法学综述 | 摘要级核验。支持研究性使用与伦理要求；不能支持任何适应证的批准状态。 |
| [[TBF-BS/ZH/03_方法与模型轴/因果干预/经颅直流电刺激\|经颅直流电刺激]]（tDCS） | (Chew et al., 2020, Front Neurol) | Chew E, Teo WP, Tang N, et al. 2020. Using transcranial direct current stimulation to augment the effect of motor imagery-assisted brain-computer interface training in chronic stroke patients—cortical reorganization considerations | Front Neurol, 11:948 | 10.3389/fneur.2020.00948 | 双盲随机对照试验 | 摘要级核验。支持总体无额外获益与亚组趋势；n=19，另有勘误 10.3389/fneur.2020.605141，不能支持疗效结论。 |
| [[TBF-BS/ZH/03_方法与模型轴/因果干预/经颅直流电刺激\|经颅直流电刺激]]（tDCS） | (Edwards et al., 2019, Restor Neurol Neurosci) | Edwards DJ, Cortes M, Rykman-Peltz A, et al. 2019. Clinical improvement with intensive robot-assisted arm training in chronic stroke is unchanged by supplementary tDCS | Restor Neurol Neurosci, 37(2):167-180 | 10.3233/RNN-180869 | 双中心随机对照试验 | 摘要级核验。支持常规 tDCS 叠加训练无额外获益；非 BCI 场景，不能直接外推到 BCI 解码性能。 |
| [[TBF-BS/ZH/03_方法与模型轴/因果干预/经颅直流电刺激\|经颅直流电刺激]]（tDCS） | (Esmaeilpour et al., 2018, Brain Stimul) | Esmaeilpour Z, Marangolo P, Hampstead BM, et al. 2018. Incomplete evidence that increasing current intensity of tDCS boosts outcomes | Brain Stimul, 11(2):310-321 | 10.1016/j.brs.2017.12.002 | 系统评述 | 摘要级核验。支持剂量—反应非单调与个体间电流差异；不能给出推荐剂量上限。 |
| [[TBF-BS/ZH/03_方法与模型轴/因果干预/经颅直流电刺激\|经颅直流电刺激]]（tDCS） | (Fertonani et al., 2017, Neuroscientist) | Fertonani A, Miniussi C. 2017. Transcranial electrical stimulation: what we know and do not know about mechanisms | Neuroscientist, 23(2):109-123 | 10.1177/1073858416631966 | 机制综述 | 摘要级核验。支持弱电流改变兴奋性而非直接诱发动作电位的框架；不能支持任何剂量—效应数值。 |
| [[TBF-BS/ZH/03_方法与模型轴/因果干预/经颅直流电刺激\|经颅直流电刺激]]（tDCS） | (Liebetanz et al., 2002, Brain) | Liebetanz D, Nitsche MA, Tergau F, Paulus W. 2002. Pharmacological approach to the mechanisms of transcranial DC-stimulation-induced after-effects of human motor cortex excitability | Brain, 125(10):2238-2247 | 10.1093/brain/awf238 | 原始实验研究（药理学分离） | 摘要级核验。支持约 40% 兴奋性改变与右美沙芬、卡马西平的分离结果；仅运动皮层，不能外推到其他靶区。 |
| [[TBF-BS/ZH/03_方法与模型轴/因果干预/经颅直流电刺激\|经颅直流电刺激]]（tDCS） | (Lima et al., 2024, Clin Rehabil) | Lima EO, Silva LM, Melo ALV, et al. 2024. tDCS and brain-computer interfaces for improving post-stroke recovery: a systematic review and meta-analysis | Clin Rehabil, 38(1):3-14 | 10.1177/02692155231200086 | 系统综述与 meta 分析 | 摘要级核验。支持证据不足、质量极低的判断；仅 9 项研究，不能支持亚组疗效或参数推荐。 |
| [[TBF-BS/ZH/03_方法与模型轴/因果干预/经颅直流电刺激\|经颅直流电刺激]]（tDCS） | (Nitsche et al., 2008, Brain Stimul) | Nitsche MA, Cohen LG, Wassermann EM, et al. 2008. Transcranial direct current stimulation: state of the art 2008 | Brain Stimul, 1(3):206-223 | 10.1016/j.brs.2008.06.004 | 领域综述／共识性文献 | 摘要级核验。支持参数惯用范围与状态依赖性；不能支持具体效应量或现行指南地位。 |
| [[TBF-BS/ZH/03_方法与模型轴/因果干预/经颅直流电刺激\|经颅直流电刺激]]（tDCS） | (Opitz et al., 2016, Sci Rep) | Opitz A, Falchier A, Yan CG, et al. 2016. Spatiotemporal structure of intracranial electric fields induced by transcranial electric stimulation in humans and nonhuman primates | Sci Rep, 6:31236 | 10.1038/srep31236 | 颅内电场实测研究 | 摘要级核验。支持浅层脑区电场峰值约 0.5 mV/mm；不能支持深部靶点数值或长期累积电场。 |
| [[TBF-BS/ZH/03_方法与模型轴/因果干预/经颅直流电刺激\|经颅直流电刺激]]（tDCS） | (Wexler, 2015, J Law Biosci) | Wexler A. 2015. A pragmatic analysis of the regulation of consumer tDCS devices in the United States | J Law Biosci, 2(3):669-696 | 10.1093/jlb/lsv039 | 法律与监管分析 | 摘要／题录级核验。支持美国消费级监管存在灰色地带；不能支持具体执法结论，且 2015 年后状态可能已变。 |
| 经颅交流电刺激（tACS） | (Asamoah et al., 2019, Nat Commun) | Asamoah B, Khatoun A, Mc Laughlin M. tACS motor system effects can be caused by transcutaneous stimulation of peripheral nerves. 2019 | Nat Commun. 2019;10(1):266 | 10.1038/s41467-018-08183-w | 原始研究 | 仅核到题录与标题，未读摘要全文；支持外周神经通路可解释部分运动系统效应；不能推广为所有 tACS 行为效应均为外周来源。 |
| 经颅交流电刺激（tACS） | (Helfrich et al., 2014, Curr Biol) | Helfrich RF, Schneider TR, Rach S, Trautmann-Lengsfeld SA, Engel AK, Herrmann CS. Entrainment of brain oscillations by transcranial alternating current stimulation. 2014 | Curr Biol. 2014;24(3):333-339 | 10.1016/j.cub.2013.12.041 | 原始研究（人，EEG 同步记录） | 仅核到 PubMed 摘要，未读全文；支持 10 Hz tACS 提升顶枕 α 并使相近频率成分相位对齐；不能支持效应在刺激后长期维持，也不能外推到运动皮层或其他频段。 |
| 经颅交流电刺激（tACS） | (Herrmann et al., 2013, Front Hum Neurosci) | Herrmann CS, Rach S, Neuling T, Strüber D. Transcranial alternating current stimulation: a review of the underlying mechanisms and modulation of cognitive processes. 2013 | Front Hum Neurosci. 2013;7:279 | 10.3389/fnhum.2013.00279 | 综述（全文已读） | 支持机制模型、1 mA 与 2 mA 相对皮层阈值的量级判断、刺激期伪迹限制；2013 年截稿，不能覆盖其后的夹带争议与 BCI 应用证据。 |
| 经颅交流电刺激（tACS） | (Li et al., 2024, IEEE Trans Neural Syst Rehabil Eng) | Li Z, Zhang R, Li W, Li M, Chen X, Cui H. Enhancement of Hybrid BCI System Performance Based on Motor Imagery and SSVEP by Transcranial Alternating Current Stimulation. 2024 | IEEE Trans Neural Syst Rehabil Eng. 2024;32:3222-3230 | 10.1109/TNSRE.2024.3451015 | 原始研究（n=20 健康人，刺激前后对照） | 摘要已读；支持混合 BCI 融合正确率升至 90.25%±11.40%；无假刺激对照、未报告效应维持时间，不能支持泛化到纯运动想象范式。 |
| 经颅交流电刺激（tACS） | (Liu et al., 2025, J Neural Eng) | Liu DH, Kumar S, Alawieh H, Racz FS, Millán JdR. Personalized µ-transcranial alternating current stimulation improves online brain-computer interface control. 2025 | J Neural Eng. 2025;22(1) | 10.1088/1741-2552/ada980 | 原始研究（n=10 实验组 + 10 主动对照组，健康人，单盲） | 摘要已读；支持单次 20 min 个体 μ 频率 tACS 提升在线运动想象 BCI；样本小、健康人、无假刺激组，不能支持患者疗效或多次累积效应。 |
| 经颅交流电刺激（tACS） | (Matsumoto et al., 2017, Clin Neurophysiol Pract) | Matsumoto H, Ugawa Y. Adverse events of tDCS and tACS: A review. 2017 | Clin Neurophysiol Pract. 2017;2:19-25 | 10.1016/j.cnp.2016.12.003 | 综述（摘要已读） | 支持 tACS 无持续性不良事件报告但报告量远少于 tDCS；不能提供频率与心脏节律、癫痫风险之间的定量关系，本页相关表述已标待核验。 |
| 经颅交流电刺激（tACS） | (Schutter et al., 2010, Clin Neurophysiol) | Schutter DJLG, Hortensius R. Retinal origin of phosphenes to transcranial alternating current stimulation. 2010 | Clin Neurophysiol. 2010;121(7):1080-1084 | 10.1016/j.clinph.2009.10.038 | 原始研究（人，2/10/20 Hz，250 与 1000 µA） | 仅核到摘要；支持幻视的视网膜来源与容积传导；不能证明所有 tACS 效应均为视网膜性，也不能外推到运动皮层任务。 |
| 经颅交流电刺激（tACS） | (U.S. Food and Drug Administration, 2026, openFDA 510(k) 数据库) | U.S. Food and Drug Administration. openFDA 510(k) 数据库，device\_name 检索词 transcranial，共 25 条记录，最近更新 2026-11-23 | 数据库检索，非期刊文献 | 不适用 | 官方数据库检索（检索日 2026-12-07） | 支持美国境内未见 tACS 专用清除记录；仅覆盖 510(k) 路径，不能排除研究器械豁免或未在美销售设备，也不涉及欧洲与中国监管结论。 |
| 经颅交流电刺激（tACS） | (Vermehren et al., 2026, IEEE Trans Neural Syst Rehabil Eng) | Vermehren M, Peekhaus N, Colucci A, Wiskow M, Haslacher D, Curio G, Soekadar SR. Robust Brain-Computer Interface (BCI) Control During Frequency-Tuned Transcranial Alternating Current Stimulation (tACS). 2026 | IEEE Trans Neural Syst Rehabil Eng. 2026;34:3983-3992 | 10.1109/TNSRE.2026.3732552 | 原始研究（n=14 健康人，方法学对照） | 摘要已读；支持在线刺激下伪迹是解码失败主因、SSD 联合波束成形可维持 76%±9%；未检验行为或临床获益，不能作为 tACS 增强 BCI 的疗效证据。 |
| 经颅交流电刺激（tACS） | (Vossen et al., 2015, Brain Stimul) | Vossen A, Gross J, Thut G. Alpha power increase after transcranial alternating current stimulation at alpha frequency (α-tACS) reflects plastic changes rather than entrainment. 2015 | Brain Stimul. 2015;8(3):499-508 | 10.1016/j.brs.2014.12.004 | 原始研究（n=12 健康人） | 仅核到摘要；支持 α 后效应不依赖相位连续性、可由可塑性解释；样本小、仅 α 频段，不能据此否定其他频段或刺激期间在线夹带的存在。 |

## 相关节点

- [[TBF-BCI/ZH/知识节点/方法与技术/神经写入与反馈技术/M-111 视觉、听觉与触觉反馈设计|M-111 视觉、听觉与触觉反馈设计]]：反馈是「读出后送回」，调控是「改变皮层状态」，两者同处一条闭环回路。
- [[TBF-BCI/ZH/知识节点/方法与技术/实验、基准与临床评价/M-142 离线评估、在线闭环评估与复现|M-142 离线评估、在线闭环评估与复现]]：调控作为 BCI 辅助手段的效果，只有在闭环中才能被正确评估。
- [[TBF-BCI/ZH/知识节点/概念与原理/评价指标与证据概念/C-108 临床与用户结局指标（MCID、ADL、生活质量）|C-108 临床与用户结局指标（MCID、ADL、生活质量）]]：临床疗效与用户结局的判读标准以那一页为准。
- [[TBF-BCI/ZH/知识节点/方法与技术/实验、基准与临床评价/M-137 数据集划分与统计验证（交叉验证 跨被试 数据泄漏 置换检验）|M-137 数据集划分与统计验证（交叉验证 跨被试 数据泄漏 置换检验）]]：调控研究的效应量小、重复性差，统计验证要求比解码研究更严。
