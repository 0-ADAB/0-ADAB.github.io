---
publish: true
type: concept
title: "活动与参与（ICF）"
description: "活动与参与是《国际功能、残疾和健康分类》（ICF）中共享 d 编码域的一个成分：活动指个体执行任务或行动，参与指卷入生活情境；两者不按类目切开，而靠 capacity（标准化环境下的能力）与 performance（当前环境中的实际表现）两套限定值区分。本节点说明其与损伤、残疾的边界，ICF 通用限定值量表与核心组合、WHODAS 2.0 等测量工具的位置，以及为什么脑机接口评价不能停留在身体功能层。"
aliases:
  - Activities and Participation
  - ICF 活动与参与
  - d 编码域
review_status: needs_review
agent: DeepSeek-V4.1-Flash
---

# 活动与参与（ICF）

> **一句话定义：** 活动与参与（Activities and Participation）是 ICF 的五个成分之一，在分类中共享同一套 d 编码域——活动指个体执行任务或行动，参与指个体卷入生活情境，二者的区别不体现在类目名称上，而体现在 capacity（标准化环境下的能力）与 performance（当前环境中的实际表现）这两个限定值的评分上（World Health Organization, 2001, ICF；Kostanjsek, 2011, BMC Public Health）。

## 快速理解

本节点讨论的是功能描述层面的一个中间层。要理解它在知识库中的位置，需要先接受三个前提。

第一个前提：ICF 与临床熟悉的疾病分类不是同一类工具。ICD 回答「这个人得了什么病」，ICF 回答「这个人的功能状态如何、在什么情境下受限」。一个诊断明确的卒中患者，其功能状态可以从几乎独立到严重受限连续分布；反过来，功能状态相近的两个人可以有不同的诊断。ICF 由世界卫生大会于 2001 年批准，其目的之一是为不同专业、不同国家提供一套关于功能与残疾的共同语言（Kostanjsek, 2011, BMC Public Health）。

第二个前提：ICF 把功能状态拆成两个部分——第一部分是功能与残疾，包含身体功能（b）、身体结构（s）与活动、参与（d）；第二部分是情境因素，包含环境因素（e）与个人因素（World Health Organization, 2001, ICF）。本节点只覆盖 d 成分，b 与 s 见其他节点，环境因素在「与脑机接口的关系」一节中作为 BCI 的定位参照出现。

第三个前提：在脑机接口研究里，d 层指标长期缺位。多数研究报告的是信号解码准确率、信息传输率、量表运动评分这类 b 层量，而不是使用者在真实生活情境中做了什么、参与了什么。这个落差是本节点存在的实际理由，也是它与[[TBF-BCI/ZH/知识节点/概念与原理/评价指标与证据概念/C-108 临床与用户结局指标（MCID、ADL、生活质量）|C-108 临床与用户结局指标（MCID、ADL、生活质量）]]、[[TBF-BCI/ZH/知识节点/方法与技术/实验、基准与临床评价/M-147 临床试验设计与临床结局评估（RCT 单病例 量表 FM GRASSP-SCIM）|M-147 临床试验设计与临床结局评估（RCT 单病例 量表 FM GRASSP-SCIM）]]两个节点分工衔接的地方：本节点讲框架与限定值，那两个节点讲具体指标怎么选、怎么算。

阅读路径上，如果只关心「怎么给 BCI 试验选结局指标」，可先读「核心原理与关键性质」中的 capacity 与 performance 一节和「与脑机接口的关系」；如果关心信度与误用风险，读「适用限制与不确定性」。若想先弄清功能替代与功能恢复的区别，可转[[TBF-BCI/ZH/知识节点/概念与原理/临床与康复基础/功能替代与功能恢复|功能替代与功能恢复]]。

## 概念界定与边界

ICF 的正式名称是《国际功能、残疾和健康分类》（International Classification of Functioning, Disability and Health, ICF），由世界卫生组织于 2001 年发布，取代 1980 年的《国际损伤、残疾和残障分类》（ICIDH）。这次替换的核心变化是术语与归因方式的转向：ICIDH 采用「损伤—残疾—残障」的线性下降链条，把残障归因于个体缺陷；ICF 改用生物心理社会整合模型，把功能状态视为健康状况与情境因素交互的结果，并用「活动受限」替换「残疾」、「参与受限」替换「残障」的位置（Kostanjsek, 2011, BMC Public Health）。

在 ICF 的术语体系中，「功能」（functioning）是一个伞式术语，涵盖身体功能、身体结构、活动与参与四个方面的人类经验；「残疾」（disability）同样是伞式术语，涵盖损伤、活动受限与参与受限。二者不是对立的两极，而是同一现象的两种表述角度：描述功能时用前一组词，描述功能受损时用后一组词。这一点常被误读，把「残疾」当成「功能」的否定值，进而在量表设计上采用「从完全独立到完全依赖」的单维刻度。

「损伤」（impairment）在 ICF 中有明确边界：它指身体功能或身体结构的问题，例如肌力下降、痉挛、感觉缺失、脑区结构改变。损伤属于 b 与 s 成分。活动受限（activity limitation）指个体在执行任务或行动时遇到的困难；参与受限（participation restriction）指个体在卷入生活情境时遇到的问题。三者在概念上分层，但在实证上并不一一对应——损伤程度相近的人，其活动表现与参与状况可以相差很大，这正是 ICF 保留情境因素成分的理由。

活动与参与在 ICF 中共享同一套 d 编码域（d1 学习与运用知识、d2 一般任务与要求、d3 交流、d4 移动、d5 自理、d6 家庭生活、d7 人际互动与关系、d8 主要生活领域、d9 社区、社会与公民生活）。国际 ICF 研究机构在其官方教学材料中明确说明：生物心理社会模型把活动与参与描绘为两个不同的实体，但鉴于国际间的用法差异，仅凭 ICF 类目把二者清楚切开尚不可能；正因如此，ICF 把活动与参与保留为功能的同一个成分（ICF Research Branch, icf-casestudies.org）。这是本节点最需要读者记住的一条结构性事实：**d 编码本身不携带「这是活动还是参与」的标签，区分靠限定值，不靠类目**。

由此产生两个操作性定义。活动指个体执行任务或行动；参与指个体卷入生活情境。二者的判定差异落在环境上：同一个「步行」类目，在标准化走廊里被测得的成绩偏向活动侧，在社区人行道上被观察到的表现偏向参与侧。临床上常见的写法是：先在诊室内评 capacity，再询问或观察居家与社区中的 performance，两者之差即为该领域的功能表现落差。

需要并列呈现的口径分歧有两点。其一，部分研究者主张用「任务复杂度」区分活动与参与（如 d4 移动算活动、d9 社区生活算参与），但 WHO 的官方立场是不按类目切分，因此按复杂度切分的做法属于研究者的操作化约定，不是 ICF 原文规定。其二，个人因素虽被列为 ICF 的成分之一，却从未被编码分类。WHO 给出的理由是与个人因素相关的社会与文化差异过大（Kostanjsek, 2011, BMC Public Health）。这意味着任何声称「按 ICF 全面评估」的研究，在个人因素这一格上实际是空的，只能用其他工具补。

## 核心原理与关键性质

### capacity 与 performance：两套限定值与它们的落差

ICF 为活动与参与设定了两个构念。capacity 描述个体在标准化或统一环境中执行任务的能力，评分时不考虑辅助器具与个人协助；performance 描述个体在当前实际环境中实际做了什么，评分时把辅助器具、他人协助与环境障碍都算进去（ICF Research Branch, icf-casestudies.org）。两个构念各有一个限定值，因此同一个 d 类目可以同时带两个分数。

这个设计带来一个在康复与辅助技术领域极为有用的量：capacity 与 performance 之差。若 capacity 尚可而 performance 很低，问题多半出在环境因素与情境支持，而不是身体功能本身；若二者都低，才需要考虑 b 层干预。对辅助技术而言，这个落差是产品价值的直接度量：技术的功能就是把 performance 拉向 capacity。

限定值的评分依据是一套通用量表。0 表示无问题（0–4%）；1 表示轻度问题（5–24%）；2 表示中度问题（25–49%）；3 表示重度问题（50–95%）；4 表示完全问题（96–100%）。此外 8 表示信息不足、无法指定，9 表示该类目不适用于此人（ICF Research Branch, icf-casestudies.org）。需要强调的是，这套百分数锚点表达的是「问题严重程度的量级」，不是「能力保留的百分比」，两者方向相反，转写时容易出错。

环境因素的限定值是双向的：作为障碍时用 0 到 4 的同一套量表，作为促进因素时用 +0 到 +4，另有 8 与 +8 表示信息不足。这一点常被忽略，导致把环境因素只当障碍登记。

### 限定值是序数量表，不是测量工具

ICF 是分类框架，不是量表。限定值提供的是 0 到 4 的序数等级，其阈值由专家共识确定，缺少等距性证据。把它当连续变量做加减、算均值、算改善百分比，在测量学上没有依据。ICF 研究机构也明确指出，限定值的使用需要配合标准化操作定义，否则不同评分者对同一等级的理解会漂移。

对同一类目，限定值还有四种记法变体（单一分数、分别记 capacity 与 performance、再分别记录有无辅助两种条件等），写法不统一会直接影响可比性。近年一项范围综述发现，临床工作者报告的 capacity 与 performance 评分中，显式区分两个构念的情况很少见，阈值验证也有限（Kaarsbo et al., 2026, Front Rehabil Sci）。

### 核心组合与通用量表：从分类到可操作集合

ICF 全分类包含一千四百余个类目，直接用于临床不现实。为此 ICF 研究机构发展了核心组合（Core Sets）：针对特定健康状况、状况组或服务场景，从全分类中选出一组类目，作为该场景下功能评估与记录的最低标准（Bickenbach et al., 2020, ICF Core Sets 手册）。核心组合分两档：综合版（Comprehensive）覆盖较广，用于多专业综合评估；简要版（Brief）类目少，用于快速筛查与结果报告。核心组合的制定方法在各健康状况间保持一致，包括系统综述、德尔菲专家调查与横断面多中心研究三类证据的整合（Cieza et al., 2004, J Rehabil Med）。卒中、脊髓损伤、创伤性脑损伤等神经系统状况均有对应的核心组合（Geyh et al., 2004, J Rehabil Med）。

把既有量表内容映射到 ICF 的方法论工具是 ICF 链接规则（linking rules）。它规定了如何把量表条目、访谈文本或临床记录归入 ICF 类目，以及如何处理「无法归类」「属于个人因素」「属于健康状况」等情形（Cieza et al., 2005, Disabil Rehabil）。这条规则线路的实际价值在于：它让「不同量表测的是不是同一个东西」变成一个可以核查的问题，而不是凭作者声明。

在通用量表层面，世界卫生组织残疾评定量表 2.0（WHO Disability Assessment Schedule 2.0, WHODAS 2.0）是直接按 ICF 框架构造的自评工具，覆盖认知、移动、自理、与人相处、生活活动（家务与工作学习）、参与六个领域（Üstün et al., 2010, Bull World Health Organ）。它的条目表述落在 d 层，因此常被当作 ICF 框架下可量化的通用结局工具。瑞典一般人群的 36 条目版心理测量研究报告，各领域 Cronbach's α 为 0.84 至 0.96，总量表 α 为 0.97，样本为 3482 名 19 至 103 岁成年人，应答率 43%（Norén et al., 2023, J Patient Rep Outcomes）。该研究报告的因子结构仅获部分支持，拟合指标处于临界水平。

参与层面的专用工具有多个取向。影响参与与自主性问卷（Impact on Participation and Autonomy, IPA）测的是「感知到的参与」，包含 32 个条目、5 个领域（室内自主、家庭角色、室外自主、社会关系、工作与教育机会），并单独评估问题体验（原版见 Cardol et al., 2001, Arch Phys Med Rehabil；条目与领域构成见 Suttiwong et al., 2013, J Phys Ther Sci）。这一取向与客观频次类指标构成对照：客观指标记录角色执行的频次（如每周带薪工作小时），主观指标记录个体对参与质量和自主性的评价，两者测的不是同一件事。

### 与生活质量的层次差别

ICF 与生活质量（quality of life, QOL）不在同一层。ICF 描述的是功能状态，属于对「实际做了什么、做得怎么样」的描述；QOL 是对生活状况的主观评价与满意度。同一个人可以有相同的 ICF 评分而报告不同的 QOL，反之亦然。在面向严重言语与肢体障碍者的结局构念研究中，质性访谈浮现出的两个构念正是 QOL 与辅助技术本身，与 ICF 的功能描述层并列而非从属（Andresen et al., 2015, Disabil Rehabil Assist Technol）。把 ICF 评分直接当生活质量指标使用，是这一层区分被抹掉的典型后果。

## 与脑机接口的关系

### 为什么 BCI 评价不能停在 b 层

脑机接口研究的主流报告指标大多落在 b 层：离线解码准确率、信息传输率、运动想象分类正确率、肌力与运动量表评分。这些指标回答的是「系统能否从神经信号中读出意图」和「神经功能是否改变」，但都不回答「使用者因此多做了什么」。b 层指标的改善可以伴随 d 层无变化，也可以在没有明显 b 层改变的情况下出现 d 层改善——后者在辅助型 BCI 中尤为常见，因为系统的价值在于绕过受损的传出通路，而不是修复它。

一项针对植入式运动 BCI 的文献计量研究给出了这一落差的量级：该研究纳入 112 项研究，识别出 80 名唯一受试者，83% 的研究发表于美国；69.6% 的研究前瞻性报告了结局指标，但主要是解码类（69.6%）与任务表现类（62.5%），仅 17.9% 评估了临床结局，且所用临床结局异质性很高（Dohle et al., 2025, Adv Sci）。该研究的结论把瓶颈定位在缺乏标准化、有临床意义的结局指标上。

### BCI 作为环境因素介入

在 ICF 框架下，脑机接口设备本身不属于身体功能或身体结构，而属于环境因素（e）中的技术类目——它是外部提供的产品与技术。这一归类有直接后果：BCI 的效果首先应体现在 performance 上，而不是 capacity 上。使用者在实验室里用 BCI 完成的抓取动作属于 capacity 测试（标准化环境、有人协助设置）；在家中长期用它喝水、开灯、发消息，才是 performance。

这一区分也解释了为什么同一套系统在两类测试中表现差距很大：capacity 测试通常由研究人员完成校准、佩戴、参数调整，环境受控；performance 场景中的障碍来自设备佩戴稳定性、日常校准负担、照护者可用性、房间布局、网络与供电，这些都属于 e 成分。把实验室成绩直接外推为日常获益，等价于用 capacity 代替 performance。

### 对系统设计、应用与评价的具体含义

系统设计层面，capacity 与 performance 的分离要求明确区分两类测试协议。前者需要控制变量、可重复、受试者内比较；后者需要长时程、自然情境、以任务完成与角色恢复为终点。已有综述指出，BCI 的临床转化瓶颈之一正是缺少后者这类设计（Dohle et al., 2025, Adv Sci）。

应用层面，不同应用场景对应的 d 类目不同。沟通类应用主要落在 d3 交流与 d7 人际互动；移动类应用落在 d4 移动与 d9 社区生活；居家作业类应用落在 d5 自理与 d6 家庭生活。选结局指标时应先确定目标 d 类目，再选工具，而不是反过来用现成量表套场景。这一逻辑在[[TBF-BCI/ZH/知识节点/概念与原理/临床与康复基础/辅助与替代沟通（AAC）|辅助与替代沟通（AAC）]]节点中有更细的展开。

评价层面，ICF 框架给出的选项包括：通用工具（WHODAS 2.0）用于跨人群可比；参与专用工具（IPA 等）用于角色与自主性；目标达成与角色恢复指标用于个体化终点。目标设定环节尤其需要 ICF 分层的介入：如果临床团队设定的目标是「提高解码准确率」，而使用者与家属的目标是「能在餐桌上自己吃饭」，两者对应的 d 类目不同，评价工具也应不同。

## 关键研究与证据（按需）

在 ICF 应用于神经康复的可靠性与效度证据方面，一项针对扩展版卒中核心组合的多中心横断面信度研究值得注意：30 名卒中后受试者，由两名物理治疗师对 166 个 ICF 类目进行评分，两名评分者间的一致性在全部判定上为中等（观察一致率 51%，kappa = 0.41），且一致性高低与评分者信心、与评分者的专业核心领域均无关联（Starrost et al., 2008, Phys Ther）。该研究提示，d 层评分的可靠性瓶颈不在评分者经验，而在类目操作化与评分标准化。

针对限定值本身使用的系统评价给出了更广的画面。一项遵循 PRISMA-ScR 的范围综述检索五个数据库、覆盖 2001 年至 2025 年 8 月的文献，最终仅有 5 项研究符合纳入标准；这些研究集中于移动（步行与上肢使用）等窄范围类目，多数做法是把既有临床测验改写到限定值上，方法异质；显式区分 capacity 与 performance 的报告很少，限定值阈值的验证也有限（Kaarsbo et al., 2026, Front Rehabil Sci）。该文把现状概括为：距 ICF 通过已近四分之一个世纪，临床工作者报告的用法与 ICF 原始定义的一致性仍然有限，概念上模糊、方法上不一致。

在 BCI 与 ICF 的直接结合上，一项面向严重言语与肢体障碍者的结局构念研究提供了具体的映射数据：研究把 15 个既有量表的 591 个条目逐条映射到 ICF 成分，结果是 79% 的条目落在环境因素域，51% 落在活动与参与域，15% 落在身体功能与结构域，31% 落在个人因素域，53% 的条目同时映射到两个及以上成分；作者的判断是，ICF 框架适合映射身体功能与结构相关条目，对其他领域（尤其个人因素）的适配度较低（Andresen et al., 2015, Disabil Rehabil Assist Technol）。该研究随后基于 8 名严重言语与肢体障碍者与 7 名照护者的质性访谈，提炼出生活质量与辅助技术两个构念，作为后续患者中心结局工具的候选域。

参与测量工具的心理测量证据以脊髓损伤人群较为集中。IPA 泰文版在 139 名脊髓损伤者中完成跨文化翻译与验证，样本中四肢瘫 49 人（35.3%）、截瘫 90 人（64.7%），平均年龄 34.2 岁；总量表 Cronbach's α 为 0.95，各领域 α 为 0.86 至 0.90，30 人重测子样本的 ICC 为 0.76 至 0.93（Suttiwong et al., 2013, J Phys Ther Sci）。该研究以 WHOQOL-BREF 为唯一效标，作者自陈这一设计限制了室外自主与家庭角色两领域的区分效度。

在卒中人群中，ICF 核心组合的类目内容效度与简版适配已有多个国家的研究，包括针对物理治疗师的国际德尔菲调查与日本康复病房的效度验证；这些工作主要确认类目覆盖是否完整，而不是提供结果测量的心理测量参数。中文侧，2021 年发布的 ICF 专家共识讨论了中国临床应用模式、类目量化、数据平台与权重体系，并指出国内多数康复专业人员对 ICF 的临床应用仍较模糊（燕铁斌等, 2021, 中国康复医学杂志）。该文献本库仅核验到题录与摘要层级，未取得全文。

## 适用限制与不确定性

第一项限制是工具属性的误用。ICF 是分类框架而非测量工具，限定值是序数等级。把 0 到 4 的等级当等距分数求均值、算变化量、做参数检验，在没有额外量表化的前提下缺乏测量学依据。这一点在核心组合的原始文献与限定值综述中都被反复提示（Kaarsbo et al., 2026, Front Rehabil Sci）。可行的替代路径是把核心组合类目与已验证的量表配对使用，而不是直接用限定值充当结局分数。

第二项限制是 d 域的评分者间信度。前述卒中核心组合研究报告的 kappa 为 0.41，属于中等一致性（Starrost et al., 2008, Phys Ther）。这意味着单个评分者给出的 d 层分数适合描述与沟通，不适合作为个体层面效果判定的唯一依据。若研究设计需要个体层面的结论，应增加评分者数量、采用标准化操作定义，或改用已验证的自评量表。

第三项限制是缺失值的处理。限定值中的 8（信息不足）与 9（不适用）在统计上不能与 0 到 4 混同。把它们编码为 0 会系统性低估问题，直接删除会产生非随机缺失。多数研究在报告时说明不充分，这在跨研究比较时构成实质障碍。

第四项限制是个人因素缺位。ICF 明确不对个人因素编码，理由是相关的社会与文化差异过大（Kostanjsek, 2011, BMC Public Health）。但临床与研究实践中，动机、应对方式、家庭支持意愿、经济条件往往是最强的解释变量。用「按 ICF 全面评估」描述一项研究时，应同时说明个人因素用了什么工具补充，否则框架完整性只是名义上的。

第五项限制是跨文化效度。限定值的阈值基于专家共识，其在不同文化中对「轻度」「中度」的语感并不一致；参与类条目（如 d7 人际互动、d9 社区生活）的社会规范差异更大。量表的跨文化翻译与验证不能自动等同于 ICF 类目在不同文化中含义一致。前述泰文版 IPA 的验证工作即需要重新做跨文化适配，而非直接翻译（Suttiwong et al., 2013, J Phys Ther Sci）。

第六项限制来自参与测量本身的性质。感知参与与客观参与频次是两类不同指标，前者受应答风格、适应与重新校准影响，后者受数据采集可行性影响。当前证据不足以支持把其中一类当作另一类的替代。在 BCI 领域，这一区分尤其重要：使用者报告「沟通更自由了」与记录「每日发起对话次数上升」可能指向不同的结论，都需要分别采集。

最后一项是证据缺口层面的判断。BCI 研究中系统采用 ICF 分层报告结局的工作仍然很少，现有映射研究多针对既有辅助技术量表而非 BCI 专用工具，且 BCI 专用患者中心结局工具尚处构念提炼阶段（Andresen et al., 2015, Disabil Rehabil Assist Technol）。因此「BCI 改善参与」这一表述在当前证据下应保留限定，说明是哪个 d 类目、在什么环境中、由谁报告。

## 相关节点（按需）

- [[TBF-BCI/ZH/知识节点/概念与原理/临床与康复基础/C-085 BCI 主要临床适用人群与功能障碍|C-085 BCI 主要临床适用人群与功能障碍]]——按人群梳理功能障碍分布，与本节点的成分划分互为表里。
- [[TBF-BCI/ZH/知识节点/概念与原理/评价指标与证据概念/C-108 临床与用户结局指标（MCID、ADL、生活质量）|C-108 临床与用户结局指标（MCID、ADL、生活质量）]]——具体指标的选择与解读，含 ADL 与生活质量的层次关系。
- [[TBF-BCI/ZH/知识节点/概念与原理/临床与康复基础/功能替代与功能恢复|功能替代与功能恢复]]——辅助型 BCI 与康复型 BCI 的目标差异，对应本节点的 performance 与 capacity 之分。
- [[TBF-BCI/ZH/知识节点/概念与原理/临床与康复基础/神经康复与任务特异性训练|神经康复与任务特异性训练]]——b 层与 d 层干预策略的衔接。
- [[TBF-BCI/ZH/知识节点/概念与原理/临床与康复基础/辅助与替代沟通（AAC）|辅助与替代沟通（AAC）]]——d3 交流类目的典型应用场景。
- [[TBF-BCI/ZH/知识节点/方法与技术/实验、基准与临床评价/M-147 临床试验设计与临床结局评估（RCT 单病例 量表 FM GRASSP-SCIM）|M-147 临床试验设计与临床结局评估（RCT 单病例 量表 FM GRASSP-SCIM）]]——结局指标在试验设计中的落位。
- [[TBF-BCI/ZH/知识节点/方法与技术/实验、基准与临床评价/真实环境纵向随访|真实环境纵向随访]]——performance 侧数据的采集方法。
- [[TBF-BCI/ZH/知识节点/方法与技术/实验、基准与临床评价/系统可用性量表（SUS）与用户访谈|系统可用性量表（SUS）与用户访谈]]——e 层与主观体验的补充测量。

## 参考资料

| 正文引用 | 作者／机构、年份与题名 | 期刊／发布信息 | DOI／稳定链接 | 来源性质 | 主要支持与限制 |
| --- | --- | --- | --- | --- | --- |
| (World Health Organization, 2001, ICF) | World Health Organization. International Classification of Functioning, Disability and Health (ICF) | Geneva: WHO, 2001 | https://www.who.int/standards/classifications/international-classification-of-functioning-disability-and-health | 国际组织标准文件 | 仅题录与官方页面核验（WHO 分类主页确认文件存在、ICF-CY 已并入 ICF、年度更新机制）。支持五个成分与两部分的框架归属；未逐条核对纸质版类目文本，类目层级细节不可引为原文字句。 |
| (Kostanjsek, 2011, BMC Public Health) | Kostanjsek N. Use of the ICF as a conceptual framework and common language for disability statistics and health information systems | BMC Public Health. 2011;11(Suppl 4):S3 | https://doi.org/10.1186/1471-2458-11-S4-S3 | 期刊论文（方法学） | 全文核验。支持 ICF 两部分五成分结构、生物心理社会模型、个人因素未编码的理由（社会文化差异过大）、ICIDH 到 ICF 的术语转向。作者为 WHO 分类部门人员，属官方立场阐述，非独立实证。 |
| (ICF Research Branch, icf-casestudies.org) | ICF Research Branch. ICF Case Studies / Functioning at the Core（官方教学材料） | ICF Research Branch 教学网站 | https://icf-casestudies.org | 研究机构教学文档 | 全文核验。支持活动与参与共享 d 域且无法按类目切开的官方说明、限定值 0–4 与 8/9 的百分数锚点、环境因素双向量表、类目总数与层级结构、核心组合定义。属教学材料而非同行评议文献，引用时应标注为机构文档。 |
| (Kaarsbo et al., 2026, Front Rehabil Sci) | Kaarsbo T, Phillip JG, Maribo T, et al. Exploring clinician-reported assessments of capacity and performance qualifiers in the ICF: a scoping review | Front Rehabil Sci. 2026 | https://doi.org/10.3389/fresc.2026.1792865 | 系统范围综述 | 全文核验。支持仅 5 项研究符合纳入标准、类目集中于移动领域、capacity 与 performance 显式区分很少报告、阈值验证有限。限制：2026 年新发表，尚未见独立引用与复现；PRISMA-ScR 检索限 2001–2025 年 8 月。 |
| (Starrost et al., 2008, Phys Ther) | Starrost K, et al. Interrater reliability of the extended ICF Core Set for stroke applied by physical therapists | Phys Ther. 2008;88(7):841-851 | https://doi.org/10.2522/ptj.20070211 | 横断面信度研究 | 摘要核验（Europe PMC 结构化摘要）。支持 30 名卒中受试者、2 名物理治疗师、166 个类目、观察一致率 51%、kappa 0.41、一致性与评分者信心及专业领域无关。限制：单中心、样本 30 例，未取得全文表格与逐类目数据。 |
| (Cieza et al., 2004, J Rehabil Med) | Cieza A, et al. Development of ICF Core Sets for patients with chronic conditions | J Rehabil Med. 2004 | https://doi.org/10.1080/16501960410015353 | 期刊论文（方法学） | 仅题录核验（Crossref 确认题名、年份、DOI）。支持核心组合的制定方法由系统综述、德尔菲调查与横断面研究三类证据整合；未读全文，具体类目数与筛选阈值不可引。 |
| (Geyh et al., 2004, J Rehabil Med) | Geyh S, et al. ICF Core Sets for stroke | J Rehabil Med. 2004 | https://doi.org/10.1080/16501960410016776 | 期刊论文（核心组合） | 仅题录核验（Crossref 确认题名、年份、DOI）。支持卒中存在专门的核心组合；未读全文，类目数量与综合版/简要版的具体构成不可引。 |
| (Bickenbach et al., 2020, ICF Core Sets 手册) | Bickenbach J, Cieza A, Rauch A, Stucki G. ICF Core Sets: Manual for Clinical Practice（第 2 版） | Göttingen: Hogrefe, 2020 | https://doi.org/10.1027/00572-000 | 专著／实践手册 | 仅题录核验（Crossref 确认 2020 年版与 DOI）。支持核心组合的定义与作为「评估与记录最低标准」的定位；未读正文，操作流程细节不可引。 |
| (Cieza et al., 2005, Disabil Rehabil) | Cieza A, et al. ICF linking rules: an update based on lessons learned | Disabil Rehabil. 2005 | https://doi.org/10.1080/16501970510040263 | 期刊论文（方法学） | 仅题录核验（Crossref 确认题名、年份、DOI）。支持 ICF 链接规则作为把量表条目映射到 ICF 类目的方法学工具；未读全文，规则条目与判定流程细节不可引。 |
| (Üstün et al., 2010, Bull World Health Organ) | Üstün TB, Chatterji S, Kostanjsek N, et al. Developing the World Health Organization Disability Assessment Schedule 2.0 | Bull World Health Organ. 2010;88(11):815-823 | https://doi.org/10.2471/blt.09.067231 | 期刊论文（工具开发） | 仅题录核验（Crossref 确认题名、卷期页码、DOI）。支持 WHODAS 2.0 按 ICF 框架构造、覆盖六个领域；未读全文，条目数与计分算法不可引。 |
| (Norén et al., 2023, J Patient Rep Outcomes) | Norén P, Karlsson J, Ohlsson-Nevo E, et al. Psychometric evaluation of the WHODAS 2.0 and prevalence of disability in a Swedish general population | J Patient Rep Outcomes. 2023;7:36 | https://doi.org/10.1186/s41687-023-00580-0 | 横断面心理测量研究 | 全文核验。支持 3482 名 19–103 岁成年人、应答率 43%、各领域 Cronbach's α 0.84–0.96、总量表 α 0.97、因子结构仅部分支持。限制：一般人群样本，非神经系统疾病人群；作者指出对躯体患者人群的适用性仍待评估。 |
| (Suttiwong et al., 2013, J Phys Ther Sci) | Suttiwong J, Vongsirinavarat M, Vachalathiti R, Chaiyawat P. Impact on Participation and Autonomy Questionnaire: Psychometric Properties of the Thai Version | J Phys Ther Sci. 2013;25(7):769-774 | https://doi.org/10.1589/jpts.25.769 | 横断面心理测量研究 | 全文核验。支持 IPA 32 条目 5 领域结构、139 名脊髓损伤者样本构成、总量表 α 0.95、各领域 α 0.86–0.90、重测 ICC 0.76–0.93。限制：仅以 WHOQOL-BREF 单一效标，室外自主与家庭角色两领域区分效度受限。 |
| (Cardol et al., 2001, Arch Phys Med Rehabil) | Cardol M, de Haan RJ, de Jong BA, et al. Psychometric properties of the Impact on Participation and Autonomy questionnaire | Arch Phys Med Rehabil. 2001;82(2):210-216 | https://doi.org/10.1053/apmr.2001.18218 | 期刊论文（工具开发） | 仅题录核验（经他文参考文献表与 Crossref 交叉确认）。支持 IPA 原始版本的心理测量来源；未读原文，原始样本量与系数不可引。 |
| (Andresen et al., 2015, Disabil Rehabil Assist Technol) | Andresen EM, Fried-Oken M, Peters B, Patrick DL. Initial constructs for patient-centered outcome measures to evaluate brain-computer interfaces | Disabil Rehabil Assist Technol. 2016;11(7):548-557（2015 年在线先发） | https://doi.org/10.3109/17483107.2015.1027298 | 混合方法研究（映射＋质性） | 全文核验。支持 15 个量表 591 条目映射结果（环境 79%、活动与参与 51%、身体功能与结构 15%、个人因素 31%、多成分 53%）、8 名障碍者与 7 名照护者访谈、QOL 与辅助技术两个构念。限制：样本小、属构念提炼阶段，非验证性工具。 |
| (Dohle et al., 2025, Adv Sci) | Dohle E, Swanson E, Jovanovic L, et al. Toward the Clinical Translation of Implantable Brain–Computer Interfaces for Motor Impairment: Research Trends and Outcome Measures | Adv Sci. 2025;12(32):e01912 | https://doi.org/10.1002/advs.202501912 | 文献计量／范围综述 | 摘要核验（出版方与机构库摘要页）。支持 112 项研究、80 名唯一受试者、83% 美国、69.6% 前瞻性报告结局、解码类 69.6%、任务表现类 62.5%、临床结局 17.9%。限制：未取得全文，各结局类别的具体定义与提取表不可核；仅覆盖植入式运动 BCI。 |
| (燕铁斌等, 2021, 中国康复医学杂志) | 燕铁斌等. 国际功能、残疾和健康分类（ICF）专家共识 | 中国康复医学杂志. 2021;36(1) | https://drugs.dxy.cn/pc/clinicalGuidelines/ph8PS9AcwiKMcvepR34I8fw（指南库收录页） | 专家共识 | 仅题录与摘要核验（指南库页面确认发布日 2021-01-30、制定者、期刊卷期）。支持国内 ICF 临床应用现状判断与共识覆盖面（ICD 到 ICF 变革、康复组合演变、类目量化、应用模式、数据平台、权重体系）。未读全文，具体推荐条款与量化阈值不可引。 |
