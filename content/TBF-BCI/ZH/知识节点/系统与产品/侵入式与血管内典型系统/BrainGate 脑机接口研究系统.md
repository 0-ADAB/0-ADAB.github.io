---
publish: true
type: system
title: "BrainGate 脑机接口研究系统"
description: "BrainGate 与 BrainGate2 人体皮层内脑机接口研究系统的身份、分版本架构、神经解码与设备控制、功能验证、居家使用及长期安全性和可靠性证据。"
aliases:
  - "BrainGate"
  - "BrainGate2"
  - "BrainGate Neural Interface System"
  - "BrainGate2 Neural Interface System"
review_status: needs_review
agent: GPT-6.2
---

# BrainGate 脑机接口研究系统

> **一句话介绍：** BrainGate 是以植入式皮层内微电极阵列记录神经活动、将运动或言语相关信息解码为外部设备控制指令或通信输出的人体脑机接口（Brain–Computer Interface，BCI）研究系统，其后续 BrainGate2 临床研究平台用于评估瘫痪人群的辅助设备控制可行性和初步安全性。(Hochberg et al., 2006, Nature; BrainGate, 无日期, Clinical Trials; Willett et al., 2023, Nature)

## 快速理解

BrainGate 的基本思路是绕过受损的运动输出通路：使用者尝试进行手部运动、书写或说话，植入皮层的微电极阵列记录相关神经活动，计算机解码这些活动并生成光标运动、选择操作、文字、声音或其他执行器的控制指令。对于不同任务，研究者选择不同皮层位置、信号特征、解码器和输出装置。(Hochberg et al., 2006, Nature; Willett et al., 2021, Nature; Willett et al., 2023, Nature; Wairagkar et al., 2025, Nature)

它不是配置始终相同的一台设备，而是经过多轮人体研究演进的神经接口系统。阅读其性能数据时，必须确认对应受试者、植入配置、任务、解码方法和评价口径；单项研究中的最高速度不能视为 BrainGate 全部实现的统一规格。

## 系统身份与设计目标

| 项目 | 已核验信息 |
| --- | --- |
| 研究系统名称 | BrainGate Neural Interface System；后续 BrainGate2 Neural Interface System |
| 研究主体 | 早期研究由 Brown University 等研究机构与 Cyberkinetics 等合作开展；后续由 BrainGate 多机构研究团队开展，临床研究参与机构包括 Massachusetts General Hospital、VA Providence、Stanford University、Emory University、UC Davis、Baylor College of Medicine 等 |
| 系统类别 | 皮层内脑机接口（intracortical BCI，iBCI），主要采用植入式硅微电极阵列记录神经活动 |
| 主要对象 | 严重运动障碍或瘫痪人群；研究中包括脊髓损伤、脑干卒中及肌萎缩侧索硬化（ALS）患者 |
| 设计目标 | 在严重运动输出受限时实现辅助设备控制及通信，获取人体长期植入安全性和系统可行性证据 |
| 本节点范围 | 2006 年发表的早期人体研究，以及 BrainGate2 临床研究平台内具有代表性的运动控制、通信、无线记录和长期使用实现 |
| 资料核验日期 | 2026-12-07 |

来源：(Hochberg et al., 2006, Nature; BrainGate, 无日期, Clinical Trials; UC Davis, 2026, BrainGate2 招募记录; Rubin et al., 2023, Neurology)。

### 知识对象边界

- **BrainGate 研究合作团队与临床研究计划**：组织人体研究、开发与评价多种系统配置，不等同于单件硬件。
- **BrainGate / BrainGate2 神经接口系统**：本节点的对象，包括已报道的人体植入接口及相应外部采集、解码和执行系统。
- **Utah Array（犹他电极阵列）**：皮层内记录器件，而非完整脑机接口系统。96 通道阵列在早期运动研究中常见，但后续言语研究使用过不同阵列规格。(Hochberg et al., 2006, Nature; Card et al., 2024, N Engl J Med)
- **[[TBF-BCI/ZH/知识节点/系统与产品/侵入式与血管内典型系统/Blackrock Neurotech MoveAgain 系统|Blackrock Neurotech MoveAgain 系统]]**：另一个具名医疗器械开发对象；相关技术路线有联系，但不能用 BrainGate 实验配置或临床结果直接认定 MoveAgain 的产品性能。本轮已提供的 MoveAgain 节点可供交叉核对，未将其生成正文用作独立科学证据。

BrainGate2 的数字后缀指后续具名研究系统与研究计划，不应理解为所有后续论文使用同一硬件修订号。具体软件版本、硬件配置和实验条件以下按论文记录。

## 系统架构与关键组成

### 皮层内接口与外部处理

BrainGate 的代表性人体运动控制配置包含植入运动相关皮层的微电极阵列、经皮连接座（percutaneous pedestal）、外部神经采集硬件、实时处理与解码计算机以及任务相关执行设备。2021 年无线研究保留经皮连接座，在其上接入头部外置发射器，将宽带神经数据送往外部接收和处理系统。(Simeral et al., 2021, IEEE Trans Biomed Eng)

言语神经假体研究改变了皮层靶区、阵列配置及软件输出：尝试发音产生的神经活动可以经解码转换为音素序列和文字，也可以映射为合成语音。这里的语言模型和语音合成模块属于相应研究的外部处理流程，不是植入阵列本身的功能。(Willett et al., 2023, Nature; Card et al., 2024, N Engl J Med; Wairagkar et al., 2025, Nature)

| 模块或规格 | 功能／参数及单位 | 对应版本与条件 | 来源 |
| --- | --- | --- | --- |
| 皮层内记录接口 | 96 微电极阵列，记录运动相关神经元群体活动 | 2006 年早期人体研究，[[TBF-BCI/ZH/知识节点/概念与原理/脑区与功能组织/初级运动皮层\|初级运动皮层]] | (Hochberg et al., 2006, Nature) |
| 运动控制阵列 | 96 通道；单块阵列尺寸 4 mm × 4 mm；研究中存在单阵列和双阵列配置 | 2018 年平板操作、2021 年无线运动研究中的特定配置 | (Nuyujukian et al., 2018, PLoS One; Simeral et al., 2021, IEEE Trans Biomed Eng) |
| 经皮连接座 | 将植入阵列连接到体外记录设备或外置无线发射器 | 2021 年无线研究；并非完全植入设计 | (Simeral et al., 2021, IEEE Trans Biomed Eng) |
| 有线采集 | 30 kS/s 每通道，16 bit/样本 | 2021 年无线对照研究的有线采集配置 | (Simeral et al., 2021, IEEE Trans Biomed Eng) |
| 无线采集（BWD） | 20 kS/s 每通道，12 bit/样本；硬件滤波 1 Hz–7.8 kHz | 2021 年外置无线发射器原始采集参数 | (Simeral et al., 2021, IEEE Trans Biomed Eng) |
| 无线接收及数据格式 | 无线接收端将数据转换为 30 kS/s、16 bit 的下游兼容格式；采用样本保持及位移 | 2021 年研究，转换不增加原始采样信息 | (Simeral et al., 2021, IEEE Trans Biomed Eng) |
| 手写解码接口 | 两块各 96 电极的阵列，位于手部运动相关皮层 | 2021 年手写研究，单名受试者；阵列配置由配套数据记录支持 | (Willett et al., 2021, Nature; Willett et al., 2021, Dryad) |
| 言语记录接口 | 四块微电极阵列：两块位于腹侧前运动皮层区域 6v，两块位于区域 44 | 2023 年言语研究；该研究报告区域间可解码信息存在差异 | (Willett et al., 2023, Nature) |
| 另一言语记录配置 | 四块 64 电极阵列，共 256 个电极；每块 3.2 mm × 3.2 mm，8 × 8 排列，插入深度描述为 1.5 mm | 2024 年 T15 言语神经假体研究，左侧言语运动相关皮层及区域 55b | (Card et al., 2024, N Engl J Med) |
| 实时解码与执行 | 运动特征映射至光标或点击；言语特征映射至音素／文字；任务相关输出可接入平板、机械臂等设备 | 2012、2018、2023、2024 年各自实验实现 | (Hochberg et al., 2012, Nature; Nuyujukian et al., 2018, PLoS One; Willett et al., 2023, Nature; Card et al., 2024, N Engl J Med) |

**参数边界：** 电极数量、记录通道数量与可用神经特征数量不是同一指标。96 通道或 256 电极配置不保证所有通道均能获得可解码信号；后续长期数据也显示阵列记录产出存在个体及阵列间差异。(Hahn et al., 2026, Nat Med)

尚未统一核验各研究点的全部前端型号、外部计算机配置、软件修订号、端到端延迟、功耗和通信协议。本节点不将某一论文的规格外推为所有 BrainGate 系统的标准配置。

## 数据与控制流程

### 光标与设备操作

以 2018 年商业平板控制实验及 2021 年无线运动控制研究为例：

1. 使用者尝试产生与手部运动有关的神经活动。
2. 植入微电极记录信号，经连接座与有线或外置无线采集设备传至外部处理系统。
3. 处理模块提取与运动意图相关的神经特征，实时解码连续光标运动及离散选择操作。
4. 输出控制可进入屏幕任务，或在平板研究中模拟蓝牙鼠标事件，操作普通商业应用。
5. 使用者通过屏幕观察动作结果并调整后续意图，形成具有视觉反馈的人机控制过程。

来源：(Nuyujukian et al., 2018, PLoS One; Simeral et al., 2021, IEEE Trans Biomed Eng)。

应区分无线神经信号采集链路和向平板发送鼠标指令的蓝牙链路；平板可被无线控制不等于植入电极本身具有无线传输能力。

### 手写与言语解码

2021 年手写研究将尝试书写不同字符时出现的时间序列神经活动映射为字符输出。2023 年言语研究通过循环神经网络（recurrent neural network，RNN）等组件从尝试说话时的皮层活动解码音素并生成文本；2024 年另一实现采用新的植入配置和快速校准流程，支持更广词汇量下的言语通信。(Willett et al., 2021, Nature; Willett et al., 2023, Nature; Card et al., 2024, N Engl J Med)

2025 年研究进一步将神经活动映射至连续声音表征并合成为语音；2026 年长期居家研究则整合文字通信和光标控制，加入可由视线辅助切换的界面及多种解码模式。(Wairagkar et al., 2025, Nature; Card et al., 2026, Nat Med)

上述实现所解码的是任务相关的神经活动，而非不受任务和训练条件约束的任意思想。不同模型的训练数据、语言约束、校准过程和评价指标不可互换。

### 反馈与执行的边界

机械臂、屏幕或语音输出可提供外部任务反馈；这些反馈不等同于直接向大脑写入感觉信息。2017 年组合研究使用脑机接口驱动功能性电刺激（functional electrical stimulation，FES）以产生自身肢体运动，其中刺激作用于外周运动系统。(Ajiboye et al., 2017, Lancet)

本节点不据此将 BrainGate 的所有实现描述为皮层记录—皮层刺激双向接口，也不将外部机械臂运动与受试者自身肌肉收缩混为一谈。

## 实际验证与系统性能

以下按原始研究区分实验配置和验证对象。所列研究可能共享受试者或既往数据，不能将各论文样本量直接相加为独立受试者总数。

### 2006：早期运动意图解码与辅助设备控制

Hochberg 等对一名因脊髓损伤而四肢瘫痪的受试者进行了人体神经运动假体实验。其植入初级运动皮层的 96 微电极阵列在损伤约 3 年后仍可记录随尝试手部运动而变化的神经元群体活动。研究展示了计算机光标操作、假手开合及简单机械臂操作。(Hochberg et al., 2006, Nature)

这项研究支持长期瘫痪后仍存在可用于运动意图解码的皮层活动；单名受试者的实验不能证明广泛人群的临床有效性。核验范围：期刊摘要与 PubMed 记录。

### 2012：三维机械臂到达与抓握

两名长期四肢瘫痪受试者通过记录自运动皮层的神经活动控制机械臂进行三维到达与抓握。使用的是 96 通道微电极阵列；其中一名受试者在植入约 5 年后借助该系统拿取饮料瓶并饮用。(Hochberg et al., 2012, Nature)

该结果展示特定实验设置下的任务可行性和长期植入后的功能表现，不表示受试者恢复了自身上肢运动，也不代表机械臂系统已经可以无监督日常使用。核验范围：论文摘要与期刊公开说明。

### 2017：光标选字与功能性电刺激

**光标通信：** Pandarinath 等在 BrainGate2 三名瘫痪受试者中验证改进的皮层内通信解码器。按研究所采用的比较口径，打字速度相对既往报告的系统提高约 1.4–4.2 倍，信息吞吐量提高约 2.2–4.0 倍。(Pandarinath et al., 2017, eLife) 这是论文特定比较条件下的性能提升，不是相对于所有 BCI 系统的普适优势。核验范围：PubMed 摘要。

**自身肢体控制：** Ajiboye 等在一名慢性颈段脊髓损伤受试者中将皮层内 BCI 与植入式 FES 组合，实现由神经活动控制的自身上肢到达与抓握动作。(Ajiboye et al., 2017, Lancet) 该研究是单例概念验证；动作依赖组合装置和刺激系统，不能解释为受损神经通路已经修复。核验范围：原始论文摘要。

### 2018：普通商业平板操作

Nuyujukian 等纳入 BrainGate2 三名四肢瘫痪受试者，通过实时光标与点击解码将系统输出作为蓝牙鼠标输入未改装的商业平板。受试者完成浏览网页、电子邮件、聊天等操作，其中两人使用系统进行实时交流。(Nuyujukian et al., 2018, PLoS One)

实验表明脑机接口输出可以与普通计算设备的既有输入接口兼容。受试者的残余运动能力和实验条件并不完全一致；研究不能证明所有重度瘫痪者均可达到同样表现。核验范围：全文 Abstract、Materials and methods、Fig. 1 及相关结果。

### 2021：外置无线采集与居家运行

Simeral 等在两名四肢瘫痪受试者中比较有线和外置无线记录配置。每名受试者使用两块 96 通道阵列；研究报告无线与有线配置在屏幕光标任务中的通信表现相当，并展示平板操作。(Simeral et al., 2021, IEEE Trans Biomed Eng)

| 指标或条件 | 该研究结果 |
| --- | --- |
| 原始无线采样 | 每通道 20 kS/s，12 bit/样本 |
| 有线对照采样 | 每通道 30 kS/s，16 bit/样本 |
| 居家延长记录 | T10 双阵列 24 小时记录实验 |
| 记录中断／噪声 | 288 个 5 分钟分析时段中，35 个时段存在未记录或噪声等异常，共涉及 175 分钟的分析时段 |
| 异常相关因素 | 照护时对无线链路的遮挡或干扰、取下发射器、更换电池、实时存储技术问题等 |

来源：(Simeral et al., 2021, IEEE Trans Biomed Eng)，Methods、Results 的 Wireless Acquisition During 24 Hours in the Home、Fig. 4、Table I。

175 分钟是受到异常影响的 5 分钟分析时段合计，不代表这段时间内每一秒均无有效数据。24 小时指延长神经记录研究时长，不是单次电池续航、无中断记录或连续独立 BCI 控制时间。光标任务通信比特率也不是射频物理链路的数据速率。

该研究保留经皮连接座，不能作为完全植入式人体无线 BCI 的验证。核验范围：全文相关方法与结果。

### 2021：尝试手写到文本

Willett 等在一名脊髓损伤后手部瘫痪受试者中利用尝试手写产生的神经活动实时解码字符。

| 指标 | 论文结果及口径 |
| --- | --- |
| 在线打字速度 | 90 字符/分钟 |
| 在线原始准确率 | 94.1%，未计入离线通用自动纠错的增益 |
| 离线自动纠错准确率 | 超过 99% |

来源：(Willett et al., 2021, Nature)。

该研究采用两块手部运动相关皮层微电极阵列（每块 96 电极）。(Willett et al., 2021, Dryad) 在线原始字符准确率与离线纠错结果须分别保存；字符速度也不可与后续言语研究的单词速度直接等同。核验范围：期刊摘要、作者配套数据说明。

### 2023：尝试说话到文字

Willett 等在一名因 ALS 无法清晰发音的 BrainGate2 受试者中，使用四块植入言语相关皮层的微电极阵列，解码尝试说话时的神经活动。

| 指标 | 该研究结果 |
| --- | --- |
| 言语解码速度 | 62 单词/分钟 |
| 50 词词汇表 | 单词错误率（WER）9.1% |
| 125,000 词词汇表 | WER 23.8% |

来源：(Willett et al., 2023, Nature)，摘要、Fig. 1 相关公开内容及正式论文记录。

WER（word error rate）按参考文本的词数归一化，包含替换、删除及插入错误。上述两个错误率来自不同词汇约束条件，不能脱离词汇量比较。该结果属于特定受试者和研究解码器，并非所有 ALS 患者都能达到的速度。也不能解释为无须尝试发音即可准确读取任意内心言语。

### 2024：快速校准与高准确率言语通信

Card 等在一名 ALS 伴严重构音障碍的受试者（T15）中采用四块 64 电极阵列构建言语神经假体。研究从尝试发音所产生的神经活动生成文字并支持语音输出。(Card et al., 2024, N Engl J Med)

| 指标 | 研究结果及条件 |
| --- | --- |
| 首日校准数据 | 约 30 分钟尝试言语数据 |
| 首日有限词汇任务 | 50 词词汇表，99.6% 准确率 |
| 扩大词汇后的早期结果 | 额外训练后，大词汇复制任务报告 9.8% WER，即 90.2% 准确率 |
| 后续表现 | 随后增加训练数据，报告在植入后 8.4 个月期间维持 97.5% 准确率 |
| 自主节奏的对话速度 | 约 32 单词/分钟 |
| 个人对话使用 | 72 个研究会话中的 248.3 累计小时，22,679 句 |

来源：(Card et al., 2024, N Engl J Med)，摘要、Fig. 2 及 Fig. 4 相关公开正文。

有限词汇的首日准确率与扩展词汇后的准确率不属于同一条件；对话速度与复制任务性能也不宜合并为统一指标。该论文的累计个人对话使用发生在其报告的研究会话中，不能直接等同于无需研究团队在场的长期居家使用。后者另见 2026 年研究。

### 2025：实时合成语音

Wairagkar 等发表即时语音合成神经假体研究，将 ALS 受试者的言语相关皮层活动解码为声音，并使用实时合成流程进行语音输出。(Wairagkar et al., 2025, Nature)

该研究的输出目标是声音，而非仅生成文字；相应语音质量、可懂度及延迟需按其专属指标评价。本轮已核验发表记录和原始研究公开说明，但未完整复核各延迟及语音质量实验的统计条件，因此不填入未经逐项核验的数值。

### 2026：长期独立居家使用与多模态控制

Card 等于 2026-06-15 在线发表一项 BrainGate2 单例长期使用研究，报告 T15 通过改进的言语和光标解码器在家中进行通信与计算机操作。

| 指标或事实 | 研究结果 |
| --- | --- |
| 人群及样本 | 单名 ALS 伴瘫痪、严重构音障碍受试者 T15 |
| 累计使用 | 超过 3,800 小时；论文摘要描述约 19 个月的居家使用期间 |
| 植入后时间 | 论文 Fig. 1 相关正文报告至植入后 22.6 个月 |
| 使用频率 | 653 天观察口径中使用 444 天 |
| 应用 | 家庭与社会通信、操作个人计算机、维持全职工作 |
| 操作条件 | 研究报告无研究人员在场的居家使用；初始化后可借助神经解码及视线追踪辅助界面控制 |

来源：(Card et al., 2026, Nat Med)，摘要、Fig. 1 相关公开正文及 PubMed 记录。

19 个月的使用期间、22.6 个月的植入后时间以及累计使用小时是不同时间指标，不能混写为连续运行时长。该实现支持长期居家自主操作的可行性，但不表示无需任何照护、连接、初始化或维护，也不证明临床人群普遍获益。2024 年与本研究存在同一受试者的纵向延续关系，不能当作独立样本重复计数。

## 应用与转化状态

| 应用方向 | 证据与边界 |
| --- | --- |
| 计算机及移动设备操作 | 已有人体实验展示光标、点击及商业平板应用，并有单例长期独立居家计算机操作证据。(Nuyujukian et al., 2018, PLoS One; Card et al., 2026, Nat Med) |
| 辅助机械臂 | 已展示三维到达、抓握和饮用任务；不是自然上肢运动恢复的证据。(Hochberg et al., 2012, Nature) |
| 自身肢体运动辅助 | BCI 与植入式 FES 组合可产生自身上肢动作；目前所述证据为单例概念验证。(Ajiboye et al., 2017, Lancet) |
| 文字通信 | 光标选字、尝试手写及尝试言语解码等路径已在不同人体研究配置中验证。(Pandarinath et al., 2017, eLife; Willett et al., 2021, Nature; Willett et al., 2023, Nature) |
| 语音通信 | 已展示言语神经假体的文字及语音输出，并有直接实时语音合成研究。(Card et al., 2024, N Engl J Med; Wairagkar et al., 2025, Nature) |
| 独立生活与数字访问 | 有单名受试者的长期居家通信及工作使用记录；尚不能据此确定一般人群的生活质量、照护负担改善幅度或成本效益。(Card et al., 2026, Nat Med) |

### 临床研究与监管边界

BrainGate2 的临床试验名称为 _BrainGate2: Feasibility Study of an Intracortical Neural Interface System for Persons With Tetraplegia_，登记编号 NCT00912041。研究目标是获取初步器械安全性信息、验证四肢瘫痪人群利用神经接口控制辅助设备的可行性，并探索言语相关功能。(BrainGate, 无日期, Clinical Trials; UC Davis, 2026, BrainGate2 招募记录)

截至 2026-12-07，本轮核验的 UC Davis 研究招募页面（页面标注 2026 年 5 月更新）显示接受新受试者，列出研究于 2009 年 5 月开始、预计招募 27 人、预计 2038 年 12 月完成。后两项为计划值，并非实际完成数量或日期；招募状态可能变化。(UC Davis, 2026, BrainGate2 招募记录)

2018 年平板研究 Methods 明确说明，该人体研究获得美国 FDA 研究器械豁免（Investigational Device Exemption，IDE）许可及相关机构伦理审查批准。(Nuyujukian et al., 2018, PLoS One) IDE 属于研究使用语境，不能当作上市许可。BrainGate 团队官方页面将其称为 investigational system（研究性系统）。本轮未取得 BrainGate 具名完整系统的上市许可文件，不将其列为获准商业销售的产品。(BrainGate, 无日期, Clinical Trials)

临床登记原始平台的完整历史版本、各研究中心实时状态及具体监管文件未逐项取得；上述动态状态仅限所注明来源和核验日期。

## 安全性、可靠性与适用限制

### 2023 年人体中期安全性分析

Rubin 等对 BrainGate 前瞻性、开放标签、非随机可行性研究进行中期安全性分析，纳入 2004—2021 年间植入器械的 14 名成年受试者。(Rubin et al., 2023, Neurology)

| 指标 | 研究结果 |
| --- | --- |
| 样本 | 14 名成年人 |
| 平均植入时间 | 872 天 |
| 累计安全性观察 | 12,203 人·天 |
| 器械相关不良事件（AE） | 68 起，其中含 6 起器械相关严重不良事件（SAE） |
| 最常见器械相关 AE | 经皮连接座周围的皮肤刺激 |
| 主要安全结局 | 未报告因安全事件必须移除器械；未报告颅内感染、未预期器械不良事件，以及器械相关死亡或永久性残疾加重 |

来源：(Rubin et al., 2023, Neurology)，摘要的 Methods、Results、Classification of Evidence。

研究预设的主要安全结局聚焦植入后一年内导致器械移除、死亡或永久性残疾加重的器械相关 SAE。6 起器械相关 SAE 的存在不能被表述为没有严重不良事件。累计观察时长也不等于所有参与者均随访相同时间。作者将该研究归为 IV 类证据（Class IV evidence）；较小且非随机的受试者群体不能充分排除罕见或更长期风险。以上为截至该分析纳入期的结果，不是截至 2026 年全部研究受试者的不良事件统计。

### 2026 年长期电极记录与运动解码回顾

Hahn 等于 2026-11-26 在线发表 BrainGate 临床研究长期微电极阵列表现分析，覆盖 20 年研究期间的 14 名受试者、20 块阵列和 2,289 次记录会话。(Hahn et al., 2026, Nat Med)

| 指标 | 该分析结果 |
| --- | --- |
| 平均阵列记录产出（array yield） | 35.6% 的电极记录到神经放电波形 |
| 最长记录时间尺度 | 至 7.3 年 |
| 记录产出变化 | 摘要报告在记录期间下降约 7 个百分点 |
| 运动解码表现 | 14 块接受解码评价的阵列中，11 块在参与研究期间维持有意义的运动解码表现（中位 dSNR > 1） |

来源：(Hahn et al., 2026, Nat Med)，正式发表摘要；配套数据集说明见 (Hahn et al., 2026, Dryad)。

array yield 是按记录到放电波形的电极比例定义的指标，并非植入电极存活率，也不是完整 BCI 系统可用率。dSNR 为该研究采用的解码信噪比（decoding signal-to-noise ratio），本节点仅引用作者定义的比较阈值，不将其转换为通用通信准确率。20 年是跨受试者的研究观察跨度，不是某块阵列已经连续工作 20 年。用于解码评价的 14 块阵列与总共 20 块阵列的分母不同。

该研究分析的是特定历史队列的阵列记录和运动解码，不能直接外推至所有后续言语阵列、其他植入设计或产品。核验范围以正式摘要及配套数据说明为主，完整统计模型、亚组及失败原因仍待人工全文核查。与 Rubin 等的安全性报告为不同分析，不能合并样本量或用电极信号表现代替临床安全结局。

### 实际运行限制与证据缺口

| 问题 | 已有证据及限制 |
| --- | --- |
| 经皮接口维护与感染风险 | 安全性分析中常见皮肤刺激，未报告颅内感染；这不能排除后续感染风险或取消经皮接口维护需求。(Rubin et al., 2023, Neurology) |
| 信号质量及长期变化 | 长期分析显示阵列记录产出及解码表现并非在所有阵列上保持一致。(Hahn et al., 2026, Nat Med) |
| 无线通信与供电 | 24 小时居家记录观察到与照护、遮挡、取下发射器、电池更换和存储有关的异常。(Simeral et al., 2021, IEEE Trans Biomed Eng) |
| 校准与个体适配 | 言语及运动控制研究采用不同数据采集与解码训练方案；快速校准和长期操作的单例结果不代表所有使用者无需重新训练。(Card et al., 2024, N Engl J Med; Card et al., 2026, Nat Med) |
| 独立使用条件 | 2026 年研究已支持单例无研究人员在场的日常操作，但完整安装维护需求、跨人群可推广性及不同家庭环境适配仍缺系统性证据。(Card et al., 2026, Nat Med) |
| 数据保护 | 平板研究的数据可用性声明指出人体神经数据具有敏感性及潜在可识别性，不能直接公开其全部源数据。系统加密、访问控制、网络安全评估等实现细节未在本轮统一核验。(Nuyujukian et al., 2018, PLoS One) |

这些限制包括已观察到的问题与尚未完成核验的事项；未报告的故障不应被写成已经发生的风险事件，亦不应被视为不存在风险。

## 版本演进与复现资料（按需）

### 代表性研究实现的演进

BrainGate 并无本轮可核验的统一产品版本发布表。以下以已发表论文标识不同研究实现，而不是为其创建未公开的型号：

| 发表年份 | 实现或证据 |
| --- | --- |
| 2006 | 早期 96 电极运动意图解码与设备控制 |
| 2012 | 三维机械臂到达与抓握 |
| 2017 | 高性能光标通信、iBCI 与 FES 组合研究 |
| 2018 | 商业平板输入接口 |
| 2021 | 外置无线记录；尝试手写到文本（两项不同研究） |
| 2023 | 大词汇言语解码；独立发表的中期安全性分析 |
| 2024 | 快速校准与个人对话通信 |
| 2025 | [[TBF-BCI/ZH/知识节点/方法与技术/输出映射与辅助执行/实时语音合成\|实时语音合成]] |
| 2026 | 长期独立居家多模态操作；另有历史队列长期阵列表现分析 |

各条目对应本节点前述原始研究；发表年份不是装置首次使用日期，不意味着旧配置被统一替换。

### 可核验的公开复现入口

| 资料 | 链接 | 适用边界 |
| --- | --- | --- |
| 2021 手写解码数据 | [Dryad 数据集](https://doi.org/10.5061/dryad.wh70rxwmv) | 作者公开的特定任务数据；不等同于 BrainGate 全部临床数据 |
| 2021 手写解码代码 | [handwritingBCI](https://github.com/fwillett/handwritingBCI) | 论文所列离线复现实现 |
| 2023 言语解码代码 | [speechBCI](https://github.com/fwillett/speechBCI) | 论文所列 RNN 核心结果离线复现实现 |
| 2025 语音合成代码 | [brain-to-voice-2025](https://github.com/Neuroprosthetics-Lab/brain-to-voice-2025) | 论文列出的神经语音合成实现 |
| 2026 长期阵列分析数据 | [Dryad 数据集](https://doi.org/10.5061/dryad.x0k6djj1h) | 历史队列预处理神经记录及任务数据 |
| 2026 长期阵列分析代码 | [array-paper](https://github.com/nptl-stanford/array-paper) | 对应长期阵列表现分析，不是临床运行软件 |

来源：(Willett et al., 2021, Nature; Willett et al., 2021, Dryad; Willett et al., 2023, Nature; Wairagkar et al., 2025, Nature; Hahn et al., 2026, Dryad)。代码及数据入口已通过原文公开说明、数据仓库记录或作者仓库检索结果核对；未下载执行代码或进行独立结果复现。离线复现资源不能直接替代人体植入系统的运行协议、手术流程或监管要求。

本节点优先采用已正式发表的代表性证据，不追求穷尽 BrainGate 全部论文、算法迭代及预印本。2026 年 Brain2voice 2.0 等预印本未作为已完成临床功能的证据纳入。

## 关键文献与资料

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| (BrainGate, 无日期, Clinical Trials) | BrainGate. Clinical Trials. | 研究团队官方网站；核验于 2026-12-07 | [官方研究页面](https://www.braingate.org/clinical-trials/) | 正式研究机构说明；网页正文 | BrainGate2 系统身份、可行性目标及参与机构；不是上市许可或有效性报告 |
| (UC Davis, 2026, BrainGate2 招募记录) | University of California, Davis. BrainGate2: Feasibility Study of an Intracortical Neural Interface System for Persons With Tetraplegia. | NCT00912041；页面标注 2026 年 5 月更新 | [UC Davis 招募记录](https://clinicaltrials.ucdavis.edu/trial/NCT00912041)；[临床登记入口](https://clinicaltrials.gov/study/NCT00912041) | 研究机构临床招募记录；网页正文 | Summary、Eligibility、Details：目的、计划及招募状态；未核验注册平台完整历史版本 |
| (Hochberg et al., 2006, Nature) | Hochberg LR et al. 2006. Neuronal ensemble control of prosthetic devices by a human with tetraplegia. | Nature 442, 164–171 | [10.1038/nature04970](https://doi.org/10.1038/nature04970)；[PubMed](https://pubmed.ncbi.nlm.nih.gov/16838014/) | 人体原始研究；摘要及期刊说明 | 早期 96 电极、运动皮层信号及设备控制；单例 |
| (Hochberg et al., 2012, Nature) | Hochberg LR et al. 2012. Reach and grasp by people with tetraplegia using a neurally controlled robotic arm. | Nature 485, 372–375 | [10.1038/nature11076](https://doi.org/10.1038/nature11076)；[PubMed](https://pubmed.ncbi.nlm.nih.gov/22596161/) | 人体原始研究；摘要及公开说明 | 两名受试者的机械臂控制；非自身肢体功能恢复 |
| (Pandarinath et al., 2017, eLife) | Pandarinath C et al. 2017. High performance communication by people with paralysis using an intracortical brain-computer interface. | eLife 6, e18554 | [10.7554/eLife.18554](https://doi.org/10.7554/eLife.18554)；[PubMed](https://pubmed.ncbi.nlm.nih.gov/28220753/) | 人体原始研究；摘要 | 三名受试者的通信性能及论文所述相对提升；比较条件有限 |
| (Ajiboye et al., 2017, Lancet) | Ajiboye AB et al. 2017. Restoration of reaching and grasping movements through brain-controlled muscle stimulation in a person with tetraplegia: a proof-of-concept demonstration. | Lancet 389, 1821–1830 | [10.1016/S0140-6736(17)30601-3](https://doi.org/10.1016/S0140-6736\(17\)30601-3)；[PubMed](https://pubmed.ncbi.nlm.nih.gov/28363483/) | 人体原始研究；摘要 | iBCI 与 FES 组合的单例功能验证 |
| (Nuyujukian et al., 2018, PLoS One) | Nuyujukian P et al. 2018. Cortical control of a tablet computer by people with paralysis. | PLoS One 13(11), e0204566 | [10.1371/journal.pone.0204566](https://doi.org/10.1371/journal.pone.0204566) | 人体原始研究；全文相关章节 | Abstract、Methods、Fig. 1、Data Availability：商业平板控制、IDE、研究配置及数据限制 |
| (Simeral et al., 2021, IEEE Trans Biomed Eng) | Simeral JD et al. 2021. Home Use of a Percutaneous Wireless Intracortical Brain-Computer Interface by Individuals With Tetraplegia. | IEEE Trans Biomed Eng 68(7), 2313–2325 | [10.1109/TBME.2021.3069119](https://doi.org/10.1109/TBME.2021.3069119)；[PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC8218873/) | 人体原始研究；全文相关章节 | Methods、Results、Fig. 4、Table I：有线与无线采集、居家延长记录及异常 |
| (Willett et al., 2021, Nature) | Willett FR et al. 2021. High-performance brain-to-text communication via handwriting. | Nature 593, 249–254 | [10.1038/s41586-021-03506-2](https://doi.org/10.1038/s41586-021-03506-2)；[PubMed](https://pubmed.ncbi.nlm.nih.gov/33981047/) | 人体原始研究；摘要与代码公开说明 | 单例手写速度、在线与离线准确率 |
| (Willett et al., 2021, Dryad) | Willett FR et al. 2021. Data from: High-performance brain-to-text communication via handwriting. | Dryad 数据仓库 | [10.5061/dryad.wh70rxwmv](https://doi.org/10.5061/dryad.wh70rxwmv) | 作者配套数据集；公开说明 | 双阵列、数据及任务说明；未执行复现 |
| (Rubin et al., 2023, Neurology) | Rubin DB et al. 2023. Interim Safety Profile From the Feasibility Study of the BrainGate Neural Interface System. | Neurology 100(11), e1177–e1192 | [10.1212/WNL.0000000000201707](https://doi.org/10.1212/WNL.0000000000201707)；[PubMed](https://pubmed.ncbi.nlm.nih.gov/36639237/) | 前瞻性开放标签非随机研究中期安全性分析；摘要 | 14 名受试者、观察时长、AE/SAE 与 Class IV 证据；非截至 2026 年的全部安全性数据 |
| (Willett et al., 2023, Nature) | Willett FR et al. 2023. A high-performance speech neuroprosthesis. | Nature 620, 1031–1036 | [10.1038/s41586-023-06377-x](https://doi.org/10.1038/s41586-023-06377-x)；[PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC10468393/) | 人体原始研究；摘要、公开正文片段及代码说明 | 言语皮层记录配置、不同词汇表 WER 及速度；单例 |
| (Card et al., 2024, N Engl J Med) | Card NS et al. 2024. An Accurate and Rapidly Calibrating Speech Neuroprosthesis. | N Engl J Med 391(7), 609–618 | [10.1056/NEJMoa2314132](https://doi.org/10.1056/NEJMoa2314132)；[PubMed](https://pubmed.ncbi.nlm.nih.gov/39141853/)；[机构存档](https://escholarship.org/uc/item/9gw4j91v) | 人体原始研究；摘要及期刊公开正文片段 | 256 电极、快速校准、不同词汇条件的准确率、对话使用；单例 |
| (Wairagkar et al., 2025, Nature) | Wairagkar M et al. 2025. An instantaneous voice-synthesis neuroprosthesis. | Nature 644, 145–152；2025-06-12 在线发表 | [10.1038/s41586-025-09127-3](https://doi.org/10.1038/s41586-025-09127-3)；[PubMed](https://pubmed.ncbi.nlm.nih.gov/40506548/) | 人体原始研究；发表记录及公开说明 | 实时语音合成与代码入口；未全面核验延迟等指标 |
| (Card et al., 2026, Nat Med) | Card NS et al. 2026. Long-term independent use of an intracortical brain–computer interface for speech and cursor control. | Nat Med 32(7), 2504–2510；2026-06-15 在线发表 | [10.1038/s41591-026-04414-6](https://doi.org/10.1038/s41591-026-04414-6)；[PubMed](https://pubmed.ncbi.nlm.nih.gov/42297978/)；[PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13375540/) | 人体原始研究；摘要及 Fig. 1 相关公开正文片段 | T15 长期独立居家使用、累计小时、使用天数及界面条件；单例纵向延续 |
| (Hahn et al., 2026, Nat Med) | Hahn NV, Stein E; BrainGate Consortium; Donoghue JP, Simeral JD, Hochberg LR, Willett FR. 2026. Performance of intracortical microelectrode arrays in people with implanted brain–computer interfaces over a 20-year period. | Nat Med；2026-11-26 在线发表，PubMed 标注 online ahead of print | [10.1038/s41591-026-04530-3](https://doi.org/10.1038/s41591-026-04530-3)；[PubMed](https://pubmed.ncbi.nlm.nih.gov/43099185/) | 临床研究数据长期回顾分析；正式摘要 | 14 人、20 阵列、2,289 次记录会话、yield 和 dSNR；不是独立前瞻性临床有效性验证 |
| (Hahn et al., 2026, Dryad) | Hahn NV et al. 2026. Data from: Performance of intracortical microelectrode arrays in people with implanted brain-computer interfaces over a 20-year period. | Dryad 数据仓库 | [10.5061/dryad.x0k6djj1h](https://doi.org/10.5061/dryad.x0k6djj1h)；[配套代码](https://github.com/nptl-stanford/array-paper) | 作者配套数据与代码；公开仓库说明 | 长期阵列数据范围和复现入口；未独立执行 |
