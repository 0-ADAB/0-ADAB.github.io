---
publish: true
type: system
title: "Farwell–Donchin P300 拼写系统"
description: "Farwell 与 Donchin 于 1988 年报告的非侵入式脑机接口研究原型，通过行列视觉刺激、头皮脑电记录及 P300 检测实现字符选择与语音输出。"
aliases: ["Farwell–Donchin P300 speller", "Farwell–Donchin matrix speller"]
review_status: needs_review
agent: GPT-6.2
---

# Farwell–Donchin P300 拼写系统

> **一句话介绍：** Farwell 与 Donchin 于 1988 年报告了一种利用视觉行列刺激诱发的 P300 [[TBF-BS/ZH/03_方法与模型轴/神经活动测量/事件相关电位|事件相关电位]]（event-related potential，ERP）识别目标字符，并通过计算机实现文字输入和语音输出的非侵入式脑机接口（Farwell & Donchin, 1988, Electroencephalogr Clin Neurophysiol）。

## 快速理解

用户从屏幕矩阵中选择希望输入的字符，注意包含该字符的行或列，并默数其闪烁次数。计算机分析闪烁后的脑电活动，分别获取行和列的目标证据，确定对应交点。用户可以继续输入字符、删除错误字符或选择语音输出命令。

系统利用的是对低概率、任务相关视觉事件的神经反应，而非直接解码任意语义内容。实际可输出的内容受界面候选项目约束（Farwell & Donchin, 1988, Electroencephalogr Clin Neurophysiol，pp. 510–512、521–522）。

## 系统身份与设计目标

- **研究主体：** Lawrence A. Farwell、Emanuel Donchin；美国伊利诺伊大学厄巴纳—香槟分校心理学系及认知心理生理学实验室。
- **系统身份：** 1988 年论文所述 mental prosthesis（精神活动辅助通信装置）研究原型，后世通常称为 Farwell–Donchin P300 拼写系统或行列式 P300 拼写器。
- **设计目标：** 利用可检测的脑电反应建立不依赖按键或口头应答的字符选择通道，探索为严重运动障碍人群提供辅助通信的可能性。
- **实际验证对象：** 健康成年志愿者，并非闭锁综合征患者。
- **版本边界：** 仅讨论 1988 年原始实现；不将后来的多通道分类器、棋盘刺激、动态停止、语言模型或患者研究结果归入原型。资料核验日期：2026-12-08。

来源：（Farwell & Donchin, 1988, Electroencephalogr Clin Neurophysiol，pp. 510–512）。

## 系统架构与关键组成

| 模块或规格 | 功能／参数及单位 | 对应版本与条件 | 来源 |
| --- | --- | --- | --- |
| 字符选择界面 | 6 × 6 矩阵，36 个位置；包含 26 个英文字母及其他符号和控制命令 | 原始矩阵不是现代常见的 26 字母加 10 数字布局 | Farwell & Donchin, 1988，Fig. 1 |
| 视觉刺激设备 | 计算机控制的阴极射线管显示器（cathode-ray tube，CRT） | 行或列整体亮度增强 | 同上，p. 512 |
| 脑电记录 | Pz 位置，国际 10–20 系统；银／氯化银（Ag/AgCl）电极；双侧乳突连接参考 | 单个主要脑电记录位置，不是现代多通道配置 | 同上，p. 512 |
| 眼电记录 | 右眼上、下方电极记录眼电（electrooculogram，EOG）；前额接地 | 用于识别眼动相关伪迹 | 同上，p. 512 |
| 电极接触 | 阻抗不超过 5 kΩ | 原研究采集条件 | 同上，p. 512 |
| 模拟放大与滤波 | Grass Model 12；高通 0.02 Hz、低通 35 Hz（半幅频率） | 不将半幅频率等同于 −3 dB 截止频率 | 同上，p. 512 |
| 数字采集 | 50 Hz 采样率 | 原研究配置，不是现代 P300 采集推荐标准 | 同上，p. 512 |
| 刺激控制 | 每次亮度增强持续 100 ms；刺激起始间隔（interstimulus interval，ISI）为 125 或 500 ms | 在线先导实验使用 500 ms；离线性能研究比较两种条件 | 同上，pp. 512–513 |
| 信号处理 | 刺激后 600 ms 分析窗；重复试次累积判决 | 相邻分析窗可发生时间重叠 | 同上，pp. 513–515 |
| 输出 | 屏幕文字、退格命令 BKSP、语音命令 TALK；Votrax 语音合成器 | 在线先导实验 | 同上，Fig. 1、p. 512 |

表内简写均对应文末完整文献（Farwell & Donchin, 1988, Electroencephalogr Clin Neurophysiol）。

计算机具体型号、模数转换位深、CRT 刷新率、刺激亮度及端到端处理延迟尚未核验，不根据现代设备规格补写。

## 数据与控制流程

### 视觉刺激与事件组织

原始系统采用视觉奇异刺激范式（oddball paradigm）的行列式实现。每个字符位置由一个行索引及一个列索引确定。六行与六列构成 12 种刺激事件，其中仅目标所在的行、列与当前选择相关。

原文将一次随机排列的六行闪烁或六列闪烁称为一个试次（trial），将单次闪烁对应的脑电分析窗称为子试次（subtrial）。因此一个完整的行列组合需要两个原文意义上的试次。不能将原论文中的 trial 直接解释为现代文献所称的一轮 12 次闪烁。

性能评估中的试次起始间隔（intertrial interval，ITI）分别为 1245 ms（ISI 125 ms）和 3120 ms（ISI 500 ms）。ITI 包含末次闪烁后的记录时间，与相邻闪烁的 ISI 不同（Farwell & Donchin, 1988, Electroencephalogr Clin Neurophysiol，pp. 512–513、Fig. 2）。

### 神经信号与检测算法

计算机以闪烁起始作为时间参考，提取刺激后 600 ms 的脑电片段。性能评估排除肌电或眼电污染试次，并补充呈现试次。对于短 ISI，多个刺激的 ERP 可以重叠，因此算法实际利用的是可区分目标与非目标的脑电时间序列，不应将其解释为完全分离的纯 P300 成分。

原论文比较四类评分算法：

| 算法 | 实际评分方式 |
| --- | --- |
| 逐步线性判别分析（stepwise discriminant analysis，原文缩写 SWDA；后续文献常称 SWLDA） | 根据目标和非目标训练片段建立判别函数，得到每个片段的判别分数 |
| 峰值检测（peak picking） | 计算 P300 时间窗内正峰值与此前负峰值之间的幅度差 |
| 面积法（area） | 对 P300 时间窗内采样值求和；原文通常采用约 220–500 ms 的个体化时间窗 |
| 协方差法（covariance） | 以目标训练片段的平均波形为模板，计算待测 600 ms 片段与该模板的协方差 |

来源：（Farwell & Donchin, 1988, Electroencephalogr Clin Neurophysiol，p. 514）。

在线先导实验实际采用协方差法；四算法比较属于后续离线分析。不能将离线表现较好的逐步判别分析写成首次在线实验实际采用的唯一算法。原文协方差法也不等同于采用欧氏距离的最小距离分类。

### 字符判决与反馈

以原文行列加分机制表示，设第 $k$ 个完整行列组合中，第 $i$ 行和第 $j$ 列的评分分别为 $r_{i,k}$、$c_{j,k}$，累计 $K$ 个组合后：

$$
S_{ij}=\sum_{k=1}^{K}(r_{i,k}+c_{j,k})
$$

$$
(\hat i,\hat j)=\arg\max_{1\le i,j\le 6} S_{ij}
$$

其中 $S_{ij}$ 为候选位置累计分数，$K$ 为完整行列组合数，而非单次闪烁数。该公式是对原文评分逻辑的符号化整理，不是新增算法。

在线先导任务将判决字符显示在屏幕上，用户观察结果，并可通过 BKSP 删除错误字符，或通过 TALK 触发语音合成。未验证直接神经刺激反馈；系统不包含感觉写入接口（Farwell & Donchin, 1988, Electroencephalogr Clin Neurophysiol，pp. 512、514–515）。

## 实际验证与系统性能

### 研究对象及实验安排

原研究纳入四名健康成人（3 女、1 男，20–36 岁），每人参与两次实验。

第一阶段包括熟悉装置、收集训练数据及在线拼写演示。第二阶段为性能评估，每人完成十个数据块，分别在 125 ms 和 500 ms ISI 下采集目标字符 B、R、A、I、N 的脑电数据。两种刺激速度的实验顺序在受试者间平衡。每个数据块保留 30 个无明显伪迹的试次；原文试次含义见前节。

离线判别函数的训练数据使用前两个字母 B、R 对应数据，分析数据来自其余三个字母。论文利用类似自助法（bootstrap）的重复抽样方法估计不同试次数下的字符判决正确率；每种抽样规模进行 1000 次判决。抽样迭代不是新增独立受试者或在线拼写次数（Farwell & Donchin, 1988, Electroencephalogr Clin Neurophysiol，pp. 512–515）。

### 实际结果与估计结果

| 验证项目 | 结果 | 条件与证据性质 |
| --- | --- | --- |
| 在线拼写及语音输出 | 四名受试者均完成 BRAIN 拼写并启动语音合成 | 先导实验；曾出现错误字符，使用退格纠正；未报告可据此计算的完整在线平均速度 |
| 达到 80% 字符正确率的估计时间 | 平均 20.9 s | 离线重复抽样分析，按受试者选取较优算法及 ISI |
| 达到 95% 字符正确率的估计时间 | 平均 26.0 s | 同上，并非连续在线拼写实测平均耗时 |
| 原文报告的通信速率 | 约 0.20 bit/s，即 12 bit/min，约 2.3 字符/min | 36 选 1、95% 正确率条件下的原文估计口径 |
| 退格纠错后的推算 | 正确率超过 99.9%，约 0.18 bit/s | 原文基于纠错的推算，不是独立实测结果 |

来源：（Farwell & Donchin, 1988, Electroencephalogr Clin Neurophysiol，Summary、pp. 512、518–520、Table III）。

### 速度与准确率的个体差异

依据原文 Table III，在各受试者、算法和刺激间隔组合中，达到 95% 正确率的时间差异明显，部分组合未在论文规定的试次数范围内达到目标准确率。

| 受试者 | 95% 正确率对应的最优估计时间 | 对应算法 | ISI |
| --- | ---: | --- | ---: |
| 1 | 21.6 s | SWDA | 125 ms |
| 2 | 35.5 s | 峰值检测 | 500 ms |
| 3 | 17.6 s | SWDA | 500 ms |
| 4 | 29.3 s | 峰值检测 | 500 ms |

来源：（Farwell & Donchin, 1988, Electroencephalogr Clin Neurophysiol，Table III B，p. 519）。以上为对同一分析数据比较后选取的较优条件，不是预先固定统一算法后取得的独立泛化性能。

125 ms ISI 下，四人中三人的最快算法为 SWDA；500 ms ISI 下，四人中三人的最快算法为峰值检测。该结果说明算法与刺激条件存在交互，不能据此认定某一种算法在所有条件下占优（同上，pp. 518–520）。

### 信息速率口径

原论文以 36 项选择所包含的标称信息量计算通信速度。按等概率候选项的标称选择信息量：

$$
b=\log_2(36)\approx 5.17\ \mathrm{bit}
$$

当每次选择耗时约 26 s 时，$b/26\approx0.199$ bit/s，约为 11.93 bit/min，字符选择速率为 $60/26\approx2.31$ 次/min。这解释了原文报告的四舍五入数值。

该口径没有直接在标称信息量中扣除错误选择造成的信息损失，不能直接当作现代计入准确率的标准信息传输率（information transfer rate，ITR），也不能把字符选择次数等同于扣除退格、纠错和停顿后的净文本输入速率。

## 应用与转化状态

原始系统实际验证了健康成人的受提示字符选择、错误纠正及语音合成控制，目标用途为辅助严重运动障碍者通信。1988 年研究没有直接验证闭锁综合征或肌萎缩侧索硬化（amyotrophic lateral sclerosis，ALS）患者的长期独立通信能力（Farwell & Donchin, 1988, Electroencephalogr Clin Neurophysiol，pp. 510–512、Discussion）。

后续同类系统的分类技术研究可见 Krusienski 等于 2006 年发表的论文。该研究比较八名使用者的离线分类数据，属于后续实现，不计入 1988 年系统性能（Krusienski et al., 2006, J Neural Eng，Abstract）。

本节点不评价现行商品、监管许可或临床服务状态，也不将历史研究原型认定为已上市医疗器械。

## 安全性、可靠性与适用限制

| 事项 | 证据及限制 |
| --- | --- |
| 字符选择错误 | 在线演示存在错误输出，需要退格纠正；错误纠正本身占用通信时间 |
| 神经信号信噪比 | 单次闪烁后的目标反应不一定可靠可辨，需要重复采集和评分累积 |
| 刺激时间与算法 | 短 ISI 可缩短呈现时间，但相邻 ERP 重叠使峰值归属更困难；不同受试者的较优算法及 ISI 不同 |
| 眼电与肌电伪迹 | 原研究排除污染试次；离线估计未充分反映真实使用中所有中断及重试耗时 |
| 感觉与认知条件 | 需要辨识视觉候选项目、保持任务注意并识别目标闪烁；原研究没有单独验证完全无法控制眼动的人群 |
| 临床外推 | 四名健康成人的短期实验不能建立患者群体临床有效性或长期稳定性 |
| 安全性资料 | 非侵入式头皮记录无需植入手术；本轮取得的论文文本未提供系统不良事件汇总、光敏风险筛查或长期视觉疲劳评价，不据此认定不存在风险 |

来源：（Farwell & Donchin, 1988, Electroencephalogr Clin Neurophysiol，Methods、Results、Discussion）。上述适用限制是对实际研究条件及证据范围的说明，不构成临床使用建议。

## 版本演进与复现资料

原论文 Fig. 1 给出原始矩阵布局，Fig. 2 给出 125 ms ISI 下的刺激和记录时序，Table III 给出不同算法和 ISI 的速度—准确率结果。Methods 与 Data analysis 提供主要采集设置和判决规则，可作为历史复现的参考。

后续分类研究见 Krusienski 等（2006），但该研究并非原系统固件或硬件的直接版本说明。本轮未核验原始源码、脑电数据集、完整硬件连接图或显示器标定文件的可获得性，不能保证精确复现原实验。

## 参考资料

| 正文引用 | 作者／机构、年份与题名 | 期刊／发布信息 | DOI／稳定链接 | 来源性质 | 主要支持与限制 |
| --- | --- | --- | --- | --- | --- |
| (Farwell & Donchin, 1988, Electroencephalogr Clin Neurophysiol) | Farwell, L. A., & Donchin, E. (1988). Talking off the top of your head: toward a mental prosthesis utilizing event-related brain potentials. | Electroencephalography and Clinical Neurophysiology, 70(6), 510–523；PMID 2461285 | [DOI: 10.1016/0013-4694(88)90149-6](https://doi.org/10.1016/0013-4694\(88\)90149-6)；[PubMed](https://pubmed.ncbi.nlm.nih.gov/2461285/)；[作者网站论文 PDF](https://www.farwellbrainfingerprinting.com/pdf/Farwell-Donchin-1988-Talking-Off-the-Top-of-Your-Head-BCI-brain-computer-interface.pdf)；[可检索全文文本](https://www.academia.edu/53441385/Talking_off_the_top_of_your_head_A_mental_prosthesis_utilizing_event_related_brain_potentials) | 人体原始研究 | 文献身份及摘要经 PubMed、出版商记录核验；正文通过可检索全文文本和作者网站索引片段核验，包括 Methods、Data analysis、Table III、Discussion。PDF 直接访问失败，未完成原始版面及图像逐页核验；不支持患者临床有效性结论。 |
| (Krusienski et al., 2006, J Neural Eng) | Krusienski et al. (2006). A comparison of classification techniques for the P300 Speller. | Journal of Neural Engineering, 3(4)；PMID 17124334 | [DOI: 10.1088/1741-2560/3/4/007](https://doi.org/10.1088/1741-2560/3/4/007)；[PubMed](https://pubmed.ncbi.nlm.nih.gov/17124334/) | 后续原始分类比较研究 | 本轮核验摘要；仅用于识别后续方法研究，不承担 1988 年系统参数或性能证据。 |
