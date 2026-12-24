---
publish: true
type: system
title: "UCSF BRAVO 言语脑机接口研究系统"
description: "UCSF BRAVO 临床研究中的高密度硬膜下 ECoG 言语神经假体，涵盖词级解码、拼写、双语通信、多模态数字化身、流式语音合成及语音与手势同步解码。"
aliases:
  - "UCSF BRAVO"
  - "BRAVO speech neuroprosthesis"
  - "BCI Restoration of Arm and Voice"
review_status: needs_review
agent: GPT-6.2
---

# UCSF BRAVO 言语脑机接口研究系统

> **一句话介绍：** UCSF BRAVO 是以高密度硬膜下皮层脑电（electrocorticography，ECoG）记录为基础的人体脑机接口研究平台，其言语神经假体通过解码尝试发音相关的感觉运动皮层活动，实现文字、合成语音和数字化身表达，并进一步探索言语与手势同步控制。(Moses et al., 2021, N Engl J Med; Metzger et al., 2023, Nature; Brosler et al., 2026, Nat Neurosci)

## 快速理解

BRAVO 的言语系统主要利用大脑对发音器官运动的神经表征。即使使用者因脑干卒中等原因无法产生可理解的自然言语，部分发音运动相关皮层活动仍可用于解码。系统从这些活动估计词、音素、声学单元或面部运动等信息，并通过外部计算设备生成通信输出。

与 Utrecht BCI 的扫描式数字开关不同，BRAVO 的直接言语实现不要求使用者逐项选择屏幕字符。但 BRAVO 也包含基于尝试默念字母代码词的拼写实现，不能将该平台全部实验归为同一种输出方式。(Moses et al., 2021, N Engl J Med; Metzger et al., 2022, Nat Commun)

该系统使用经皮连接座及外部研究设备。植入电极位于脑表面，不穿入脑实质，但仍属于侵入式接口；不是已完成无线全植入产品转化的通信系统。解码的是任务相关主动言语尝试，而不是未经使用者主动表达的任意思想。

## 系统身份与设计目标

| 项目 | 内容 |
| --- | --- |
| 开发主体 | University of California, San Francisco（UCSF）Chang Lab 及相关临床与工程合作团队，包括 UC Berkeley 合作者 |
| 研究名称 | BCI Restoration of Arm and Voice（BRAVO） |
| 临床登记名称 | ECoG BMI for Motor and Speech Control |
| 登记编号 | NCT03698149 |
| 研究类型 | 单中心、第一阶段早期可行性研究 |
| 神经接口 | 高密度硬膜下 ECoG，主要覆盖左半球发音感觉运动皮层 |
| 目标对象 | 因神经系统疾病或损伤出现严重运动、言语障碍的成年人 |
| 目标功能 | 辅助言语通信、身体表达及运动控制 |
| 本节点范围 | 2021—2026 年正式发表的 BRAVO 言语及相关多模态人体研究实现 |
| 核验日期 | 2026-12-07 |

来源：(Chang Lab, 无日期, Speech Neuroprosthesis; UC Health, 无日期, BRAVO 登记; Silva et al., 2024, Nat Biomed Eng; Brosler et al., 2026, Nat Neurosci)。

### 对象边界与受试者归属

BRAVO 是临床研究计划和相应研究系统的统称，不是制造商固定型号。不同论文在相同试验登记下使用不同阵列、模型及任务。下列病例编号应作为后续引用的识别依据：

| 受试者 | 公开配置及病情 | 相关研究 |
| --- | --- | --- |
| Bravo-1 | 2019 年 2 月植入 128 电极阵列；脑桥卒中后严重痉挛性四肢轻瘫及构音不能 | 2021 词级解码、2022 拼写、2024 双语、2025 意图验证 |
| Bravo-1r | 2024 年 4 月植入的后续配置；与 Bravo-1 为同一参与者的再植入研究标识 | 2026 言语与手势研究 |
| Bravo-3 | 2022 年 9 月植入 253 电极阵列；脑桥卒中后严重肢体及发音障碍 | 2023 多模态、2025 流式合成及意图验证、2026 多效应器表征 |
| Bravo-6 | 2025 年 3 月植入；ALS 相关严重言语障碍 | 2026 言语与手势同步解码 |

来源：(Moses et al., 2021, N Engl J Med; Metzger et al., 2023, Nature; Silva et al., 2025, J Neural Eng; Brosler et al., 2026, Nat Neurosci)，相关 Methods 与受试者描述。

不同论文可能重复使用同一参与者的数据。不能把历年各项研究样本数直接相加，也不能把 Bravo-1r 当成另一个独立受试者。2026 年论文的三名参与者并非整个 BRAVO 临床研究的累计样本数。

本节点不包含 BrainGate2 的 Card 等皮层内言语神经假体、UC Davis 的皮层内即时语音合成，以及其他 UCSF 癫痫患者临时电极研究的全部实现。它们可以作为比较证据，但不属于本系统的直接性能记录。

## 系统架构与关键组成

### 硬件与记录配置

| 模块或规格 | 功能／参数及单位 | 对应版本与条件 | 来源 |
| --- | --- | --- | --- |
| 早期阵列 | 128 个平面盘状电极，16 × 8 排列 | Bravo-1，2019 年配置 | (Moses et al., 2021, N Engl J Med) |
| 早期阵列尺寸 | 6.7 × 3.5 cm，厚 0.51 mm | 同上；阵列整体尺寸，不是电极直径 | (Moses et al., 2021, N Engl J Med) |
| 早期电极间距 | 中心间距 4 mm | 同上 | (Moses et al., 2021, N Engl J Med) |
| 后续阵列 | PMT 高密度 ECoG 阵列，253 个盘状电极 | Bravo-3 及 2026 多效应器研究所述配置 | (Metzger et al., 2023, Nature; Brosler et al., 2026, Nat Neurosci) |
| 后续电极间距 | 中心间距 3 mm | 253 电极阵列 | (Metzger et al., 2023, Nature; Brosler et al., 2026, Nat Neurosci) |
| 解剖位置 | 硬膜下、左半球发音感觉运动相关皮层；Bravo-3 阵列还覆盖部分颞叶 | 个体化覆盖范围 | (Metzger et al., 2023, Nature; Silva et al., 2025, J Neural Eng) |
| 外部连接 | Blackrock Microsystems 经皮连接座 | 2023 与 2026 公开实现 | (Metzger et al., 2023, Nature; Brosler et al., 2026, Nat Neurosci) |
| 外部采集 | NeuroPort System 与自定义实时分析计算机 | 2021 研究配置 | (Moses et al., 2021, N Engl J Med) |
| 实时软件 | 自定义 Python rtNSR，Python 3.8 | 2026 言语与手势研究 | (Brosler et al., 2026, Nat Neurosci) |
| 输出端 | 屏幕文字、音频设备、数字化身渲染 | 按论文任务分别使用 | (Metzger et al., 2023, Nature; Littlejohn et al., 2025, Nat Neurosci; Brosler et al., 2026, Nat Neurosci) |

阵列电极数量是物理记录位点规模，不等于独立神经元数、控制维度或始终可用的通道数。现有证据不支持将研究配置描述为具有植入电池或植入端无线遥测功能。

### 神经特征与解码模块

| 模块 | 公开实现及适用范围 |
| --- | --- |
| 高频活动（HGA） | 2021 年采用 70–150 Hz 高频活动作为词级解码特征 |
| 低频信号（LFS） | 2025 年意图特异性研究使用 0.3–100 Hz 低频信号，并结合 HGA |
| 意图检测 | 识别尝试说话与非说话状态，避免持续输出 |
| 词级分类 | 早期在预定义词汇中识别尝试发音对应词 |
| 拼写 | 将 26 个英文字母对应的代码词分类为字母，并通过语言模型形成句子 |
| 音素及多模态解码 | 估计发音序列、声学表示和面部运动 |
| 流式解码 | 循环神经网络 transducer（RNN-T）按 80 ms 增量产生声学单元和文字编码 |
| 多效应器分类 | 2026 年使用卷积循环神经网络并行识别离散言语短语及手势 |

来源：(Moses et al., 2021, N Engl J Med; Metzger et al., 2022, Nat Commun; Metzger et al., 2023, Nature; Littlejohn et al., 2025, Nat Neurosci; Silva et al., 2025, J Neural Eng; Brosler et al., 2026, Nat Neurosci)。

HGA 与 LFS 是相应论文的处理特征，不是原始放大器的完整模拟带宽。80 ms 是流式模型处理增量，不是电极采样周期或从意图产生到听见声音的完整延迟。

本轮未统一核验每篇论文的采样、量化、重参考、滤波、计算机及 GPU 配置，也未取得所有系统硬件修订记录，因此不构造统一临床规格表。

## 数据与控制流程

### 整体功能架构

```mermaid
flowchart TD
    A["Volitional speech or movement attempt"] --> B["Subdural high-density ECoG"]
    B --> C["Percutaneous connector and external acquisition"]
    C --> D["Neural feature extraction"]
    D --> E["Intent detection and task-specific decoder"]
    E --> F["Text decoding"]
    E --> G["Acoustic-unit decoding and speech synthesis"]
    E --> H["Facial or gesture avatar control"]
    F --> I["Visual and auditory feedback"]
    G --> I
    H --> I
    I --> A
```

图为多篇研究的功能关系归纳，并非某一时间点的固定物理接线图。三个输出分支对应不同研究实现，不能认为每个模型同时具备全部功能。(Metzger et al., 2023, Nature; Littlejohn et al., 2025, Nat Neurosci; Brosler et al., 2026, Nat Neurosci)

### 早期词级解码与拼写

2021 年实现先识别发音尝试，再估计有限词汇中的词概率，并使用自然语言模型提供序列先验，结合 Viterbi 解码形成句子。语言模型能够利用上下文降低错误，但其贡献不应被误认为纯神经信号分类的准确率。(Moses et al., 2021, N Engl J Med)

2022 年实现将默念字母代码词（例如用 alpha 表示 A）转换为字母概率，经束搜索及语言模型生成文字。使用者尝试握右手结束拼写，分类器确认终止意图后进行句子重评分。它不同于逐字扫描，也不同于直接解码自然句子的每个词。(Metzger et al., 2022, Nat Commun)

### 多模态与流式语音

2023 年系统分别将神经特征映射为文字、语音和面部数字化身所需的运动输出。个性化合成音色使用受试者受伤前的语音资料作为参考；不是直接恢复声带运动。(Metzger et al., 2023, Nature)

2025 年流式实现采用 RNN-T 结构，使模型无需等待整句结束即可逐步输出声学单元和文字编码。以 80 ms 为处理增量，合成器持续生成音频；个性化音色转换使用既往录音及语音转换模型。模型训练仍依赖参考语音及对应文本，而不是直接记录患者完整自然声学输出作为唯一监督信号。(Littlejohn et al., 2025, Nat Neurosci，Fig. 1)

### 意图控制与同步表达

2025 年研究发现阅读和聆听也可激活部分感觉运动皮层神经群体。将这些非发音任务加入训练及验证，有助于避免错误启动输出。(Silva et al., 2025, J Neural Eng)

2026 年实现进一步采用并行言语与手势模型，在单一阵列信号中辨别两类行为。训练数据同时包含单独行为和组合行为，从而减少一个输出模态错误触发另一个输出模态的情况。该实现主要解码离散短语与手势类别，而非同时生成任意自然语音和任意连续全身运动轨迹。(Brosler et al., 2026, Nat Neurosci)

这些系统通过视觉、听觉等外部输出提供反馈；没有本节点所述实验已实现直接皮层感觉写入的证据，故不将 BRAVO 归为已验证的双向皮层刺激系统。

## 实际验证与系统性能

### 指标解释

单词错误率（WER）定义为参考词序列中的替换、删除和插入错误总数除以参考词数，即 $WER=(S+D+I)/N$。字符错误率（CER）使用相同思想但以字符为单位。两者不等于分类任务的错误概率，且存在插入错误时可能超过 100%。

词/min、字符/min、声学输出延迟、模型增量及分类准确率评价不同性能维度。应同时保留任务词汇、模型条件、在线或离线性质和受试者身份，避免把各论文结果视作统一排行榜。

### 2021：有限词汇实时言语解码

Moses 等在 Bravo-1 中开展 81 周研究，共 50 场实验，其中前 48 场包含约 22 小时、9,800 次孤立词试验。

| 指标 | 结果及条件 |
| --- | --- |
| 词汇 | 50 词 |
| 实时句子解码速度 | 中位数 15.2 词/min |
| 实时 WER，含语言模型 | 中位数 25.6%，95% CI 17.1–37.1% |
| 实时 WER，不含语言模型 | 中位数 60.5%，95% CI 51.4–67.6% |
| 事后发音尝试检测 | 98% |
| 事后孤立词分类准确率 | 47.1% |
| 句子评价 | 15 个块，每块 10 次试验 |

来源：(Moses et al., 2021, N Engl J Med)，Abstract、Results、Fig. 2–3。

事后检测和词分类不等于实时整句 WER；语言先验带来的改善也不是增加电极后取得的纯神经信息增益。研究显示累计跨时间训练数据可维持或改善性能，并不需要每日或每周重新校准，但不能据此认定任何后续配置均无需校准。研究在参与者住所或附近办公室实施，不能据此认定无研究人员协助的长期自主居家部署。

### 2022：默念代码词拼写

Metzger 等利用同一 Bravo-1 早期阵列实现基于字母代码词的拼写。

| 指标 | 结果及条件 |
| --- | --- |
| 语言模型词汇 | 1,152 词 |
| 句子拼写 CER | 中位数 6.13% |
| 拼写速度 | 中位数 29.4 字符/min |
| 词速度 | 中位数 6.86 词/min |
| 词速度 99% CI | 6.54–7.12 词/min |
| 对话任务 | 28 次试验，CER 中位数 14.8%，WER 中位数 16.7% |

来源：(Metzger et al., 2022, Nat Commun)，Abstract、Fig. 2、Fig. 6。

对话评价排除了参与者报告自己尝试错误或目标词超出词汇的试验，因此该指标不代表不受约束的日常开放词汇交流。拼写代码词与直接自然发音是不同任务，不能将 29.4 字符/min 与 2021 年 15.2 词/min 直接比较。

### 2023：高性能文字、语音及面部化身

Metzger 等在 Bravo-3 的 253 电极配置中开展三种输出研究。

| 输出 | 已报告结果及条件 |
| --- | --- |
| 文字 | 1,024 词评价词汇；中位数 78 词/min，中位数 WER 约 25%（摘要舍入值） |
| 语音 | 根据尝试言语生成可理解的合成声音，可个性化为受伤前音色 |
| 面部化身 | 解码与言语相关的口面运动及表情，驱动数字化身 |
| 声学距离 | 50 短语 AAC、529 短语 AAC、1,024 词通用句集合成语音平均 MCD 分别为 3.87、5.12、5.57 dB |

来源：(Metzger et al., 2023, Nature)，Abstract、Methods、Fig. 2–4 相关公开片段。

MCD（mel-cepstral distortion，梅尔倒谱失真）反映参考与合成语音的声学距离，不是听者理解准确率；不得用文字 WER 代替语音合成或化身运动性能。原文还对更大词汇规模进行了模拟分析；模拟扩展不等于对应词汇均经过实时临床验证。

期刊于 2024 年发布该论文正式勘误。本文使用目前期刊页面摘要及正文检索中可确认的数值；未完整取得勘误正文，因此不推断具体修订内容，后续精确复核应同时查阅原文及勘误。(Metzger et al., 2024, Nature Correction)

### 2024：英语与西班牙语双语通信

Silva 等在 Bravo-1 中验证双语神经假体，利用不同语言间共享的发音运动表征，联合估计英语和西班牙语词概率，并由语言模型推断输出语言及词序列。

研究的分析涉及 128 路 HGA 和 128 路 LFS，共 256 个特征序列；该数量是同一阵列的两类特征，并非 256 个植入电极。词间分析涉及排除共有词后的 51 个英语词与 50 个西班牙语词；实时短语解码统计基于 21 个块。(Silva et al., 2024, Nat Biomed Eng，Fig. 1–2)

本轮未取得完整双语结果表及各语言 WER、语言分类准确率和速度的原始精确数值，因此不从图示或二手报道估读填表。双语结果支持特定训练语言和词汇的切换能力，不等于支持任意语言、任意口音或同一句内无约束语码转换。

### 2025：流式自然语音合成

Littlejohn 等在此前 Bravo-3 配置中实现连续增量式语音合成，并与延迟输出方式进行研究内比较。

| 指标 | 结果及适用条件 |
| --- | --- |
| 模型输出增量 | 80 ms |
| 1,024 词通用句集解码速度 | 中位数 47.5 词/min |
| 1,024 词句集提示至合成语音输出延迟 | 中位数 1.67 s，99% CI 1.57–1.81 s |
| 同一集合文字输出延迟 | 中位数 1.56 s，99% CI 1.40–1.56 s |
| 单步系统推理在 80 ms 内完成的比例 | 99.3%，99% CI 97.60–99.73% |
| 研究内流式合成速度比较 | 46.5 词/min（99% CI 41.6–54.9），延迟合成为 24.8 词/min（99% CI 21.6–27.1）；各 200 次试验 |

来源：(Littlejohn et al., 2025, Nat Neurosci)，Fig. 3、Fig. 7 及相关正文片段；(NIH, 2025, Streaming Speech)。

上述延迟来自论文定义的 go-cue（开始提示）至输出评价，不是直接测量主观意图发生时间。80 ms 单步处理增量不能宣传为整句输出仅延迟 80 ms。47.5 与 46.5 词/min 属于不同评价口径，不能合并。2023 年的 78 词/min 文字解码与 2025 年流式语音研究亦不构成同条件速度排名。

论文还探索训练词汇之外的孤立代码词生成以及长段连续神经信号的离线解码。离线长段数据重放不能当作无研究人员在场的自主实时家庭对话验证。

### 2025：阅读与聆听干扰下的意图特异性

Silva 等研究 Bravo-1 与 Bravo-3 在尝试发音、阅读和聆听任务中的神经活动共享及区分。在线验证模型结合相应非发音数据进行训练。

| 评价 | 结果 |
| --- | --- |
| 参与者 | 2 名，既有 BRAVO 病例 |
| 实验观察时长 | 合计 63.2 min 的言语尝试及感知任务 |
| 误启动 | 该评价期间未观察到假阳性启动 |

来源：(Silva et al., 2025, J Neural Eng)，正式期刊摘要及公开正文片段。

该结果支持任务特异性训练的有效性，但不意味着无限期使用中的误触发概率为零，也不能排除所有未经测试的身体运动、环境和认知活动的干扰。研究还指出，仅依赖发音任务训练的模型可能受阅读或聆听相关激活影响。此结果对用户自主表达、通信隐私和错误输出防范具有工程意义。

### 2026：言语与手势同步解码

Brosler 等于 2026-09-14 在线发表研究，使用 2022 年 9 月至 2025 年 11 月的数据。三名参与者均进行多效应器神经表征研究，但 Bravo-3 退出试验后才进行全身数字化身实验，故相关实时输出评价针对 Bravo-1r 与 Bravo-6。(Brosler et al., 2026, Nat Neurosci)

| 指标 | 受试者、条件及结果 |
| --- | --- |
| 离线同步手势分类 | Bravo-6，10 手势及静息，平均 68.8%，95% CI 66.4–71.1% |
| 离线同步言语分类 | Bravo-6，10 短语及静息，平均 77.5%，95% CI 75.1–79.8% |
| 上述两项机会水平 | 9.1% |
| 在线单独手势复制 | Bravo-6：81.8%（95% CI 74.5–89.1%）；Bravo-1r：61.7%（95% CI 55.3–68.2%） |
| 在线对话范式 | Bravo-6，5 个块；手势平均 85.0%（95% CI 70–100%），言语平均 75.0%（95% CI 55–90%） |
| 在线对话范式 | Bravo-1r，3 个块；两个解码器的准确率中位数均为 100%，对应较小短语和手势集合 |

来源：(Brosler et al., 2026, Nat Neurosci)，Fig. 3–5、Methods: Real-time evaluation。

Bravo-1r 对话使用五个短语、四种手势及相应静息类别，机会水平分别为 16.7% 和 20%；Bravo-6 对话使用十短语、十手势及静息类别，不能把两人的百分比当作严格可比的能力排序。Bravo-6 另有 12 个块共 200 次同步复制试验；Bravo-1r 的同步复制准确率仅离线分析，不将其混入实时评价。

研究训练策略同时包含孤立行为与同步行为，减少跨模态假阳性和假阴性。论文指出跨日到跨月仍存在高于机会水平的表现，但稳定性随个体及输出模态变化，更新近期训练数据通常有助于性能。此处的手势是数字化身表达，不是患者自身手部运动恢复，也不是现实机械臂的连续轨迹控制。

## 应用与转化状态

| 应用方向 | 证据及适用边界 |
| --- | --- |
| 直接言语文字通信 | 有有限词汇及较大词汇的实时人体任务 |
| 拼写辅助 | 有代码词逐字母解码及对话范式 |
| 多语言通信 | 有英语与西班牙语双语研究 |
| 合成语音 | 有个性化音色及流式输出人体展示 |
| 面部及身体表达 | 有数字化身面部控制及离散语音—手势同步控制 |
| 长期独立居家辅助通信 | 有住所内研究及跨时间记录，未取得足以证明常规无人值守使用的完整资料 |
| 上肢运动控制 | BRAVO 整体研究目的包含运动控制；本节点不将言语及化身结果当作机械臂临床验证 |

来源：(Chang Lab, 无日期, Speech Neuroprosthesis; Moses et al., 2021, N Engl J Med; Metzger et al., 2022, Nat Commun; Metzger et al., 2023, Nature; Silva et al., 2024, Nat Biomed Eng; Littlejohn et al., 2025, Nat Neurosci; Brosler et al., 2026, Nat Neurosci)。

### 临床研究与监管边界

BRAVO 为美国开展的早期可行性人体研究，登记入口为 [NCT03698149](https://clinicaltrials.gov/study/NCT03698149)。研究自 2018 年 11 月开始；正式论文记载在 FDA 及 UCSF 伦理审查等许可框架下进行。(Silva et al., 2024, Nat Biomed Eng; Brosler et al., 2026, Nat Neurosci)

UC Health 研究登记页面确认其目标包含 ECoG 运动及言语控制；第三方登记转载标注 2026-05-05 更新为招募中。本轮未直接复核 ClinicalTrials.gov 最新完整原始记录和历史版本，因此不将该转载状态当作核验日的即时招募状态，也不填写未经确认的全试验样本规模及完成日期。(UC Health, 无日期, BRAVO 登记; ClinicalTrials.gg, 2026, BRAVO 登记转载)

未取得完整 BRAVO 系统的美国商业上市授权文件。研究批准、组件已有医疗用途及研究论文发表均不等于该通信系统获准常规商业部署。开发方后续商业化活动不应与已发表 BRAVO 实验配置混为一谈。

## 安全性、可靠性与适用限制

### 已观察到的事项

2022 年论文描述 Bravo-1 在 2019 年植入时无手术并发症；2026 年研究亦报告其三项所述植入手术未发生手术并发症。这些描述适用于相应手术事件，不等于整个随访期间未发生任何器械或研究相关不良事件。(Metzger et al., 2022, Nat Commun; Brosler et al., 2026, Nat Neurosci)

2026 年论文明确 Bravo-3 在全身化身实验前退出研究。本轮未取得完整退出原因、取出记录及全部不良事件附表，因此不把退出直接解释为硬件失效、感染或疗效不足。Bravo-1r 的后续植入配置亦不能在未核验完整维护记录时归因于某种故障。

### 技术与使用限制

| 事项 | 证据及边界 |
| --- | --- |
| 手术侵入性 | 硬膜下电极需要外科植入；阵列不穿透脑实质不意味着没有手术风险 |
| 经皮连接 | 长期存在经皮接口和外部采集设备，需考虑感染、连接维护及布置负担；本轮未取得完整发生率 |
| 跨时间稳定性 | 2021 年有 81 周跨时间信号研究，2026 年多效应器研究指出跨日或跨月稳定性存在差异 |
| 校准与训练 | 各模型依赖任务数据、个体化训练及验证；早期无需每日重校准不能泛化到全部实现 |
| 误触发 | 阅读、聆听及其他运动可产生相关活动，任务特异性训练及输出控制有助于降低误触发 |
| 语言模型偏差 | 语言先验可能影响输出结果，需区分使用者意图与模型生成内容；研究内 WER 不是自由表达可靠性的完整评价 |
| 表达隐私 | 应限制非意图输出并由使用者掌握通信控制；现有实验不能保证所有场景均无误输出 |
| 设备独立性 | 住所内实验并非自动等于无监督日常使用；完整外部设备布置及长期维护数据不足 |
| 长期安全性 | 未取得完整试验级 AE/SAE 表、归因、累计观察人时、取出和再植入统计 |
| 数据安全 | 原始临床神经数据受试验协议限制访问；完整通信加密、访问控制及安全测试未核验 |

来源：(Moses et al., 2021, N Engl J Med; Metzger et al., 2023, Nature; Silva et al., 2025, J Neural Eng; Brosler et al., 2026, Nat Neurosci)。

研究论文披露部分作者拥有相关专利或专利申请利益。临床可行性与算法研究结果应结合小样本、任务限制及利益披露理解。现有结果不能推断对完全闭锁状态、所有 ALS 阶段、所有脑损伤部位或失语症患者的普遍有效性。

## 版本演进与复现资料（按需）

| 时间 | 已发表的研究实现 |
| --- | --- |
| 2018–2019 | BRAVO 试验开始；首例 128 电极植入 |
| 2021 | 实时有限词汇词级解码 |
| 2022 | 基于代码词的拼写；253 电极后续配置植入 |
| 2023 | 大词汇文字、合成语音及面部化身 |
| 2024 | 双语通信；2023 论文正式勘误；Bravo-1 后续植入 |
| 2025 | 流式语音合成；阅读与聆听干扰研究；Bravo-6 植入 |
| 2026 | 言语与手势同步解码及全身化身表达 |

公开复现入口（由对应论文的代码或数据可用性声明列出）：

| 研究 | 入口及范围 |
| --- | --- |
| 2023 多模态 | [分析代码](https://github.com/UCSF-Chang-Lab-BRAVO/multimodal-decoding)；[数据申请入口](https://doi.org/10.5281/zenodo.8200782) |
| 2024 双语 | [研究代码](https://github.com/asilvaalex4/bilingual_speech_bci) |
| 2025 流式语音 | [研究代码](https://github.com/cheoljun95/streaming.braindecoder) |
| 2025 意图特异性 | [汇总数据](https://doi.org/10.5281/zenodo.14011043)；[研究代码](https://github.com/ChangLabUcsf/SilvaLiu2025_Distractors) |
| 2026 同步解码 | [研究代码及图表数据入口](https://github.com/ChangLabUcsf/Brosler2026_simultaneous_decoding) |

这些入口来自论文公开声明，未逐个下载运行；原始人体神经记录受临床协议限制，公开代码和图表数据不代表所有原始数据均可无条件下载。未实际复现实验、验证代码环境或取得完整系统设计文件。

## 关键文献与资料

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| (Chang Lab, 无日期, Speech Neuroprosthesis) | UCSF Chang Lab. Speech Neuroprosthesis. | 实验室官网；核验 2026-12-07 | [官网](https://changlab.ucsf.edu/speech-neuroprosthesis) | 研究机构正式说明 | BRAVO 项目身份及目标，非完整试验结果 |
| (UC Health, 无日期, BRAVO 登记) | University of California Health. ECoG BMI for Motor and Speech Control. | NCT03698149 | [机构研究页](https://clinicaltrials.ucbraid.org/trial/NCT03698149)；[原始登记](https://clinicaltrials.gov/study/NCT03698149) | 研究机构登记页；检索摘要 | 研究目的；原始登记最新完整记录未复核 |
| (ClinicalTrials.gg, 2026, BRAVO 登记转载) | ECoG BMI for Motor and Speech Control. | NCT03698149；标注 2026-05-05 更新 | [转载](https://clinicaltrials.gg/study/NCT03698149) | 第三方登记转载 | 招募状态线索，不是核验日即时原始记录 |
| (Moses et al., 2021, N Engl J Med) | Moses DA et al. Neuroprosthesis for Decoding Speech in a Paralyzed Person with Anarthria. | N Engl J Med 385, 217–227 (2021) | [10.1056/NEJMoa2027540](https://doi.org/10.1056/NEJMoa2027540)；[PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC8972947/) | 人体原始研究；摘要及 Methods、Results 检索片段 | 128 电极、词级解码、语言模型、81 周观察 |
| (Metzger et al., 2022, Nat Commun) | Metzger SL et al. Generalizable spelling using a speech neuroprosthesis in an individual with severe limb and vocal paralysis. | Nat Commun，2022-11-08 | [10.1038/s41467-022-33611-3](https://doi.org/10.1038/s41467-022-33611-3) | 人体原始研究；摘要及正文片段 | 拼写与对话指标、终止指令及筛选条件 |
| (Metzger et al., 2023, Nature) | Metzger SL et al. A high-performance neuroprosthesis for speech decoding and avatar control. | Nature 620, 1037–1046 (2023) | [10.1038/s41586-023-06443-4](https://doi.org/10.1038/s41586-023-06443-4)；[PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC10826467/) | 人体原始研究；摘要及正文片段 | 253 电极、文字、语音及化身；直接全文访问受限 |
| (Metzger et al., 2024, Nature Correction) | Metzger SL et al. Author Correction: A high-performance neuroprosthesis for speech decoding and avatar control. | Nature 631, E13 (2024) | [10.1038/s41586-024-07735-z](https://doi.org/10.1038/s41586-024-07735-z) | 正式勘误；出版记录 | 确认勘误存在，具体修订正文未完整核验 |
| (Silva et al., 2024, Nat Biomed Eng) | Silva AB et al. A bilingual speech neuroprosthesis driven by cortical articulatory representations shared between languages. | Nat Biomed Eng，2024-05-20 在线发表 | [10.1038/s41551-024-01207-5](https://doi.org/10.1038/s41551-024-01207-5)；[PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC11554235/) | 人体原始研究；摘要、图注与正文检索片段 | 双语架构、试验身份；完整定量结果未取得 |
| (Littlejohn et al., 2025, Nat Neurosci) | Littlejohn KT, Cho CJ, Liu JR et al. A streaming brain-to-voice neuroprosthesis to restore naturalistic communication. | Nat Neurosci 28, 902–912 (2025) | [10.1038/s41593-025-01905-6](https://doi.org/10.1038/s41593-025-01905-6) | 人体原始研究；摘要及正文、图注片段 | 流式模型、延迟及速度评价；未全面复核补充材料 |
| (NIH, 2025, Streaming Speech) | NIH. Brain-computer interface restores natural speech after paralysis. | NIH Research Matters，2025 | [官方研究说明](https://www.nih.gov/news-events/nih-research-matters/brain-computer-interface-restores-natural-speech-after-paralysis) | 科研资助机构研究摘要 | 交叉核对 47.5 词/min；不是独立验证研究 |
| (Silva et al., 2025, J Neural Eng) | Silva AB, Liu JR et al. Implications of shared motor and perceptual activations on the sensorimotor cortex for neuroprosthetic decoding. | J Neural Eng，2025-07-28 | [10.1088/1741-2552/adf50e](https://doi.org/10.1088/1741-2552/adf50e)；[PubMed](https://pubmed.ncbi.nlm.nih.gov/40720979/)；[PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12337102/) | 人体原始研究；正式摘要及正文片段 | 双病例意图特异性、63.2 min 误启动观察；不等于长期零风险 |
| (Brosler et al., 2026, Nat Neurosci) | Brosler SC, Liu JR, Silva AB et al. Simultaneous speech and gesture decoding for multimodal communication in paralysis. | Nat Neurosci 29, 2445–2455 (2026)；2026-09-14 在线发表 | [10.1038/s41593-026-02446-2](https://doi.org/10.1038/s41593-026-02446-2)；[PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13633112/) | 人体原始研究；摘要、Methods、Results 检索片段 | 三人表征及两人实时评价，跨模态训练；未完整取得全文及补充表 |
