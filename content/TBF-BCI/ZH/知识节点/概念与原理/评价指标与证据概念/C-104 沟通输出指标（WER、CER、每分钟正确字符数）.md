---
publish: true
type: concept
title: "沟通输出指标（WER、CER、每分钟正确字符数）"
description: "沟通输出指标衡量脑机接口把神经信号转成文字或语音的准确与快慢：WER 与 CER 刻画错误比例，每分钟正确字符数与有效沟通速率刻画实际可用速度，三者都强依赖词汇表、语言与基线口径。"
aliases: []
review_status: needs_review
agent: DeepSeek-V4.1-Flash
source: "⟲ 主题对应脑科学森林（2026-12-07 二阶段核对记录，判定与候选见 帮助文档/二阶段⟲重叠核对台账.md；本页已由 DeepSeek-V4.1-Flash 建实，不替换正文）"
---

# 沟通输出指标（WER、CER、每分钟正确字符数）

> **一句话定义：** 沟通输出指标是把「这套脑机接口能把使用者的意思转成多少可读文本、转得多准多快」压缩成可比较数值的度量族，核心是词错误率（word error rate, WER）、字符错误率（character error rate, CER）与每分钟正确字符数（characters per minute, CPM），它们分别回答错误比例、字符级错误比例与有效输出速度 (Willett et al., 2023, Nature)。

## 快速理解

沟通型 BCI 的输出层与运动控制型 BCI 有本质差别：后者的目标是让光标或机械臂到达位置，误差是连续的距离；前者的目标是产出使用者想表达的语言，误差是离散的、有语言学结构的——多一个字母、少一个空格、同音字替换，对读者的影响完全不同。因此沟通输出不能用 RMSE 或相关系数评价，而要用「与使用者意图文本相比，错在哪里、错了多少」。

三个指标构成一条从局部到整体的链。WER 与 CER 是错误率，回答「多准」，分母是参考文本的长度；CPM 是产出率，回答「多快」，分子是正确字符数。两者结合才能回答使用者真正关心的问题：一分钟能可靠地表达多少内容。单独报 WER 而不报速度，会把「慢到无法使用但很准」的系统与「快但错得多」的系统混为一谈。

阅读本页要带着三个追问：参考文本是怎么定的（使用者实际想说的，还是实验者预设的句表）？词汇表是闭集还是开集？与人工转录比较时，人工的基线错误率是多少？这三点决定了两个 WER 数字能否放在一起比较。BCI 文献在这三点的报告程度上差异极大。

与相邻页面的分工：本页只管沟通输出的文本层指标；分类判据见《C-096 分类与检测指标》；信息传输率与延迟见《C-099 交互效率与系统性能指标》；连续解码的轨迹精度见《C-100 连续解码指标》；这些指标能否对应到使用者的实际获益见《C-108 临床与用户结局指标》。

## 词错误率（WER）

### 定义

词错误率（word error rate, WER）是语音识别的标准错误度量，后被语音神经假体研究沿用为衡量沟通输出的通用刻度。它把识别词序列与参考转写逐词比较：替换指参考词被识别成另一个词，删除指参考词缺失，插入指输出多出参考文本没有的词，分母取参考文本的词数。

该度量成型于 ARPA 语音理解计划与随后的 NIST 基准评测体系（Klatt, 1977, J. Acoust. Soc. Am.；Pallett, 2003, Proc. IEEE Workshop ASRU），并非脑机接口领域自创。它只是词层面的字符串距离，对语义正确而措辞不同的输出不敏感，直接读作沟通成功率属于过度解读。

### 计算公式

WER = (S + D + I) / N，其中 N 为参考转写的词数，S、D、I 分别为替换、删除、插入的计数。三者由参考词序列与识别词序列的最小编辑距离对齐给出：在词级构造动态规划矩阵，允许三类单位代价操作，取总代价最小的路径，路径上各操作次数即 S、D、I。因此计算之前必须先分词，对齐单位是词而非字符或音素。

WER 没有上界，若系统在每段参考文本后大量插入虚词，插入数可远大于参考词数，数值超过 100% 完全合法，不能再按错误百分比的直觉解读。构成比总值更有诊断价值：高删除多指向漏检或解码截断，高插入指向语言模型过度生成，Morris 等据此提出以匹配错误率（MER）与词信息损失（WIL）替代(Morris et al., 2004, Proc. Interspeech)。

### 与人工转录基线的比较方式

人工听写不是零错误基线。常被引用的「人类 WER 约 4%」溯源薄弱：Stolcke 与 Droppo 指出该数字出自 Lippmann 的综述(Lippmann, 1997, Speech Commun.)，原始依据仅是一次个人通信；他们实测 NIST 2000 集上人类 WER 为 5.9%，转写者间不一致度 4.1%–4.5%，且人机差异在配对检验下不显著(Stolcke & Droppo, 2017, Proc. Interspeech)。

因此「WER 低于人类水平」必须交代基线数值与测量方式、语料类型（朗读还是自发）、听写者是否有上下文与重复听的机会。BCI 文献更常见的问题是根本不报基线：Willett 等承认 24% 尚不足支持日常使用，并以先进语音转文字系统的 4–5% 作参照(Willett et al., 2023, Nature)，而该锚点本身即上述薄弱数字；Card 等只报准确率(Card et al., 2024, N. Engl. J. Med.)。现有检索范围内未见针对 BCI 输出文本、由独立听写者系统评测的人工转录基线。

### 语言与词汇表依赖

WER 高度依赖评测配置，跨研究直接比较几乎无效。英文按空格分词尚属稳定，中文与日文没有词边界，字级切分、分词器与词典约束会让同一段输出得到差异很大的数值；AISHELL-1 的中文基线因此一律报告字符错误率，其 LFMMI 系统测试集 CER 为 7.62%，不能与任何英文 WER 并列(Bu et al., 2017, Proc. O-COCOSDA)。数字读法、标点是否计入、大小写与缩写是否统一，同样显著改变计数。

更易被忽略的是候选空间大小。闭集词汇表把解码限制在几十个词内，开集自由文本的候选空间大几个数量级。Willett 等的 9.1% 对应 50 词词汇表的尝试言语任务，23.8% 对应 125,000 词词汇表(Willett et al., 2023, Nature)；Metzger 等的 25% 同样出自默声尝试言语(Metzger et al., 2023, Nature)。把它们与开集语音识别的 5% 并列，等于忽略「从五十个词中猜中」与「从十二万词中猜中」的难度差。

### 报告规范

一份可比较的 WER 报告至少应交代：词汇表规模及是否为闭集、语料类型与规模（朗读、提示还是自发，句数与词数）、参考文本来源（离线人工转写、受试者事后校对，还是提示文本直接充当参考）、分词与规范化规则、是否使用语言模型重打分及重打分前后数值、人工基线。Willett 与 Card 给出了词汇表规模、速率与准确率，但均未完整报告这六项。

就现有检索范围而言，未见针对 BCI 语音解码输出的 WER 报告准则或共识声明；NIST 与 Interspeech 的评测规范只覆盖传统语音识别任务，其中参考文本审核、评分脚本与显著性检验的规定可借鉴，但不能直接移植到低样本、单受试者的植入式设备场景。

## 字符错误率（CER）

### 定义

字符错误率（character error rate, CER）与词错误率（word error rate, WER）同构，差别只在编辑距离的计算单位：WER 以词计，CER 以字符计，统计替换、删除、插入三类操作后除以参考文本的字符总数。它回答的是「每个字符摊到多少字符级错误」，分母是字符数而非词数，理论上可以超过 1。

CER 是字符选择型脑机接口（brain-computer interface, BCI）的天然度量，因为这类系统的输出粒度本身就是字符。P300 拼写器每完成一轮行列闪烁只产出一个字符 (Farwell & Donchin, 1988, Electroencephalogr Clin Neurophysiol)；稳态视觉诱发电位（steady-state visual evoked potential, SSVEP）拼写器同样以字符为目标单元拼接文本 (Chen et al., 2015, Proc Natl Acad Sci U S A)。这类任务没有「词」这一层，按词计分须先假定分词或词典，反而引入额外误差。

### 计算公式

基本形式为 CER =（S + D + I）/ N，N 为参考文本字符数，S、D、I 分别是字符级对齐后的替换、删除、插入次数，三者之和即两条序列间的最小编辑距离；与 WER 的唯一差别是统计层级落在字符而非词上。它不等于归一化编辑距离：后者把距离除以序列长度以使不同长度可比 (Yujian & Bo, 2007, IEEE Trans Pattern Anal Mach Intell)，CER 除以参考长度，输出显著长于参考时不受上界约束。

两者不能互相换算。英文一个词的错误常只涉及一两个字母，同一份输出的 CER 通常低于 WER，但比值随词长分布与体裁变化，不存在稳定系数；中文无词边界，不引入分词时按字切分的「词」与字符同层，WER 与 CER 会趋同甚至相等。计算前的规范化直接决定数值：空格是否计入 N、标点是否计入、大小写与全半角是否归一都须写明——空格计入时，删掉一个词间空格即算一次插入或删除错误。

### 与人工转录基线的比较方式

语音识别领域习惯把系统 WER 与人工转录 WER 对比，因为人工转录本身并非零错误，「低于人类」一类宣称须先交代比较口径 (Stolcke & Droppo, 2017, Interspeech)。这套逻辑不能直接搬到字符选择型 BCI：拼写任务里的「人工」不是转录者，而是使用者本人逐字符按键，参考文本由实验者指定，中间没有独立的人工作业环节可供对标。

更合适的比较对象是同人群的替代输入方式——眼动打字、扫描键盘、表面肌电（surface electromyography, sEMG）手势输入。这类方式争夺同一批使用者与场景，比较才有决策价值。已有研究对一名闭锁状态使用者比较了眼动追踪、眼电与听觉 BCI 在二值沟通上的表现 (Káthner et al., 2015, J NeuroEng Rehabil)，但只到是/否层面；现有检索范围内未见以 CER 为共同口径的系统性同人群替代输入方式对照。

由此可得的判断是：BCI 拼写器 CER 略高于眼动打字并不自动意味着更差。若使用者眼动控制已不可靠、或设备在真实环境中无法稳定标定，而 BCI 以稍高错误率换来可用输入通道，临床上仍可能更优；反之若眼动可用且 CER 明显更低，BCI 的增量价值须用可及性而非精度论证。CER 只回答精度，不回答可用性。

### 语言与词汇表依赖

中文 CER 几乎不受分词影响，字符即书写单位，可直接按字对齐；但它受同音字与输入法路径影响。若拼写器采用拼音中转，错误会以同音替代集中出现，字符级只计一次替换却可能对应整个音节的误选，CER 因而低估使用者的实际负担。

英文 CER 对空格与标点规则极为敏感，同一份输出换一种规范化就能差出数个百分点。字符集规模同样不可比：26 字母加空格的闭集、36 字符的字母数字矩阵 (Krusienski et al., 2006, J Neural Eng)、含标点与功能键的完整键盘，先验概率与选择难度完全不同。纠错与预测会显著压低报告值：皮层内手写解码的原始在线准确率为 94.1%，接入通用自动纠错后离线超过 99% (Willett et al., 2021, Nature)；语言模型整合在 BCI 通信中的作用亦已被综述归纳 (Speier et al., 2016, J Neural Eng)。

### 报告规范

可比较的 CER 报告至少应含四项：字符集的确切定义（空格、标点、数字与功能键如何处理）、参考文本的长度与来源、是否启用纠错或预测及其模型、文本规范化规则。缺少任何一项，读者就无法判断该数值属于分类器性能还是后处理性能。

其次应同时给出原始 CER 与纠错后 CER，并说明纠错是在线运行还是离线重打分；只报后者会高估字符选择能力，只报前者会低估交付给使用者的文本质量。若主张效率优势，须附同人群替代输入对照并联合报告速度。就本次检索范围而言，未见针对 BCI 字符选择任务的专属 CER 报告准则；文本输入领域有成熟的统一错误度量框架 (Soukoreff & MacKenzie, 2003, Proc SIGCHI Conf Hum Factors Comput Syst)，但其对象是手动键盘输入，未覆盖神经信号解码环节。

## 每分钟正确字符数与有效沟通速率

### 定义

每分钟正确字符数（correct characters per minute, CPM）把准确与速度合成单一数值，比词错误率（word error rate, WER）或字符错误率（character error rate, CER）更接近沟通型脑机接口（brain-computer interface, BCI）的使用体验，代价是折叠必然丢信息，须与准确率、速度并报才可解释。

它有两种口径：先测速度再乘准确率，或只统计正确字符再除以耗时。无纠错时两者近似等价；允许删除与撤销时，后一口径把纠错耗时计入分母而偏低，前一口径以最终文本准确率乘原始输出速率则系统性高估。报告须注明采用哪一口径、纠错时间是否计入。

### 计算公式

第一口径为 CPM = R\_raw ×（1 − E），R\_raw 为原始字符输出速率，E 为字符级错误率；第二口径为 CPM = N\_correct / T，N\_correct 为与参考文本比对后判定正确的字符数。两式的差别全在 T 与 N 的定义，不在算术本身。

分母影响更大：只计任务时间得到解码上限，计入电极校准、模型适配与会话准备则得到真实可用速率，同一系统可相差数倍。代表性数值多取任务时间口径：皮层脑电（electrocorticography, ECoG）语音解码在 50 词闭集下达 62 词/分(Willett et al., 2023, Nature)；另一系统实时解码中位 78.3 词/分，对照其原有辅助设备的 14.2 词/分(Metzger et al., 2023, Nature)；植入式语音神经假体自定步速 31.6 词/分，并把 30 分钟校准、术后 25 天启用单列(Card et al., 2024, N Engl J Med)——校准被单列而非并入速率，正说明这些数字不含校准。

### 与人工转录基线的比较方式

人工基线应理解为使用者原本可用的自然交流速率，只有并置才有临床意义。可核验参照包括触屏手机英文语音输入 153 词/分、同设备虚拟键盘 52 词/分，中文语音 123 词/分、拼音键盘 43 词/分(Ruan et al., 2018, Proc ACM Interact Mob Wearable Ubiquitous Technol)；自然对话约 160 词/分被 BCI 文献直接用作基准(Willett et al., 2023, Nature)，62 与 31.6 词/分即落在手机打字与自然说话之间。

单位换算是跨研究比较最常见的错误来源：英文常按每词约 5 字符加 1 空格换算，中文无固定比例，以字符速率直接比词速率等于混用量纲。速度与最终正确率也不同向，语音输入修正后错误率低于虚拟键盘（5.30% 对 11.22%），残留错误却更高（1.30% 对 0.79%）(Ruan et al., 2018, Proc ACM Interact Mob Wearable Ubiquitous Technol)。

眼动打字是另一条常引用的对照通道，其系统与交互设计已积累二十年以上(Majaranta & Räihä, 2002, Proc Symp Eye Track Res Appl)，但该综述未给出统一速率区间。常被引用的「眼动打字约 20 字符/分」「单手手机输入 20–30 词/分」在本次检索范围内均未见可核验的一手出处，标为待核验；只有上段实验室数值可直接引用。

### 语言与词汇表依赖

CPM 以字符计数，而字符承载的信息量随语言变化：一个汉字常对应英文一个词的部分语义，同一 CPM 在两种语言下并不等价，跨语言比较不能沿用同一阈值。声调语言另叠加负担，词汇声调需精确控制喉部运动，已有工作实现声调与基础音节的并行解码，但输出止于语音合成、未报字符级速率(Liu et al., 2023, Sci Adv)。

词表规模同样不可忽略：同一系统 50 词闭集 WER 9.1%，扩至 125,000 词升至 23.8%(Willett et al., 2023, Nature)；另一系统 50 词集准确率 99.6%，125,000 词集降至 90.2%(Card et al., 2024, N Engl J Med)。脱离词表规模谈 CPM 等于没有信息。

语言模型辅助是第三条依赖：结合音素概率与词序列先验可压低错误率、抬高有效速率，但「正确」的判定随之依赖参考文本与规范化规则，前述系统已在有无语言模型两种条件下分别评估(Metzger et al., 2023, Nature)。

### 报告规范

检索范围内未见 BCI 专属的沟通输出指标报告规范，已发表研究各自约定俗成。可行的最小报告集为四项：时间口径、是否含纠错与撤销及其耗时如何处理、准确率判定单位（字符级或词级、是否含标点与大小写规范化）、是否给出与替代输入方式的同期对照。

后两项已有实践可循：14.2 词/分的原有设备对照(Metzger et al., 2023, Nature)与校准耗时单列(Card et al., 2024, N Engl J Med)。建议同时给出两种口径的 CPM 与会话时间口径的保守值；只报单一数值而不交代口径，跨研究偏差可达数倍。

## 关键文献与资料

| 归属小节 | 正文引用 | 作者／机构、年份与题名 | 期刊／发布信息 | DOI／稳定链接 | 来源性质 | 主要支持与限制 |
| --- | --- | --- | --- | --- | --- | --- |
| 词错误率（WER） | (Klatt, 1977, J. Acoust. Soc. Am.) | Klatt DH. 1977. Review of the ARPA Speech Understanding Project | J Acoust Soc Am. 1977;62(6):1345-1366 | https://doi.org/10.1121/1.381666 | 同行评议期刊论文（大型项目回顾） | 支持 WER 及其评测框架源于 ARPA 语音理解计划的说法。核验深度：DOI 经 Crossref 解析确认，未读全文；仅能支持来源与框架归属，不能支持任何具体错误率数值。 |
| 词错误率（WER） | (Pallett, 2003, Proc. IEEE Workshop ASRU) | Pallett DS. 2003. A look at NIST's benchmark ASR tests: past, present, and future | 2003 IEEE Workshop on Automatic Speech Recognition and Understanding (ASRU), pp.483-488 | https://doi.org/10.1109/ASRU.2003.1318488 | 会议论文（评测体系总结） | 支持 NIST 基准评测框架对 WER 的规范化作用。核验深度：DOI 经 Crossref 解析确认，未读全文；不能支持具体数值或评分脚本细节。 |
| 词错误率（WER） | (Morris et al., 2004, Proc. Interspeech) | Morris AC, Maier V, Green P. 2004. From WER and RIL to MER and WIL: improved evaluation measures for connected speech recognition | Proc. Interspeech 2004, pp.2765-2768 | https://doi.org/10.21437/interspeech.2004-668 | 会议论文（度量方法学） | 支持 WER 在插入主导时失真、以及 MER/WIL 作为替代度量的动机。核验深度：仅题录级（DOI 经 Crossref 解析确认），未读全文；不能支持其具体实验数值。 |
| 词错误率（WER） | (Lippmann, 1997, Speech Commun.) | Lippmann RP. 1997. Speech recognition by machines and humans | Speech Commun. 1997;22(1):1-15 | https://doi.org/10.1016/S0167-6393(97)00021-6 | 同行评议期刊综述 | 是「人类 WER 约 4%」这一常引数字的出处。核验深度：DOI 经 Crossref 解析确认，全文抓取无正文，仅题录级；因此本页不采用该文的 4% 作为基线数值，改引 Stolcke & Droppo 对其溯源局限的说明。 |
| 词错误率（WER） | (Stolcke & Droppo, 2017, Proc. Interspeech) | Stolcke A, Droppo J. 2017. Comparing Human and Machine Errors in Conversational Speech Transcription | Proc. Interspeech 2017, pp.137-141（预印本 arXiv:1708.08615） | https://doi.org/10.48550/arXiv.1708.08615 | 会议论文预印本 | 支持三件事：4% 说法的溯源薄弱（原始依据为个人通信）；NIST 2000 集人类 WER 5.9%、转写者间不一致度 4.1%–4.5%；人机差异在配对检验下不显著。核验深度：已读 arXiv HTML 全文。限制：语料为英语电话会话语音，不能外推到朗读言语、中文或 BCI 输出文本。 |
| 词错误率（WER）；## 每分钟正确字符数与有效沟通速率 | (Willett et al., 2023, Nature) | Willett FR, Kunz EM, Fan C, et al. 2023. A high-performance speech neuroprosthesis | Nature. 2023;620(7976):1031-1036. | https://doi.org/10.1038/s41586-023-06377-x | 同行评议期刊论文（单受试者临床研究） | 支持 50 词词汇表 9.1% WER、125,000 词词汇表 23.8% WER、62 词/分，以及讨论中「24% 尚不足日常使用、对照系统 4–5%」的表述。核验深度：PubMed 摘要 + Nature 全文页表格与讨论段。限制：n=1（肌萎缩侧索硬化受试者），提示/尝试言语任务，闭集与开集两套词汇表混用；不能作群体性能估计，也不能支持「已达人类水平」的结论。 |
| 词错误率（WER）；## 每分钟正确字符数与有效沟通速率 | (Metzger et al., 2023, Nature) | Metzger SL, Littlejohn KT, Silva AB, et al. 2023. A high-performance neuroprosthesis for speech decoding and avatar control | Nature. 2023;620(7976):1037-1046. | https://doi.org/10.1038/s41586-023-06443-4 | 同行评议期刊论文（单受试者临床研究） | 全文（PMC10826467）核验；支持 78.3 词/分实时解码中位速率、14.2 词/分原有设备对照，以及有无语言模型两种条件的分别评估。单一受试者（脑干卒中后无构音，253 通道 ECoG），不能外推到其他病因或非植入方案；未报会话时间口径的速率。 |
| 词错误率（WER）；## 每分钟正确字符数与有效沟通速率 | (Card et al., 2024, N. Engl. J. Med.) | Card NS, Wairagkar M, Iacobacci C, et al. 2024. An Accurate and Rapidly Calibrating Speech Neuroprosthesis | N Engl J Med. 2024;391(7):609-618. | https://doi.org/10.1056/NEJMoa2314132 | 同行评议期刊论文（单受试者临床研究） | 全文（PMC11328962）核验；支持 31.6 词/分自定步速、50 词准确率 99.6% 与 125,000 词 90.2%、30 分钟校准与术后 25 天启用。单一受试者（ALS，256 电极 ECoG 阵列）；「校准成本单列」是对其报告结构的解读，非作者的方法学主张；78 词/分并非本文数值，勿混引。 |
| 词错误率（WER） | (Bu et al., 2017, Proc. O-COCOSDA) | Bu H, Du J, Na X, Wu B, Zheng H. 2017. AISHELL-1: An open-source Mandarin speech corpus and a speech recognition baseline | Proc. 2017 Oriental COCOSDA (O-COCOSDA), pp.1-5（预印本 arXiv:1709.05522） | https://doi.org/10.1109/ICSDA.2017.8384449 | 会议论文（语料库与基线系统） | 支持中文评测以字符错误率而非词错误率报告（LFMMI 测试集 CER 7.62%），以及语料需做数字、英文、URL 的文本规范化。核验深度：已读 arXiv HTML 全文。限制：朗读提示句语料，400 名说话人、录音棚条件，不能代表自发口语或 BCI 输出场景。 |
| 字符错误率（CER） | (Farwell & Donchin, 1988, Electroencephalogr Clin Neurophysiol) | Farwell LA, Donchin E. Talking off the top of your head: toward a mental prosthesis utilizing event-related brain potentials. | Electroencephalogr Clin Neurophysiol. 1988;70(6):510-523. | https://doi.org/10.1016/0013-4694(88)90149-6 | 同行评议原始研究 | 仅题录核验（Crossref 元数据）；健康被试、实验室条件；确立 P300 拼写范式，未定义 CER 指标，不能支持任何具体 CER 数值 |
| 字符错误率（CER） | (Chen et al., 2015, Proc Natl Acad Sci U S A) | Chen X, Wang Y, Nakanishi M, Gao X, Jung TP, Gao S. High-speed spelling with a noninvasive brain–computer interface. | Proc Natl Acad Sci U S A. 2015;112(44). | https://doi.org/10.1073/pnas.1508080112 | 同行评议原始研究 | 仅题录核验（Crossref 元数据；出版页被 Cloudflare 拦截，未取全文）；仅支持「SSVEP 拼写以字符为目标单元」，不支持其 CER 数值 |
| 字符错误率（CER） | (Yujian & Bo, 2007, IEEE Trans Pattern Anal Mach Intell) | Yujian L, Bo L. A Normalized Levenshtein Distance Metric. | IEEE Trans Pattern Anal Mach Intell. 2007;29(6):1091-1095. | https://doi.org/10.1109/TPAMI.2007.1078 | 同行评议方法学原始研究 | 仅题录核验；属通用字符串距离理论，非 BCI 文献；不能支持任何 BCI 错误率经验值 |
| 字符错误率（CER） | (Stolcke & Droppo, 2017, Interspeech) | Stolcke A, Droppo J. Comparing Human and Machine Errors in Conversational Speech Transcription. | Interspeech 2017. 2017:137-141. | https://doi.org/10.21437/interspeech.2017-1544 | 会议论文（同行评议） | 仅摘要核验（ISCA Archive 摘要页）；对象为电话语音转录，非 BCI；仅支持「人工基线非零、须说明口径」，不能外推到字符选择任务 |
| 字符错误率（CER） | (Káthner et al., 2015, J NeuroEng Rehabil) | Káthner I, Kübler A, Halder S. Comparison of eye tracking, electrooculography and an auditory brain-computer interface for binary communication: a case study with a participant in the locked-in state. | J NeuroEng Rehabil. 2015;12(1):76. | https://doi.org/10.1186/s12984-015-0071-z | 同行评议原始研究（个案） | 仅题录核验（Crossref 元数据）；单一受试者、二值沟通任务；支持「存在同人群多模态对照」，不能支持任何字符级 CER 对照结论 |
| 字符错误率（CER） | (Krusienski et al., 2006, J Neural Eng) | Krusienski DJ, Sellers EW, Cabestaing F, Bayoudh S, McFarland DJ, Vaughan TM, Wolpaw JR. A comparison of classification techniques for the P300 Speller. | J Neural Eng. 2006;3(4):299-305. | https://doi.org/10.1088/1741-2560/3/4/007 | 同行评议原始研究 | 仅题录核验（Crossref 与 Semantic Scholar 元数据；HAL 全文被 Anubis 拦截）；健康被试离线分析；支持「P300 拼写使用有限字符矩阵」，不支持其报告口径与具体错误率 |
| 字符错误率（CER） | (Willett et al., 2021, Nature) | Willett FR, Avansino DT, Hochberg LR, Henderson JM, Shenoy KV. High-performance brain-to-text communication via handwriting. | Nature. 2021;593(7858):249-254. | https://doi.org/10.1038/s41586-021-03506-2 | 同行评议原始研究 | 摘要核验（Semantic Scholar，含 90 字符/分、94.1% 原始在线准确率、纠错后 >99%）；单一受试者、皮层内电极；支持「纠错显著改变报告值」，不能代表非侵入式拼写器 |
| 字符错误率（CER） | (Speier et al., 2016, J Neural Eng) | Speier W, Arnold C, Pouratian N. Integrating language models into classifiers for BCI communication: a review. | J Neural Eng. 2016;13(3):031002. | https://doi.org/10.1088/1741-2560/13/3/031002 | 同行评议综述 | 仅题录核验（Crossref 元数据）；综述非原始数据；仅支持「语言模型整合影响 BCI 通信性能」的方向性判断，不能给出具体 CER 降幅 |
| 字符错误率（CER） | (Soukoreff & MacKenzie, 2003, Proc SIGCHI Conf Hum Factors Comput Syst) | Soukoreff RW, MacKenzie IS. Metrics for text entry research: an evaluation of MSD and KSPC, and a new unified error metric. | Proc SIGCHI Conf Hum Factors Comput Syst (CHI '03). 2003:113-120. | https://doi.org/10.1145/642611.642632 | 会议论文（同行评议） | 仅题录核验（Crossref 元数据，摘要被出版方屏蔽）；对象为手动键盘输入，非 BCI；支持「文本输入领域已有统一错误度量」与「其未覆盖神经解码」，不支持可直接移植 |
| ## 每分钟正确字符数与有效沟通速率 | (Ruan et al., 2018, Proc ACM Interact Mob Wearable Ubiquitous Technol) | Ruan S, Wobbrock JO, Liou K, et al. Comparing Speech and Keyboard Text Entry for Short Messages in Two Languages on Touchscreen Phones. | Proc ACM Interact Mob Wearable Ubiquitous Technol. 2018;1(4):1-23. | https://doi.org/10.1145/3161187 | 同行评议原始研究 | 摘要核验；支持英文语音 153 词/分、键盘 52 词/分，中文语音 123 词/分、拼音键盘 43 词/分，及修正后错误率 5.30%/11.22% 与残留错误 1.30%/0.79%。实验室条件、iPhone 6 Plus、特定语音识别服务，非野外自然使用；不能代表真实环境中的输入速率。 |
| ## 每分钟正确字符数与有效沟通速率 | (Majaranta & Räihä, 2002, Proc Symp Eye Track Res Appl) | Majaranta P, Räihä K-J. Twenty years of eye typing: systems and design issues. | Proc Symp Eye Track Res Appl (ETRA). 2002:15-22. | https://doi.org/10.1145/507072.507076 | 会议综述 | 摘要核验；仅支持「眼动打字是长期存在的替代输入通道、其系统与交互设计已积累二十年」。该综述未给出统一速率区间，因此不能用于支撑任何具体字符/分数字。 |
| ## 每分钟正确字符数与有效沟通速率 | (Liu et al., 2023, Sci Adv) | Liu Y, Zhao Z, Xu M, et al. Decoding and synthesizing tonal language speech from brain activity. | Sci Adv. 2023;9(23):eadh0478. | https://doi.org/10.1126/sciadv.adh0478 | 同行评议原始研究 | 摘要与 Crossref 作者字段核验；支持声调语言需额外精确控制喉部运动、以及声调与基础音节并行解码的模块化方案。输出止于语音合成，未报告字符级速率或 WER，不能用于任何 CPM 数值比较；亦未覆盖自由文本或读写场景。 |

## 相关节点

- [[TBF-BCI/ZH/知识节点/概念与原理/评价指标与证据概念/C-096 分类与检测指标（准确率、灵敏度、AUC）|C-096 分类与检测指标（准确率、灵敏度、AUC）]]：字符或词级别的对错最终由分类判据累积而来，本页的错误率是分类结果在语言层的汇总。
- [[TBF-BCI/ZH/知识节点/概念与原理/评价指标与证据概念/C-099 交互效率与系统性能指标（ITR、目标获取、延迟、可用时间）|C-099 交互效率与系统性能指标（ITR、目标获取、延迟、可用时间）]]：信息传输率与每分钟正确字符数是同一件事的两种单位，前者以比特计，后者以字符计。
- [[TBF-BCI/ZH/知识节点/概念与原理/评价指标与证据概念/C-100 连续解码指标（相关系数、R²、RMSE）|C-100 连续解码指标（相关系数、R²、RMSE）]]：语音合成型 BCI 先用连续解码还原发音器官运动或声学特征，再由本页指标评价最终文本。
- [[TBF-BCI/ZH/知识节点/概念与原理/评价指标与证据概念/C-108 临床与用户结局指标（MCID、ADL、生活质量）|C-108 临床与用户结局指标（MCID、ADL、生活质量）]]：错误率降低到多少才构成使用者可感知的改善，需在这一层判断。
- [[TBF-BCI/ZH/知识节点/概念与原理/临床与康复基础/C-085 BCI 主要临床适用人群与功能障碍|C-085 BCI 主要临床适用人群与功能障碍]]：不同人群（ALS、闭锁综合征、卒中后失语）的沟通需求与可接受错误率不同，指标不能跨人群套用同一阈值。
- [[TBF-BCI/ZH/知识节点/概念与原理/临床与康复基础/辅助与替代沟通（AAC）|辅助与替代沟通（AAC）]]（待建设）
- [[TBF-BCI/ZH/知识节点/概念与原理/神经表征与认知行为/内言语与尝试言语|内言语与尝试言语]]（待建设）
- [[TBF-BCI/ZH/知识节点/概念与原理/脑区与功能组织/言语产生与语言网络|言语产生与语言网络]]（待建设）
- [[TBF-BCI/ZH/知识节点/系统与产品/沟通、运动与闭环代表性实现/Willett 等 2023 言语神经假体|Willett 等 2023 言语神经假体]]：尝试言语解码的代表性系统，其 50 词与 125,000 词表在线 WER 是沟通输出指标在真实系统中的示例。
