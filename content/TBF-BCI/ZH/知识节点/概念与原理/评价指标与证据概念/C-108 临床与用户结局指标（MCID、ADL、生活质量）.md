---
publish: true
type: concept
title: "临床与用户结局指标（MCID、ADL、生活质量）"
description: "临床与用户结局指标把「解码性能提升」换算成「使用者是否真的变好」：临床结局与替代终点的区别、MCID 与测量误差的区分、可用性与负荷、ADL 与 ICF 层次、以及生活质量与患者报告结局，共同构成判断 BCI 有无实际价值的最后一层证据。"
aliases: []
review_status: needs_review
agent: DeepSeek-V4.1-Flash
source: "⟲ 主题对应脑科学森林（2026-12-07 二阶段核对记录，判定与候选见 帮助文档/二阶段⟲重叠核对台账.md；本页已由 DeepSeek-V4.1-Flash 建实，不替换正文）"
---

# 临床与用户结局指标（MCID、ADL、生活质量）

> **一句话定义：** 临床与用户结局指标是一组以「使用者本人的功能状态与生活状态」为测量对象的度量，用来判断解码性能的改善是否转化为可感知的获益，核心概念包括临床结局与替代终点之分、最小临床重要差异（minimal clinically important difference, MCID）、日常生活活动能力（activities of daily living, ADL）与健康相关生活质量（health-related quality of life, HRQoL） (Cervera et al., 2018, Ann Clin Transl Neurol)。

## 快速理解

前面的页面（C-096、C-099、C-100、C-104）都在回答「系统做得多好」。本页回答一个不同的问题：「使用者有没有因此变好」。这两个问题在 BCI 领域经常被混为一谈，而混为一谈的代价是：一项研究报告 ITR 提升 30%，读者会默认它意味着患者获益，但这条推理链从未被验证过。

这条链上有三道关口。第一道是替代终点问题：解码准确率、信息传输率、字符错误率都是替代终点，它们与临床结局之间的替代关系需要专门的验证研究，而 BCI 领域基本没有做。第二道是变化幅度问题：即使量表分数上升，也要区分「超过了测量误差」与「患者自己能感觉到」——前者是 MDC，后者是 MCID，两者数值不同且都依赖人群。第三道是层次问题：ICF 框架把功能分成身体功能、活动、参与三层，多数 BCI 研究只测到第一层，而使用者关心的是第三层。

阅读本页时请带着三个追问：这个指标是替代终点还是临床结局？这个变化幅度超过 MDC 了吗，达到 MCID 了吗？这个 MCID 是从哪个群体、用什么方法估出来的，能外推到本研究的受试者吗？BCI 文献在这三点上的报告质量参差，本页各节会分别标出证据边界。

与相邻页面的分工：本页是评价指标族的最后一环，向上承接 C-096（分类）、C-099（交互效率）、C-100（连续解码）、C-104（沟通输出）四页的性能指标；人群层面的适用性差异见《[[TBF-BCI/ZH/知识节点/概念与原理/临床与康复基础/C-085 BCI 主要临床适用人群与功能障碍|C-085 BCI 主要临床适用人群与功能障碍]]》。

## 临床结局与替代终点

### 定义

临床结局（clinical outcome）直接反映患者的感觉、功能或生存，如死亡、自理能力丧失或自评健康；替代终点（surrogate endpoint）以实验室、影像或器械测量顶替它，其地位来自验证而非相关。FDA 与 NIH 的 BEST（Biomarkers, EndpointS, and other Tools）资源把生物标志物与临床结局评估分层归类，并说明各类别之间的重叠与层级关系 (Cagney, 2018, Neuro Oncol)。

替代资格有严格判据：Prentice 要求替代变量捕获治疗与真实终点的全部关联，即给定替代变量既往史后真实终点率与分组无关 (Prentice, 1989, Stat Med)；多数替代终点只与真实终点相关而不能完全捕获治疗效应，据此决策会被系统性误导 (Fleming, 1996, Ann Intern Med)。解码准确率、信息传输率（ITR）、字符错误率（CER）、轨迹均方根误差（RMSE）都属替代层，只描述信号转指令的能力，不含患者获益的信息 (Califf, 2018, Exp Biol Med)。

### 测量工具

临床结局层按构念分层：上肢能力用 Fugl-Meyer 上肢部分（FMA-UE）(Fugl-Meyer, 1975, J Rehabil Med)，任务层用上肢动作研究量表（ARAT）(Lyle, 1981, Int J Rehabil Res)，灵巧度用 Box and Block 测验 (Mathiowetz, 1985, Am J Occup Ther)；活动层有 Barthel 指数与功能独立性测量（FIM），生活质量层有 SF-36 (Ware, 1992, Med Care) 与 EQ-5D (EuroQol Group, 1990, Health Policy)。

替代层是解码准确率、ITR、CER、轨迹 RMSE。ITR 在在线 BCI 中已被指出存在系统性高估，因为计算常假设各试次独立同分布并忽略切换与恢复时间 (Yuan, 2013, J Neural Eng)。BCI 研究最常见的错位是用替代层的改善宣称功能恢复；卒中康复 BCI 的 meta 分析把效应量落在 FMA-UE 上，9 项随机对照试验、235 例受试者的标准化均数差为 0.79（95% CI 0.37–1.20），这才是可与临床阈值对话的量 (Cervera, 2018, Ann Clin Transl Neurol)。

### 最小可察觉变化与 MCID 的区分

最小临床重要差异（MCID）是患者能感知并认为值得的最小改善，用锚定法或分布法估计 (Jaeschke, 1989, Control Clin Trials)；最小可检测变化（MDC）刻画超过测量误差的最小变化，由信度与测量标准误决定，与患者感受无关 (Weir, 2005, J Strength Cond Res)。

同一量表的 MCID 也非常数，FMA-UE 的取值随人群构成与锚定方式变化 (Page, 2012, Phys Ther)；卒中 BCI 的 meta 分析采用的阈值是 5.25 分 (Cervera, 2018, Ann Clin Transl Neurol)。

本节的落点是替代终点没有 MCID 这一概念：MCID 定义在患者感知层面，而准确率、ITR 的变化找不到对应的感知锚，故「准确率提高 5 个百分点具有临床意义」在术语上不成立。要给替代终点的变化赋义，须以前瞻性试验证明其变化可预测临床结局变化 (Prentice, 1989, Stat Med)；BCI 领域这类验证在检索范围内极少，多数研究只报告同批受试者中的相关性，而相关性不足以构成替代资格 (Fleming, 1996, Ann Intern Med)。

### 适用人群

结局指标必须与人群和目标功能匹配。卒中偏瘫以 FMA-UE 与 ARAT 为主力，前者量化分离运动，后者量化任务层抓握与捏取 (Fugl-Meyer, 1975, J Rehabil Med)；若目标含日常自理，须叠加 Barthel 指数或 FIM 等活动层量表，不能用 FMA-UE 的提分代替。

脊髓损伤不能用卒中量表：日常独立性由脊髓损伤独立能力测量（SCIM）刻画 (Catz, 1997, Spinal Cord)，颈段损伤的上肢功能另有 GRASSP，把力量、感觉与抓握分开评分 (Kalsi-Ryan, 2012, J Neurosurg Spine)；ALS 人群以 ALSFRS-R 为主，修订版把呼吸功能纳入评分 (Cedarbaum, 1999, J Neurol Sci)。沟通障碍人群则以 ALSAQ-40 测量沟通相关生活质量 (Jenkinson, 1999, J Neurol)。

### 报告规范

报告规范第一条是把主要终点写清楚，并注明它属临床结局还是替代终点；随机对照试验报告规范要求预先声明主要与次要结局、给出样本量依据，并报告效应量与置信区间而非仅报 p 值 (Schulz, 2010, Trials)。主要终点若设为解码准确率，等于承认这是一项技术可行性研究。

第二条是交代替代终点与临床结局关联的来源：替代资格依赖「捕获治疗效应」，报告时应说明该关联有无本领域的前瞻性证据支持 (Fleming, 1996, Ann Intern Med)。第三条是领域缺口——现有检索范围内未见 BCI 专属的终点选择指南，试验报告沿用卒中康复量表惯例与通用随机试验规范 (Schulz, 2010, Trials)。

## 最小临床重要差异（MCID）

### 定义

最小临床重要差异（minimal clinically important difference, MCID）指患者能察觉到、并认为有价值的最小变化量。Jaeschke 等把量表变化与患者总体变化评分对照，定出有意义变化的量级，约为七点量表上每条目 0.5 分(Jaeschke et al., 1989, Control Clin Trials)。故 MCID 不是固有常数，同一量表在不同人群、基线严重度、干预与估计方法下取值不同。

与此并列的两个概念须区分。最小可检测变化（minimal detectable change, MDC）回答变化是否超过测量误差，由信度与测量标准误算出：SEM = SD×√(1−ICC)，MDC95 ≈ 2.77×SEM(Weir, 2005, J Strength Cond Res)。最小重要差异（minimal important difference, MID）是同一概念在量表层面的表述。MDC 是统计量，回答能否测出；MCID 与 MID 是判断量，回答测出的变化值不值得在意，二者不可互换。

### 测量工具

估计路径有两条。锚定法（anchor-based）以外部判断为锚，如患者或治疗师回答「整体好转了吗」，再求量表变化与锚等级的对应，用 ROC 曲线或回归定切点。分布法（distribution-based）不依赖外部判断，借用效应量规则，如 0.2 至 0.5 个标准差或 1 个 SEM。两条路径数值常不一致，因为回答的不是同一个问题，报告时须说明采用哪一条；反应度的定义与测量方式曾分别统计出 25 种与 31 种(Terwee et al., 2003, Qual Life Res)。

以卒中上肢功能为例，Page 等以治疗师整体变化评分为锚，在 146 例慢性期、轻中度损伤偏瘫患者中得到上肢 Fugl-Meyer 量表（FMA-UE）的临床重要差异 4.25 至 7.25 分，随运动维度而异(Page et al., 2012, Phys Ther)。该区间只对应该人群与该锚，不能外推为通用阈值。动作研究上肢测试（ARAT）常被引用的 5.7 分亦须谨慎：van der Lee 等报告的是重复测量一致性界限（ARAT 为 −5.7 至 6.2 分），属测量误差范围而非锚定法结果(van der Lee et al., 2001, J Rehabil Med)。

### 最小可察觉变化与 MCID 的区分

MDC 与 MCID 无固定大小关系。量表信度好时 MDC 小于 MCID，统计上可检测的变化仍可能小到患者感觉不到；信度差时 MDC 大于 MCID，噪声足以掩盖真实改善。肌萎缩侧索硬化（ALS）的言语评定提供了直接对照：数字构音精度的 MDC 为 0.85，低于其两个 MCID 估计值（2.74 与 2.28）；ALSFRS-R 言语条目的 MDC 为 0.86，高于其 MCID（0.82 与 0.72），即在测量误差范围内无法分辨有意义的改变(Stegmann et al., 2024, Amyotroph Lateral Scler Frontotemporal Degener)。

BCI 文献中两类错误最常见。一是直接搬用他人阈值，把慢性期轻中度损伤人群估出的 4.25 至 7.25 分或常用的 5.25 分，套到亚急性期、重度损伤或非卒中病因者，却不说明来源。二是把「超过 MDC」写成「有临床意义」，而 MDC 只保证变化不是噪声。一项 BCI 联合机器人康复的网状 meta 分析即写明 FMA-UE 组间差异点估计超过 5.25 分、置信区间下限未超过(Wu et al., 2026, Neurol Sci)。

### 适用人群

人群特异性来自三处：基线严重度决定地板与天花板效应，病程阶段决定自发恢复幅度，疾病性质决定「改善」本身的含义。卒中慢性期与亚急性期不可混用同一阈值；脊髓损伤完全与不完全损伤的恢复潜力不同，可用区间也不同。

退行性疾病须另行处理。ALS 的 ALSFRS-R 随病程单调下降，患者几乎不会改善，把 MCID 定义为正向变化就失去意义；延缓下降本身即为获益，此时 MCID 应定义为下降速率的差异。Fournier 等以患者自评的总体变化印象为锚，在 162 例 ALS 患者中得到 ALSFRS-R 的 MID 为 3.24 分、MDC 为 1.59 分(Fournier et al., 2023, Amyotroph Lateral Scler Frontotemporal Degener)。该数值与卒中阈值不可互换，把卒中 MCID 套到 ALS 上在方法上不成立。

### 报告规范

报告 MCID 至少说清四件事：数值来源（哪个人群、哪种锚、哪篇文献）、估计方法（锚定法或分布法）、是否在研究开始前预设、以及本研究实际差值与置信区间相对该阈值的位置。只写「达到 MCID」而不给来源与方法，读者无从判断；事后挑选一个恰好被超过的阈值，属选择性报告。

就 BCI 而言，现有检索范围内未见针对 BCI 干预本身建立的 MCID，已发表研究使用的阈值均借自常规康复人群，例如以 FMA-UE 的 5.25 分为达标标准，按 6 周、12 周是否达标划分早期应答、中间应答与无应答(Prasad et al., 2026, J Neuroeng Rehabil)。借用可以接受，但须标明来源与人群限制；更稳妥的写法是同时报告连续变化量、置信区间与达标比例。

## 可用性与用户体验

### 定义

可用性（usability）按 ISO 9241-11 指特定用户在特定使用情境下达成特定目标的有效性（effectiveness）、效率（efficiency）与满意度（satisfaction）(ISO, 2018, ISO 9241-11:2018)。用户体验（user experience）外延更宽，除任务达成外还含使用前、使用中与使用后的主观感受，如情绪、信任与继续使用的意愿。

BCI 文献常把可用性窄化为「被试能完成任务的比率」。Kübler 等的操作化最清楚：有效性等同选择正确率，效率等同单位时间传输的信息量与投入的负荷，满意度用问卷与视觉模拟量表测量 (Kübler et al., 2014, PLoS ONE)。多数研究只完成前两项，满意度与情境维度空缺。

后果是：实验室里正确率 85% 的系统，可能因佩戴耗时、校准失败或社交可见性在使用者家中被弃用。这些都在可用性定义之内，却不在正确率之内。

### 测量工具

SUS（System Usability Scale）是使用最广的通用可用性问卷，10 个正反向交替的 5 点项，原始分 0–40 乘 2.5 呈现为 0–100 (Brooke, 1996, Usability Eval Ind)。该 0–100 不是百分制，等距性未获证实，解释依赖经验基准 (Lewis, 2018, Int J Hum Comput Interact)；跨产品常引的均值约 68 分，与形容词评级、可接受度的对应来自实证评估 (Bangor et al., 2008, Int J Hum Comput Interact)。

工作负荷用 NASA-TLX，含心理需求、生理需求、时间需求、绩效、努力与挫败感六维 (Hart & Staveland, 1988, Adv Psychol)；BCI 研究常把它并入效率维度，因为同等产出下负荷越高代价越大 (Kübler et al., 2014, PLoS ONE)。

辅助技术方向更贴近 BCI 情境：QUEST 2.0 测对器具与服务的满意度 (Demers et al., 2002, Technol Disabil)，PIADS 测器具的心理社会影响 (Jutai & Day, 2002, Technol Disabil)。BCI 尚无专用量表，成套评价以用户中心设计框架组合施测 (Kübler et al., 2014, PLoS ONE)，单病种研究多借用通用问卷，如 P300 拼写器比较三种矩阵尺寸 (Medina-Juliá et al., 2020, Front Hum Neurosci)。

### 最小可察觉变化与 MCID 的区分

可用性量表同样受测量误差约束。最小可检测变化（MDC）由信度与测量标准误决定，常用形式为 MDC95 = 1.96 × √2 × SEM；最小重要差异（MID）是使用者认为值得的变化，需锚定法或分布法估计。前者回答是否超过噪声，后者回答是否值得在意。

就 SUS 而言，实践讨论常引「10 分量级」的 MDC，但本节检索范围内未核到同行评议的原始估计：PubMed 以 SUS 与 minimal detectable change 同时检索仅 3 条命中，均非 SUS 自身的测量学参数。该数字只能作量级提示。在 SUS 跨样本标准差约 20 分的条件下，小样本均值差 5 分基本落在噪声内。

BCI 文献的典型写法是「SUS 从 62 升到 70」，不给 MDC、不给置信区间。读者无法区分系统改进、熟悉效应与抽样波动。没有误差参照的分数变化不能当改善证据，这是本节与 MCID 小节最直接的接口。

### 适用人群

重度运动障碍者是 BCI 的主要目标人群，也是可用性测量最难做的人群。问卷填写需适配：眼动或扫描选择、屏幕朗读、照顾者逐题代读；不同施测方式的分数不可直接比较，而多数研究不报告用了哪一种。Holz 等显示重度受限乃至锁闭状态使用者能参与结构化评价 (Holz et al., 2013, Artif Intell Med)，这只支持可行性，不消除施测差异。

认知或语言功能受损者（ALS 合并额颞叶痴呆、卒中后失语、意识障碍）无法自评，只能代评。代评与自评在残疾人群的健康相关生活质量上已有系统性差异的证据 (Andresen et al., 2001, Qual Life Res)；同一逻辑意味着「照顾者认为好用」与「使用者认为好用」不是同一构念。

还有一层是负荷：BCI 对注意与视觉资源的要求高于常规输入设备，长时间使用后的疲劳会同时压低满意度与任务成绩。现有纵向证据多为个案，如锁闭状态患者居家长期使用后生活质量改善的观察 (Holz et al., 2015, Arch Phys Med Rehabil)，样本量为 1，只提示可行性，给不出分数变化的分布。

### 报告规范

目前没有通行的可用性报告清单，最低限度应交代四项：量表版本与语言、施测方式（自填、访谈施测、代理填写及所用辅助输入）、缺失项与计分处理（SUS 无官方缺失规则，须说明替代策略）、是否提供常模或对照组。

BCI 研究还应报告任务条件：会话次数与学习效应、校准时长与失败率、评分采集于单次会话后还是多次使用后。这些条件决定分数能否与文献中其他系统比较。本节检索范围内未见 BCI 专属的可用性报告规范；可借用的只是 ISO 9241-11 的三要素结构 (ISO, 2018, ISO 9241-11:2018) 与用户中心设计的评价流程 (Kübler et al., 2014, PLoS ONE)，两者都不是报告清单。

与 MCID 小节的接口在此：报告可用性分数时应给出目标人群的 MDC，或至少给出组内标准差与置信区间；若无法提供，明写「未设误差参照」比给一个孤立的提升值更诚实。

## 日常生活活动能力（ADL）

### 定义

日常生活活动能力（activities of daily living, ADL）指进食、穿衣、如厕、洗澡、转移等基本自理活动，即基本 ADL（basic ADL, BADL）；工具性 ADL（instrumental ADL, IADL）指购物、做饭、用药与理财等更复杂的活动。混用这两套条目集，等于把「能自己吃饭」与「能独立生活」当成同一个终点。

在 ICF 中，ADL 落在「活动（activity）」层，其下是「身体功能与结构」层，其上是「参与（participation）」层 (WHO, 2001, ICF)。层间有统计相关，但没有自动推断。BCI 研究最常见的错位正是把身体功能层的测量当作活动层的证据：报告 Fugl-Meyer 评分、关节活动度或解码正确率上升后即宣称改善了 ADL，全程却未施测任何 ADL 量表 (Baniqued et al., 2021, J Neuroeng Rehabil)。

### 测量工具

Barthel 指数（Barthel Index, BI）含 10 个条目，总分 0–100，以 5 分为最小计分单位 (Mahoney & Barthel, 1965, Md State Med J)；改良版细化条目分级，以改善对中度残疾的区分 (Shah et al., 1989, J Clin Epidemiol)。BI 施测快、不需设备，但条目粗，在功能较好的一端区分力不足。

功能独立性评定（Functional Independence Measure, FIM）含 18 个条目，覆盖运动与认知两个维度，7 级评分 (Granger et al., 1986, Top Geriatr Rehabil)。与公共领域的 BI 不同，FIM 是版权量表，由 UDSMR 持有并授权，须经标准化培训与一致性考核，评分才具备跨中心可比性 (UDSMR, 2026, 官方页面)。Katz ADL 采用独立／依赖二分法 (Katz et al., 1963, JAMA)，Lawton IADL 专门覆盖工具性活动 (Lawton & Brody, 1969, Gerontologist)。

脊髓损伤用脊髓损伤独立性评定（Spinal Cord Independence Measure, SCIM），按自理、呼吸与括约肌管理、移动三区加权，总分 0–100 (Catz et al., 1997, Spinal Cord)。上肢的 Action Research Arm Test（ARAT）与 Box and Block Test 常被误当作 ADL 量表，二者测的是抓握、捏取与搬运，属身体功能层 (Lyle, 1981, Int J Rehabil Res；Mathiowetz et al., 1985, Am J Occup Ther)。

### 最小可察觉变化与 MCID 的区分

最小可检测变化（minimal detectable change, MDC）由测量标准误（standard error of measurement, SEM）与信度推导，回答「变化是否超过测量噪声」；最小临床重要差异（minimal clinically important difference, MCID）是患者或医生判定为「值得」的幅度。二者不可互换。

两者的估计都随人群漂移。卒中住院患者中，20 分制 BI 的 SEM 为 1.45 分、MCID 为 1.85 分 (Hsieh et al., 2007, Neurorehabil Neural Repair)——该数值绑定 20 分制，搬到 0–100 分制会放大约五倍。FIM 常引总分 22 分、运动 17 分、认知 3 分，但源自单中心 113 例，且按入院 FIM 分层后差异很大 (Beninato et al., 2006, Arch Phys Med Rehabil)。SCIM 的分布法估计为总分 4 分与 10 分 (Scivoletto et al., 2013, Disabil Rehabil)。

比数值更要紧的是天花板效应：BI 与 FIM 在功能较好的一端迅速饱和，能独立完成全部条目者得分已到顶，此后真实进步无法体现 (Quinn et al., 2011, Stroke)。BCI 入组者多经筛选、残存功能相对较好，恰落在天花板区，「无显著改善」可能只是量程耗尽。不报告基线得分分布，就无从区分这两种解释。

### 适用人群

卒中人群用 BI 或 FIM，选择服从研究问题与评估时点；BI 这个标签在文献中覆盖了内容与计分都不相同的多个版本，比较前须确认版本 (Quinn et al., 2011, Stroke)。脊髓损伤应优先用 SCIM，其评定者间一致性为 0.91–0.99，且 FIM 漏检了 SCIM 检出变化中的 26% (Catz et al., 1997, Spinal Cord)。

ALS 的 ADL 进行性下降，把「ADL 改善」设为终点在病理上不成立，应改为下降速率并与 ALSFRS-R 配套 (Cedarbaum et al., 1999, J Neurol Sci)。闭锁综合征与极重度瘫痪者的 ADL 几乎全由照顾者完成，得分记录的是照护投入强度而非患者能力，「改善」可能只反映护理频次或辅具配置的变化 (McNair et al., 2019, Assist Technol)。

### 报告规范

现有检索范围内未见 BCI 专属的 ADL 报告规范。可迁移的底线是写明量表名称与具体版本——BI 是 10 项 0–100 版还是 20 分制版、FIM 是完整 18 项还是仅运动分项，以及计分方向与总分范围。

施测者身份必须交代：自评、照顾者代评还是研究者评定，三者在重度瘫痪人群中不可互换。评估时点与随访间隔同样要写，因卒中后数月内 ADL 的自然恢复仍陡峭，单点后测无法分离干预与自然恢复。

此外应报告基线得分分布以及天花板、地板效应的实际比例。BCI 系统评价反复指出结局指标异质性过大、结果难以合并，而天花板比例是判断「阴性结果是否可信」的前提信息 (Baniqued et al., 2021, J Neuroeng Rehabil；Levett et al., 2024, Neuromodulation)。

## 生活质量与患者报告结局

### 定义

健康相关生活质量（health-related quality of life, HRQoL）是个体对身体功能、心理状态、社会角色与症状负担的主观评价，属多维构念；同一客观功能水平可对应差异很大的评分。

患者报告结局（patient-reported outcome, PRO）是一种测量方式：由患者本人直接提供、不经临床医生转述的健康状态信息（US Food and Drug Administration, 2009）。HRQoL 是构念，PRO 是获取该构念的途径；PRO 亦可测量症状强度、疲劳等非整体生活质量的内容。两者混用，会让某个量表的分数被直接称作「生活质量改善」。

### 测量工具

通用量表覆盖一般人群的健康剖面：SF-36 给出八个维度与两个汇总分；EQ-5D-5L 用五个维度加视觉模拟刻度，可依各国效用值集转换为 0 至 1 的效用指数(Herdman, 2011, Qual Life Res)；WHOQOL-BREF 侧重跨文化可比性(Skevington, 2004, Qual Life Res)；AQoL-8D 亦产出效用权重(Richardson, 2014, Qual Life Res)。

疾病特异量表贴合目标人群的维度构成：ALSAQ-40 面向肌萎缩侧索硬化(Jenkinson, 1999, J Neurol)，SCI-QOL 面向脊髓损伤(Tulsky, 2015, J Spinal Cord Med)，SS-QOL 面向卒中(Williams, 1999, Stroke)。这类量表在目标人群内地板效应较少，但不可外推。

关键分岔在产出剖面分还是效用值。EQ-5D-5L 与 AQoL-8D 的效用值可进入质量调整生命年（quality-adjusted life year, QALY）计算，供卫生经济学评价；SF-36 的维度分不能直接换算效用，须经 SF-6D 等映射算法。中国情境下，EQ-5D-3L 的时间权衡值集(Liu, 2014, Value Health)与 EQ-5D-5L 的中国效用值集(Luo, 2017, Value Health)均已发表，两者不可互换。

### 最小可察觉变化与 MCID 的区分

最小可检测变化（minimal detectable change, MDC）由信度与测量标准误推出，回答「多大的变化超出测量误差」；最小重要变化（minimal important change, MIC）回答「多大的变化被患者察觉并认为有价值」(de Vet, 2006, Health Qual Life Outcomes)。前者是测量属性，后者是价值判断，常不相等。

EQ-5D 效用值的 MCID 常被引作 0.03 至 0.05，但这是跨疾病、跨值集的经验区间。按单层健康状态转换模拟，EQ-5D-5L 的 MID 在六国值集下为 0.037 至 0.069，中国值集约 0.069(McClure, 2017, Value Health)；SF-36 各维度的临床重要差异约 3 至 10 分，随维度与人群变动(Samsa, 1999, Pharmacoeconomics)。

更值得注意的是响应性。HRQoL 量表的设计时间尺度多为数周至数月，多数 BCI 训练研究只持续数周，该窗口内的变化常落在 MDC 之内；「未见 QoL 改善」更多反映测量窗口不匹配，而非获益不存在。MID 估计也要求锚定变量与预期变化时程一致(Revicki, 2008, J Clin Epidemiol)。

### 适用人群

重度瘫痪者的 QoL 测量首先遇到代理报告问题。照顾者代填与患者自评之差不是随机噪声：代理可按「患者会怎么答」作答，也可按「代理自己怎么看」作答，前者与自评之差称评定者间差距，后者与前者之差称代理内差距(Pickard, 2005, Med Care)。沟通障碍者中，这一差距无法靠增大样本消除。

其次是反应偏移（response shift）。长期残疾者的内在标准、价值排序与对「生活质量」概念本身的理解会随时间重校准，使自评分数不随客观功能同步变化(Sprangers, 1999, Soc Sci Med)。闭锁综合征患者的自评调查显示，多数人报告的主观幸福感并不低(Bruno, 2011, BMJ Open)，与外部观察者的判断系统性背离。

第三是分布限制。通用量表维度少、层级浅，严重功能丧失者聚集在最低层，进一步恶化无法在分数上体现；部分人群则在若干维度接近上限。三者叠加意味着「QoL 未改善」不能直接推出「干预无效」，反过来「QoL 改善」也须排除反应偏移与代理效应后才可归因。

### 报告规范

报告应写明量表版本与语言，例如 EQ-5D-3L 还是 EQ-5D-5L、采用哪一国效用值集；版本与值集错配会使效用值不可比。施测方式也须交代：自评、代理代填还是访谈辅助，代理填写时属哪一种视角。

反应偏移应在设计阶段考虑，例如 then-test 回溯自评或偏好重排序条目，并说明是否处理、如何解释。引用 MCID 时应写明阈值来自哪个人群、用哪种锚定方法估计，不宜笼统写「达到 MCID」。研究周期短于量表设计尺度时，QoL 宜列为次要结局并注明探索性质。

就 BCI 领域而言，现有检索范围内未见专门的 QoL 报告规范；较接近的是患者中心结局构念的初步梳理(Andresen, 2015, Disabil Rehabil Assist Technol)，其定位是构念清单而非报告清单。目前只能沿用通用 PRO 规范（US Food and Drug Administration, 2009）。

## 关键文献与资料

| 归属小节 | 正文引用 | 作者／机构、年份与题名 | 期刊／发布信息 | DOI／稳定链接 | 来源性质 | 主要支持与限制 |
| --- | --- | --- | --- | --- | --- | --- |
| 临床结局与替代终点 | (Cagney, 2018, Neuro Oncol) | Cagney DN, Sul J, Huang RY, Ligon KL, Wen PY, Alexander BM. The FDA NIH Biomarkers, EndpointS, and other Tools (BEST) resource in neuro-oncology. | Neuro Oncol. 2018;20(9):1162-1172. | https://doi.org/10.1093/neuonc/nox242 | 同行评议综述 | 仅摘要核验（PubMed 29405771）；BEST 官方页面在本次检索中全部不可达（404 或 reCAPTCHA），术语表原文未直接核对，仅经该综述转述；该文以神经肿瘤为例，不涉及 BCI，不能支持 BCI 领域的终点分类惯例 |
| 临床结局与替代终点 | (Califf, 2018, Exp Biol Med) | Califf RM. Biomarker definitions and their applications. | Exp Biol Med (Maywood). 2018;243(3):213-221. | https://doi.org/10.1177/1535370217750088 | 同行评议综述 | 仅摘要核验（PubMed 29405771 同批检索，PMCID PMC5813875 正文因超时未取）；综述性质，不能支持任何具体量表的阈值或替代资格判定 |
| 临床结局与替代终点；日常生活活动能力（ADL） | (Catz, 1997, Spinal Cord) | Catz A, Itzkovich M, Agranov E, Ring H, Tamir A. SCIM — spinal cord independence measure: a new disability scale for patients with spinal cord lesions. | Spinal Cord. 1997;35(12):850-856. | https://doi.org/10.1038/sj.sc.3100504 | 同行评议原始研究 | 仅摘要核验；单中心 30 例，为 SCIM 早期版本，条目与计分不同于现行 SCIM III，不能直接支持 SCIM III 的数值。 |
| 临床结局与替代终点；日常生活活动能力（ADL） | (Cedarbaum, 1999, J Neurol Sci) | Cedarbaum JM, Stambler N, Malta E, Fuller C, Hilt D, Thurmond B, Nakanishi A. The ALSFRS-R: a revised ALS functional rating scale that incorporates assessments of respiratory function. | J Neurol Sci. 1999;169(1-2):13-21. | https://doi.org/10.1016/S0022-510X(99)00210-5 | 量表原始文献 | 仅题录核验；ALSFRS-R 是疾病特异功能量表而非 ADL 量表，不能替代 ADL 测量，只能作为进行性疾病的功能轨迹终点。 |
| 临床结局与替代终点 | (Cervera, 2018, Ann Clin Transl Neurol) | Cervera MA, Soekadar SR, Ushiba J, Millán JdR, Liu M, Birbaumer N, Garipelli G. Brain–computer interfaces for post-stroke motor rehabilitation: a meta-analysis. | Ann Clin Transl Neurol. 2018;5(5):651-663. | https://doi.org/10.1002/acn3.544 | 系统综述／Meta 分析 | 摘要核验（含 SMD 0.79、95% CI 0.37–1.20、MCID=5.25）；9 项 RCT、235 例卒中，效应量仅落在 FMA-UE 等运动损伤层，未汇总 ADL 与生活质量；不能支持 BCI 对参与层或生活质量的效应 |
| 临床结局与替代终点 | (EuroQol Group, 1990, Health Policy) | EuroQol Group. EuroQol — a new facility for the measurement of health-related quality of life. | Health Policy. 1990;16(3):199-208. | https://doi.org/10.1016/0168-8510(90)90421-9 | 量表原始文献 | 仅题录核验；Crossref 未返回作者字段，按团体作者著录；不能支持中国人群效用值积分体系 |
| 临床结局与替代终点 | (Fleming, 1996, Ann Intern Med) | Fleming TR, DeMets DL. Surrogate end points in clinical trials: are we being misled? | Ann Intern Med. 1996;125(7):605-613. | https://doi.org/10.7326/0003-4819-125-7-199610010-00011 | 方法学述评 | 仅题录核验（Crossref 无摘要）；不支持任何具体疾病领域的替代终点有效性结论 |
| 临床结局与替代终点 | (Fugl-Meyer, 1975, J Rehabil Med) | Fugl-Meyer AR, Jääskö L, Leyman I, Olsson S, Steglind S. The post-stroke hemiplegic patient. 1. A method for evaluation of physical performance. | J Rehabil Med. 1975;7(1):13-31. | https://doi.org/10.2340/1650197771331 | 量表原始文献 | 仅题录核验；不能支持 FMA-UE 的 MCID 或 MDC 数值 |
| 临床结局与替代终点；最小临床重要差异（MCID） | (Jaeschke, 1989, Control Clin Trials) | Jaeschke R, Singer J, Guyatt GH. Measurement of health status: ascertaining the minimal clinically important difference. | Control Clin Trials. 1989;10(4):407-415. | https://doi.org/10.1016/0197-2456(89)90005-6 | 同行评议方法学原始文献 | 仅摘要核验（PubMed 2691207）；原始人群为慢性心脏与肺部疾病患者，非神经系统疾病，不能支持任何具体量表的阈值 |
| 临床结局与替代终点；生活质量与患者报告结局 | (Jenkinson, 1999, J Neurol) | Jenkinson C, Brennan C, Fitzpatrick R, Bromberg M, Swash M. Development and validation of a short measure of health status for individuals with amyotrophic lateral sclerosis/motor neurone disease: the ALSAQ-40. | J Neurol. 1999;246(Suppl 3):III16-III21. | https://doi.org/10.1007/BF03161085 | 同行评议量表研制研究 | 仅题录核验；支持 ALSAQ-40 的目标人群与维度设计，不支持其 MCID 数值 |
| 临床结局与替代终点 | (Kalsi-Ryan, 2012, J Neurosurg Spine) | Kalsi-Ryan S, Curt A, Verrier MC, Fehlings MG. Development of the Graded Redefined Assessment of Strength, Sensibility and Prehension (GRASSP): reviewing measurement specific to the upper limb in tetraplegia. | J Neurosurg Spine. 2012;17(Suppl 1):65-76. | https://doi.org/10.3171/2012.6.aospine1258 | 量表原始文献 | 仅题录核验；仅适用于颈段损伤四肢瘫，不能用于胸腰段损伤或非创伤性截瘫 |
| 临床结局与替代终点；日常生活活动能力（ADL） | (Lyle, 1981, Int J Rehabil Res) | Lyle RC. A performance test for assessment of upper limb function in physical rehabilitation treatment and research. | Int J Rehabil Res. 1981;4(4):483-492. | https://doi.org/10.1097/00004356-198112000-00001 | 量表原始文献 | 仅题录核验；ARAT 测动作能力而非 ADL，原文未提供 MCID，不能支持任何临床意义阈值。 |
| 临床结局与替代终点；日常生活活动能力（ADL） | (Mathiowetz, 1985, Am J Occup Ther) | Mathiowetz V, Volland G, Kashman N, Weber K. Adult norms for the Box and Block Test of manual dexterity. | Am J Occup Ther. 1985;39(6):386-391. | https://doi.org/10.5014/ajot.39.6.386 | 量表常模研究 | 仅题录核验；常模样本为健康成人，不能用于瘫痪人群的临床意义判断；该测试测手指灵巧度，非 ADL。 |
| 临床结局与替代终点；最小临床重要差异（MCID） | (Page, 2012, Phys Ther) | Page SJ, Fulk GD, Boyne P. Clinically important differences for the upper-extremity Fugl-Meyer Scale in people with minimal to moderate impairment due to chronic stroke. | Phys Ther. 2012;92(6):791-798. | https://doi.org/10.2522/ptj.20110009 | 同行评议原始研究 | 仅摘要核验（PubMed 22282773）；n=146，慢性期、轻中度损伤，锚为治疗师 GROC，AUC 0.61-0.70；不能外推到亚急性期、重度损伤或非卒中人群 |
| 临床结局与替代终点 | (Prentice, 1989, Stat Med) | Prentice RL. Surrogate endpoints in clinical trials: definition and operational criteria. | Stat Med. 1989;8(4):431-440. | https://doi.org/10.1002/sim.4780080407 | 方法学原始文献 | Crossref 摘要全文核验；背景为肿瘤预防试验，只提供替代资格的判据，不能证明神经康复或 BCI 中任何指标已满足该判据 |
| 临床结局与替代终点 | (Schulz, 2010, Trials) | Schulz KF, Altman DG, Moher D, for the CONSORT Group. CONSORT 2010 statement: updated guidelines for reporting parallel group randomised trials. | Trials. 2010;11(1)（Crossref 未返回页码，常引作 11:32，页码待核验）. | https://doi.org/10.1186/1745-6215-11-32 | 报告规范 | 仅题录核验；为通用随机试验报告规范，不含 BCI 或神经康复专属终点条目，不能支持「某项 BCI 试验终点选择正确」的判断 |
| 临床结局与替代终点 | (Ware, 1992, Med Care) | Ware JE Jr, Sherbourne CD. The MOS 36-item short-form health survey (SF-36). | Med Care. 1992;30(6):473-483. | https://doi.org/10.1097/00005650-199206000-00002 | 量表原始文献 | 仅题录核验；SF-36 为通用量表，不能支持疾病特异人群的反应度 |
| 临床结局与替代终点；最小临床重要差异（MCID） | (Weir, 2005, J Strength Cond Res) | Weir JP. Quantifying test-retest reliability using the intraclass correlation coefficient and the SEM. | J Strength Cond Res. 2005;19(1):231-240. | https://doi.org/10.1519/00124278-200502000-00038 | 同行评议方法学文献 | 仅题录与摘要级核验；提供 SEM、MDC 的换算关系，不涉及 MCID，不能作为任何 MCID 数值来源 |
| 临床结局与替代终点 | (Yuan, 2013, J Neural Eng) | Yuan P, Gao X, Allison B, Wang Y, Bin G, Gao S. A study of the existing problems of estimating the information transfer rate in online brain–computer interfaces. | J Neural Eng. 2013;10(2):026014. | https://doi.org/10.1088/1741-2560/10/2/026014 | 同行评议方法学研究 | 仅题录核验；只支持 ITR 估计存在系统性问题的论断，不支持任何临床获益判断 |
| 最小临床重要差异（MCID） | (Fournier et al., 2023, Amyotroph Lateral Scler Frontotemporal Degener) | Fournier CN, James V, Glass JD. Clinically meaningful change: evaluation of the Rasch-built Overall Amyotrophic Lateral Sclerosis Disability Scale (ROADS) and the ALSFRS-R. | Amyotroph Lateral Scler Frontotemporal Degener. 2023;24(3-4):311-316. | https://doi.org/10.1080/21678421.2022.2153607 | 同行评议原始研究 | 仅摘要核验（PubMed 36476010）；单中心 162 例，锚为患者自评总体变化印象，数值不可外推到其他疾病或量表 |
| 最小临床重要差异（MCID） | (Prasad et al., 2026, J Neuroeng Rehabil) | Prasad NK, Perry NJ, Goldring AL, et al. A retrospective analysis of post-stroke rehabilitation with real world use of brain-computer interface. | J Neuroeng Rehabil. 2026;23(1):68. | https://doi.org/10.1186/s12984-026-01880-4 | 同行评议原始研究（厂商资助的回顾性分析） | 仅摘要核验（PubMed 41566501）；n=56，单中心、企业参与，采用借用的 MCID 5.25 分，不能作为 BCI 专属阈值的证据 |
| 最小临床重要差异（MCID） | (Stegmann et al., 2024, Amyotroph Lateral Scler Frontotemporal Degener) | Stegmann G, Krantsevich C, Liss J, et al. Automated speech analytics in ALS: higher sensitivity of digital articulatory precision over the ALSFRS-R. | Amyotroph Lateral Scler Frontotemporal Degener. 2024;25(7-8):767-775. | https://doi.org/10.1080/21678421.2024.2371986 | 同行评议原始研究 | 仅摘要核验（PubMed 38932502）；仅涉及言语单一维度，用于说明 MDC 与 MCID 的方向关系，不适用于其他结局或人群 |
| 最小临床重要差异（MCID） | (Terwee et al., 2003, Qual Life Res) | Terwee CB, Dekker FW, Wiersinga WM, Prummel MF, Bossuyt PM. On assessing responsiveness of health-related quality of life instruments: guidelines for instrument evaluation. | Qual Life Res. 2003;12(4):349-362. | https://doi.org/10.1023/A:1023499322593 | 同行评议方法学文献 | 仅摘要核验（PubMed 12797708）；统计的是反应度定义与测量方法的多样性，不提供任何量表的 MCID 数值 |
| 最小临床重要差异（MCID） | (Wu et al., 2026, Neurol Sci) | Wu Y, Zhang R, Wu F, et al. Comparative efficacy of brain-computer interface-coupled robotic rehabilitation, robot-assisted therapy, and motor imagery for upper-limb motor recovery after stroke: a systematic review and network meta-analysis. | Neurol Sci. 2026;47(10):811. | https://doi.org/10.1007/s10072-026-09375-9 | 同行评议系统综述与网状 meta 分析 | 仅摘要核验（PubMed 42789169）；22 个队列 727 例，所用 MCID 为借用值，研究本身未建立阈值，不能作为 BCI 专属 MCID 证据 |
| 最小临床重要差异（MCID） | (van der Lee et al., 2001, J Rehabil Med) | van der Lee JH, Beckerman H, Lankhorst GJ, Bouter LM. The responsiveness of the Action Research Arm test and the Fugl-Meyer Assessment scale in chronic stroke patients. | J Rehabil Med. 2001;33(3):110-113. | https://doi.org/10.1080/165019701750165916 | 同行评议原始研究 | 仅摘要核验（PubMed 11482350）；n=22，报告一致性界限与反应度比，未做锚定法 MCID 估计，不能作为 ARAT 的 MCID 来源 |
| 可用性与用户体验 | (Andresen et al., 2001, Qual Life Res) | Andresen EM, Vahle VJ, Lollar D. Proxy reliability: Health-related quality of life (HRQoL) measures for people with disability. | Qual Life Res. 2001;10(7):609-619. | https://doi.org/10.1023/a:1013187903591 | 同行评议原始研究 | 仅题录核验；差异方向与幅度未核对；支持代评与自评存在系统性差异的一般命题，不能直接外推到可用性量表 |
| 可用性与用户体验 | (Bangor et al., 2008, Int J Hum Comput Interact) | Bangor A, Kortum PT, Miller JT. An Empirical Evaluation of the System Usability Scale. | Int J Hum Comput Interact. 2008;24(6):574-594. | https://doi.org/10.1080/10447310802205776 | 同行评议原始研究 | 仅题录核验；未取得摘要与正文，形容词评级与可接受度的具体分界值未逐项核对；不能支持 SUS 为等距量表之说，68 分均值未在原文核对 |
| 可用性与用户体验 | (Brooke, 1996, Usability Eval Ind) | Brooke J. SUS: A 'Quick and Dirty' Usability Scale. | In: Jordan PW, Thomas B, Weerdmeester BA, McClelland IL, eds. Usability Evaluation in Industry. London: Taylor & Francis; 1996:207-212. | https://doi.org/10.1201/9781498710411-35 | 专著章节（量表原始文献） | 仅题录核验；Crossref 记录未列作者字段，作者归属据通行引用；不能支持 SUS 的信度、效度或分数解释基准 |
| 可用性与用户体验 | (Demers et al., 2002, Technol Disabil) | Demers L, Weiss-Lambrou R, Ska B. The Quebec User Evaluation of Satisfaction with Assistive Technology (QUEST 2.0): An overview and recent progress. | Technol Disabil. 2002;14(3):101-105. | https://doi.org/10.3233/tad-2002-14304 | 同行评议方法学文章 | 仅题录核验；未取得正文，条目数与计分未核对；不能支持 QUEST 2.0 在 BCI 使用者中的信度 |
| 可用性与用户体验 | (Hart & Staveland, 1988, Adv Psychol) | Hart SG, Staveland LE. Development of NASA-TLX (Task Load Index): Results of Empirical and Theoretical Research. | In: Hancock PA, Meshkati N, eds. Human Mental Workload. Adv Psychol, vol 52. Amsterdam: North-Holland; 1988:139-183. | https://doi.org/10.1016/s0166-4115(08)62386-9 | 专著章节（量表原始文献） | 仅题录核验；六分量表名称与计分方式未逐条核对原文；不能支持 NASA-TLX 在 BCI 人群中的常模 |
| 可用性与用户体验 | (Holz et al., 2013, Artif Intell Med) | Holz EM, Höhne J, Staiger-Sälzer P, Tangermann M, Kübler A. Brain–computer interface controlled gaming: Evaluation of usability by severely motor restricted end-users. | Artif Intell Med. 2013;59(2):111-120. | https://doi.org/10.1016/j.artmed.2013.08.001 | 同行评议原始研究 | 仅题录核验；样本量与施测细节未核对；支持重度受限者可完成结构化可用性评价，不能支持施测方式差异已被控制 |
| 可用性与用户体验 | (Holz et al., 2015, Arch Phys Med Rehabil) | Holz EM, Botrel L, Kaufmann T, Kübler A. Long-Term Independent Brain-Computer Interface Home Use Improves Quality of Life of a Patient in the Locked-In State: A Case Study. | Arch Phys Med Rehabil. 2015;96(3 Suppl):S16-S26. | https://doi.org/10.1016/j.apmr.2014.03.035 | 同行评议个案报告 | 仅题录核验；样本量 1、无对照；只提示居家长期使用的可行性与生活质量方向，不能支持群体层面的可用性分数变化 |
| 可用性与用户体验 | (ISO, 2018, ISO 9241-11:2018) | International Organization for Standardization. Ergonomics of human-system interaction — Part 11: Usability: Definitions and concepts. | ISO 9241-11:2018. Geneva: ISO; 2018. | 无 DOI（国际标准文本） | 国际标准 | 仅题录核验；iso.org 全站被 Cloudflare 拦截，未取得标准正文，定义表述据通行转述与 Kübler 2014 的复述互证；不能支持标准内的条款编号与附录内容 |
| 可用性与用户体验 | (Jutai & Day, 2002, Technol Disabil) | Jutai J, Day H. Psychosocial Impact of Assistive Devices Scale (PIADS). | Technol Disabil. 2002;14(3):107-111. | https://doi.org/10.3233/tad-2002-14305 | 同行评议量表介绍 | 仅题录核验；三因子结构未逐条核对原文；不能支持 PIADS 对 BCI 使用者的适用性 |
| 可用性与用户体验 | (Kübler et al., 2014, PLoS ONE) | Kübler A, Holz EM, Riccio A, Zickler C, Kaufmann T, Kleih SC, Staiger-Sälzer P, Desideri L, Hoogerwerf EJ, Mattia D. The User-Centered Design as Novel Perspective for Evaluating the Usability of BCI-Controlled Applications. | PLoS ONE. 2014;9(12):e112392. | https://doi.org/10.1371/journal.pone.0112392 | 同行评议原始研究 | 仅摘要核验（PMC4254291 开放获取，未逐段通读）；4 项研究合计 N=19 名重度运动障碍使用者；不能支持任何量表的心理测量学参数，也不能支持长期居家场景的可用性结论 |
| 可用性与用户体验 | (Lewis, 2018, Int J Hum Comput Interact) | Lewis JR. The System Usability Scale: Past, Present, and Future. | Int J Hum Comput Interact. 2018;34(7):577-590. | https://doi.org/10.1080/10447318.2018.1455307 | 同行评议综述 | 仅摘要核验（出版方屏蔽摘要，经 OpenAlex 取回）；支持 SUS 为使用最广的标准化可用性问卷、其解释依赖经验基准；不能支持任何 MDC／MID 数值 |
| 可用性与用户体验 | (Medina-Juliá et al., 2020, Front Hum Neurosci) | Medina-Juliá MT, Fernández-Rodríguez Á, Velasco-Álvarez F, Ron-Angevin R. P300-Based Brain-Computer Interface Speller: Usability Evaluation of Three Speller Sizes by Severely Motor-Disabled Patients. | Front Hum Neurosci. 2020;14:583358. | https://doi.org/10.3389/fnhum.2020.583358 | 同行评议原始研究 | 仅题录核验；所用问卷条目与样本量未核对；支持单病种研究借用通用可用性问卷的现象描述，不能支持跨研究分数可比 |
| 日常生活活动能力（ADL） | (Baniqued et al., 2021, J Neuroeng Rehabil) | Baniqued PDE, Stanyer EC, Awais M, Alazmani A, Jackson AE, Mon-Williams MA, Mushtaq F, Holt RJ. Brain-computer interface robotics for hand rehabilitation after stroke: a systematic review. | J Neuroeng Rehabil. 2021;18(1):15. | https://doi.org/10.1186/s12984-021-00820-8 | 同行评议系统评价 | 仅摘要核验；检索截至 2019-10，仅覆盖卒中手部康复的 BCI-机器人系统，30 项研究中 11 项含患者，不能代表侵入式 BCI 或其他病因人群。 |
| 日常生活活动能力（ADL） | (Beninato et al., 2006, Arch Phys Med Rehabil) | Beninato M, Gill-Body KM, Salles S, Stark PC, Black-Schaffer RM, Stein J. Determination of the minimal clinically important difference in the FIM instrument in patients with stroke. | Arch Phys Med Rehabil. 2006;87(1):32-39. | https://doi.org/10.1016/j.apmr.2005.08.130 | 同行评议原始研究 | 仅摘要核验；单中心长期急性照护机构 113 例，MCID 由医师 15 点 Likert 锚定，不能支持社区或慢性期人群。 |
| 日常生活活动能力（ADL） | (Granger et al., 1986, Top Geriatr Rehabil) | Granger CV, Hamilton BB, Keith RA, Zielezny M, Sherwin FS. Advances in functional assessment for medical rehabilitation. | Top Geriatr Rehabil. 1986;1(3):59-74. | https://doi.org/10.1097/00013614-198604000-00007 | 量表原始文献 | 仅题录核验；Crossref 记录载体为 Top Geriatr Rehabil，与部分二手文献所称 Arch Phys Med Rehabil 不符，以本条为准；该文不含 FIM 完整信度报告，不能支持效度数值。 |
| 日常生活活动能力（ADL） | (Hsieh et al., 2007, Neurorehabil Neural Repair) | Hsieh YW, Wang CH, Wu SC, Chen PC, Sheu CF, Hsieh CL. Establishing the minimal clinically important difference of the Barthel Index in stroke patients. | Neurorehabil Neural Repair. 2007;21(3):233-238. | https://doi.org/10.1177/1545968306294729 | 同行评议原始研究 | 仅摘要核验；锚定组 43 例、信度组 56 例，使用 20 分制 BI，1.85 分不能外推到 0–100 分制或其他人群。 |
| 日常生活活动能力（ADL） | (Katz et al., 1963, JAMA) | Katz S, Ford AB, Moskowitz RW, Jackson BA, Jaffe MW. Studies of illness in the aged. The index of ADL: a standardized measure of biological and psychosocial function. | JAMA. 1963;185:914-919. | https://doi.org/10.1001/jama.1963.03060120024016 | 量表原始文献 | 仅题录核验（PubMed 无摘要）；原始样本为老年人群，条目为独立／依赖二分，不能支持分级化 ADL 变化量的估计。 |
| 日常生活活动能力（ADL） | (Lawton & Brody, 1969, Gerontologist) | Lawton MP, Brody EM. Assessment of older people: self-maintaining and instrumental activities of daily living. | Gerontologist. 1969;9(3 Pt 1):179-186. | https://doi.org/10.1093/geront/9.3\_part\_1.179 | 量表原始文献 | 仅题录核验；原始样本为社区老年人而非瘫痪人群，IADL 条目在重度运动障碍者中多为代理作答。 |
| 日常生活活动能力（ADL） | (Levett et al., 2024, Neuromodulation) | Levett JJ, Elkaim LM, Niazi F, Weber MH, Iorio-Morin C, Bonizzato M, Weil AG. Invasive brain computer interface for motor restoration in spinal cord injury: a systematic review. | Neuromodulation. 2024;27(4):597-603. | https://doi.org/10.1016/j.neurom.2023.10.006 | 同行评议系统评价 | 仅摘要核验；仅纳入侵入式 BCI 治疗 SCI 的 19 项研究、21 例患者，不能代表非侵入式 BCI 或卒中人群。 |
| 日常生活活动能力（ADL） | (Mahoney & Barthel, 1965, Md State Med J) | Mahoney FI, Barthel DW. Functional evaluation: the Barthel Index. | Md State Med J. 1965;14:61-65. | 无 DOI（会议论文集/技术报告/量表手册） | 量表原始文献 | 仅题录核验（PubMed 记录无摘要）；原文未给出条目细则与心理测量学数据，不能支持任何 MCID、MDC 或信度数值。 |
| 日常生活活动能力（ADL） | (McNair et al., 2019, Assist Technol) | McNair K, Lutjen M, Langhamer K, Nieves J, Hreha K. Comprehensive, technology-based, team approach for a patient with locked-in syndrome: a case report of improved function & quality of life. | Assist Technol. 2019;31(1):53-58. | https://doi.org/10.1080/10400435.2017.1352052 | 同行评议个案报告 | 仅摘要核验；单例、无对照、干预为多学科综合方案而非单一 BCI，不能支持疗效或「ADL 改善源于患者能力恢复」的推断。 |
| 日常生活活动能力（ADL） | (Quinn et al., 2011, Stroke) | Quinn TJ, Langhorne P, Stott DJ. Barthel index for stroke trials: development, properties, and application. | Stroke. 2011;42(4):1146-1151. | https://doi.org/10.1161/STROKEAHA.110.598540 | 同行评议叙述性综述 | 仅摘要核验；叙述性而非系统检索，作者自述结论受评估方法与 BI 版本异质性限制，不能作为 BI 参数的定量依据。 |
| 日常生活活动能力（ADL） | (Scivoletto et al., 2013, Disabil Rehabil) | Scivoletto G, Tamburella F, Laurenza L, Molinari M. The spinal cord independence measure: how much change is clinically significant for spinal cord injury subjects. | Disabil Rehabil. 2013;35(21):1808-1813. | https://doi.org/10.3109/09638288.2012.756942 | 同行评议原始研究 | 仅摘要核验；回顾性 255 例，仅用分布法、无患者锚定，4 分与 10 分是统计阈值而非患者感知阈值。 |
| 日常生活活动能力（ADL） | (Shah et al., 1989, J Clin Epidemiol) | Shah S, Vanclay F, Cooper B. Improving the sensitivity of the Barthel Index for stroke rehabilitation. | J Clin Epidemiol. 1989;42(8):703-709. | https://doi.org/10.1016/0895-4356(89)90065-6 | 同行评议原始研究 | 仅题录核验；样本为英国卒中康复人群，改良版权重与计分不能外推到其他 BI 版本或人群。 |
| 日常生活活动能力（ADL） | (UDSMR, 2026, 官方页面) | Uniform Data System for Medical Rehabilitation. FIM Instrument 产品与版权信息页. | UDSMR 官方网站（Netsmart 旗下）. | https://www.udsmr.org/ | 官方机构页面 | 仅核验页面存在及「FIM 由 UDSMR 持有、被 CMS 用于 IRF-PPS」的表述；页面未列评分者培训考核的具体标准，不能支持任何心理测量学数值。 |
| 日常生活活动能力（ADL） | (WHO, 2001, ICF) | World Health Organization. International Classification of Functioning, Disability and Health (ICF). | Geneva: WHO; 2001. 官方分类页面. | https://www.who.int/standards/classifications/international-classification-of-functioning-disability-and-health | 国际机构官方分类文件 | 仅核验官方页面存在与三层分类结构；页面未提供层间关系的量化证据，不能支持「活动层改善必然带来参与层改善」的推断。 |
| 生活质量与患者报告结局 | (Andresen, 2015, Disabil Rehabil Assist Technol) | Andresen EM, Fried-Oken M, Peters B, Patrick DL. Initial constructs for patient-centered outcome measures to evaluate brain-computer interfaces. | Disabil Rehabil Assist Technol. 2016;11(7):548-557（2015 年在线先发）. | https://doi.org/10.3109/17483107.2015.1027298 | 同行评议构念研究 | 仅题录核验；支持 BCI 领域患者中心结局构念的初步工作，但为构念清单，不构成报告规范 |
| 生活质量与患者报告结局 | (Bruno, 2011, BMJ Open) | Bruno MA, Bernheim JL, Ledoux D, Pellas F, Demertzi A, Laureys S. A survey on self-assessed well-being in a cohort of chronic locked-in syndrome patients: happy majority, miserable minority. | BMJ Open. 2011;1(1):e000039. | https://doi.org/10.1136/bmjopen-2010-000039 | 同行评议横断面调查 | 仅题录核验（题名即结论方向）；未读全文，比例、样本量与施测方式均未核验，不可作定量依据 |
| 生活质量与患者报告结局 | (Herdman, 2011, Qual Life Res) | Herdman M, Gudex C, Lloyd A, et al. Development and preliminary testing of the new five-level version of EQ-5D (EQ-5D-5L). | Qual Life Res. 2011;20(10):1727-1736. | https://doi.org/10.1007/s11136-011-9903-x | 同行评议量表研制研究 | 仅题录核验，未读全文；支持五维度五层级与 VAS 并存，不支持任何人群的效用值 |
| 生活质量与患者报告结局 | (Liu, 2014, Value Health) | Liu GG, Wu H, Li M, Gao C, Luo N. Chinese Time Trade-Off Values for EQ-5D Health States. | Value Health. 2014;17(5):597-604. | https://doi.org/10.1016/j.jval.2014.05.007 | 同行评议效用值集研究 | 仅题录核验；为 EQ-5D-3L 中国值集，不可与 5L 值集混用；未核验具体系数 |
| 生活质量与患者报告结局 | (Luo, 2017, Value Health) | Luo N, Liu G, Li M, Guan H, Jin X, Rand-Hendriksen K. Estimating an EQ-5D-5L Value Set for China. | Value Health. 2017;20(4):662-669. | https://doi.org/10.1016/j.jval.2016.11.016 | 同行评议效用值集研究 | 仅题录核验；为 EQ-5D-5L 中国值集，不支持跨值集直接比较 |
| 生活质量与患者报告结局 | (McClure, 2017, Value Health) | McClure NS, Al Sayah F, Xie F, Luo N, Johnson JA. Instrument-Defined Estimates of the Minimally Important Difference for EQ-5D-5L Index Scores. | Value Health. 2017;20(4):644-650. | https://doi.org/10.1016/j.jval.2016.11.015 | 同行评议模拟研究 | 摘要级核验（中国 0.069±0.007，六国 0.037-0.069）；为单层状态转换模拟值，非患者锚定 MCID，不能直接当临床判据 |
| 生活质量与患者报告结局 | (Pickard, 2005, Med Care) | Pickard AS, Knight SJ. Proxy evaluation of health-related quality of life: a conceptual framework for understanding multiple proxy perspectives. | Med Care. 2005;43(5):493-499. | https://doi.org/10.1097/01.mlr.0000160419.27642.a8 | 同行评议概念框架 | 摘要级核验；支持评定者间差距与代理内差距的区分，未给出各疾病的差异幅度 |
| 生活质量与患者报告结局 | (Revicki, 2008, J Clin Epidemiol) | Revicki D, Hays RD, Cella D, Sloan J. Recommended methods for determining responsiveness and minimally important differences for patient-reported outcomes. | J Clin Epidemiol. 2008;61(2):102-109. | https://doi.org/10.1016/j.jclinepi.2007.03.012 | 方法学推荐 | 仅题录核验；支持 MID 估计需锚定与响应性配套，不含 BCI 研究的具体建议 |
| 生活质量与患者报告结局 | (Richardson, 2014, Qual Life Res) | Richardson J, Sinha K, Iezzi A, Khan MA. Modelling utility weights for the Assessment of Quality of Life (AQoL)-8D. | Qual Life Res. 2014;23(8):2395-2404. | https://doi.org/10.1007/s11136-014-0686-8 | 同行评议效用建模研究 | 仅题录核验；支持 AQoL-8D 可产出效用权重，未核验具体权重数值 |
| 生活质量与患者报告结局 | (Samsa, 1999, Pharmacoeconomics) | Samsa G, Edelman D, Rothman ML, Williams GR, Lipscomb J, Matchar D. Determining Clinically Important Differences in Health Status Measures. | Pharmacoeconomics. 1999;15(2):141-155. | https://doi.org/10.2165/00019053-199915020-00003 | 方法学综述 | 仅题录核验；支持重要差异随维度与人群变化的一般结论，正文 3-10 分区间未核验原文数值 |
| 生活质量与患者报告结局 | (Skevington, 2004, Qual Life Res) | Skevington SM, Lotfy M, O'Connell KA. The World Health Organization's WHOQOL-BREF quality of life assessment: psychometric properties and results of the international field trial. | Qual Life Res. 2004;13(2):299-310. | https://doi.org/10.1023/b:qure.0000018486.91360.00 | 同行评议多中心现场试验 | 仅题录核验；支持跨文化领域结构，不支持效用值换算 |
| 生活质量与患者报告结局 | (Sprangers, 1999, Soc Sci Med) | Sprangers MAG, Schwartz CE. Integrating response shift into health-related quality of life research: a theoretical model. | Soc Sci Med. 1999;48(11):1507-1515. | https://doi.org/10.1016/s0277-9536(99)00045-3 | 同行评议理论模型 | 仅题录核验；支持反应偏移的重校准机制，不提供 BCI 或瘫痪人群的实测幅度 |
| 生活质量与患者报告结局 | (Tulsky, 2015, J Spinal Cord Med) | Tulsky DS, Kisala PA. The Spinal Cord Injury - Quality of Life (SCI-QOL) measurement system: development, psychometrics, and item bank calibration. | J Spinal Cord Med. 2015;38(3):251-256. | https://doi.org/10.1179/2045772315y.0000000035 | 同行评议测量系统报告 | 仅题录核验；支持 SCI-QOL 题库化结构，不支持其在 BCI 人群的信效度 |
| 生活质量与患者报告结局 | (US Food and Drug Administration, 2009) | US Food and Drug Administration. Patient-Reported Outcome Measures: Use in Medical Product Development to Support Labeling Claims. | Guidance for Industry, 2009-12 | https://www.fda.gov/regulatory-information/search-fda-guidance-documents/patient-reported-outcome-measures-use-medical-product-development-support-labeling-claims | 监管指南 | 仅核验官方页面题名与发布性质，未逐条核验正文条款；为标签声称的 PRO 规范，不含 BCI 专属条目 |
| 生活质量与患者报告结局 | (Williams, 1999, Stroke) | Williams LS, Weinberger M, Harris LE, Clark DO, Biller J. Development of a Stroke-Specific Quality of Life Scale. | Stroke. 1999;30(7):1362-1369. | https://doi.org/10.1161/01.str.30.7.1362 | 同行评议量表研制研究 | 仅题录核验；支持 SS-QOL 的卒中特异性，不支持用于非卒中瘫痪人群 |
| 生活质量与患者报告结局 | (de Vet, 2006, Health Qual Life Outcomes) | de Vet HC, Terwee CB, Ostelo RW, Beckerman H, Knol DL, Bouter LM. Minimal changes in health status questionnaires: distinction between minimally detectable change and minimally important change. | Health Qual Life Outcomes. 2006;4:54. | https://doi.org/10.1186/1477-7525-4-54 | 方法学述评 | 仅题录核验；支持 MDC 与 MIC 的概念区分，不提供任何量表的阈值 |

## 相关节点

- [[TBF-BCI/ZH/知识节点/概念与原理/评价指标与证据概念/C-096 分类与检测指标（准确率、灵敏度、AUC）|C-096 分类与检测指标（准确率、灵敏度、AUC）]]：替代终点族的第一层，其数值本身不构成临床获益证据。
- [[TBF-BCI/ZH/知识节点/概念与原理/评价指标与证据概念/C-099 交互效率与系统性能指标（ITR、目标获取、延迟、可用时间）|C-099 交互效率与系统性能指标（ITR、目标获取、延迟、可用时间）]]：常被当作「好不好用」的代理，但信息传输率与使用者主观体验的相关性未经系统验证。
- [[TBF-BCI/ZH/知识节点/概念与原理/评价指标与证据概念/C-100 连续解码指标（相关系数、R²、RMSE）|C-100 连续解码指标（相关系数、R²、RMSE）]]：连续解码精度换算成功能获益需要经过轨迹效率与任务成功率两道中介。
- [[TBF-BCI/ZH/知识节点/概念与原理/评价指标与证据概念/C-104 沟通输出指标（WER、CER、每分钟正确字符数）|C-104 沟通输出指标（WER、CER、每分钟正确字符数）]]：沟通型 BCI 最接近使用者体验的性能指标，但仍是替代终点。
- [[TBF-BCI/ZH/知识节点/概念与原理/临床与康复基础/C-085 BCI 主要临床适用人群与功能障碍|C-085 BCI 主要临床适用人群与功能障碍]]：不同人群的基线功能与可改善空间不同，同一 MCID 不能跨人群套用。
- [[TBF-BCI/ZH/知识节点/概念与原理/临床与康复基础/活动与参与（ICF）|活动与参与（ICF）]]（待建设）
- [[TBF-BCI/ZH/知识节点/概念与原理/临床与康复基础/功能替代与功能恢复|功能替代与功能恢复]]（待建设）
- [[TBF-BCI/ZH/知识节点/概念与原理/临床与康复基础/辅助与替代沟通（AAC）|辅助与替代沟通（AAC）]]（待建设）
