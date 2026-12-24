---
publish: true
type: system
title: "Johns Hopkins CortiCom 脑机接口系统"
description: "约翰斯·霍普金斯大学慢性硬膜下ECoG通信研究系统，涵盖言语命令、数字开关拼写、合成语音、无声言语、跨时间解码稳定性及ALS疾病进展相关限制。"
aliases:
  - "CortiCom"
  - "Cortical Communication System"
  - "Johns Hopkins CortiCom"
review_status: needs_review
agent: GPT-6.2
---

# Johns Hopkins CortiCom 脑机接口系统

> **一句话介绍：** CortiCom 是约翰斯·霍普金斯大学及合作机构开展的慢性硬膜下皮层脑电（ECoG）脑机接口研究系统，通过记录感觉运动皮层活动解码言语或肢体运动意图，辅助严重构音障碍者控制数字设备、拼写和生成合成语音，并研究渐冻症（ALS）进展条件下的长期解码稳定性。(Luo et al., 2023, Adv Sci; Angrick et al., 2024, Sci Rep; Ouyang et al., 2026, J Neuroeng Rehabil)

## 快速理解

CortiCom 的代表性实现将两块柔性表面电极阵列置于左半球硬膜下，分别覆盖言语和上肢运动相关感觉运动皮层。信号经头皮经皮连接座进入体外采集和计算系统。不同解码软件可以将主动言语或手部运动尝试转换为数字开关、方向命令或声学输出。

其主要价值不仅是短期解码准确率，还包括同一模型在数月内无需重新校准，以及在疾病持续进展时不同频带信号能否保留任务信息。应区分信号幅度、信噪比、任务调制、分类性能、日常通信能力及临床安全性；这些指标并不必然同步变化。

与 Utrecht 全植入式系统不同，CortiCom 的代表性研究配置使用经皮连接座和外部记录设备，并非无线全植入系统。与 BRAVO 的大词汇连续言语解码相比，CortiCom 已发表的代表性功能研究主要包括有限命令、开关拼写及孤立词合成，不应按开放词汇语句解码系统评价。(Luo et al., 2023, Adv Sci; Candrea et al., 2024, Commun Med; Angrick et al., 2024, Sci Rep)

## 系统身份与设计目标

| 项目 | 内容 |
| --- | --- |
| 正式名称 | Cortical Communication (CortiCom) System |
| 开发主体 | Johns Hopkins University School of Medicine、Johns Hopkins Applied Physics Laboratory 及合作机构，包括 UMC Utrecht |
| 神经接口 | 慢性硬膜下高密度 ECoG |
| 代表性记录规模 | 两块64电极阵列，共128个记录位点 |
| 主要目标 | 严重运动及言语障碍者的辅助通信和外部设备控制 |
| 美国研究登记 | NCT03567213 |
| 相关荷兰研究 | NCT06207591 |
| 本节点范围 | CortiCom 具名研究系统及其直接相关的人体解码、长期记录与安全证据 |
| 核验日期 | 2026-12-08 |

来源：(Johns Hopkins Medicine, 无日期, BCI研究; Angrick et al., 2025, J Neural Eng; Starfile, 2026, NCT03567213; Now in Humans, 无日期, NCT06207591)。

### 对象边界

CortiCom 是研究系统名称，不是具有统一商业产品编号的医疗器械。其临床研究探索不同阵列覆盖和软件控制方法，不能将一篇论文的软件配置视为整个项目的唯一实现。

- Utrecht NeuroProsthesis（UNP）是相关合作团队的另一套全植入式通信系统，不能将其七年居家通信数据归属于 CortiCom。
- Blackrock NeuroPort 是本研究使用的连接及记录硬件，不等同于 Blackrock MoveAgain 完整产品。
- Johns Hopkins 团队开展的短期癫痫监测及 Precision Layer 7 人体实验不自动属于 CortiCom。
- Johns Hopkins 官网当前另列 INTENT 研究（NCT07521930），并将原 CortiCom 项目归入既往研究；两者不能因同属皮层表面接口而合并。
- 荷兰 NCT06207591 是相关 CortiCom 研究，不等于美国原始登记的受试者队列。

来源：(Johns Hopkins Medicine, 无日期, BCI研究; Johns Hopkins Medicine, 无日期, INTENT; Now in Humans, 无日期, NCT06207591)。

### 样本归属

2023—2026 年多项核心论文以第一名 CortiCom 参与者为研究对象，后续论文标记为 CC01，植入时为六十余岁、ALS相关严重构音障碍男性，2022年7月接受植入。该参与者在部分实验中仍可发声，因此不能称为完全构音不能或完全闭锁患者。

不同论文的任务时段、疾病状态及训练数据不同。同一人的三个月在线解码、十二个月信号记录及二十五个月离线随访不可累计为三个独立人体病例。尚未取得全部研究参与者的统一映射和临床结果表。(Luo et al., 2023, Adv Sci; 2024, J Neural Eng, HG稳定性; Angrick et al., 2025, J Neural Eng; Ouyang et al., 2026, J Neuroeng Rehabil)

## 系统架构与关键组成

| 模块或规格 | 公开参数及功能 | 对应条件与来源 |
| --- | --- | --- |
| 神经接口 | 两块8×8硬膜下高密度ECoG阵列 | CC01；(Angrick et al., 2025, J Neural Eng) |
| 制造商 | PMT Corporation | 研究配置；(2025, medRxiv, 手势纵向研究) |
| 物理电极数量 | 每块64个，共128个 | 同上 |
| 接触点直径 | 2 mm | (Angrick et al., 2025, J Neural Eng) |
| 电极中心间距 | 4 mm | 同上 |
| 记录位置 | 左侧感觉运动皮层，覆盖言语及上肢表征 | 同上 |
| 经皮连接 | 128通道 NeuroPort 连接座 | (2025, medRxiv, 手势纵向研究) |
| 外部记录前端 | NeuroPlexE，Blackrock；初始滤波0.3–7500 Hz | 十二个月信号稳定性研究所述配置；(2024, J Neural Eng, HG稳定性) |
| 参考方式 | 上述研究使用参考导线的参考记录 | 同上 |
| 言语命令特征 | 70–170 Hz高gamma能量（HGE） | 2023年研究；(Luo et al., 2023, Adv Sci) |
| 外部解码 | 任务专用检测与分类、声学合成及数字控制软件 | 各论文实现分别评价 |
| 输出 | 通信板、扫描拼写、合成声音及智能设备 | (Luo et al., 2023, Adv Sci; Candrea et al., 2024, Commun Med; Angrick et al., 2024, Sci Rep) |

128个物理电极不等于每次任务使用128路。例如2023年六命令解码只使用覆盖言语区域的下方阵列。电极数、实际使用通道数、神经元数及控制维度不能混用。

0.3–7500 Hz是论文所述初始滤波设置，不是解码器实际利用频带，也不是采样率。70–170 Hz是特定任务使用的高gamma特征范围，并非全部ECoG信号范围。未统一核验不同研究的采样率、ADC位数、各级滤波、参考切换、全套外部硬件与端到端延迟，因此不填入未经复核的统一规格。

该系统有长期植入电极，但没有本轮核验的体内无线遥测、电池或无线充电配置。经皮接口及外部记录单元是理解其长期维护与日常部署限制的重要条件。

## 数据与控制流程

### 功能级架构

```mermaid
flowchart TD
    A["Volitional speech or hand movement attempt"] --> B["Subdural ECoG arrays"]
    B --> C["Percutaneous pedestal and external acquisition"]
    C --> D["Task-specific neural features"]
    D --> E["Speech activity and command decoder"]
    D --> F["Movement click detector"]
    D --> G["Acoustic feature decoder"]
    E --> H["Communication board and smart devices"]
    F --> I["Switch-scan spelling"]
    G --> J["Synthesized speech"]
    H --> K["Visual or auditory feedback"]
    I --> K
    J --> K
    K --> A
```

依据相关原始研究整理的功能级示意，不是固定接线图。各输出分支对应独立任务及模型，不表示所有功能已在单一实时程序中同时部署。(Luo et al., 2023, Adv Sci; Candrea et al., 2024, Commun Med; Angrick et al., 2024, Sci Rep)

### 言语命令控制

2023年实现采用言语活动检测和命令分类两阶段设计。先计算高gamma能量及随时间更新的汇总特征，检测主动言语事件，再对相关神经时间窗进行卷积分类，输出六种命令之一。使用者利用这些命令浏览及选择4×8通信板中的项目，也可操作智能家居设备。论文未使用语言模型修正命令分类错误。(Luo et al., 2023, Adv Sci)

六命令分类不等于六维连续光标控制，也不等于自然语言开放词汇识别。检测到正确命令和在没有主动命令时保持静默，是不同的性能问题。

### 数字开关拼写

Candrea 等研究根据手部运动尝试相关ECoG活动生成数字点击，配合自动扫描界面完成字符选择。系统既需要检测点击，也需要在非目标选项出现时不误触发。字符速度受扫描频率、界面设计、纠错和选择策略共同影响，不能只归因于神经分类器。(Candrea et al., 2024, Commun Med)

该实现与 Utrecht 的数字开关具有功能相似性，但电极阵列、外部连接、模型及任务设置不同。不要将 Utrecht 早期每分钟两字母的结果直接用于推断 CortiCom 的性能优势。

### 声学合成

Angrick 等研究从言语相关ECoG估计声学特征并生成合成声音，利用参与者仍能发声时取得的监督信号建立映射。研究显示输出能够保留部分个人音色与节奏特征。(Angrick et al., 2024, Sci Rep)

合成声音来自计算机输出，并非直接恢复患者声带运动。孤立词合成的可懂度不能直接外推至任意长句、自由对话或完全不能发声患者的校准能力。

### 无标签言语活动检测

当残余言语变得不清晰时，以麦克风声音确定真实发音起止会更加困难。2025年研究探索由神经数据估计发音片段并建立神经言语活动检测器，以减轻对声学时间标注的依赖。(Angrick et al., 2025, J Neural Eng)

2026年另一项研究进一步分析ECoG通道相关结构用于神经言语活动检测。它是针对输出时序和事件检测的独立算法证据，不等于临床通信系统已经完成任意无声语言的可靠识别。(2026, Sci Rep, 神经言语活动检测)

### 反馈边界

屏幕及声音提供外部反馈，使用者可以据此调整表达。没有证据支持上述配置已实现直接体感皮层刺激或其他神经写入功能，故不归为皮层内双向刺激系统。

## 实际验证与系统性能

### 证据口径

以下研究以同一参与者的长期观察为主。在线自定步速任务、离线分类、信号稳定性、听者可懂度及临床疗效不能混为同一类指标。本文优先使用正式期刊版本；2026年11月的纵向研究为已经同行评议接受并由期刊提前发布的可引用版本，尚非最终排版版本。

### 2023：三个月无需重校准的言语命令

| 指标 | 结果及条件 |
| --- | --- |
| 对象 | 单名ALS严重构音障碍参与者 |
| 解码输入 | 覆盖言语区域的下方ECoG阵列 |
| 命令集合 | 六种直观言语命令 |
| 控制界面 | 4×8通信板及外部设备 |
| 在线准确率 | 中位数90.59% |
| 固定模型观察跨度 | 三个月，无重新训练及重新校准 |
| 语言模型纠错 | 不使用 |

来源：(Luo et al., 2023, Adv Sci)，摘要及正文检索片段。

论文在线准确率的定义以参与者确实发出命令时实时分类结果与转录一致的比例为基础。该数字不能单独衡量没有发出命令时的假阳性率，也不是连续自然言语的词准确率。三个月是跨实验会话的固定模型跨度，不表示设备连续开机或完全无人监督使用三个月。

Johns Hopkins 的机构公告确认其可用自定步速的命令操作通信板及家用设备，但不能凭此认定所有日常使用均无需研究人员布置设备。(Johns Hopkins Medicine, 2023, 家居控制)

### 2024：数字点击与扫描拼写

| 项目 | 结果 |
| --- | --- |
| 研究对象 | CortiCom首名参与者 |
| 输入行为 | 手部运动尝试 |
| 输出 | 数字点击与扫描式拼写 |
| 拼写速度 | 中位数10.2字符/min |

来源：(Candrea et al., 2024, Commun Med)，正式摘要及机构论文记录。

该结果证明利用慢性ECoG实现功能性拼写的可行性，并支持小规模训练数据建立具有跨时间稳定性的点击检测器。完整点击灵敏度、特异度、扫描速率、误选纠正、固定模型持续时长及逐场统计本轮未全面核验，因此不填入可能来自早期预印本或其他系统的数据。

### 2024：慢性ECoG在线孤立词语音合成

Angrick 等验证了在线生成具有可懂度的孤立词合成语音。

| 指标 | 结果及边界 |
| --- | --- |
| 研究对象 | 一名ALS相关构音障碍参与者 |
| 输出形式 | 合成的孤立词，保留部分个人声音特征 |
| 人类听者识别 | 约80%的词可被正确识别 |
| 测试性质 | 听者播放样本并选择最接近的词，而非无约束开放式转录 |

来源：(Angrick et al., 2024, Sci Rep)，摘要及正文检索片段。

80%是特定听者评价任务的可懂度，不是开放词汇WER，也不是纯神经分类准确率。选项集合及测试语境可能影响听者表现。完整样本量、听者及词集合统计和声学模型训练细节尚未全面复核，不由早期预印本补写正式论文数字。

该研究为个性化合成声音提供人体概念验证，但不代表参与者已经能够以自然语速生成任意句子。

### 2024：一年期高gamma信号稳定性

研究对植入后十二个月的言语相关高gamma活动进行分析，包括不同构音器官参与的音节反应及各电极事件相关功率变化。作者报告首年言语相关ECoG反应总体稳定。(2024, J Neural Eng, HG稳定性)

这一研究评价任务相关信号反应，不等同于一套在线语音系统始终保持固定通信速度或准确率。记录噪声、基线功率和任务反应可分别变化；首年稳定也不能自动外推至ALS晚期或完全闭锁阶段。

### 2025：无声学标签的言语检测及手势研究

Angrick 等研究使用神经活动估计发音片段，进一步训练仅依赖ECoG的语音活动检测模型，在同一ALS参与者的保留开环数据上进行评价。该研究旨在解决语音标签获取困难，而非证明无需监督数据即可训练开放词汇语言模型。(Angrick et al., 2025, J Neural Eng)

另有2025年手势纵向预印本，研究16种上肢、下肢及面部运动尝试。数据分两段：植入约两年后开始的五周及约五个月后的六周，评价主要为离线解码。(2025, medRxiv, 手势纵向研究)

后者在本轮未确认正式期刊版本，不将其视为已完成实时多肢体控制或连续机械臂操作。由于完整方法和结果尚未独立核验，不填写准确率及自由度数据。

### 2026：自定步速无声言语命令

2026-11-11，期刊公布 _Self-paced silent speech brain-computer interface for device control_。

| 指标 | 原文报告 |
| --- | --- |
| 实验会话 | 18场 |
| 任务 | 自定步速、无声模仿发音的设备命令 |
| 实时解码准确率 | 中位数97.1% |
| 机会水平 | 7.14% |
| 正确解码速度 | 中位数11.86次/min |

来源：(Luo et al., 2026, Commun Biol)，正式期刊检索摘要。

无声模仿发音指主动的无声构音行为，不必然等于完全无肌肉运动的内心言语或想象语音。11.86次/min是正确命令输出频率，不是自然语言词/min或字符/min；97.1%亦不能与2023年的90.59%视为同一测试条件的直接升级幅度。完整误触发统计、类别配置、训练协议及跨会话模型更新细节尚待全文复核。

### 2026：二十五个月ALS进展与言语解码

Ouyang 等于2026-11-14发布经同行评议接受的研究版本，考察慢进展延髓型ALS参与者在25个月中的ECoG特征及离线解码。任务为发声重复12个辅音—元音音节，伴随神经与声音记录。

| 指标 | 结果及口径 |
| --- | --- |
| 观察跨度 | 25个月 |
| 特征 | 70–170 Hz高gamma |
| 信号趋势转折 | 植入后约180天 |
| 转折后高gamma激活比 | −0.003 dB/100天，p=0.736 |
| 转折后活动信噪比 | −0.473 dB/100天，p<10⁻⁶⁰ |
| 转折后标准化高gamma峰值 | +0.067/100天，p<10⁻²⁰ |
| 离线评估 | 11个按时间滚动的训练、验证及测试划分 |
| 保留训练—测试评价次数 | 726 |
| 十二音节平均分类准确率 | 74.6%，机会水平8.33% |
| 转折后训练—测试时间间隔效应 | −0.28个百分点/100天，p=0.454 |

来源：(Ouyang et al., 2026, J Neuroeng Rehabil)，期刊接受版本摘要。

作者还观察到声学三角元音空间面积轻度非线性缩小，以及更高神经类别可分性与较好保留集准确率相关。研究提示活动信噪比下降并不一定伴随任务相关群体信息同步丧失。

726次是训练—测试评价次数，不是独立受试者，也不是726次在线通信任务。74.6%为十二音节离线分类表现，不等同于实际言语通信准确率。未达到统计显著的时间间隔效应不能证明不存在任何性能衰减，更不能证明同一固定模型可无监督运行25个月。

该结果对应慢进展ALS单例；与 Utrecht BCI 晚期功能丧失的单例结果并不构成必然矛盾。病程、记录区域、任务、模型及观察阶段均不同。

### 2026：低频特征与长期解码鲁棒性

Wallner 等于2026-11-25发表研究，使用一名双64通道ECoG植入参与者的纵向数据，比较言语和手部抓握检测的不同频带特征，以及局部运动电位（local motor potential，LMP）。模型为逻辑回归，言语观察21个月、抓握观察13个月。

| 指标 | 言语检测 | 抓握检测 |
| --- | --- | --- |
| LMP单特征总体准确率 | 93.8% | 99.4% |
| 单独高gamma模型长期准确率斜率 | −4.3个百分点/100天 | −3.4个百分点/100天 |
| 多频带配置 | 高gamma+beta | 高gamma+beta+delta |
| 多频带总体准确率 | 95.6% | 98.2% |
| 最后100天多频带优势 | +20.6个百分点 | +10.2个百分点 |

来源：(Wallner et al., 2026, J Neural Eng)，正式PubMed摘要。

抓握检测中delta单独使用也显示较好的稳定性。PubMed摘要对多频带准确率后面的误差符号渲染不完整，本节点只保留可确认的中心值，不猜测误差类型或数值。

此处检测任务与Ouyang等十二音节多分类并不相同。高gamma模型在言语事件检测中的衰减不否定其他研究中高gamma任务相关调制仍保留的观察。低频及多频带特征可作为减轻重校准负担的工程研究方向，但尚不能凭离线结果宣称已验证长期独立家用系统无需校准。

### 跨系统疾病进展研究线索

2026年预印本 _Association between motor cortex grey matter loss and inability to control an ECoG-based implanted Brain-Computer Interface in ALS_ 涉及六名ALS参与者，其中CortiCom三名（两个登记项目）、UNP三名。该研究考察运动皮层灰质变化与ECoG-BCI控制能力的关联。(2026, medRxiv, 灰质变化研究)

本轮仅确认研究范围及预印本身份，不填写未充分核验的效应量及因果结论。此研究提示应将疾病进展、皮层变化与设备可靠性分开分析；不能单凭解码能力下降认定电子硬件故障，也不能单凭单一结构指标预测所有患者的使用寿命。

## 应用与转化状态

| 应用 | 当前证据与限制 |
| --- | --- |
| 言语命令及智能设备 | 有六命令在线控制和后续无声命令研究 |
| 扫描式文字通信 | 有数字点击与拼写验证 |
| 个性化合成语音 | 有在线孤立词合成及听者评价 |
| 多种运动手势 | 有离线纵向研究，未证明连续多自由度执行 |
| 长期稳定性 | 有固定模型跨月复用、十二及二十五个月信号与离线分析 |
| 开放词汇自然对话 | 本轮未取得对应完整在线人体证据 |
| 独立居家使用 | 有生活设备操作展示，缺少系统性无人值守长期使用记录 |
| 自身运动功能恢复 | 主要为外部辅助通信与控制，不证明疾病逆转或神经修复 |

来源：(Luo et al., 2023, Adv Sci; Candrea et al., 2024, Commun Med; Angrick et al., 2024, Sci Rep; Luo et al., 2026, Commun Biol; Ouyang et al., 2026, J Neuroeng Rehabil)。

### 临床研究

| 登记 | 范围及证据 |
| --- | --- |
| [NCT03567213](https://clinicaltrials.gov/study/NCT03567213) | 美国CortiCom研究，评价植入式ECoG辅助通信的安全性和初步有效性；最多两块阵列及128通道，早期登记描述六个月植入观察 |
| [NCT06207591](https://clinicaltrials.gov/study/NCT06207591) | UMC Utrecht相关研究，面向闭锁状态或可能进入闭锁状态的严重运动及言语障碍者 |
| [NCT07521930](https://clinicaltrials.gov/study/NCT07521930) | Johns Hopkins INTENT研究，属于后续独立系统；机构官网描述十二个月研究及头皮连接器 |

来源：(Starfile, 2026, NCT03567213; Now in Humans, 无日期, NCT06207591; Johns Hopkins Medicine, 无日期, BCI研究; Johns Hopkins Medicine, 无日期, INTENT)。

美国登记转载在2026年8月21日记录招募中，医院官网当前将该研究列为既往研究，并单列当前招募的INTENT。两处信息可能存在更新时差或招募安排差异，未取得原始登记的完整最新状态和历史记录，故不作核验日即时招募结论。六个月为登记描述的研究阶段，不否定已经发表的延长观察数据。

### 监管边界

原始研究确认CortiCom在FDA研究器械豁免（IDE）及Johns Hopkins伦理审查框架下进行；2026年纵向研究列出伦理编号IRB00167247。(Angrick et al., 2025, J Neural Eng; Ouyang et al., 2026, J Neuroeng Rehabil)

本轮未取得完整系统FDA上市许可文件。即使阵列、连接座或外部采集设备已有其他适用用途的许可，也不能转化为整个CortiCom通信系统的商业上市授权。现阶段按研究性系统记录。

## 安全性、可靠性与适用限制

### 已观察到的事实

十二个月稳定性研究说明2022年7月植入未出现手术并发症。该描述只支持相应病例及手术事件，不能证明全试验长期无感染、器件故障或其他不良事件。(2024, J Neural Eng, HG稳定性)

长期随访观察到部分信号指标下降，以及高gamma单频带检测模型性能随时间衰减；另一些任务相关特征及多频带模型仍较稳定。这些是实际负面或异质性证据，应与正向功能结果同时保留。(Ouyang et al., 2026, J Neuroeng Rehabil; Wallner et al., 2026, J Neural Eng)

### 风险与证据缺口

| 事项 | 评价及边界 |
| --- | --- |
| 外科侵入性 | 硬膜下阵列需要外科植入；不穿透脑实质不等于无创 |
| 经皮连接 | 需要皮肤接口维护，存在潜在感染和机械连接风险；未取得完整事件率 |
| 长期组织反应 | 未取得完整组织学、阻抗及逐电极长期失效统计 |
| 疾病进展 | ALS可能影响运动表征和残余发音；慢进展单例结果不能推广至晚期患者 |
| 特征稳定性 | 不同频带、任务及统计指标趋势不同；不能只用高gamma幅度判断全部可解码信息 |
| 模型维护 | 三个月无需重校准是特定命令模型证据；不等于全部模型终身固定 |
| 误触发 | 需要同时评价主动命令识别和静息时错误输出；准确率不足以描述全部风险 |
| 声学标注 | 严重构音障碍或失去发声后，传统音频标签可能难以获得 |
| 用户独立性 | 外部采集与头皮连接仍需布置；缺少完整照护负担和自然环境使用数据 |
| 隐私与信息安全 | 神经记录、音频及设备控制涉及敏感数据；完整权限及网络安全验证未取得 |
| 临床外推 | 单例研究与重复试次不能证明其他患者、语言和病因具有相同疗效 |

本轮未取得全队列AE/SAE、累计观察人时、感染、取出、再植入及退出原因的完整统计。上述潜在风险与已发生事件分别记录，不因缺少负面报告而宣称零风险。

## 版本演进与复现资料（按需）

| 时间 | 研究进展 |
| --- | --- |
| 2022-07 | 代表性ALS参与者植入双64电极阵列 |
| 2023 | 六种言语命令在线控制与固定模型跨月复用 |
| 2024 | 扫描拼写、孤立词合成及首年高gamma稳定性 |
| 2025 | 无标签言语活动检测、离线手势纵向预印本 |
| 2026-08 | ECoG相关结构用于神经言语活动检测 |
| 2026-11-11 | 自定步速无声言语控制论文发表 |
| 2026-11-14 | 25个月纵向研究接受版本发表 |
| 2026-11-25 | 低频特征及多频带长期稳定性研究发表 |

可核查复现入口：

- 六命令研究：[DOI](https://doi.org/10.1002/advs.202304853)。
- 数字点击：[正式论文](https://doi.org/10.1038/s43856-024-00635-3)。
- 在线语音合成：[PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC11053081/)。
- 言语活动检测：[作者代码入口](https://github.com/crenolab/corticom-neural-vad)，由2025年研究公开检索内容确认。
- 二十五个月研究：[期刊接受版本](https://doi.org/10.1186/s12984-026-02119-y)。
- 2026相关结构检测：[论文](https://doi.org/10.1038/s41598-026-65477-6)。

未下载运行研究代码和原始数据，未实际复现算法。公开论文及代码不等于完整临床硬件、研究协议或可直接部署的医疗级软件。未确认全部人体原始记录的公开范围。

## 相关节点（按需）

- [[TBF-BCI/ZH/知识节点/系统与产品/侵入式与血管内典型系统/Utrecht 全植入式脑机接口（Utrecht BCI）|Utrecht 全植入式脑机接口（Utrecht BCI）]]：相关合作研究，重点比较长期使用及ALS疾病进展。
- [[TBF-BCI/ZH/知识节点/系统与产品/侵入式与血管内典型系统/UCSF BRAVO 言语脑机接口研究系统|UCSF BRAVO 言语脑机接口研究系统]]：高密度皮层表面言语解码，任务和输出词汇不同。
- [[TBF-BCI/ZH/知识节点/系统与产品/侵入式与血管内典型系统/Clinatec WIMAGINE 脑机接口系统|Clinatec WIMAGINE 脑机接口系统]]：慢性ECoG、跨时间稳定性及无线与经皮架构比较。
- [[TBF-BCI/ZH/知识节点/系统与产品/侵入式与血管内典型系统/Precision Neuroscience Layer 7 接口系统|Precision Neuroscience Layer 7 接口系统]]：高密度皮层表面阵列，不能共享临床验证证据。

仅列已交付节点标题，实际入库路径及双链尚未核验。

## 参考资料

| 正文引用 | 作者／机构、年份与题名 | 期刊／发布信息 | DOI／稳定链接 | 来源性质 | 主要支持与限制 |
| --- | --- | --- | --- | --- | --- |
| (Johns Hopkins Medicine, 无日期, BCI研究) | Brain-Computer Interface Clinical Trials | 医院官网，核验2026-12-08 | [官网](https://www.hopkinsmedicine.org/neurology-neurosurgery/clinical-trials/brain-computer-interface) | 研究机构正式说明；正文 | CortiCom身份、128电极、既往研究与INTENT边界 |
| (Johns Hopkins Medicine, 无日期, INTENT) | Interfacing with NeuroTechnology to Expand Neural Throughput (INTENT) | 医院临床研究页面 | [机构登记](https://www.hopkinsmedicine.org/clinical-trials/results/irb00516445) | 机构研究记录；检索摘要 | NCT07521930；非原CortiCom |
| (Starfile, 2026, NCT03567213) | Investigation on the Cortical Communication (CortiCom) System | 登记转载，2026-08-21记录 | [转载](https://starfile.org/trials/trial/NCT03567213)；[原始登记](https://clinicaltrials.gov/study/NCT03567213) | 第三方登记转载 | 原研究设计，非最新直接核验状态 |
| (Now in Humans, 无日期, NCT06207591) | Brain implant for communication in locked-in syndrome | 登记转载 | [转载](https://www.nowinhumans.org/trials/NCT06207591)；[原始登记](https://clinicaltrials.gov/study/NCT06207591) | 第三方登记转载 | 荷兰相关研究，非结果 |
| (Luo et al., 2023, Adv Sci) | Luo S, Angrick M, Coogan C et al. Stable Decoding from a Speech BCI Enables Control for an Individual with ALS without Recalibration for 3 Months | Adv Sci 10:e2304853 | [10.1002/advs.202304853](https://doi.org/10.1002/advs.202304853) | 人体原始研究；摘要及正文检索片段 | 六命令、90.59%、固定模型及通信板 |
| (Johns Hopkins Medicine, 2023, 家居控制) | Brain-Computer Interface Restores Control of Home Devices for Johns Hopkins Patient with ALS | 2023年11月 | [官网](https://www.hopkinsmedicine.org/news/newsroom/news-releases/2023/11/brain-computer-interface-restores-control-of-home-devices-for-johns-hopkins-patient-with-als) | 机构研究说明 | 同一2023研究的应用背景，不是独立队列 |
| (Candrea et al., 2024, Commun Med) | Candrea DN et al. A click-based electrocorticographic brain-computer interface enables long-term high-performance switch scan spelling | Commun Med，2024 | [10.1038/s43856-024-00635-3](https://doi.org/10.1038/s43856-024-00635-3)；[PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC11494178/) | 人体原始研究；摘要及机构记录 | 10.2字符/min；完整全文待复核 |
| (Angrick et al., 2024, Sci Rep) | Angrick M et al. Online speech synthesis using a chronically implanted brain–computer interface in an individual with ALS | Sci Rep 14:9617，2024-04-26 | [10.1038/s41598-024-60277-2](https://doi.org/10.1038/s41598-024-60277-2) | 人体原始研究；摘要及正文检索片段 | 孤立词合成及听者评价；非开放词汇 |
| (2024, J Neural Eng, HG稳定性) | Stability of ECoG high gamma signals during speech and implications for a speech BCI system in an individual with ALS: a year-long longitudinal study | J Neural Eng，2024-07-12 | [10.1088/1741-2552/ad5c02](https://doi.org/10.1088/1741-2552/ad5c02)；[PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC11245360/) | 人体纵向原始研究；摘要及正文片段 | 首年信号稳定性及记录配置；完整作者字段和附表待核 |
| (Angrick et al., 2025, J Neural Eng) | Angrick M et al. Real-time detection of spoken speech from unlabeled ECoG signals: a pilot study with an ALS participant | J Neural Eng 22:056023，2025-10-06 | [PubMed 40972658](https://pubmed.ncbi.nlm.nih.gov/40972658/)；[PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12498269/) | 人体算法原始研究；摘要及正文片段 | 电极规格、IDE、无标签检测；完整定量结果待核 |
| (2025, medRxiv, 手势纵向研究) | Longitudinal study of gesture decoding in a clinical trial participant with ALS | 2025年9月预印本 | [10.1101/2025.09.26.25335804](https://doi.org/10.1101/2025.09.26.25335804) | 人体研究预印本；检索片段 | 阵列及手势观察窗口；正式发表状态、完整作者及数据待核 |
| (2026, Sci Rep, 神经言语活动检测) | Neural voice activity detection with ECoG correlation structure using a chronically implanted BCI in an individual with ALS | Sci Rep，2026-08-07 | [10.1038/s41598-026-65477-6](https://doi.org/10.1038/s41598-026-65477-6) | 原始算法研究；期刊检索记录 | 神经活动检测研究线索；全文及完整作者待核 |
| (Luo et al., 2026, Commun Biol) | Luo S, Angrick M, Coogan C et al. Self-paced silent speech brain-computer interface for device control | Commun Biol，2026-11-11 | [10.1038/s42003-026-10477-5](https://doi.org/10.1038/s42003-026-10477-5) | 人体原始研究；期刊检索摘要 | 18场、97.1%、11.86次/min；全文直接访问未成功 |
| (Ouyang et al., 2026, J Neuroeng Rehabil) | Ouyang Z, Walmsley K, Luo S et al. Stable speech BCI performance during slow progression of ALS: a longitudinal ECoG study | J Neuroeng Rehabil，2026-11-14 | [10.1186/s12984-026-02119-y](https://doi.org/10.1186/s12984-026-02119-y) | 同行评议接受版本；期刊摘要及出版信息 | 25个月、信号趋势及离线解码；尚非最终排版版 |
| (Wallner et al., 2026, J Neural Eng) | Wallner JJ, Angrick M, Luo S et al. Lower frequency ECoG features improve longitudinal stability of speech and hand-grasp detection in a patient with progressive ALS | J Neural Eng 23(6)，2026-11-25 | [10.1088/1741-2552/aec049](https://doi.org/10.1088/1741-2552/aec049)；[PubMed](https://pubmed.ncbi.nlm.nih.gov/43008331/) | 人体纵向算法研究；正式摘要 | 低频、多频带与高gamma检测趋势；误差符号渲染不全 |
| (2026, medRxiv, 灰质变化研究) | Association between motor cortex grey matter loss and inability to control an ECoG-based implanted Brain-Computer Interface in ALS | 2026年预印本 | [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13345477/) | 跨研究预印本；检索片段 | CortiCom与UNP各三人；完整作者、正式发表及效应量待核 |
